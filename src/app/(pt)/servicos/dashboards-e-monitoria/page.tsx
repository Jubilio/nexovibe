import type { Metadata } from "next";
import Link from "next/link";
import ServicePage from "@/components/sections/ServicePage";
import { localeAlternates } from "@/lib/locale";
import { shareMetadata } from "@/lib/share";

const title = "Dashboards e relatórios de monitoria";
const description = "Definição de indicadores, dashboards em Power BI ou R e relatórios para equipas de monitoria, gestores e financiadores.";

export const metadata: Metadata = {
  title,
  description,
  alternates: localeAlternates("/servicos/dashboards-e-monitoria"),
  ...shareMetadata("/servicos/dashboards-e-monitoria", title, description, "home"),
};

export default function MonitoringPage() {
  return (
    <ServicePage
      title={title}
      intro="Ajudamos equipas de monitoria e avaliação a transformar dados dispersos em indicadores que podem acompanhar, explicar e actualizar a cada ciclo de reporte."
      proposalLabel="Pedir proposta para dashboards e relatórios"
      deliverables={[
        ["Indicadores documentados", "Definições ligadas ao quadro lógico, com fontes, regras de cálculo, desagregações e frequência de actualização."],
        ["Dashboard de acompanhamento", "Painel em Power BI ou R com resultados por período e, quando os dados o permitem, por distrito ou grupo-alvo."],
        ["Relatórios reproduzíveis", "Tabelas e gráficos para reuniões ou relatórios a financiadores, com instruções para validar e actualizar os resultados."],
      ]}
      service="Dashboards & relatórios de monitoria"
      contactTitle="O que precisa de acompanhar?"
      contactIntro="Indique os indicadores prioritários, onde estão os dados, quem vai usar os resultados e quando precisa da primeira entrega."
    >
      <h2 id="exemplo">Do registo de actividades ao relatório mensal</h2>
      <p>Uma ONG pode acompanhar os agregados familiares apoiados por distrito, comparar os resultados com as metas e identificar os registos em falta antes de enviar o relatório ao financiador. Um piloto permite testar esse fluxo com os primeiros indicadores do programa.</p>
      <div className="button-row">
        <Link className="text-link" href="/#comecar">Ver o piloto de preço fechado ↗</Link>
      </div>
    </ServicePage>
  );
}
