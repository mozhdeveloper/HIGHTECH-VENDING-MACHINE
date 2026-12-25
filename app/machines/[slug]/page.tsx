import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import MachineCard from "@/components/MachineCard";
import MachineView from "@/components/MachineView";
import { FAMILIES, MACHINES, findMachine, inFamily } from "@/data/machines";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MACHINES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const machine = findMachine((await params).slug);
  if (!machine) return {};
  return {
    title: `${machine.name} (${machine.code})`,
    description: `${machine.name}. Capacity: ${machine.capacity}. Size: ${machine.photos[0].size}.`,
    openGraph: { images: [machine.photos[0].src] },
  };
}

export default async function MachinePage({ params }: Props) {
  const machine = findMachine((await params).slug);
  if (!machine) notFound();
  const family = FAMILIES.find((f) => f.id === machine.family)!;
  const siblings = inFamily(machine.family);
  const at = siblings.indexOf(machine);
  const others = [...siblings.slice(at + 1), ...siblings.slice(0, at)].slice(0, 3);
  return (
    <>
      <div className="page py-10 lg:py-14">
        <Link href={`/machines?family=${family.id}`} className="plain-link">{family.name}</Link>
        <MachineView machine={machine} />
        <h2 className="mt-24">More {family.name.toLowerCase()}</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-14 pb-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((m) => <li key={m.slug}><MachineCard machine={m} /></li>)}
        </ul>
      </div>
      <Contact machine={`${machine.name} (${machine.code})`} />
    </>
  );
}
