import type { Metadata } from "next";

import { EducationStagePage } from "@/components/education-stage-page";

export const metadata: Metadata = {
  title: "Educação Infantil",
  description:
    "Conheça a proposta da Educação Infantil do Instituto Paulo de Tarso.",
};

export default function EarlyEducationPage() {
  return (
    <EducationStagePage
      title="Descobertas que dão início a grandes aprendizagens."
      currentPage="Educação Infantil"
      description="Uma etapa dedicada às primeiras experiências escolares, à curiosidade e à construção de conhecimentos."
      learningDescription="Na Educação Infantil, a aprendizagem acontece por meio das interações, das experiências e das descobertas próprias da infância. A proposta construtivista orienta uma prática que considera a criança participante ativa de seu desenvolvimento."
      experiences={[
        "Curiosidade e descobertas",
        "Interação e convivência",
        "Desenvolvimento da expressão",
      ]}
    />
  );
}