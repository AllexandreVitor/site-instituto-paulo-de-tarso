import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

  title: {
    default: "Instituto Paulo de Tarso | Camaragibe - PE",
    template: "%s | Instituto Paulo de Tarso",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  category: "education",

  keywords: [
    "Instituto Paulo de Tarso",
    "Escola em Camaragibe",
    "Escola em Tabatinga",
    "Educação Infantil",
    "Ensino Fundamental",
    "Educação construtivista",
    "Educação com princípios cristãos",
    "Escola particular em Camaragibe",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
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
