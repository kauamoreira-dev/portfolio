import type { Metadata } from "next";
import { getDictionary, htmlLang, localePath, ogLocale, profile, type Lang } from "@/content";
import { fontVariables } from "@/app/fonts";
import "@/app/globals.css";

export function buildMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(profile.siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: profile.fullName, url: profile.siteUrl }],
    alternates: {
      canonical: localePath[lang],
      languages: { "pt-BR": localePath.pt, en: localePath.en, "x-default": localePath.pt },
    },
    openGraph: {
      type: "website",
      url: localePath[lang],
      siteName: profile.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: ogLocale[lang],
      alternateLocale: ogLocale[lang === "pt" ? "en" : "pt"],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

// Shared <html> shell for the two root layouts (/ and /en)
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[lang]} className={`${fontVariables} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
