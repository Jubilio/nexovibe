import type { ReactNode } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ContactForm from "@/components/ui/ContactForm";

type ServicePageProps = {
  title: string;
  intro: string;
  proposalLabel: string;
  deliverables: ReadonlyArray<readonly [title: string, description: string]>;
  service: string;
  contactTitle: string;
  contactIntro: string;
  children: ReactNode;
};

export default function ServicePage({
  title, intro, proposalLabel, deliverables, service, contactTitle, contactIntro, children,
}: ServicePageProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="container interior-page">
        <header className="page-heading">
          <h1>{title}</h1>
          <div className="page-intro">
            <p>{intro}</p>
          </div>
          <div className="button-row">
            <a className="button button-primary" href="#contacto">{proposalLabel}</a>
          </div>
        </header>

        <section className="section" aria-labelledby="entregas">
          <h2 id="entregas">O que pode receber</h2>
          <div className="services-grid">
            {deliverables.map(([name, description]) => (
              <article key={name} className="service-card">
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="training-resources" aria-labelledby="exemplo">
          {children}
        </section>

        <section id="contacto" className="section contact-grid" aria-labelledby="pedido">
          <div>
            <h2 id="pedido">{contactTitle}</h2>
            <p>{contactIntro}</p>
          </div>
          <ContactForm defaultService={service} />
        </section>
      </main>
      <Footer />
    </>
  );
}
