import Image from "next/image";
import Link from "next/link";
import { FAMILIES, findMachine, inFamily, type Family } from "@/data/machines";

// One row of machines on a shared floor, drawn to the same scale from their real heights.
const ROWS: { family: Family; machines: [slug: string, finish: string][] }[] = [
  { family: "drinks", machines: [["ht-n36-s8", "Black"], ["ht-n60-s21-5", "Blue"]] },
  { family: "cabinets", machines: [["ht-c1130", "Black"], ["ht-f270", "Mint"], ["ht-f120", "Printed"]] },
  { family: "lockers", machines: [["ht-l35-s15-6", "White"], ["ht-l60-c", "White"]] },
  { family: "attractions", machines: [["ht-a1", "Red"], ["ht-a2", "Yellow"]] },
];

export default function LineUp() {
  return (
    <section className="page py-20 lg:py-28">
      <h2 className="max-w-[24ch]">Four kinds of machine, shown to the same scale</h2>
      <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {ROWS.map(({ family, machines }) => {
          const info = FAMILIES.find((f) => f.id === family)!;
          return (
            <li key={family} className="min-w-0">
              <Link href={`/machines?family=${family}`} className="group block">
                <div className="flex h-[14rem] items-end justify-center overflow-hidden border-b-2 border-ink sm:h-[23rem]">
                  {machines.map(([slug, finish]) => {
                    const photo = findMachine(slug)!.photos.find((p) => p.finish === finish)!;
                    const mm = Number(photo.size.split("×")[2].replace(/\D/g, ""));
                    // --u is the display height of one metre.
                    const height = `calc(var(--u) * ${(mm / 1000 / photo.standing).toFixed(3)})`;
                    return (
                      <Image
                        key={slug}
                        src={photo.src}
                        alt=""
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 768px) 22rem, 50vw"
                        className="-mx-2 w-auto max-w-none mix-blend-multiply soft-edge [--u:5.9rem] sm:[--u:10rem]"
                        style={{ height, marginBottom: `calc(${height} * -${(photo.floor * 0.75).toFixed(3)})` }}
                      />
                    );
                  })}
                </div>
                <h3 className="mt-5 underline-offset-4 group-hover:underline">{info.name}</h3>
                <p className="mt-2 max-w-[48ch] text-slate">{info.summary}</p>
                <p className="mt-2 font-semibold">{inFamily(family).length} machines</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
