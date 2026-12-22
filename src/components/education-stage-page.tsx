import Link from "next/link";
import { PageIntro, VisitCTA } from "@/components/internal-page";

type EducationStagePageProps = {
  title: string;
  currentPage: string;
  description: string;
  learningDescription: string;
  experiences: string[];
};

export function EducationStagePage({
  title,
  currentPage,
  description,
  learningDescription,
  experiences,
}: EducationStagePageProps) {
  return (
    <main>
      <PageIntro
        eyebrow="Nossas etapas de ensino"
        title={title}
        description={description}
        currentPage={currentPage}
      />

      <section className="section">
        <div className="container content-layout">
          <div className="content-copy">
            <span className="eyebrow">
              Nossa proposta educacional
            </span>

            <h2>
              Aprendizagem construída com participação e propósito.
            </h2>

            <p>{learningDescription}</p>

            <p>
              Nossa proposta construtivista valoriza o
              estudante como participante de sua própria
              aprendizagem, em consonância com os princípios
              educacionais e cristãos do Instituto.
            </p>
          </div>

          <aside className="principle-panel">
            <span className="panel-label">Instituto Paulo de Tarso</span>

            <h3>Educando na Orientação do Senhor!</h3>

            <p>
              Conhecimento, valores e formação humana
              fazem parte da identidade institucional.
            </p>
          </aside>
        </div>
      </section>

      <section className="section education-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Experiências de aprendizagem
            </span>

            <h2>
              Uma formação que considera diferentes dimensões
              do desenvolvimento.
            </h2>
          </div>

          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <article className="experience-card" key={experience}>
                <span>0{index + 1}</span>
                <h3>{experience}</h3>
              </article>
            ))}
          </div>

          <div className="back-link">
            <Link href="/ensino">
              ← Conheça todas as etapas de ensino
            </Link>
          </div>
        </div>
      </section>

      <VisitCTA
        title={`Conheça nossa proposta para ${currentPage}.`}
        description="Converse com nossa equipe e saiba mais sobre essa etapa de ensino."
      />
    </main>
  );
}