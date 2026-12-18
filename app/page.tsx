import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white dark:bg-zinc-950">
        <Hero />
        <Features />
      </main>
    </>
  );
}
