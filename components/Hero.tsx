"use client";

import Link from "next/link";
import { useState } from "react";
import BrandedMachine from "./BrandedMachine";
import Swatches from "./Swatches";
import { COLORS, isDark } from "@/data/colors";
import { MACHINES } from "@/data/machines";
import { HIGHTECH_LOGO } from "@/lib/machineArt";

const SHOWN = COLORS.filter((c) => c.stage);

export default function Hero() {
  const [hex, setHex] = useState(SHOWN[0].hex);
  const color = SHOWN.find((c) => c.hex === hex)!;
  return (
    <section className="overflow-hidden transition-colors duration-300" style={{ backgroundColor: color.stage }}>
      <div className="page grid items-center gap-x-8 pt-12 md:grid-cols-[1.15fr_1fr] md:pt-0 lg:min-h-[44rem]">
        <div className="md:py-16">
          <h1>A shop that never closes.</h1>
          <p className="mt-6 max-w-[34rem] text-xl leading-relaxed">
            HIGHTECH vending machines sell snacks, drinks, ice cream and everyday essentials day and
            night. Choose from {MACHINES.length} machines, with payment by QR code, card or cash.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/machines" className="push">See all machines</Link>
            <Link href="/#contact" className="plain-link py-2">Get a quote</Link>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Swatches colors={SHOWN} value={hex} onChange={setHex} />
            <Link href="/#your-brand" className="plain-link py-2">Design your own</Link>
          </div>
        </div>
        <BrandedMachine
          color={hex}
          logo={HIGHTECH_LOGO[isDark(hex) ? "white" : "black"]}
          label={`${color.name} HIGHTECH snack and drink machine with the HIGHTECH logo on its side`}
          className="mx-auto mt-8 h-[30rem] w-full sm:h-[36rem] md:-mb-2 md:mt-8 lg:h-[43rem]"
        />
      </div>
    </section>
  );
}
