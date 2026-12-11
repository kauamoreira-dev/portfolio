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

// Runs before first paint: saved choice, else the OS preference. Avoids a flash of the wrong theme.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

// Shared <html> shell for the two root layouts (/ and /en)
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    // data-theme is set by themeScript before hydration, hence suppressHydrationWarning
    <html lang={htmlLang[lang]} data-theme="light" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      {/* Inline <head> script is the App Router pattern from the "Preventing Flash" guide; the rule targets pages/ */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
