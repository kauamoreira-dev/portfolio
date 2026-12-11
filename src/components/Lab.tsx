import { ArrowUpRight } from "lucide-react";
import { labExperiments, type Dictionary, type Lang } from "@/content";
import { GithubIcon } from "./brand-icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

// Rendered only when labExperiments has entries (see src/content/profile.ts)
export function Lab({ index, t, lang, newTab }: { index: number; t: Dictionary["lab"]; lang: Lang; newTab: string }) {
  if (labExperiments.length === 0) return null;

  return (
    <section id="lab" className="scroll-mt-16 px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader index={index} label={t.label} title={t.title} intro={t.intro} />
        <ul className="border-t border-ink">
          {labExperiments.map((x, i) => (
            <li key={x.id}>
              <Reveal delay={i * 60}>
                <div className="grid gap-4 border-b border-line py-8 lg:grid-cols-12">
                  <span className="font-mono text-xs text-muted lg:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{x[lang].title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{x[lang].text}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 lg:col-span-3">
                    {x.stack.map((s) => (
                      <li key={s} className="h-fit border border-line px-2.5 py-1 font-mono text-xs">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 text-sm lg:col-span-2 lg:justify-end">
                    {x.url && (
                      <a href={x.url} target="_blank" rel="noreferrer" className="link-line inline-flex h-fit items-center gap-1">
                        {t.open} <ArrowUpRight size={14} strokeWidth={1.75} />
                        <span className="sr-only">{newTab}</span>
                      </a>
                    )}
                    {x.repo && (
                      <a href={x.repo} target="_blank" rel="noreferrer" className="link-line inline-flex h-fit items-center gap-1.5">
                        <GithubIcon width={14} height={14} /> {t.code}
                        <span className="sr-only">{newTab}</span>
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
