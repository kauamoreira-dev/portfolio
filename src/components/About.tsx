import Image from "next/image";
import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function About({ index, t }: { index: number; t: Dictionary["about"] }) {
  return (
    <section id="about" className="scroll-mt-16 px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader index={index} label={t.label} title={t.title} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="relative aspect-[9/10] w-full max-w-md overflow-hidden rounded-sm bg-off">
              <Image src="/kaua-moreira.jpg" alt={t.photoAlt} fill sizes="(max-width: 1024px) 90vw, 448px" className="object-cover" />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal className="space-y-6 text-lg leading-relaxed">
              {t.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "font-display text-2xl leading-snug tracking-[-0.01em] sm:text-[1.7rem]" : "text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal delay={80}>
              <dl className="mt-12 grid border-t border-ink sm:grid-cols-2">
                {t.facts.map((f) => (
                  <div key={f.k} className="border-b border-line py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{f.k}</dt>
                    <dd className="mt-1.5">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-14 grid gap-10 sm:grid-cols-2">
                <div>
                  <h3 className="border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                    {t.educationTitle}
                  </h3>
                  <p className="mt-4 font-display text-xl font-medium">{t.degree}</p>
                  <p className="mt-1 text-muted">{t.school}</p>
                  <p className="mt-3 inline-flex border border-line px-2.5 py-1 font-mono text-xs">{t.degreeStatus}</p>
                </div>
                <div>
                  <h3 className="border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                    {t.certsTitle}
                  </h3>
                  <ul>
                    {t.certs.map((c) => (
                      <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3 text-[15px]">
                        <span>{c.name}</span>
                        <span className="shrink-0 font-mono text-xs text-muted">{c.status}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
