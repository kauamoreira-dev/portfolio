import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function AISection({ index, t }: { index: number; t: Dictionary["ai"] }) {
  return (
    <section id="ai" className="on-ink scroll-mt-16 bg-ink px-4 py-24 text-paper sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index={index}
          label={t.label}
          inverted
          title={
            <>
              {t.quote[0]} <span className="text-white/55">{t.quote[1]}</span>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-white/75">{t.intro}</p>
            <p className="mt-8 inline-flex border border-white/25 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-white/75">
              {t.track}
            </p>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-4">
            <h3 className="border-b border-white/25 pb-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white/65">
              {t.nowTitle}
            </h3>
            <ul>
              {t.now.map((n) => (
                <li key={n.title} className="border-b border-white/15 py-5">
                  <p className="font-display text-xl font-medium">{n.title}</p>
                  <p className="mt-2 leading-relaxed text-white/65">{n.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-4">
            <h3 className="border-b border-white/25 pb-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white/65">
              {t.exploringTitle}
            </h3>
            <ul>
              {t.exploring.map((e) => (
                <li key={e} className="flex items-center gap-3 border-b border-white/15 py-4">
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full border border-white/70" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/65">{t.exploringNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
