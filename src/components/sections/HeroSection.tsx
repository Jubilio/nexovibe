import FieldMap from "@/components/ui/FieldMap";
export default function HeroSection() {
  return <section className="nv-intro container" aria-labelledby="hero-title">
    <div className="nv-copy">
      <p className="eyebrow"><span className="nv-light" /> Moçambique · Dados e território</p>
      <h1 id="hero-title">Dados de campo.<br/><span>Decisões claras.</span></h1>
      <p className="nv-lede">Criamos questionários, mapas e dashboards para ONGs e equipas de investigação em Moçambique.</p>
      <div className="nv-actions">
        <a className="button button-primary" href="#contacto">Solicitar proposta <span aria-hidden="true">↗</span></a>
        <a className="button button-secondary" href="#projectos">Ver projectos <span aria-hidden="true">↓</span></a>
      </div>
      <a className="nv-review" href="#revisao">Rever o meu questionário grátis <span aria-hidden="true">→</span></a>
    </div>
    <FieldMap/>
  </section>;
}
