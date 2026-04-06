import HeroSequence from "@/components/HeroSequence";
import LandingSections from "@/components/LandingSections";

export default function Home() {
  return (
    <main className="bg-[#0f0b08] min-h-screen selection:bg-[#B07D4F] selection:text-[#0f0b08]">
      <HeroSequence />
      <LandingSections />
    </main>
  );
}
