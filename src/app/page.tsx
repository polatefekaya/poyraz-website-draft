import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { MatchAnalyzer } from "@/components/match-analyzer";
import { Motivation } from "@/components/motivation";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Poyraz | Rising Star',
  description: 'Pro Football Player Portfolio',
};

export default function Home() {
  return (
    <main className="bg-black min-h-screen selection:bg-primary selection:text-black">
      <Header />
      <Hero />
      <Motivation />
      <Highlights />
      <MatchAnalyzer />
    </main>
  );
}
