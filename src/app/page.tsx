import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import ServicesTeaser from "@/components/ServicesTeaser";

export default function Home() {
  return (
    <main className="relative bg-brand-dark">
      <Header />
      <Hero />
      <IntroSection />
      <ServicesTeaser />

      {/* ── Placeholder for rest of page ── */}
      <section className="bg-brand-dark-2 py-24 text-center">
        <p className="label-text text-white/20">
          Works / News / Contact など下部セクションをここに追加
        </p>
      </section>
    </main>
  );
}
