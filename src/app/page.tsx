import HeroSection from "@/sections/HeroSection";
import PsychologySection from "@/sections/PsychologySection";
import PortfolioSection from "@/sections/PortfolioSection";
import CaseStudySection from "@/sections/CaseStudySection";
import Interactive3DSection from "@/sections/Interactive3DSection";
import CTRAnalyzerSection from "@/sections/CTRAnalyzerSection";
import ProcessSection from "@/sections/ProcessSection";
import TestimonialSection from "@/sections/TestimonialSection";
import YouTubeFeedSection from "@/sections/YouTubeFeedSection";
import CTASection from "@/sections/CTASection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-hidden">
      <HeroSection />
      <PsychologySection />
      <PortfolioSection />
      <CaseStudySection />
      <Interactive3DSection />
      <CTRAnalyzerSection />
      <ProcessSection />
      <TestimonialSection />
      <YouTubeFeedSection />
      <CTASection />
      
      {/* Footer */}
      <footer className="w-full bg-black py-8 border-t border-dark-border text-center text-gray-500 text-sm">
         <p>© {new Date().getFullYear()} Elite Thumbnail Design. Built for click-through rates.</p>
      </footer>
    </main>
  );
}
