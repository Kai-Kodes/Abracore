import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PhilosophyBanner } from './components/PhilosophyBanner';
import { VerticalsSection } from './components/VerticalsSection';
import { FacilityBlueprint } from './components/FacilityBlueprint';
import { IndustriesSection } from './components/IndustriesSection';
import { ApproachSection } from './components/ApproachSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { WhyAndVisionSection } from './components/WhyAndVisionSection';
import { SolutionConfigurator } from './components/SolutionConfigurator';
import { ContactAndFooter } from './components/ContactAndFooter';
import type { InquiryPrefill, InquiryType } from './data/abracoreContent';
import { prefersReducedMotion } from './utils/motion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const handlePrefillInquiry = useCallback(
    (inquiryType: InquiryType, message: string) => {
      setInquiryPrefill({
        inquiryType,
        message,
        nonce: Date.now(),
      });
      handleNavigate('#contact');
    },
    [handleNavigate],
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#181A1F]">
      <Navbar onNavigate={handleNavigate} />
      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <PhilosophyBanner />
        <VerticalsSection onNavigate={handleNavigate} />
        <FacilityBlueprint onSelectZoneForInquiry={handlePrefillInquiry} />
        <IndustriesSection />
        <ApproachSection />
        <PartnershipsSection />
        <WhyAndVisionSection />
        <SolutionConfigurator onApplyBlueprint={handlePrefillInquiry} />
        <ContactAndFooter onNavigate={handleNavigate} prefill={inquiryPrefill} />
      </main>
    </div>
  );
}

export default App;
