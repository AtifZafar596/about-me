import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { AboutFaqSection } from "@/components/AboutFaqSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0c0407]">
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ExperienceSection />
        <PhilosophySection />
        <AboutFaqSection />
      </main>

      <ContactFooterSection />
    </div>
  );
}
