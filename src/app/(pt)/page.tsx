import { shareMetadata } from "@/lib/share";
import { localeAlternates } from "@/lib/locale";
import type { Metadata } from "next";
export const metadata: Metadata = {
  ...shareMetadata("/", "NexoVibe — Dados, GIS & Software", "Recolha de dados de campo, mapas e dashboards de monitoria para ONGs, agências e equipas de investigação em Moçambique.", "home"), alternates: localeAlternates("/" ) };
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import HeroSection, { FieldSection } from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import StartSection from "@/components/sections/StartSection";
import ProcessSection from "@/components/sections/ProcessSection";
import DeliverablesSection from "@/components/sections/DeliverablesSection";
import CommunitySection from "@/components/sections/CommunitySection";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import ProofSection from "@/components/sections/ProofSection";
import Link from "next/link";
export default function HomePage() {
  return (
    <>
      <Navbar active="/" />
      <main id="main-content" className="nv-home">
        <HeroSection />
        <div className="nv-facts container">
          <Link href="/formacao"><strong>2</strong> Plugins QGIS próprios</Link>
          <a href="#revisao"><strong>48 h</strong> Revisão gratuita de XLSForm</a>
          <a href="#contacto"><strong>1</strong> Dia útil para responder</a>
        </div>
        <FieldSection />
        <ServicesSection />
        <ProjectsSection />
        <ProofSection />
        <ProcessSection />
        <div className="nv-more container">
          <details id="entregaveis"><summary>O que recebe</summary><DeliverablesSection /></details>
          <details><summary>Formação e ferramentas QGIS</summary><CommunitySection /></details>
        </div>
        <StartSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
