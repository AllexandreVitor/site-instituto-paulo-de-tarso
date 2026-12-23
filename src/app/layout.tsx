import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig, siteUrl } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "School",
  name: "Instituto Paulo de Tarso",
  alternateName: "IPT",
  url: "https://www.institutopaulodetarso.com.br",
  logo: "https://www.institutopaulodetarso.com.br/logos/logo-ipt-vinho.webp",
  image: "https://www.institutopaulodetarso.com.br/images/hero-sala-de-aula.webp",
  description:
    "Educação Infantil e Ensino Fundamental em Tabatinga, Camaragibe-PE. Proposta construtivista fundamentada em princípios cristãos.",
  telephone: "+5581973149091",
  address: {
    "@type": "PostalAddress",
    postalCode: "54756-080",
    streetAddress: "Rua Arlinda Lopes dos Santos, 217",
    addressLocality: "Camaragibe",
    addressRegion: "PE",
    addressCountry: "BR",
  },
  sameAs: ["https://www.instagram.com/iptcamaragibe/"],
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

  title: {
    default: "Instituto Paulo de Tarso | Escola em Camaragibe - PE",
    template: "%s | Instituto Paulo de Tarso",
  },

  description:
    "Educação Infantil e Ensino Fundamental em Tabatinga, Camaragibe-PE. Proposta construtivista fundamentada em princípios cristãos.",

  applicationName: siteConfig.name,

  authors: [{ name: siteConfig.name }],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  category: "education",

  keywords: [
    "Instituto Paulo de Tarso",
    "IPT Camaragibe",
    "Escola em Camaragibe",
    "Escola em Tabatinga",
    "Escola particular em Camaragibe",
    "Educação Infantil em Camaragibe",
    "Ensino Fundamental em Camaragibe",
    "Educação construtivista",
    "Educação com princípios cristãos",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: "Instituto Paulo de Tarso | Escola em Camaragibe - PE",
    description:
      "Conheça o Instituto Paulo de Tarso. Educação Infantil e Ensino Fundamental com proposta construtivista e princípios cristãos.",
    url: "https://www.institutopaulodetarso.com.br",
  },

  twitter: {
    card: "summary_large_image",
    title: "Instituto Paulo de Tarso | Escola em Camaragibe - PE",
    description:
      "Educação Infantil e Ensino Fundamental em Camaragibe-PE, com proposta construtivista e princípios cristãos.",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>

        <SiteHeader />

        <div id="conteudo-principal" tabIndex={-1}>
          {children}
        </div>

        <SiteFooter />
      </body>
    </html>
  );
}
