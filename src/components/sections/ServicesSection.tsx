import { services } from "@/lib/data";
import Link from "next/link";
function ServicePreview({ num }: { num: string }) {
  return <svg className="nv-example" aria-hidden="true" viewBox="0 0 220 96" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {num === "01" && <g><rect x="48" y="10" width="124" height="76" rx="6"/>{[28,48,68].map(y=><g key={y} transform={"translate(62 "+y+")"}><path d="M0 0l4 4 7-8M23 0h66"/><path opacity=".3" d="M23 6h38"/></g>)}</g>}
    {num === "02" && <g><path d="M46 22L88 10l44 12 42-12v62l-42 12-44-12-42 12Z M88 10v62m44-50v62"/><path strokeDasharray="3 4" d="M62 60Q86 30 102 49T150 38"/><circle cx="62" cy="60" r="4" fill="currentColor"/><circle cx="150" cy="38" r="6" fill="currentColor"/></g>}
    {num === "03" && <g>{[21,34,28,48,42,58].map((v,i)=><rect key={i} x={46+22*i} y={82-v} width="14" height={v} fill="currentColor" opacity=".38"/>)}<path d="M49 51l26-17 18 8 27-22 20 6 28-18"/></g>}
    {num === "04" && <g><rect x="48" y="10" width="124" height="76" rx="5"/><path d="M48 26h124M58 18h2m6 0h2m6 0h2M92 44L79 56l13 12m36-24 13 12-13 12m-12-30-12 36"/></g>}
  </svg>;
}
export default function ServicesSection() {
  return (
    <section id="servicos" className="expertise-section">
      <div className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Serviços</p>
            <h2>Do terreno ao relatório</h2>
          </div>
          <p className="section-description">
            Contrate um serviço ou o ciclo completo. Cada proposta define o problema, as entregas e o acompanhamento.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s) => {
            const link = s.detail ?? s.example;
            return (
              <article className="nv-service" key={s.num}>
                <ServicePreview num={s.num} />
                <h3><Link href={link.href}>{s.title} <span aria-hidden="true">↗</span></Link></h3>
                <p>{s.desc}</p>
                <details><summary>O que inclui</summary>
                  <ul>{s.checks.map(check => <li key={check}>{check}</li>)}</ul>
                  <p>{s.tags.join(" · ")}</p>
                  <Link className="text-link" href={link.href}>{link.label} ↗</Link>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
