import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Instituto Paulo de Tarso | Camaragibe - PE",
    template: "%s | Instituto Paulo de Tarso",
  },

  description:
    "Instituto Paulo de Tarso. Educação Infantil e Ensino Fundamental em Camaragibe - PE. Educando na Orientação do Senhor!",

  applicationName: "Instituto Paulo de Tarso",

  keywords: [
    "Instituto Paulo de Tarso",
    "Escola em Camaragibe",
    "Educação Infantil",
    "Ensino Fundamental",
    "Escola cristã",
  ],

  openGraph: {
    title: "Instituto Paulo de Tarso",
    description:
      "Educando na Orientação do Senhor!",
    locale: "pt_BR",
    type: "website",
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <SiteHeader />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}