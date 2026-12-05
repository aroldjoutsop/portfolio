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
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col bg-white dark:bg-neutral-950">
      <div className="relative z-10 flex-grow flex flex-col">
        <Navbar />

        {/* Hero — fills the first screen */}
        <section id="home" className="min-h-screen flex flex-col scroll-mt-20">
          <HomeContent />
        </section>

        {/* Preuve sociale — organisations réelles du parcours */}
        <TrustBand />

        <section id="about" className="scroll-mt-20">
          <Reveal>
            <AboutContent />
          </Reveal>
        </section>

        {/* Process — rassure sur la façon de travailler */}
        <section id="process" className="scroll-mt-20">
          <ProcessContent />
        </section>

        <section id="skills" className="scroll-mt-20">
          <SkillsContent />
        </section>

        <section id="toolbox" className="scroll-mt-20">
          <ToolboxContent />
        </section>

        {/* Chiffres clés + outils de travail */}
        <StatsContent />

        {/* Services — offre freelance claire */}
        <section id="services" className="scroll-mt-20">
          <Reveal>
            <ServicesContent />
          </Reveal>
        </section>

        {/* Témoignages — preuve sociale qualitative (masqué si aucune citation réelle) */}
        <TestimonialsContent />

        <section id="projects" className="scroll-mt-20">
          <ProjectsContent />
        </section>

        <section id="posts" className="scroll-mt-20">
          <PostsContent />
        </section>

        {/* FAQ — lève les objections avant le contact */}
        <section id="faq" className="scroll-mt-20">
          <FaqContent />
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
