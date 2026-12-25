import type { Metadata } from "next";
import { Suspense } from "react";
import Catalog from "@/components/Catalog";
import MachineCard from "@/components/MachineCard";
import { MACHINES } from "@/data/machines";

export const metadata: Metadata = {
  title: "All machines",
  description: "Compare snack and drink machines, smart cabinets, freezers, lockers and attractions by kind and payment.",
};

export default function MachinesPage() {
  return (
    <div className="page py-14 lg:py-20">
      <h1>All machines</h1>
      {/* The fallback puts the full list in the page's HTML, for search engines and before scripts load. */}
      <Suspense
        fallback={
          <ul className="mt-6 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {MACHINES.map((m) => <li key={m.slug}><MachineCard machine={m} /></li>)}
          </ul>
        }
      >
        <Catalog />
      </Suspense>
    </div>
  );
}
