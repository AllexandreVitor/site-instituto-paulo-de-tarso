const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : undefined;

export const siteConfig = {
  name: "Instituto Paulo de Tarso",
  shortName: "IPT",
  slogan: "Educando na Orientação do Senhor!",
  description:
    "Educação Infantil e Ensino Fundamental em Camaragibe - PE, com proposta construtivista e princípios cristãos.",
  address:
    "Rua Arlinda Lopes dos Santos, 217, Tabatinga, Camaragibe - PE",
  phone: "+5581973149091",
  instagram: "https://www.instagram.com/iptcamaragibe/",
};