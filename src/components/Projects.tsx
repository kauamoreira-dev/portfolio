import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projectMeta, type Dictionary } from "@/content";
import { GithubIcon } from "./brand-icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

type ProjectsDict = Dictionary["projects"];

export function Projects({ index, t, newTab }: { index: number; t: ProjectsDict; newTab: string }) {
  return (
    <section id="projects" className="scroll-mt-16 px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader index={index} label={t.label} title={t.title} intro={t.intro} />
        <div className="space-y-28 sm:space-y-40">
          {projectMeta.map((meta, i) => (
            <ProjectCase key={meta.id} meta={meta} item={t.items[meta.id]} t={t} number={i + 1} newTab={newTab} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCase({
  meta,
  item,
  t,
  number,
  newTab,
  featured,
}: {
  meta: (typeof projectMeta)[number];
  item: ProjectsDict["items"]["vagas"];
  t: ProjectsDict;
  number: number;
  newTab: string;
  featured: boolean;
}) {
  const portrait = meta.image.height > meta.image.width;

  return (
    <article aria-labelledby={`${meta.id}-title`}>
      <Reveal>
        <div className="grid gap-6 border-t border-ink pt-6 lg:grid-cols-12">
          <span className="font-mono text-xs tracking-[0.15em] text-muted lg:col-span-1">
            {String(number).padStart(2, "0")}
          </span>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <Image src={meta.logo} alt="" width={44} height={44} className="rounded-sm" />
              <h3 id={`${meta.id}-title`} className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                {item.name}
              </h3>
            </div>
            <p className="mt-4 max-w-xl text-lg text-muted">{item.tagline}</p>
          </div>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:justify-end">
            <span className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em]">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              {t.live}
            </span>
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <a
          href={meta.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${meta.host} · ${t.visit}: ${item.name} ${newTab}`}
          className="group mt-10 block overflow-hidden rounded-sm bg-off"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] text-muted">
            <span>{meta.host}</span>
            <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <div className={`flex items-center justify-center px-6 py-10 sm:px-16 ${featured ? "sm:py-20" : "sm:py-16"}`}>
            <Image
              src={meta.image.src}
              alt={item.imageAlt}
              width={meta.image.width}
              height={meta.image.height}
              sizes="(max-width: 768px) 90vw, 760px"
              className={`h-auto w-full shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015] ${
                portrait ? "max-w-[380px]" : "max-w-[760px]"
              }`}
            />
          </div>
        </a>
      </Reveal>

      <div className="mt-14 grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <dl className="divide-y divide-line border-y border-line">
            {(
              [
                [t.labels.context, item.context],
                [t.labels.problem, item.problem],
                [t.labels.solution, item.solution],
                [t.labels.role, item.role],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted sm:pt-1">{k}</dt>
                <dd className="leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-6">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.architecture}</h4>
          <ol className="mt-5 space-y-4">
            {item.architecture.map((a, i) => (
              <li key={a} className="grid grid-cols-[28px_1fr] leading-relaxed">
                <span className="pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.features}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {item.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-ink" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.stack}</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {meta.stack.map((s) => (
                  <li key={s} className="border border-line px-2.5 py-1 font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={meta.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-medium text-paper transition active:scale-[0.98]"
            >
              {t.visit}
              <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="sr-only">{newTab}</span>
            </a>
            {meta.repo && (
              <a
                href={meta.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-ink px-5 py-3 text-sm font-medium transition hover:bg-ink hover:text-paper active:scale-[0.98]"
              >
                <GithubIcon width={15} height={15} />
                {t.code}
                <span className="sr-only">{newTab}</span>
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
