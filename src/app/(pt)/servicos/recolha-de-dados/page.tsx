import type { Metadata } from "next";
import Link from "next/link";
import ServicePage from "@/components/sections/ServicePage";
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
    <ServicePage
      title={title}
      intro="Tem um estudo, uma avaliação ou uma monitoria a começar? Ajudamos a transformar as perguntas da sua equipa num formulário testado e pronto para usar no terreno."
      proposalLabel="Pedir proposta para recolha de dados"
      deliverables={[
        ["Questionário XLSForm", "Desenho ou revisão de perguntas, opções de resposta e lógica de salto. Tradução quando fizer parte do projecto."],
        ["Formulário KoboToolbox", "Configuração e testes com a equipa antes de lançar a recolha."],
        ["Respostas prontas para análise", "Validação e limpeza das respostas, de acordo com o âmbito da proposta."],
      ]}
      service="Recolha de dados de campo"
      contactTitle="Conte-nos sobre a sua recolha"
      contactIntro="Indique o que pretende recolher, a data prevista para começar e se já tem um questionário ou ficheiro XLSForm."
    >
      <h2 id="exemplo">Já tem um questionário?</h2>
      <p>Pode começar por uma revisão gratuita. Para desenhar, configurar ou testar o formulário com a sua equipa, peça uma proposta com as entregas e o prazo.</p>
      <div className="button-row">
        <Link className="button button-secondary" href="/#revisao">Rever o meu questionário grátis</Link>
        <Link className="text-link" href="/portfolio/xlsform-translator">Ver o estudo de caso XLSForm AI Translator ↗</Link>
      </div>
    </ServicePage>
  );
}
