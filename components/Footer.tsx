import Link from "next/link";
import { FAMILIES } from "@/data/machines";
import { LEGAL_LINKS, SITE, SOCIAL_LINKS } from "@/data/site";

export default function Footer() {
  const extra = [...SOCIAL_LINKS.map((s) => ({ label: s.name, href: s.href })), ...LEGAL_LINKS];
  return (
    <footer className="bg-ink text-white">
      <div className="page grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo-stacked-white.svg" alt={SITE.name} width={200} height={169} className="w-[12.5rem]" />
        <ul className="space-y-3">
          {FAMILIES.map((f) => (
            <li key={f.id}>
              <Link href={`/machines?family=${f.id}`} className="underline-offset-4 hover:underline">
                {f.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-3">
          <li><a className="break-all underline-offset-4 hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li><a className="underline-offset-4 hover:underline" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a></li>
          {(SITE.wechat.id || SITE.wechat.qr) && (
            <li><Link className="underline-offset-4 hover:underline" href="/#contact">WeChat</Link></li>
          )}
          {extra.map((l) => (
            <li key={l.href}><a className="underline-offset-4 hover:underline" href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </div>
      <p className="page pb-10 text-base text-white/70">© {new Date().getFullYear()} {SITE.name}</p>
    </footer>
  );
}
