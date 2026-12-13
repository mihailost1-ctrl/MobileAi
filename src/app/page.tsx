import { Audience } from "@/components/audience";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { LandingProvider } from "@/components/landing-provider";
import { Process } from "@/components/process";

export default function HomePage() {
  return (
    <LandingProvider>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Audience />
        <Process />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </LandingProvider>
  );
}
