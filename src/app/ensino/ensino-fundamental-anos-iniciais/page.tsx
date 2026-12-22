import type { Metadata } from "next";

import { EducationStagePage } from "@/components/education-stage-page";

export const metadata: Metadata = {
  title: "Ensino Fundamental — Anos Iniciais",
  description:
    "Conheça a proposta dos Anos Iniciais do Ensino Fundamental no Instituto Paulo de Tarso.",
};

export default function ElementaryInitialPage() {
  return (
    <EducationStagePage
      title="Construindo conhecimentos para seguir aprendendo."
      currentPage="Ensino Fundamental — Anos Iniciais"
      description="Uma etapa de consolidação das aprendizagens fundamentais e desenvolvimento de novas habilidades."
      learningDescription="Nos Anos Iniciais, o estudante amplia seus conhecimentos e fortalece aprendizagens importantes para sua trajetória escolar. A proposta valoriza a participação, a investigação e a construção do conhecimento."
      experiences={[
        "Leitura e escrita",
        "Raciocínio e investigação",
        "Autonomia e convivência",
      ]}
    />
  );
}