"use client";

import { useEffect, useState } from "react";
import BrandedMachine from "./BrandedMachine";
import Swatches from "./Swatches";
import { COLORS, isDark } from "@/data/colors";
import {
  HIGHTECH_LOGO,
  designPicture,
  loadImage,
  logoVersions,
  wrapMachine,
  type LogoVersions,
  type WrapArea,
} from "@/lib/machineArt";
import { setQuoteDesign } from "@/lib/quoteDesign";

const STEPS = [
  { title: "Agree the plan", text: "You tell us what you want to sell, where, and how it should look." },
  { title: "Research and development", text: "Engineers match the hardware and software to your needs." },
  { title: "Sample", text: "We make a sample machine." },
  { title: "Design", text: "Structure and appearance are finalized." },
  { title: "Inspection", text: "The first machines go to you to check." },
  { title: "Production", text: "Your order is built to the approved prototype." },
];

const MAX_MB = 20;
const LOGO_STYLES = [
  { id: "white", label: "White" },
  { id: "black", label: "Black" },
  { id: "original", label: "Original colors" },
] as const;

type Art = { name: string; image: HTMLImageElement };

async function openPicture(file: File): Promise<HTMLImageElement> {
  if (file.size > MAX_MB * 1024 * 1024) throw new Error(`That file is over ${MAX_MB} MB. Choose a smaller one.`);
  try {
    return await loadImage(URL.createObjectURL(file));
  } catch {
    throw new Error("That file could not be opened. Choose a PNG, JPG, WebP or SVG image.");
  }
}

export default function YourBrand() {
  const [color, setColor] = useState(COLORS[2].hex);
  const [art, setArt] = useState<Art | null>(null);
  const [area, setArea] = useState<WrapArea>("all");
  const [wrap, setWrap] = useState<string | null>(null);
  const [logo, setLogo] = useState<{ name: string; versions: LogoVersions } | null>(null);
  const [logoStyle, setLogoStyle] = useState<keyof LogoVersions | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!art) return setWrap(null);
    let stale = false;
    let url = "";
    wrapMachine(art.image, area).then(
      (made) => {
        url = made;
        if (stale) URL.revokeObjectURL(made);
        else setWrap(made);
      },
      () => setError("That artwork could not be drawn. Try a different file."),
    );
    return () => {
      stale = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [art, area]);

  // Until the visitor picks a logo color, use the one that shows up best.
  const style = logoStyle ?? (isDark(color) || (art && area === "all") ? "white" : "black");
  // A visitor's own artwork replaces the HIGHTECH logo.
  const shownLogo = logo ? logo.versions[style] : art ? null : HIGHTECH_LOGO[isDark(color) ? "white" : "black"];
  const colorName = COLORS.find((c) => c.hex === color)?.name ?? "Custom color";

  const upload = (use: (file: File, image: HTMLImageElement) => void) => async (file: File) => {
    try {
      use(file, await openPicture(file));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "That file could not be opened.");
    }
  };

  async function askForQuote() {
    const short = (name: string) => (name.length > 60 ? `${name.slice(0, 57)}...` : name);
    const summary = [
      `Color: ${colorName} (${color.toUpperCase()})`,
      art && `Wrap: ${short(art.name)}, ${area === "all" ? "whole machine" : "side only"}`,
      logo && `Logo: ${short(logo.name)}, ${style === "original" ? "original colors" : style}`,
    ].filter(Boolean).join(". ");
    try {
      setQuoteDesign({ picture: await designPicture({ color, wrap, logo: shownLogo }), summary });
      setError("");
      document.getElementById("contact")?.scrollIntoView();
    } catch {
      setError("Your design could not be added to the quote form. Describe it in the message instead.");
    }
  }

  return (
    <section id="your-brand" className="page py-20 lg:py-28">
      <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2>Design your own machine</h2>
          <p className="mt-5 max-w-[52ch] text-slate">
            Pick a color, cover the machine in your own artwork, and add your logo.
          </p>

          <h3 className="mt-9">Color</h3>
          <p className="mt-1 text-slate" aria-live="polite">{colorName}</p>
          <div className="mt-3">
            <Swatches colors={COLORS} value={color} onChange={setColor}>
              <label className="chip focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-cobalt">
                Any color
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="ml-3 h-6 w-8 cursor-pointer border-0 bg-transparent p-0"
                />
              </label>
            </Swatches>
          </div>

          <h3 className="mt-8">Wrap</h3>
          <p className="mt-1 max-w-[52ch] text-slate">
            A picture or pattern that covers the machine. The window and screen hide part of the
            front, so put the main picture on the right for the side.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Upload onFile={upload((file, image) => setArt({ name: file.name, image }))}>
              {art ? "Change artwork" : "Upload your wrap"}
            </Upload>
            {art && (
              <>
                <div role="group" aria-label="Where the wrap goes" className="flex gap-2.5">
                  <button type="button" className="chip" aria-pressed={area === "all"} onClick={() => setArea("all")}>Whole machine</button>
                  <button type="button" className="chip" aria-pressed={area === "side"} onClick={() => setArea("side")}>Side only</button>
                </div>
                <button type="button" className="plain-link px-2 py-2" onClick={() => setArt(null)}>Remove wrap</button>
              </>
            )}
          </div>

          <h3 className="mt-8">Logo</h3>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Upload
              onFile={upload((file, image) => {
                setLogo({ name: file.name, versions: logoVersions(image) });
                setLogoStyle(null);
              })}
            >
              {logo ? "Change logo" : "Upload your logo"}
            </Upload>
            {logo && (
              <>
                <div role="group" aria-label="Logo color" className="flex flex-wrap gap-2.5">
                  {LOGO_STYLES.map((s) => (
                    <button key={s.id} type="button" className="chip" aria-pressed={style === s.id} onClick={() => setLogoStyle(s.id)}>
                      {s.label}
                    </button>
                  ))}
                </div>
                <button type="button" className="plain-link px-2 py-2" onClick={() => setLogo(null)}>Remove logo</button>
              </>
            )}
          </div>

          <p role="alert" className="mt-4 font-medium text-[#B3261E]">{error}</p>
          <button type="button" className="push mt-4" onClick={askForQuote}>Get a quote for this design</button>
          <p className="mt-5 max-w-[52ch] text-slate">
            Your files stay on your device. A picture of the finished design is sent only if you
            send the quote form. Printed colors can differ a little from your screen.
          </p>
        </div>
        {/* On small screens the preview stays in view while the visitor makes changes. */}
        <div className="sticky top-[4.5rem] z-10 order-first -mx-5 self-start border-b border-line bg-white py-3 sm:-mx-8 lg:static lg:order-none lg:mx-0 lg:self-center lg:border-0 lg:py-0">
          <BrandedMachine
            color={color}
            wrap={wrap}
            logo={shownLogo}
            label={`Preview of your design: ${colorName} machine${art ? " with your wrap" : ""}${logo ? " and your logo" : ""}`}
            className="mx-auto h-[min(19rem,42vh)] w-full lg:h-[44rem]"
          />
        </div>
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

function Upload({ onFile, children }: { onFile: (file: File) => void; children: React.ReactNode }) {
  return (
    <label className="chip border-ink font-semibold focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-cobalt">
      {children}
      <input
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
          e.target.value = "";
        }}
      />
    </label>
  );
}
