import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

const pages = [
  {
    path: "/",
    priority: 1.0,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/a-escola",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/ensino",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/ensino/educacao-infantil",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/ensino/ensino-fundamental-anos-iniciais",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/ensino/ensino-fundamental-anos-finais",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/diferenciais",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/estrutura",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/matriculas",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/contato",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) {
    return [];
  }

  return pages.map((page) => ({
    url: new URL(page.path, siteUrl).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}