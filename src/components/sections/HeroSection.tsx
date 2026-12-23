import FieldMap from "@/components/ui/FieldMap";
import HeroGlobe from "@/components/ui/HeroGlobe";

export default function HeroSection() {
  return <section className="nv-intro container" aria-labelledby="hero-title">
    <div className="nv-copy">
      <p className="eyebrow"><span className="nv-light" /> Moçambique · Dados e território</p>
      <h1 id="hero-title">O território<br/><span>em movimento.</span></h1>
      <p className="nv-lede">Criamos questionários, mapas e dashboards para ONGs e equipas de investigação em Moçambique.</p>
      <div className="nv-actions">
        <a className="button button-primary" href="#projectos">Explorar projectos <span aria-hidden="true">↗</span></a>
        <a className="button button-secondary" href="#contacto">Solicitar proposta <span aria-hidden="true">↓</span></a>
      </div>
      <a className="nv-review" href="#revisao">Rever o meu questionário grátis <span aria-hidden="true">→</span></a>
    </div>
    <HeroGlobe />
  </section>;
}

export function FieldSection() {
  return <section className="nv-field container section" aria-labelledby="field-title">
    <div>
      <h2 id="field-title">Dados de campo.<br/>Decisões claras.</h2>
      <p className="nv-lede">Seleccione uma cidade no mapa para comparar as respostas recolhidas e validadas.</p>
      <a className="button button-secondary" href="#servicos">Serviços <span aria-hidden="true">↓</span></a>
    </div>
    <FieldMap />
  </section>;
}
