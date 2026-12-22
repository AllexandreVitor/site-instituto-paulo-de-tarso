import type { Metadata } from "next";

import {
  PageIntro,
  VisitCTA,
} from "@/components/internal-page";

export const metadata: Metadata = {
  title: "A Escola",
  description:
    "Conheça a identidade educacional do Instituto Paulo de Tarso, sua proposta construtivista e seus princípios cristãos.",
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Nossa identidade"
        title="Educação, conhecimento e valores."
        description="Conheça o Instituto Paulo de Tarso e os princípios que orientam nossa proposta educacional."
        currentPage="A escola"
      />

      <section className="section">
        <div className="container content-layout">
          <div className="content-copy">
            <span className="eyebrow">
              Quem somos
            </span>

            <h2>
              Uma proposta educacional construtivista,
              orientada por princípios cristãos.
            </h2>

            <p>
              O Instituto Paulo de Tarso tem no construtivismo
              a referência de sua proposta pedagógica e nos
              princípios cristãos uma base importante de
              sua identidade educacional.
            </p>

            <p>
              Nosso propósito é contribuir para a formação
              dos estudantes por meio do conhecimento,
              da aprendizagem e dos valores que orientam
              a instituição.
            </p>
          </div>

          <aside className="principle-panel">
            <span className="panel-label">
              Nosso compromisso
            </span>

            <h3>
              Educando na Orientação do Senhor!
            </h3>

            <p>
              Um compromisso que expressa a identidade e
              a inspiração cristã do Instituto.
            </p>
          </aside>
        </div>
      </section>

      <section className="section education-section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="eyebrow">
              Nossa identidade educacional
            </span>

            <h2>
              Princípios que orientam nossa escola.
            </h2>
          </div>

          <div className="experience-grid">
            <article className="experience-card">
              <span>01</span>
              <h3>Construtivismo</h3>
              <p>
                Uma proposta pedagógica que valoriza
                a participação ativa do estudante na
                construção do conhecimento.
              </p>
            </article>

            <article className="experience-card">
              <span>02</span>
              <h3>Princípios cristãos</h3>
              <p>
                Valores cristãos como parte da identidade
                e da orientação educacional da instituição.
              </p>
            </article>

            <article className="experience-card">
              <span>03</span>
              <h3>Formação humana</h3>
              <p>
                Uma educação que considera o conhecimento
                e a formação dos estudantes em diferentes
                dimensões.
              </p>
            </article>
          </div>
        </div>
      </section>

      <VisitCTA />
    </main>
  );
}