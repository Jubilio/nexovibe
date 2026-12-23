import { clientResults, testimonials } from "@/lib/proof";
import JsonLd from "@/components/ui/JsonLd";
// Only authorised entries are rendered and included in the review schema.
export default function ProofSection() {

  const rated = testimonials.filter(t => t.rating);
  return (
    <>
    {clientResults.length > 0 && <section id="resultados" className="section container" aria-labelledby="proof-heading">
      <div className="section-heading"><div><p className="eyebrow">Resultados de clientes</p><h2 id="proof-heading">O que mudou<br /><span className="muted-heading">para quem trabalhou connosco.</span></h2></div></div>
      {clientResults.length > 0 && <div className="proof-grid">{clientResults.map(item => (
        <article key={item.client + item.result}>
          <span className="start-label">{item.sector}</span>
          <h3>{item.client}</h3>
          <dl>
            <div><dt>Desafio</dt><dd>{item.challenge}</dd></div>
            <div><dt>O que fizemos</dt><dd>{item.work}</dd></div>
            <div><dt>Resultado</dt><dd>{item.result}</dd></div>
          </dl>
          {item.href && <a className="text-link" href={item.href}>Ver entrega ↗</a>}
        </article>
      ))}</div>}
    </section>}
    <section id="testemunhos" className="container nv-voices" aria-labelledby="voices-title">
      <div className="nv-invite">
        <div>
          <p className="eyebrow">Testemunhos</p>
          <h2 id="voices-title">{testimonials.length ? "A experiência das equipas" : "Já trabalhou connosco?"}</h2>
          <p>Conte-nos o que mudou no seu projecto. Só publicamos o seu testemunho com a sua autorização.</p>
        </div>
        <a className="button button-secondary" href="mailto:nexovibecontact@gmail.com?subject=Testemunho%20NexoVibe">Partilhar experiência <span aria-hidden="true">↗</span></a>
      </div>
      {testimonials.length > 0 && <div className="nv-quotes">{testimonials.map(item => (
        <figure key={item.author + item.date} className="testimonial">
          <blockquote><p>“{item.quote}”</p></blockquote>
          <figcaption><strong>{item.author}</strong> · {item.role}{item.source && <> · <a className="text-link" href={item.source} target="_blank" rel="noopener noreferrer">Ver original ↗</a></>}</figcaption>
        </figure>
      ))}</div>}
      {testimonials.length > 0 && <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": "https://nexovibe.netlify.app/#organizacao",
        name: "NexoVibe",
        review: testimonials.map(t => ({
          "@type": "Review",
          reviewBody: t.quote,
          datePublished: t.date,
          author: { "@type": "Person", name: t.author },
          ...(t.rating ? { reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 } } : {}),
        })),
        ...(rated.length ? { aggregateRating: { "@type": "AggregateRating", ratingValue: (rated.reduce((sum, t) => sum + (t.rating ?? 0), 0) / rated.length).toFixed(1), reviewCount: rated.length, bestRating: 5 } } : {}),
      }} />}
    </section>
    </>
  );
}
