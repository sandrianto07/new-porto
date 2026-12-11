import { LanguageProvider } from "@/components/providers/LanguageProvider";
import SceneBackground from "@/components/ui/SceneBackground";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectSection from "@/components/sections/ProjectSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificateSection from "@/components/sections/CertificateSection";
import ContactSection from "@/components/sections/ContactSection";
import BackToTop from "@/components/ui/BackToTop";
import AccessibilityWidget from "@/components/ui/AccessibilityWidget";
import CookieConsent from "@/components/ui/CookieConsent";

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="relative overflow-x-clip bg-[#12090c] text-[#f6ecef] antialiased">
        <SceneBackground />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ProjectSection />
          <SkillsSection />
          <ExperienceSection />
          <CertificateSection />
          <ContactSection />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
        <AccessibilityWidget />
        <CookieConsent />
        <BackToTop />
      </div>
    </LanguageProvider>
  );
}
