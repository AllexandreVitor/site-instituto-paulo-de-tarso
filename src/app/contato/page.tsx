
import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/components/internal-page";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com o Instituto Paulo de Tarso, localizado em Tabatinga, Camaragibe - PE.",
};

const address =
  "Rua Arlinda Lopes dos Santos, 217, Tabatinga, Camaragibe, Pernambuco, Brasil";

// Mapa oficial do Instituto Paulo de Tarso no Google Maps
const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.979211442492!2d-34.9778772!3d-8.001080400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1bcca847e1cf%3A0x393d978aeed8bda3!2sInstituto%20Paulo%20de%20Tarso!5e0!3m2!1spt-BR!2sbr!4v1797956096680!5m2!1spt-BR!2sbr";

// Link para traçar a rota até a escola
const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `Instituto Paulo de Tarso, ${address}`
  )}`;

// Link para pesquisar a instituição no Google Maps
const googleMapsUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Instituto Paulo de Tarso, ${address}`
  )}`;

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Estamos à disposição"
        title="Será um prazer receber sua família."
        description="Entre em contato conosco, esclareça suas dúvidas e conheça melhor o Instituto Paulo de Tarso."
        currentPage="Contato"
      />

      <section className="section">
        <div className="container">
          <div className="contact-page-grid">

            {/* INFORMAÇÕES */}

            <div className="contact-details">
              <span className="eyebrow">
                Fale com nossa equipe
              </span>

              <h2>
                Estamos aqui para ajudar.
              </h2>

              <p className="contact-intro">
                Utilize nossos canais de atendimento
                para obter informações sobre a escola,
                ensino e matrículas.
              </p>

              {/* TELEFONE E WHATSAPP */}

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  W
                </span>

                <div>
                  <strong>WhatsApp e telefone</strong>

                  <a href="tel:+5581973149091">
                    (81) 97314-9091
                  </a>

                  <p>
                    Entre em contato com nossa equipe.
                  </p>
                </div>
              </div>

              {/* INSTAGRAM */}

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  @
                </span>

                <div>
                  <strong>Instagram</strong>

                  <a
                    href="https://www.instagram.com/iptcamaragibe/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @iptcamaragibe
                  </a>

                  <p>
                    Acompanhe as atividades da escola.
                  </p>
                </div>
              </div>

              {/* ENDEREÇO */}

              <div className="contact-detail-item">
                <span className="contact-detail-icon">
                  A
                </span>

                <div>
                  <strong>Endereço</strong>

                  <p>
                    Rua Arlinda Lopes dos Santos, 217
                    <br />
                    Tabatinga, Camaragibe - PE
                  </p>
                </div>
              </div>

              {/* BOTÕES DE LOCALIZAÇÃO */}

              <Link
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary contact-directions"
              >
                Como chegar até a escola
              </Link>

              <div className="contact-map-link">
                <Link
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="stage-link"
                >
                  Ver perfil do IPT no Google Maps →
                </Link>
              </div>
            </div>

            {/* MAPA OFICIAL */}

            <div className="contact-map-card">
              <div className="contact-map-heading">
                <div>
                  <span className="eyebrow">
                    Nossa localização
                  </span>

                  <h3>
                    Encontre o IPT
                  </h3>
                </div>
              </div>

              <div className="contact-map">
                <iframe
                  src={mapUrl}
                  title="Localização oficial do Instituto Paulo de Tarso no Google Maps"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <p className="contact-map-caption">
                Rua Arlinda Lopes dos Santos, 217
                — Tabatinga, Camaragibe - PE.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CHAMADA PARA MATRÍCULAS */}

      <section className="contact-bottom">
        <div className="container">
          <h2>
            Quer conhecer nossa escola?
          </h2>

          <p>
            Estamos prontos para apresentar nossa
            proposta educacional e receber sua família.
          </p>

          <Link
            href="/matriculas"
            className="button button-gold"
          >
            Tenho interesse em matrícula
          </Link>
        </div>
      </section>
    </main>
  );
}
