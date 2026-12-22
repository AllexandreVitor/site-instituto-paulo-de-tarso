import type { Metadata } from "next";

import {
  PageIntro,
  VisitCTA,
} from "@/components/internal-page";

export const metadata: Metadata = {
  title: "Nossa Estrutura",
  description:
    "Conheça a estrutura do Instituto Paulo de Tarso, em Camaragibe, Pernambuco.",
};

export default function StructurePage() {
  return (
    <main>
      <PageIntro
        eyebrow="Conheça nossa escola"
        title="Um ambiente para aprender, compartilhar e crescer."
        description="Conheça um pouco da estrutura do Instituto Paulo de Tarso."
        currentPage="Estrutura"
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Nossa estrutura
            </span>

            <h2>
              Espaços que fazem parte da experiência escolar.
            </h2>

            <p>
              Conhecer os ambientes da escola também é
              uma parte importante na escolha da instituição.
              Por isso, queremos apresentar um pouco da
              estrutura do Instituto Paulo de Tarso.
            </p>
          </div>

          <article className="structure-feature">
            <div className="structure-feature-number">
              01
            </div>

            <div className="structure-feature-content">
              <span className="eyebrow">
                Esporte e convivência
              </span>

              <h3>Quadra coberta</h3>

              <p>
                A quadra coberta faz parte da estrutura
                do Instituto Paulo de Tarso, oferecendo
                um espaço para atividades físicas,
                esportivas e experiências de convivência.
              </p>
            </div>

            <div
              className="structure-visual"
              aria-label="Representação ilustrativa de uma quadra escolar"
              role="img"
            >
              <div className="court">
                <div className="court-center">
                  <span />
                </div>

                <div className="court-area court-area-left" />
                <div className="court-area court-area-right" />
              </div>
              
              <span className="structure-visual-caption">
                Espaço esportivo
              </span>
            </div>
          </article>
        </div>
      </section>

      <section className="section education-section">
        <div className="container content-layout">
          <div className="content-copy">
            <span className="eyebrow">
              Uma visita especial
            </span>

            <h2>
              Conheça pessoalmente cada ambiente.
            </h2>

            <p>
              Fotografias ajudam a apresentar uma escola,
              mas conhecer seus espaços pessoalmente
              proporciona uma experiência ainda mais completa.
            </p>

            <p>
              Entre em contato com nossa equipe para
              conhecer o Instituto Paulo de Tarso.
            </p>
          </div>

          <aside className="principle-panel">
            <span className="panel-label">
              Instituto Paulo de Tarso
            </span>

            <h3>
              Será um prazer receber sua família!
            </h3>

            <p>
              Venha conhecer nossa proposta educacional
              e nossa estrutura.
            </p>
          </aside>
        </div>
      </section>

      <VisitCTA
        title="Venha conhecer nossa escola."
        description="Agende uma visita e conheça pessoalmente os ambientes do Instituto Paulo de Tarso."
      />
    </main>
  );
}