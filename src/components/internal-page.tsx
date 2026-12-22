import Link from "next/link";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
};

const whatsappUrl =
  "https://wa.me/5581973149091?text=Olá! Gostaria de conhecer o Instituto Paulo de Tarso.";

export function PageIntro({
  eyebrow,
  title,
  description,
  currentPage,
}: PageIntroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <nav className="breadcrumbs" aria-label="Navegação estrutural">
          <Link href="/">Início</Link>
          <span>/</span>
          <span aria-current="page">{currentPage}</span>
        </nav>

        <span className="eyebrow eyebrow-light">
          <span className="eyebrow-dot" />
          {eyebrow}
        </span>

        <h1>{title}</h1>

        <p>{description}</p>
      </div>
    </section>
  );
}

type VisitCTAProps = {
  title?: string;
  description?: string;
};

export function VisitCTA({
  title = "Venha conhecer o Instituto Paulo de Tarso.",
  description = "Entre em contato conosco e conheça nossa proposta educacional.",
}: VisitCTAProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="visit-cta">
          <div>
            <span className="eyebrow eyebrow-light">
              Estamos esperando por você
            </span>

            <h2>{title}</h2>

            <p>{description}</p>
          </div>

          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-gold"
          >
            Agende uma visita
          </Link>
        </div>
      </div>
    </section>
  );
}