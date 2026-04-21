import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSnapshot } from "@/components/sections/AboutSnapshot";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSnapshot />
      <FeaturedProjects />
      <QuoteSection />
      <CtaSection />
    </>
  );
}
