"use client";

import { useState } from "react";
import BrandedMachine, { type Finish } from "./BrandedMachine";

const STEPS = [
  { title: "Agree the plan", text: "You tell us what you want to sell, where, and how it should look." },
  { title: "Research and development", text: "Engineers match the hardware and software to your needs." },
  { title: "Sample", text: "We make a sample machine." },
  { title: "Design", text: "Structure and appearance are finalized." },
  { title: "Inspection", text: "The first machines go to you to check." },
  { title: "Production", text: "Your order is built to the approved prototype." },
];

const MAX_BYTES = 8 * 1024 * 1024;

/** Turns a logo file into a white, see-through version, plus the original. */
async function readLogo(file: File): Promise<{ original: string; white: string }> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, 800 / Math.max(img.naturalWidth || 800, img.naturalHeight || 800));
    const w = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || 800) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0, w, h);
    const original = canvas.toDataURL();
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    // If the corner is solid, treat its colour as the background and drop it.
    const solid = px[3] > 250;
    const bg = [px[0], px[1], px[2]];
    for (let i = 0; i < px.length; i += 4) {
      if (solid) {
        const diff = Math.max(Math.abs(px[i] - bg[0]), Math.abs(px[i + 1] - bg[1]), Math.abs(px[i + 2] - bg[2]));
        px[i + 3] = Math.max(0, Math.min(255, (diff - 24) * 2.2));
      }
      px[i] = px[i + 1] = px[i + 2] = 255;
    }
    ctx.putImageData(data, 0, 0);
    return { original, white: canvas.toDataURL() };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function YourBrand() {
  const [finish, setFinish] = useState<Finish>("blue");
  const [logo, setLogo] = useState<{ original: string; white: string } | null>(null);
  const [white, setWhite] = useState(true);
  const [error, setError] = useState("");

  async function choose(file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_BYTES) return setError("That file is over 8 MB. Choose a smaller one.");
    try {
      setLogo(await readLogo(file));
      setError("");
    } catch {
      setError("That file could not be opened. Choose a PNG, JPG or SVG image.");
    }
  }

  return (
    <section id="your-brand" className="page py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2>Put your own brand on it</h2>
          <p className="mt-5 max-w-[52ch] text-slate">
            Machines can be made in your colors, with your logo and your software. Add your logo to
            see it on the side of a machine. The picture stays on your device and is not uploaded.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <label className="push cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-cobalt">
              {logo ? "Try another logo" : "Add your logo"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                className="sr-only"
                onChange={(e) => {
                  void choose(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {logo && (
              <button type="button" className="plain-link py-2" onClick={() => setLogo(null)}>
                Show the HIGHTECH logo
              </button>
            )}
          </div>
          <p role="alert" className="mt-3 font-medium text-[#B3261E]">{error}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            <div role="group" aria-label="Machine color" className="flex gap-2">
              {(["black", "blue"] as const).map((f) => (
                <button key={f} type="button" className="chip" aria-pressed={finish === f} onClick={() => setFinish(f)}>
                  {f === "black" ? "Black" : "Blue"}
                </button>
              ))}
            </div>
            {logo && (
              <div role="group" aria-label="Logo color" className="flex gap-2">
                <button type="button" className="chip" aria-pressed={white} onClick={() => setWhite(true)}>White logo</button>
                <button type="button" className="chip" aria-pressed={!white} onClick={() => setWhite(false)}>Original colors</button>
              </div>
            )}
          </div>
        </div>
        <BrandedMachine
          finish={finish}
          logo={logo ? (white ? logo.white : logo.original) : undefined}
          label={logo ? "Preview of your logo on the side of a machine" : "Machine with the HIGHTECH logo on its side"}
          className="mx-auto h-[28rem] w-full sm:h-[38rem]"
        />
      </div>
      <h3 className="mt-20">How a custom order works</h3>
      <ol className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4 border-t-2 border-ink pt-4">
            <span aria-hidden className="text-2xl font-bold leading-7 tabular-nums">{i + 1}</span>
            <div>
              <p className="font-semibold">{s.title}</p>
              <p className="mt-1 text-slate">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
