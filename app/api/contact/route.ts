import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CONTACT_LIMITS, HONEYPOT_FIELD, MAX_DESIGN_PICTURE } from "@/lib/contactForm";

const RECIPIENT = "sales@hightechvendingmachine.com";
const MAX_BODY_CHARS = 20_000;

// --- Rate limiting ---
// Held in memory, so each server instance counts separately. It slows down
// simple floods; a shared store or Vercel Firewall rule is needed for more.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_IPS = 5_000;
const recentByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;

  // Re-inserting keeps the map ordered by last use, so the oldest is evicted.
  recentByIp.delete(ip);
  recentByIp.set(ip, [...recent, now]);
  if (recentByIp.size > MAX_TRACKED_IPS) {
    const oldest = recentByIp.keys().next().value;
    if (oldest !== undefined) recentByIp.delete(oldest);
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
  // --- Parse ---
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_CHARS + MAX_DESIGN_PICTURE) return fail("Your message is too long.", 413);
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("Invalid request.", 400);
  }

  const text = (key: string) => {
    const value = body[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const oneLine = (key: string) => text(key).replace(/\s+/g, " ");

  // --- Spam trap ---
  // People never see this field. Return an error rather than a fake success, so
  // a real visitor whose browser filled it in still knows to contact us directly.
  if (text(HONEYPOT_FIELD)) {
    return fail(`We couldn't send your message. Please email ${RECIPIENT} instead.`, 400);
  }

  // --- Validation ---
  const fields = {
    name: oneLine("name"),
    email: text("email"),
    company: oneLine("company"),
    phone: oneLine("phone"),
    interest: oneLine("interest"),
    message: text("message"),
    designSummary: oneLine("designSummary"),
  };
  const { name, email, company, phone, interest, message, designSummary } = fields;

  if (!name || !email || !message) {
    return fail("Name, email, and message are required.", 400);
  }
  for (const key of Object.keys(CONTACT_LIMITS) as (keyof typeof CONTACT_LIMITS)[]) {
    if (fields[key].length > CONTACT_LIMITS[key]) {
      return fail(`The ${key} field is too long (max ${CONTACT_LIMITS[key]} characters).`, 400);
    }
  }
  // Excluding list and quoting characters keeps this to a single plain address.
  if (!/^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]+$/.test(email)) {
    return fail("Please enter a valid email address.", 400);
  }

  // The design picture must really be a JPEG, because it is attached to the email.
  const picture = text("designPicture");
  let design: Buffer | null = null;
  if (picture) {
    const prefix = "data:image/jpeg;base64,";
    if (picture.length > MAX_DESIGN_PICTURE) return fail("The design picture is too large.", 413);
    design = Buffer.from(picture.startsWith(prefix) ? picture.slice(prefix.length) : "", "base64");
    if (design.length < 4 || design.readUIntBE(0, 3) !== 0xffd8ff) return fail("The design picture is not valid.", 400);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return fail("Too many messages sent. Please try again in a few minutes.", 429);
  }

  const row = (label: string, value: string, shaded: boolean, extra = "") =>
    `<tr${shaded ? ' style="background:#f8fafc;"' : ""}><td style="padding:12px 24px;font-weight:bold;width:140px;vertical-align:top;">${label}</td><td style="padding:12px 24px;${extra}">${value}</td></tr>`;
  const safeEmail = escapeHtml(email);

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="background:#0f172a;color:#fff;padding:20px 24px;margin:0;font-size:18px;">
        New Inquiry — HIGHTECH Vending Machine
      </h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${row("Name", escapeHtml(name), true)}
        ${row("Email", `<a href="mailto:${safeEmail}">${safeEmail}</a>`, false)}
        ${row("Company", escapeHtml(company) || "—", true)}
        ${row("Phone", escapeHtml(phone) || "—", false)}
        ${row("Interest", escapeHtml(interest) || "—", true)}
        ${row("Message", escapeHtml(message), false, "white-space:pre-wrap;")}
        ${designSummary ? row("Machine design", escapeHtml(designSummary), true) : ""}
      </table>
      ${design ? '<img src="cid:machine-design" alt="Machine design" width="410" style="display:block;margin:0 auto;">' : ""}
      <p style="background:#f1f5f9;padding:12px 24px;margin:0;font-size:12px;color:#64748b;">
        Sent via hightechvendingmachine.com contact form
      </p>
    </div>
  `;
  const mail = {
    replyTo: email,
    subject: `New Inquiry from ${name}${interest ? ` — ${interest}` : ""}`,
    html,
    attachments: design
      ? [{ filename: "machine-design.jpg", content: design, contentType: "image/jpeg", cid: "machine-design" }]
      : [],
  };

  try {
    // In development, use Ethereal (fake SMTP) since residential ISPs block outbound SMTP ports.
    if (process.env.NODE_ENV !== "production") {
      const testAccount = await nodemailer.createTestAccount();
      const info = await nodemailer
        .createTransport({
          host: "smtp.ethereal.email",
          port: 587,
          secure: false,
          auth: { user: testAccount.user, pass: testAccount.pass },
        })
        .sendMail({ ...mail, from: testAccount.user, to: testAccount.user });
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log("📧 Ethereal preview URL:", previewUrl);
      return NextResponse.json({ success: true, previewUrl });
    }

    // In production (Vercel), use the real SMTP credentials from env vars.
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      throw new Error("SMTP_HOST, SMTP_USER and SMTP_PASS must be set");
    }
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT ?? 587),
        secure: false,
        requireTLS: true,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
      .sendMail({
        ...mail,
        from: `"HIGHTECH Contact Form" <${SMTP_USER}>`,
        to: RECIPIENT,
      });
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    // Details go to the server log only, never to the visitor.
    console.error("Contact form send failed:", err);
    return fail("Failed to send message. Please try again later.", 500);
  }
}
