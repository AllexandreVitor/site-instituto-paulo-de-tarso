import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description:
    "A página que você procura não foi encontrada. Conheça o Instituto Paulo de Tarso.",
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container not-found-content">
        <span className="eyebrow">
          Instituto Paulo de Tarso
        </span>

        <span className="not-found-code">404</span>

        <h1>
          Ops! Não encontramos essa página.
        </h1>

        <p>
          O endereço acessado pode estar incorreto ou
          a página pode ter sido removida.
          Mas ainda há muito para conhecer sobre nossa escola.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="button button-primary">
            Voltar para o início
          </Link>

          <Link href="/contato" className="stage-link">
            Falar com nossa equipe →
          </Link>
        </div>
      </div>
    </main>
  );
}