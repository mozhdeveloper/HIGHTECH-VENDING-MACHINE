"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" onClick={close} aria-label={`${SITE.name} home`} className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-wide-black.svg" alt="" width={153} height={50} className="h-[3.125rem] w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="font-medium underline-offset-8 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-line md:hidden">
        <ul className="page py-3">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} className="block py-3 text-lg font-medium">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
