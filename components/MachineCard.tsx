import Image from "next/image";
import Link from "next/link";
import type { Machine } from "@/data/machines";

export function paymentText(machine: Machine): string {
  if (machine.payment === null) return "Ask us";
  if (!machine.payment.length) return "At the main machine";
  const list = machine.payment.map((p) => (p === "QR code" ? p : p.toLowerCase())).join(", ");
  return list[0].toUpperCase() + list.slice(1);
}

export default function MachineCard({ machine }: { machine: Machine }) {
  const photo = machine.photos[0];
  return (
    <Link href={`/machines/${machine.slug}`} className="group flex h-full flex-col">
      <div className="flex h-[19rem] items-end justify-center border-b-2 border-ink">
        <Image
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 90vw"
          className="soft-edge h-auto max-h-full w-auto max-w-full"
        />
      </div>
      <h3 className="mt-4 text-lg underline-offset-4 group-hover:underline">{machine.name}</h3>
      <p className="mt-1 text-slate">{machine.code}</p>
      <p className="mt-3">{machine.capacity}</p>
      <p>Payment: {paymentText(machine).replace(/^(?!QR)./, (c) => c.toLowerCase())}</p>
      {machine.photos.length > 1 && <p>{machine.photos[0].finish} or {machine.photos[1].finish.toLowerCase()}</p>}
    </Link>
  );
}
