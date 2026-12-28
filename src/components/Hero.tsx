import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import type { Dictionary, SectionId } from "@/content";
import { ScrambleText } from "./motion";

export function Hero({ t, nav, sections }: { t: Dictionary["hero"]; nav: Dictionary["nav"]; sections: SectionId[] }) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col px-4 pt-24 pb-8 sm:px-8 sm:pt-28">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col">
        <div className="fade-in flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.18em]" style={d(0)}>
          <span>Kauã Moreira</span>
          <span className="text-muted">{t.role}</span>
        </div>
        <div className="draw-x mt-5 h-px bg-ink" style={d(100)} />

        <h1 className="mt-12 font-display text-[clamp(2.6rem,7.4vw,6.9rem)] leading-[0.95] font-semibold tracking-[-0.045em] sm:mt-16">
          {t.lines.map((line, i) => (
            <span key={line} className="rise">
              <span style={d(200 + i * 130)} className={i === t.lines.length - 1 ? "text-muted" : undefined}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12">
          <p className="fade-in max-w-xl text-lg leading-relaxed text-muted sm:text-xl lg:col-span-6" style={d(700)}>
            {t.sub}
          </p>
          <div className="fade-in flex flex-wrap items-start gap-3 lg:col-span-6 lg:justify-end" style={d(820)}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-sm bg-ink px-6 py-4 text-sm font-medium text-paper transition active:scale-[0.98]"
            >
              {t.ctaProjects}
              <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-sm border border-ink px-6 py-4 text-sm font-medium transition hover:bg-ink hover:text-paper active:scale-[0.98]"
            >
              {t.ctaContact}
            </a>
          </div>
        </div>

        <div className="fade-in mt-auto pt-16" style={d(950)}>
          <div className="flex flex-col gap-6 border-t border-line pt-5 font-mono text-xs uppercase tracking-[0.15em] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-muted">
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-40 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
                </span>
                {t.status}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={13} strokeWidth={1.75} />
                {t.location}
              </span>
            </div>
            <ol className="hidden gap-6 text-muted lg:flex">
              {sections.map((s, i) => (
                <li key={s}>
                  <a href={`#${s}`} className="link-line hover:text-ink">
                    <ScrambleText text={`${String(i + 1).padStart(2, "0")} ${nav[s]}`} />
                  </a>
                </li>
              ))}
            </ol>
            <a href="#projects" className="inline-flex items-center gap-2 text-muted hover:text-ink lg:hidden">
              <ArrowDown size={13} strokeWidth={1.75} />
              {t.scroll}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
