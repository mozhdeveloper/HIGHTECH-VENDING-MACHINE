import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import LineUp from "@/components/LineUp";
import Payments from "@/components/Payments";
import Software from "@/components/Software";
import YourBrand from "@/components/YourBrand";

export default function Home() {
  return (
    <>
      <Hero />
      <LineUp />
      <Payments />
      <YourBrand />
      <Software />
      <Contact />
    </>
  );
}
