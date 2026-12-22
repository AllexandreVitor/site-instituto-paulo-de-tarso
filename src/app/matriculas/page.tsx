import type { Metadata } from "next";

import { PageIntro } from "@/components/internal-page";
import { EnrollmentForm } from "@/components/enrollment-form";

export const metadata: Metadata = {
  title: "Matrículas",
  description:
    "Entre em contato com o Instituto Paulo de Tarso e solicite informações sobre matrículas em Camaragibe.",
};

export default function EnrollmentPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Faça parte do IPT"
        title="O próximo capítulo da aprendizagem pode começar aqui."
        description="Conheça nossa proposta educacional e entre em contato com nossa equipe para obter informações sobre matrículas."
        currentPage="Matrículas"
      />

      <section className="section">
        <div className="container enrollment-layout">

          <div className="enrollment-information">
            <span className="eyebrow">
              Instituto Paulo de Tarso
            </span>

            <h2>
              Será um prazer receber sua família.
            </h2>

            <p>
              Estamos disponíveis para apresentar nossa
              proposta educacional, esclarecer dúvidas
              e fornecer informações sobre nossas etapas
              de ensino.
            </p>

            <div className="enrollment-benefit">
              <span>01</span>

              <div>
                <strong>Atendimento próximo</strong>

                <p>
                  Nossa equipe receberá sua solicitação
                  pelo WhatsApp.
                </p>
              </div>
            </div>

            <div className="enrollment-benefit">
              <span>02</span>

              <div>
                <strong>Informações sobre ensino</strong>

                <p>
                  Conheça nossas etapas e nossa proposta
                  educacional.
                </p>
              </div>
            </div>

            <div className="enrollment-benefit">
              <span>03</span>

              <div>
                <strong>Conheça nossa escola</strong>

                <p>
                  Converse conosco sobre a possibilidade
                  de agendar uma visita.
                </p>
              </div>
            </div>

            <div className="enrollment-slogan">
              Educando na Orientação do Senhor!
            </div>
          </div>

          <div className="enrollment-form-card">
            <EnrollmentForm />
          </div>

        </div>
      </section>
    </main>
  );
}