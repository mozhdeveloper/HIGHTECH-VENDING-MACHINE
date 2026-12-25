"use client";

import { useState } from "react";
import { FAMILIES } from "@/data/machines";
import { SITE } from "@/data/site";
import { CONTACT_LIMITS, HONEYPOT_FIELD } from "@/lib/contactForm";
import { setQuoteDesign, useQuoteDesign } from "@/lib/quoteDesign";

const OWN_BRAND = "A machine in my own brand";
const TOPICS = [...FAMILIES.map((f) => f.name), OWN_BRAND, "Something else"];

/** `machine` pre-selects the machine the visitor is looking at. */
export default function Contact({ machine }: { machine?: string }) {
  const empty = {
    name: "",
    email: "",
    company: "",
    phone: "",
    interest: machine ?? "",
    message: "",
    [HONEYPOT_FIELD]: "",
  };
  const [form, setForm] = useState<Record<string, string>>(empty);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const design = useQuoteDesign();
  const interest = form.interest || (design ? OWN_BRAND : "");

  const bind = (name: keyof typeof empty) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [name]: e.target.value })),
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, interest, designSummary: design?.summary, designPicture: design?.picture }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? `Your message was not sent. Try again, or email ${SITE.email}.`);
        return setState("error");
      }
      setSentTo(form.email);
      setForm(empty);
      setQuoteDesign(null);
      setState("idle");
    } catch {
      setError("Your message was not sent. Check your connection and try again.");
      setState("error");
    }
  }

  return (
    <section id="contact" className="border-t border-line">
      <div className="page grid gap-14 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-28">
        <div>
          <h2>Get a quote</h2>
          <p className="mt-5 max-w-[40ch] text-slate">
            Tell us what you want to sell, how many machines you need and where they will stand.
          </p>
          <ul className="mt-8 space-y-4">
            <li><a className="plain-link break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="plain-link" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a></li>
          </ul>
        </div>

        {sentTo ? (
          <div role="status" className="self-start bg-ice p-8">
            <h3>Message sent</h3>
            <p className="mt-2">We will reply to {sentTo}.</p>
            <button type="button" className="plain-link mt-5" onClick={() => setSentTo("")}>Send another message</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
            {/* Spam trap: hidden from people and screen readers, tempting to bots */}
            <div className="hidden" aria-hidden="true">
              <input {...bind(HONEYPOT_FIELD)} tabIndex={-1} autoComplete="off" />
            </div>
            <Field label="Name" id="contact-name">
              <input {...bind("name")} className="field" required autoComplete="name" maxLength={CONTACT_LIMITS.name} />
            </Field>
            <Field label="Email" id="contact-email">
              <input {...bind("email")} className="field" type="email" required autoComplete="email" maxLength={CONTACT_LIMITS.email} />
            </Field>
            <Field label="Company (optional)" id="contact-company">
              <input {...bind("company")} className="field" autoComplete="organization" maxLength={CONTACT_LIMITS.company} />
            </Field>
            <Field label="Phone (optional)" id="contact-phone">
              <input {...bind("phone")} className="field" type="tel" autoComplete="tel" maxLength={CONTACT_LIMITS.phone} />
            </Field>
            <Field label="What are you interested in? (optional)" id="contact-interest" wide>
              <select {...bind("interest")} value={interest} className="field">
                <option value="">Choose one</option>
                {machine && <option>{machine}</option>}
                {TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            {design && (
              <div role="status" className="flex items-center gap-5 bg-ice p-4 sm:col-span-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={design.picture} alt="Your machine design" width={820} height={1130} className="w-24 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold">Your design goes with this request</p>
                  <p className="mt-1 break-words text-slate">{design.summary}.</p>
                  <button type="button" className="plain-link mt-2" onClick={() => setQuoteDesign(null)}>Remove design</button>
                </div>
              </div>
            )}
            <Field label="Message" id="contact-message" wide>
              <textarea {...bind("message")} className="field" rows={5} required maxLength={CONTACT_LIMITS.message} />
            </Field>
            <div className="sm:col-span-2">
              {state === "error" && <p role="alert" className="mb-4 font-medium text-[#B3261E]">{error}</p>}
              <button type="submit" className="push" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ label, id, wide, children }: { label: string; id: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="mb-2 block font-medium">{label}</label>
      {children}
    </div>
  );
}
