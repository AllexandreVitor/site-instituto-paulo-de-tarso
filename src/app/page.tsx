import Image from "next/image";
import Link from "next/link";

const whatsappUrl =
  "https://wa.me/5581973149091?text=Olá! Gostaria de conhecer o Instituto Paulo de Tarso.";

const stages = [
  {
    number: "01",
    title: "Educação Infantil",
    description:
      "Descobertas, experiências e primeiras aprendizagens em uma etapa essencial do desenvolvimento.",
    href: "/ensino/educacao-infantil",
  },
  {
    number: "02",
    title: "Ensino Fundamental — Anos Iniciais",
    description:
      "Construção e fortalecimento dos conhecimentos, da leitura, da escrita e do raciocínio.",
    href: "/ensino/ensino-fundamental-anos-iniciais",
  },
  {
    number: "03",
    title: "Ensino Fundamental — Anos Finais",
    description:
      "Ampliação dos conhecimentos, desenvolvimento da autonomia e preparação para novos desafios.",
    href: "/ensino/ensino-fundamental-anos-finais",
  },
];

const differentials = [
  {
    symbol: "01",
    title: "Robótica educacional",
    description:
      "Tecnologia, criatividade e resolução de desafios por meio de experiências práticas.",
  },
  {
    symbol: "02",
    title: "Rádio escolar",
    description:
      "Um espaço para comunicação, expressão e participação dos estudantes.",
  },
  {
    symbol: "03",
    title: "Quadra coberta",
    description:
      "Um ambiente para atividades físicas, convivência e experiências esportivas.",
  },
];

export default function Home() {
  return (
    <main>
      {/* BANNER PRINCIPAL */}

      <section className="hero" id="inicio">
        <Image
          src="/images/hero-sala-de-aula.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          fetchPriority="high"
          className="hero-background"
        />

        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" />
              Educação em Camaragibe
            </p>

            <h1>
              Aprender com
              <em> propósito.</em>
              <br />
              Crescer com valores.
              <br />
              Construir o futuro.
            </h1>

            <p className="hero-description">
              Uma proposta educacional <strong>construtivista</strong>,
              orientada por <strong>princípios cristãos</strong> e dedicada à
              formação de cada estudante.
            </p>

            <div className="hero-actions">
              <Link href="#ensino" className="button button-gold">
                Conheça nossas etapas
              </Link>

              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="button hero-secondary"
              >
                Agende uma visita
              </Link>
            </div>

            <div className="hero-highlights">
              <span>Proposta construtivista</span>
              <span>Princípios cristãos</span>
              <span>Robótica e rádio escolar</span>
            </div>

            <p className="hero-slogan">Educando na Orientação do Senhor!</p>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO DA ESCOLA */}

      <section className="section" id="a-escola">
        <div className="container about-grid">
          <div className="about-text">
            <span className="eyebrow">Nossa identidade</span>

            <h2>Educação que valoriza o conhecimento e a formação humana.</h2>

            <p>
              O Instituto Paulo de Tarso tem como referência uma proposta
              construtivista, fundamentada também em princípios cristãos.
            </p>

            <p>
              Acreditamos na importância da aprendizagem, da participação e dos
              valores que acompanham o estudante dentro e fora da escola.
            </p>
          </div>

          <div className="about-card">
            <h3>Mais do que ensinar, formar.</h3>

            <p>
              Nossa identidade reúne educação, conhecimento e princípios
              cristãos, tendo como inspiração nosso compromisso:
            </p>

            <p className="about-highlight">
              “Educando na Orientação do Senhor!”
            </p>
          </div>
        </div>
      </section>

      {/* ETAPAS DE ENSINO */}

      <section className="section education-section" id="ensino">
        <div className="container">
          <div className="section-heading section-heading-center">
            <span className="eyebrow">Nossa educação</span>

            <h2>Uma jornada de aprendizagem em cada etapa.</h2>

            <p>
              Conheça as etapas de ensino oferecidas pelo Instituto Paulo de
              Tarso.
            </p>
          </div>

          <div className="stage-grid">
            {stages.map((stage) => (
              <article className="stage-card" key={stage.number}>
                <span className="stage-number">{stage.number}</span>

                <h3>{stage.title}</h3>

                <p>{stage.description}</p>

                <Link href={stage.href} className="stage-link">
                  Conheça essa etapa →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}

      <section className="section" id="diferenciais">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Nossos diferenciais</span>

            <h2>Experiências que ampliam as possibilidades de aprender.</h2>

            <p>
              Além das etapas de ensino, o IPT conta com iniciativas e espaços
              que enriquecem a experiência escolar.
            </p>
          </div>

          <div className="feature-grid">
            {differentials.map((item) => (
              <article className="feature-card" key={item.symbol}>
                <span className="feature-symbol">{item.symbol}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="back-link">
            <Link href="/diferenciais">
              Conheça todos os nossos diferenciais →
            </Link>
          </div>
        </div>
      </section>

      {/* ESTRUTURA E VISITA */}

      <section className="structure-section" id="estrutura">
        <div className="container">
          <div className="structure-panel">
            <div>
              <h2>Venha conhecer o Instituto Paulo de Tarso.</h2>

              <p>
                Quer conhecer nossa proposta educacional e saber mais sobre
                nossa estrutura? Entre em contato e agende uma visita.
              </p>
            </div>

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-gold"
            >
              Agende uma visita
            </Link>

            <Link href="/estrutura" className="button hero-secondary">
              Conheça nossa estrutura
            </Link>
          </div>
        </div>
      </section>

      {/* CONTATO */}

      <section className="section" id="contato">
        <div className="container contact-grid">
          <div className="contact-information">
            <span className="eyebrow">Entre em contato</span>

            <h2>Será um prazer receber sua família.</h2>

            <p>
              Estamos à disposição para conversar, esclarecer dúvidas e
              apresentar nossa escola.
            </p>

            <div className="contact-item">
              <strong>Telefone e WhatsApp</strong>

              <a href="tel:+5581973149091">(81) 97314-9091</a>
            </div>

            <div className="contact-item">
              <strong>Endereço</strong>

              <p>
                Rua Arlinda Lopes dos Santos, 217
                <br />
                Tabatinga, Camaragibe - PE
              </p>
            </div>

            <div className="contact-item">
              <strong>Instagram</strong>

              <a
                href="https://www.instagram.com/iptcamaragibe/"
                target="_blank"
                rel="noreferrer"
              >
                @iptcamaragibe
              </a>
            </div>
          </div>

          <div className="contact-panel">
            <h3>Conheça nossa escola!</h3>

            <p>
              Entre em contato pelo WhatsApp para obter informações sobre
              matrículas, etapas de ensino e agendamento de visitas.
            </p>

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              Conversar pelo WhatsApp
            </Link>

            <Link href="/matriculas" className="button button-gold">
              Solicitar informações sobre matrícula
            </Link>

            <p>
              Você também pode consultar nossa localização e planejar sua
              visita.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+Arlinda+Lopes+dos+Santos%2C+217%2C+Tabatinga%2C+Camaragibe%2C+PE"
              target="_blank"
              rel="noreferrer"
              className="stage-link"
            >
              Ver localização no Google Maps →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
