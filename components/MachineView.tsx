"use client";

import Image from "next/image";
import { useState } from "react";
import { paymentText } from "./MachineCard";
import type { Machine } from "@/data/machines";

export default function MachineView({ machine }: { machine: Machine }) {
  const [index, setIndex] = useState(0);
  const photo = machine.photos[index];
  const rows: [string, string | null][] = [
    ["Capacity", machine.capacity],
    ["Layout", machine.stock],
    ["Payment", paymentText(machine)],
    ["Screen", machine.screen],
    ["Temperature", machine.temperature],
    ["Size (W × D × H)", photo.size],
    ["Weight", photo.weight],
    ...machine.extra,
    ["Model", machine.code],
  ];
  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-2">
      <div>
        <Image
          src={photo.src}
          alt={`${photo.finish} ${machine.name} with the HIGHTECH logo`}
          width={photo.width}
          height={photo.height}
          priority
          sizes="(min-width: 1024px) 38rem, 90vw"
          className="soft-edge mx-auto h-auto max-h-[26rem] w-auto max-w-full sm:max-h-[38rem]"
        />
        {machine.photos.length > 1 && (
          <div role="group" aria-label="Color" className="mt-6 flex justify-center gap-2">
            {machine.photos.map((p, i) => (
              <button key={p.finish} type="button" className="chip" aria-pressed={i === index} onClick={() => setIndex(i)}>{p.finish}</button>
            ))}
          </div>
        )}
      </div>
      <div>
        <h1 className="!text-[clamp(2rem,3.6vw,3.25rem)]">{machine.name}</h1>
        <a href="#contact" className="push mt-8">Get a quote</a>
        <table className="mt-10 w-full border-t-2 border-ink text-left">
          <caption className="sr-only">Specifications</caption>
          <tbody>
            {rows.filter((r) => r[1]).map(([k, v]) => (
              <tr key={k} className="border-b border-line align-top">
                <th scope="row" className="w-2/5 py-3 pr-4 font-medium text-slate">{k}</th>
                <td className="py-3">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
