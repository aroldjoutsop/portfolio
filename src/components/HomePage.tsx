import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomeContent from '@/components/HomeContent';
import ProjectsContent from '@/components/ProjectsContent';
import PostsContent from '@/components/PostsContent';
import AboutContent from '@/components/AboutContent';
import ContactContent from '@/components/ContactContent';
import StatsContent from '@/components/StatsContent';
import ServicesContent from '@/components/ServicesContent';
import ProcessContent from '@/components/ProcessContent';
import SkillsContent from '@/components/SkillsContent';
import ToolboxContent from '@/components/ToolboxContent';
import FaqContent from '@/components/FaqContent';
import FinalCta from '@/components/FinalCta';
import TrustBand from '@/components/TrustBand';
import TestimonialsContent from '@/components/TestimonialsContent';
import VisualsContent from '@/components/VisualsContent';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col bg-white dark:bg-neutral-950">
      <div className="relative z-10 flex-grow flex flex-col">
        <Navbar />

        {/* Hero — fills the first screen */}
        <section id="home" className="min-h-screen flex flex-col scroll-mt-20">
          <HomeContent />
        </section>

        {/* Ordered by importance for a portfolio: proof of work, offer, profile, reassurance, contact. */}
        <TrustBand />

        <section id="projects" className="scroll-mt-20">
          <ProjectsContent />
        </section>

        <StatsContent />

        <section id="services" className="scroll-mt-20">
          <Reveal>
            <ServicesContent />
          </Reveal>
        </section>

        <section id="visuals" className="scroll-mt-20">
          <VisualsContent />
        </section>

        <section id="about" className="scroll-mt-20">
          <Reveal>
            <AboutContent />
          </Reveal>
        </section>

        <section id="skills" className="scroll-mt-20">
          <SkillsContent />
        </section>

        <section id="toolbox" className="scroll-mt-20">
          <ToolboxContent />
        </section>

        <section id="process" className="scroll-mt-20">
          <ProcessContent />
        </section>

        {/* Masqué tant qu'aucune citation réelle n'est fournie */}
        <TestimonialsContent />

        <section id="faq" className="scroll-mt-20">
          <FaqContent />
        </section>

        <section id="posts" className="scroll-mt-20">
          <PostsContent />
        </section>

        {/* Appel à l'action final — pousse au contact */}
        <FinalCta />

        <section id="contact" className="scroll-mt-20">
          <Reveal>
            <ContactContent />
          </Reveal>
        </section>

        <Footer />
      </div>
    </main>
  );
}
