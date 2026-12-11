import type { MetadataRoute } from "next";
import { profile } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, profile.siteUrl).toString();
  const languages = { "pt-BR": url("/"), en: url("/en") };
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: url("/en"), changeFrequency: "monthly", priority: 0.8, alternates: { languages } },
  ];
}
