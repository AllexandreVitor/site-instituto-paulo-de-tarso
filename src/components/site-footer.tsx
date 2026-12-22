import Image from "next/image";
import Link from "next/link";

const whatsappMessage =
  "Olá! Gostaria de conhecer o Instituto Paulo de Tarso.";

const whatsappUrl =
  `https://wa.me/5581973149091?text=${encodeURIComponent(whatsappMessage)}`;

const instagramUrl =
  "https://www.instagram.com/iptcamaragibe/";

const address =
  "Rua Arlinda Lopes dos Santos, 217, Tabatinga, Camaragibe, PE";

const mapsUrl =
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Instituto Paulo de Tarso, ${address}`
  )}`;

export function SiteFooter() {
  return (
    <footer className="site-footer">

      <div className="container footer-main">

        {/* IDENTIDADE INSTITUCIONAL */}

        <div className="footer-brand">
          <Image
            src="/logos/logo-ipt-branco.webp"
            alt=""
            width={100}
            height={100}
          />

          <div>
            <h2>Instituto Paulo de Tarso</h2>
            <p>Educando na Orientação do Senhor!</p>
          </div>
        </div>

        {/* NAVEGAÇÃO */}

        <nav
          className="footer-column"
          aria-label="Navegação do rodapé"
        >
          <h3>Navegação</h3>

          <Link href="/">Início</Link>
          <Link href="/a-escola">A escola</Link>
          <Link href="/ensino">Ensino</Link>
          <Link href="/diferenciais">Diferenciais</Link>
          <Link href="/estrutura">Estrutura</Link>
          <Link href="/matriculas">Matrículas</Link>
          <Link href="/contato">Contato</Link>
        </nav>

        {/* CONTATO */}

        <div className="footer-column">
          <h3>Contato</h3>

          <a href="tel:+5581973149091">
            (81) 97314-9091
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>

        {/* LOCALIZAÇÃO */}

        <div className="footer-column">
          <h3>Localização</h3>

          <address className="footer-address">
            Rua Arlinda Lopes dos Santos, 217
            <br />
            Tabatinga, Camaragibe - PE
          </address>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver localização
          </a>
        </div>

      </div>

      {/* DIREITOS AUTORAIS */}

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Instituto Paulo de Tarso.
            Todos os direitos reservados.
          </p>
        </div>
      </div>

    </footer>
  );
}
