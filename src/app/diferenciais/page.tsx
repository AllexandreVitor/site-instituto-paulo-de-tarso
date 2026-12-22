import type { Metadata } from "next";
import Link from "next/link";

import {
  PageIntro,
  VisitCTA,
} from "@/components/internal-page";

export const metadata: Metadata = {
  title: "Nossos Diferenciais",
  description:
    "Conheça os diferenciais do Instituto Paulo de Tarso: robótica, rádio escolar e proposta educacional.",
};

const differentials = [
  {
    number: "01",
    title: "Robótica educacional",
    category: "Tecnologia e aprendizagem",
    description:
      "A robótica aproxima os estudantes da tecnologia e proporciona experiências relacionadas à criatividade, à experimentação e à resolução de problemas.",
    highlight: "Tecnologia, criatividade e descobertas.",
  },
  {
    number: "02",
    title: "Rádio escolar",
    category: "Comunicação e expressão",
    description:
      "A rádio escolar representa um espaço de comunicação e expressão, permitindo apresentar aos estudantes novas experiências no ambiente educacional.",
    highlight: "Comunicação, participação e expressão.",
  },
  {
    number: "03",
    title: "Quadra coberta",
    category: "Esporte e convivência",
    description:
      "A quadra coberta integra a estrutura do Instituto e representa um espaço dedicado às possibilidades de atividades físicas e convivência.",
    highlight: "Movimento, esporte e interação.",
  },
];

export default function DifferentialsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="O que nos diferencia"
        title="Aprender também é experimentar, criar e descobrir."
        description="Conheça algumas das iniciativas e características que fazem parte da proposta educacional do Instituto Paulo de Tarso."
        currentPage="Diferenciais"
      />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Nossos diferenciais
            </span>

            <h2>
              Experiências que ampliam a aprendizagem.
            </h2>

            <p>
              Além das atividades pedagógicas, o IPT conta
              com iniciativas e espaços que enriquecem
              a experiência escolar.
            </p>
          </div>

          <div className="differential-grid">
            {differentials.map((item) => (
              <article
                className="differential-card"
                key={item.number}
              >
                <div className="differential-card-top">
                  <span>{item.number}</span>
                  <small>{item.category}</small>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="differential-highlight">
                  {item.highlight}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section education-section">
        <div className="container content-layout">
          <div className="content-copy">
            <span className="eyebrow">
              Nossa identidade
            </span>

            <h2>
              Conhecimento e valores caminham juntos.
            </h2>

            <p>
              O Instituto Paulo de Tarso possui uma proposta
              pedagógica construtivista e princípios cristãos
              que orientam sua identidade educacional.
            </p>

            <p>
              Nosso propósito é contribuir para uma educação
              que valorize a aprendizagem e a formação humana.
            </p>

            <Link
              href="/a-escola"
              className="stage-link"
            >
              Conheça nossa escola →
            </Link>
          </div>

          <aside className="principle-panel">
            <span className="panel-label">
              Nosso compromisso
            </span>

            <h3>
              Educando na Orientação do Senhor!
            </h3>

            <p>
              Nossa identidade é orientada por princípios
              cristãos e pelo compromisso com a educação.
            </p>
          </aside>
        </div>
      </section>

      <VisitCTA
        title="Conheça de perto os diferenciais do IPT."
        description="Entre em contato e agende uma visita para conhecer nossa escola."
      />
    </main>
  );
}