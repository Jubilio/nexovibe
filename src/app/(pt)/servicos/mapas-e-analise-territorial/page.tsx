import type { Metadata } from "next";
import Link from "next/link";
import ServicePage from "@/components/sections/ServicePage";
import { localeAlternates } from "@/lib/locale";
import { shareMetadata } from "@/lib/share";

const title = "Mapas e análise territorial";
const description = "Cartografia, verificação de coordenadas e análise espacial em QGIS para planear e acompanhar intervenções em Moçambique.";

export const metadata: Metadata = {
  title,
  description,
  alternates: localeAlternates("/servicos/mapas-e-analise-territorial"),
  ...shareMetadata("/servicos/mapas-e-analise-territorial", title, description, "home"),
};

export default function MappingPage() {
  return (
    <ServicePage
      title={title}
      intro="Ajudamos ONGs e equipas de investigação a perceber onde decorrem as intervenções, que comunidades são abrangidas e onde persistem lacunas na cobertura."
      proposalLabel="Pedir proposta para mapas e análise territorial"
      deliverables={[
        ["Mapas de intervenção e cobertura", "Mapas temáticos para planeamento, reuniões e relatórios, com as fontes e o período de referência indicados."],
        ["Localizações verificadas", "Coordenadas revistas, com registo das fontes consultadas, das divergências e dos pontos por confirmar."],
        ["Camadas e análise espacial", "Camadas editáveis em QGIS e, conforme o projecto, análise de acesso a serviços, exposição a riscos ou vulnerabilidade."],
      ]}
      service="Mapas & análise territorial"
      contactTitle="Que território quer analisar?"
      contactIntro="Indique a área de estudo, a decisão que o mapa deve apoiar, as fontes disponíveis e o prazo de entrega."
    >
      <h2 id="exemplo">Quando duas fontes indicam locais diferentes</h2>
      <p>Uma equipa de investigação pode comparar coordenadas de campo com outras fontes, registar a decisão e assinalar os pontos ainda por confirmar. O GeoClick Capture mostra como documentar essa verificação no QGIS.</p>
      <div className="button-row">
        <Link className="text-link" href="/portfolio/geoclick-capture">Ver o estudo de caso GeoClick Capture ↗</Link>
      </div>
    </ServicePage>
  );
}
