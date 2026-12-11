import { getDictionary, labExperiments, localePath, profile, sectionIds, type Lang } from "@/content";
import { About } from "./About";
import { AISection } from "./AISection";
import { Contact } from "./Contact";
import { Engineering } from "./Engineering";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Lab } from "./Lab";
import { Projects } from "./Projects";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  // LAB stays out of the page and the navigation until it has a real experiment
  const sections = sectionIds.filter((s) => s !== "lab" || labExperiments.length > 0);
  const n = (id: (typeof sections)[number]) => sections.indexOf(id) + 1;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.name,
    url: new URL(localePath[lang], profile.siteUrl).toString(),
    image: new URL("/kaua-moreira.jpg", profile.siteUrl).toString(),
    email: `mailto:${profile.email}`,
    jobTitle: t.hero.role,
    address: { "@type": "PostalAddress", addressLocality: "Santarém", addressRegion: "PA", addressCountry: "BR" },
    affiliation: { "@type": "CollegeOrUniversity", name: "UNAMA - Universidade da Amazônia" },
    sameAs: [profile.linkedin, profile.github, profile.instagram],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a
        href="#main"
        className="sr-only z-[60] bg-ink px-4 py-3 text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.a11y.skip}
      </a>
      <Header lang={lang} nav={t.nav} a11y={t.a11y} sections={sections} />
      <main id="main">
        <Hero t={t.hero} nav={t.nav} sections={sections} />
        <Projects index={n("projects")} t={t.projects} newTab={t.a11y.newTab} />
        <Engineering index={n("engineering")} t={t.engineering} />
        <AISection index={n("ai")} t={t.ai} />
        <Lab index={n("lab")} t={t.lab} lang={lang} newTab={t.a11y.newTab} />
        <About index={n("about")} t={t.about} />
        <Contact index={n("contact")} t={t.contact} lang={lang} newTab={t.a11y.newTab} />
      </main>
      <Footer t={t.footer} newTab={t.a11y.newTab} />
    </>
  );
}
