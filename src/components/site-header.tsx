import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Início", href: "/" },
  { label: "A escola", href: "/a-escola" },
  { label: "Ensino", href: "/ensino" },
  { label: "Diferenciais", href: "/diferenciais" },
  { label: "Estrutura", href: "/estrutura" },
  { label: "Matrículas", href: "/matriculas" },
  { label: "Contato", href: "/contato" },
];

const whatsappUrl =
  "https://wa.me/5581973149091?text=Olá! Gostaria de conhecer o Instituto Paulo de Tarso.";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="#inicio"
          className="brand"
          aria-label="Instituto Paulo de Tarso - Página inicial"
        >
          <Image
            src="/logos/logo-ipt-vinho.webp"
            alt="Logotipo do Instituto Paulo de Tarso"
            width={68}
            height={68}
            className="brand-logo"
            priority
          />

          <span className="brand-copy">
            <strong>Instituto Paulo de Tarso</strong>
            <small>Educando na Orientação do Senhor!</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Menu principal">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="button button-primary header-cta"
        >
          Fale conosco
        </Link>

        <details className="mobile-menu">
          <summary>
            <span>Menu</span>
            <span className="menu-icon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </summary>

          <nav className="mobile-menu-panel" aria-label="Menu mobile">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              Fale conosco
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}