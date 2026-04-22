import { HeroSection } from "~/components/landing/hero-section";
import { HowSection } from "~/components/landing/how-section";
import { LandingFooter } from "~/components/landing/landing-footer";
import { ParentTrustSection } from "~/components/landing/parent-trust-section";
import { RepeatCtaSection } from "~/components/landing/repeat-cta-section";

export function LandingPage() {
  return (
    <>
      <main className="flex flex-col items-center">
        <HeroSection />
        <HowSection />
        <ParentTrustSection />
        <RepeatCtaSection />
      </main>
      <LandingFooter />
    </>
  );
}
