// Two low-commitment ways to start before a full proposal. The fixed-price pilot sits on the
// only mint band of the home page so it stands out; the free XLSForm review follows as a slim row.
export default function StartSection() {
  return (
    <section id="comecar" className="section container" aria-labelledby="start-heading">
      <div className="section-heading">
        <div>
          <h2 id="start-heading">Como começar</h2>
        </div>
      </div>
      <article className="pilot-band" aria-labelledby="pilot-heading">
        <div className="pilot-copy">
          <span className="start-label">Piloto · Preço fechado</span>
          <h3 id="pilot-heading">Comece com um piloto de preço fechado.</h3>
          <p>O preço e as entregas ficam acordados antes de começar.</p>
          <a className="button button-primary pilot-button" data-offer="pilot" href="#contacto">Pedir o piloto ↗</a>
        </div>
        <div className="pilot-includes">
          <p className="pilot-includes-title">O que inclui</p>
          <ul>
            <li>Um questionário KoboToolbox testado</li>
            <li>A recolha validada</li>
            <li>Um mapa ou dashboard com os primeiros indicadores</li>
          </ul>
          <p className="start-guarantee">Se o questionário não passar nos testes acordados, corrigimos sem custo adicional.</p>
        </div>
      </article>
      <article id="revisao" className="review-row">
        <div>
          <span className="start-label">Grátis · Sem compromisso</span>
          <h3>Vai para o terreno em breve?</h3>
          <p>Envie o seu XLSForm. Em 48 horas devolvemos uma lista de erros de lógica, saltos e tradução.</p>
          <p className="form-note">Tratamos o ficheiro como confidencial. Não envie dados de inquiridos.</p>
        </div>
        <a className="button button-secondary" data-offer="review" href="#contacto">Rever o meu questionário ↗</a>
      </article>
    </section>
  );
}
