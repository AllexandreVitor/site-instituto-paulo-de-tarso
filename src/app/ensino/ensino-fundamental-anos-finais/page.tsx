import type { Metadata } from "next";

import { EducationStagePage } from "@/components/education-stage-page";

export const metadata: Metadata = {
  title: "Ensino Fundamental — Anos Finais",
  description:
    "Conheça a proposta dos Anos Finais do Ensino Fundamental no Instituto Paulo de Tarso.",
};

export default function ElementaryFinalPage() {
  return (
    <EducationStagePage
      title="Ampliar conhecimentos e fortalecer a autonomia."
      currentPage="Ensino Fundamental — Anos Finais"
      description="Uma etapa de novas aprendizagens, aprofundamento dos conhecimentos e preparação para desafios futuros."
      learningDescription="Nos Anos Finais, os estudantes ampliam seus conhecimentos e estabelecem relações entre diferentes áreas de aprendizagem. A proposta busca valorizar a participação, o pensamento crítico e a autonomia."
      experiences={[
        "Ampliação dos conhecimentos",
        "Pensamento crítico e criatividade",
        "Autonomia e responsabilidade",
      ]}
    />
  );
}