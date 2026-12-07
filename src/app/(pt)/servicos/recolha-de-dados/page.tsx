import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ContactForm from "@/components/ui/ContactForm";
import { localeAlternates } from "@/lib/locale";
import { shareMetadata } from "@/lib/share";

const title = "Prepare a recolha de dados de campo";
const description = "Desenho, revisão e testes de questionários XLSForm e configuração do KoboToolbox para equipas de campo em Moçambique.";

export const metadata: Metadata = {
  title,
  description,
  alternates: localeAlternates("/servicos/recolha-de-dados"),
  ...shareMetadata("/servicos/recolha-de-dados", title, description, "home"),
};

export default function FieldDataPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="container interior-page">
        <header className="page-heading">
          <h1>{title}</h1>
          <div className="page-intro">
            <p>Tem um estudo, uma avaliação ou uma monitoria a começar? Ajudamos a transformar as perguntas da sua equipa num formulário testado e pronto para usar no terreno.</p>
          </div>
          <div className="button-row">
            <a className="button button-primary" href="#contacto">Pedir proposta para recolha de dados</a>
          </div>
        </header>

        <section className="section" aria-labelledby="entregas">
          <h2 id="entregas">O que pode receber</h2>
          <div className="services-grid">
            <article className="service-card">
              <h3>Questionário XLSForm</h3>
              <p>Desenho ou revisão de perguntas, opções de resposta e lógica de salto. Tradução quando fizer parte do projecto.</p>
            </article>
            <article className="service-card">
              <h3>Formulário KoboToolbox</h3>
              <p>Configuração e testes com a equipa antes de lançar a recolha.</p>
            </article>
            <article className="service-card">
              <h3>Respostas prontas para análise</h3>
              <p>Validação e limpeza das respostas, de acordo com o âmbito da proposta.</p>
            </article>
          </div>
        </section>

        <section className="training-resources" aria-labelledby="revisao-questionario">
          <h2 id="revisao-questionario">Já tem um questionário?</h2>
          <p>Pode começar por uma revisão gratuita. Para desenhar, configurar ou testar o formulário com a sua equipa, peça uma proposta com as entregas e o prazo.</p>
          <div className="button-row">
            <Link className="button button-secondary" href="/#revisao">Rever o meu questionário grátis</Link>
            <Link className="text-link" href="/portfolio/xlsform-translator">Ver o estudo de caso XLSForm AI Translator ↗</Link>
          </div>
        </section>

        <section id="contacto" className="section contact-grid" aria-labelledby="pedido">
          <div>
            <h2 id="pedido">Conte-nos sobre a sua recolha</h2>
            <p>Indique o que pretende recolher, a data prevista para começar e se já tem um questionário ou ficheiro XLSForm.</p>
          </div>
          <ContactForm defaultService="Recolha de dados de campo" />
        </section>
      </main>
      <Footer />
    </>
  );
}
