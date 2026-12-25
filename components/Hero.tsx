"use client";

import Link from "next/link";
import { useState } from "react";
import BrandedMachine, { type Finish } from "./BrandedMachine";
import { MACHINES } from "@/data/machines";

const FINISHES: { id: Finish; label: string }[] = [
  { id: "black", label: "Black" },
  { id: "blue", label: "Blue" },
];

export default function Hero() {
  const [finish, setFinish] = useState<Finish>("black");
  return (
    <section className={`overflow-hidden transition-colors duration-300 ${finish === "black" ? "bg-amber" : "bg-[#BFD9F5]"}`}>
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
          <div role="group" aria-label="Machine color" className="mt-12 flex gap-2">
            {FINISHES.map((f) => (
              <button key={f.id} type="button" className="chip gap-3" aria-pressed={finish === f.id} onClick={() => setFinish(f.id)}>
                <span aria-hidden className={`h-4 w-4 rounded-sm border border-white/70 ${f.id === "black" ? "bg-ink" : "bg-cobalt"}`} />
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <BrandedMachine
          finish={finish}
          label={`${finish === "black" ? "Black" : "Blue"} HIGHTECH snack and drink machine with the HIGHTECH logo on its side`}
          className="mx-auto mt-8 h-[30rem] w-full sm:h-[36rem] md:-mb-2 md:mt-8 lg:h-[43rem]"
        />
      </div>
    </section>
  );
}
