import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { NewsSection } from "@/components/news-section";
import { Leaderboard } from "@/components/leaderboard";
import { ContactFooter } from "@/components/contact-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <NewsSection />
        <Leaderboard />
        <ContactFooter />
      </main>
    </>
  );
}
