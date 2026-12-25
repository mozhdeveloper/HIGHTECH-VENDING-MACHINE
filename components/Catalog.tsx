"use client";

import { useRouter, useSearchParams } from "next/navigation";
import MachineCard from "./MachineCard";
import { FAMILIES, MACHINES, type Payment } from "@/data/machines";

const PAYMENTS: Payment[] = ["QR code", "Card", "Cash"];

export default function Catalog() {
  const router = useRouter();
  const params = useSearchParams();
  const family = FAMILIES.find((f) => f.id === params.get("family"));
  const payment = PAYMENTS.find((p) => p === params.get("payment"));

  function set(key: "family" | "payment", value: string | null) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `/machines?${query}` : "/machines", { scroll: false });
  }

  const shown = MACHINES.filter(
    (m) => (!family || m.family === family.id) && (!payment || m.payment?.includes(payment))
  );

  return (
    <>
      <div className="mt-10 space-y-6">
        <div role="group" aria-label="Kind of machine" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={!family} onClick={() => set("family", null)}>All kinds</button>
          {FAMILIES.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={family === f} onClick={() => set("family", f.id)}>{f.name}</button>
          ))}
        </div>
        <div role="group" aria-label="Payment" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={!payment} onClick={() => set("payment", null)}>Any payment</button>
          {PAYMENTS.map((p) => (
            <button key={p} type="button" className="chip" aria-pressed={payment === p} onClick={() => set("payment", p)}>{p}</button>
          ))}
        </div>
      </div>
      <p role="status" className="mt-8 font-semibold">
        {shown.length === 1 ? "1 machine" : `${shown.length} machines`}
      </p>
      {shown.length ? (
        <ul className="mt-6 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((m) => <li key={m.slug}><MachineCard machine={m} /></li>)}
        </ul>
      ) : (
        <p className="mt-6">
          No {family?.name.toLowerCase()} are listed with {payment === "QR code" ? payment : payment?.toLowerCase()} payment.{" "}
          <button type="button" className="plain-link" onClick={() => set("payment", null)}>Show any payment</button>
        </p>
      )}
    </>
  );
}
