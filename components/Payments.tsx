import Link from "next/link";
import { MACHINES, type Payment } from "@/data/machines";

const WAYS: { id: Payment; title: string; text: string }[] = [
  { id: "QR code", title: "QR code", text: "Customers scan the screen and pay in a wallet app such as WeChat Pay or Alipay." },
  { id: "Card", title: "Card and phone", text: "Tap, insert or swipe. The card reader also takes Apple Pay and Google Pay." },
  { id: "Cash", title: "Notes and coins", text: "A bill acceptor and coin changer, built into the machines with a control panel." },
];

export default function Payments() {
  return (
    <section id="payment" className="bg-cobalt text-white">
      <div className="page grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr] lg:py-28">
        <div>
          <h2>Let people pay the way they already do</h2>
          <p className="mt-5 max-w-[42ch] text-white/90">
            Which wallets and cards work depends on your country and payment provider. Tell us where
            the machine will stand and we will confirm the options.
          </p>
        </div>
        <ul className="divide-y divide-white/35 border-y border-white/35">
          {WAYS.map((w) => (
            <li key={w.id} className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[1fr_1.4fr]">
              <h3>{w.title}</h3>
              <div>
                <p>{w.text}</p>
                <Link href={`/machines?payment=${encodeURIComponent(w.id)}`} className="plain-link mt-3 inline-block decoration-amber">
                  See the {MACHINES.filter((m) => m.payment?.includes(w.id)).length} machines that take it
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
