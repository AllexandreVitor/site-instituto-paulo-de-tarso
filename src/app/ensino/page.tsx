import type { Metadata } from "next";
import Link from "next/link";

import {
  PageIntro,
  VisitCTA,
} from "@/components/internal-page";

export const metadata: Metadata = {
  title: "Etapas de Ensino",
  description:
    "Conheça a Educação Infantil e o Ensino Fundamental do Instituto Paulo de Tarso.",
};

const stages = [
  {
    number: "01",
    title: "Educação Infantil",
    description:
      "Uma etapa de descobertas, experiências e desenvolvimento das primeiras aprendizagens.",
    href: "/ensino/educacao-infantil",
  },
  {
    number: "02",
    title: "Ensino Fundamental — Anos Iniciais",
    description:
      "Construção de conhecimentos fundamentais e desenvolvimento de novas habilidades.",
    href: "/ensino/ensino-fundamental-anos-iniciais",
  },
  {
    number: "03",
    title: "Ensino Fundamental — Anos Finais",
    description:
      "Ampliação dos conhecimentos e desenvolvimento da autonomia diante de novos desafios.",
    href: "/ensino/ensino-fundamental-anos-finais",
  },
];

export default function EducationPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Nossa proposta educacional"
        title="Cada etapa, novas descobertas e possibilidades."
        description="Conheça as etapas de ensino oferecidas pelo Instituto Paulo de Tarso."
        currentPage="Ensino"
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Nossa trajetória educacional
            </span>

            <h2>
              Uma jornada de aprendizagem.
            </h2>

            <p>
              O Instituto Paulo de Tarso atende estudantes
              da Educação Infantil ao Ensino Fundamental,
              contemplando os Anos Iniciais e os Anos Finais.
            </p>
          </div>

          <div className="stage-grid">
            {stages.map((stage) => (
              <article className="stage-card" key={stage.number}>
                <span className="stage-number">
                  {stage.number}
                </span>

                <h3>{stage.title}</h3>

                <p>{stage.description}</p>

                <Link
                  href={stage.href}
                  className="stage-link"
                >
                  Conheça essa etapa →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VisitCTA
        title="Encontre a etapa de ensino ideal para sua família."
        description="Entre em contato com nossa equipe para conhecer as opções de ensino do Instituto."
      />
    </main>
  );
}