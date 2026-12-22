import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Image
            src="/logos/logo-ipt-branco.webp"
            alt="Instituto Paulo de Tarso"
            width={100}
            height={100}
          />

          <div>
            <h2>Instituto Paulo de Tarso</h2>
            <p>Educando na Orientação do Senhor!</p>
          </div>
        </div>

<div className="footer-column">
  <h3>Navegação</h3>

  <Link href="/">Início</Link>
  <Link href="/a-escola">A escola</Link>
  <Link href="/ensino">Ensino</Link>
  <Link href="/diferenciais">Diferenciais</Link>
  <Link href="/estrutura">Estrutura</Link>
  <Link href="/matriculas">Matrículas</Link>
  <Link href="/contato">Contato</Link>
</div>

        <div className="footer-column">
          <h3>Contato</h3>

          <a href="tel:+5581973149091">
            (81) 97314-9091
          </a>

          <a
            href="https://wa.me/5581973149091"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <a
            href="https://www.instagram.com/iptcamaragibe/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </div>

        <div className="footer-column">
          <h3>Localização</h3>

          <p>
            Rua Arlinda Lopes dos Santos, 217
            <br />
            Tabatinga, Camaragibe - PE
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Rua+Arlinda+Lopes+dos+Santos%2C+217%2C+Tabatinga%2C+Camaragibe%2C+PE"
            target="_blank"
            rel="noreferrer"
          >
            Ver localização
          </a>
        </div>
      </div>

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