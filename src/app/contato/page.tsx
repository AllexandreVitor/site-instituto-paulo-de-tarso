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

const mapUrl = `https://maps.google.com/maps?width=100%25&height=450&hl=pt-BR&q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;

const placeId = "ChIJz-FHqMwbqwcRo73Y7oqXPTk";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Instituto+Paulo+de+Tarso&destination_place_id=${placeId}`;
const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=Instituto+Paulo+de+Tarso&query_place_id=${placeId}`;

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
              <span className="eyebrow">Fale com nossa equipe</span>

              <h2>Estamos aqui para ajudar.</h2>

              <p className="contact-intro">
                Utilize nossos canais de atendimento para obter informações
                sobre a escola, ensino e matrículas.
              </p>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">W</span>

                <div>
                  <strong>WhatsApp e telefone</strong>

                  <a href="tel:+5581973149091">(81) 97314-9091</a>

                  <p>Entre em contato com nossa equipe.</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">@</span>

                <div>
                  <strong>Instagram</strong>

                  <a
                    href="https://www.instagram.com/iptcamaragibe/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @iptcamaragibe
                  </a>

                  <p>Acompanhe as atividades da escola.</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <span className="contact-detail-icon">A</span>

                <div>
                  <strong>Endereço</strong>

                  <p>
                    Rua Arlinda Lopes dos Santos, 217
                    <br />
                    Tabatinga, Camaragibe - PE
                  </p>
                </div>
              </div>

              <Link
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary contact-directions"
              >
                Como chegar até a escola
              </Link>
              
              <Link
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="stage-link"
              >
                Ver perfil do IPT no Google Maps →
              </Link>
            </div>

            {/* MAPA */}

            <div className="contact-map-card">
              <div className="contact-map-heading">
                <div>
                  <span className="eyebrow">Nossa localização</span>

                  <h3>Encontre o IPT</h3>
                </div>
              </div>

              <div className="contact-map">
                <iframe
                  src={mapUrl}
                  title="Localização do Instituto Paulo de Tarso no Google Maps"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <p className="contact-map-caption">
                Rua Arlinda Lopes dos Santos, 217 — Tabatinga, Camaragibe - PE.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="container">
          <h2>Quer conhecer nossa escola?</h2>

          <p>
            Estamos prontos para apresentar nossa proposta educacional e receber
            sua família.
          </p>

          <Link href="/matriculas" className="button button-gold">
            Tenho interesse em matrícula
          </Link>
        </div>
      </section>
    </main>
  );
}
