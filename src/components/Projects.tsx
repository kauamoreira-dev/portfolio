import { ArrowUpRight, Lock, Plus } from "lucide-react";
import Image from "next/image";
import { clientSites, projectMeta, type Dictionary, type ProjectShot } from "@/content";
import { GithubIcon } from "./brand-icons";
import { MaskReveal } from "./motion";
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
            <ProjectCase key={meta.id} meta={meta} item={t.items[meta.id]} t={t} number={i + 1} newTab={newTab} />
          ))}
        </div>
        <ClientSites t={t} newTab={newTab} />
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
}: {
  meta: (typeof projectMeta)[number];
  item: ProjectsDict["items"]["vagas"];
  t: ProjectsDict;
  number: number;
  newTab: string;
}) {
  return (
    <article aria-labelledby={`${meta.id}-title`}>
      <Reveal>
        <div className="grid gap-6 border-t border-ink pt-6 lg:grid-cols-12">
          <span className="font-mono text-xs tracking-[0.15em] text-muted lg:col-span-1">
            {String(number).padStart(2, "0")}
          </span>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              {meta.logo && <Image src={meta.logo} alt="" width={44} height={44} className="rounded-sm" />}
              <h3 id={`${meta.id}-title`} className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                {item.name}
              </h3>
            </div>
            <p className="mt-4 max-w-xl text-lg text-muted">{item.tagline}</p>
          </div>
          <div className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:justify-end">
            <span className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em]">
              {meta.url ? <span className="h-1.5 w-1.5 rounded-full bg-ink" /> : <Lock size={12} strokeWidth={1.75} aria-hidden />}
              {meta.url ? t.live : t.private}
            </span>
          </div>
        </div>
      </Reveal>

      <MaskReveal className="mt-10">
        <Gallery meta={meta} alts={item.gallery} label={`${t.visit}: ${item.name} ${newTab}`} />
      </MaskReveal>

      <div className="mt-14 grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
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

        <Reveal delay={100} className="lg:col-span-4 lg:col-start-9">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.stack}</h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {meta.stack.map((s) => (
              <li key={s} className="border border-line px-2.5 py-1 font-mono text-xs">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {meta.url && (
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
            )}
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

      {/* Deep dive for technical readers; closed by default so skimmers reach the next project */}
      <details className="group/details mt-10 border-y border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block font-display text-lg font-semibold tracking-[-0.01em]">{t.labels.details}</span>
            <span className="mt-0.5 block text-sm text-muted">{t.labels.detailsHint}</span>
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-ink transition-colors group-hover/details:bg-ink group-hover/details:text-paper">
            <Plus size={18} strokeWidth={1.75} className="transition-transform duration-300 group-open/details:rotate-45" aria-hidden />
          </span>
        </summary>

        <div className="grid gap-x-10 gap-y-10 pt-4 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.architecture}</h4>
            <ol className="mt-5 space-y-4">
              {item.architecture.map((a, i) => (
                <li key={a} className="grid grid-cols-[28px_1fr] leading-relaxed">
                  <span className="pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.labels.features}</h4>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {item.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-ink" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <MoreScreens meta={meta} alts={item.gallery} title={t.labels.screens} />
        </div>
      </details>
    </article>
  );
}

const shadow = "shadow-[0_30px_60px_-30px_rgba(17,17,17,0.35)]";

// Mobile products: phones side by side. Desktop products: the main screen in a browser frame (the rest live in the details).
function Gallery({ meta, alts, label }: { meta: (typeof projectMeta)[number]; alts: string[]; label: string }) {
  const shots = meta.gallery.map((shot, i) => ({ ...shot, alt: alts[i] }));

  if (shots[0].device === "mobile") {
    return (
      <div className="group rounded-sm bg-off">
        <MaybeLink href={meta.url} label={`${meta.host} · ${label}`} className="block">
          <BrowserBar host={meta.host} external={!!meta.url} />
        </MaybeLink>
        {/* Horizontal scroller on phones: focusable so keyboard users can scroll it */}
        <div
          tabIndex={0}
          role="region"
          aria-label={alts.join(" · ")}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-10 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-16 sm:py-16 lg:px-28"
        >
          {shots.map((s, i) => (
            <div key={s.src} className={`w-[62%] shrink-0 snap-center sm:w-auto ${i === 1 ? "sm:translate-y-8" : ""}`}>
              <Phone shot={s} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <MaybeLink href={meta.url} label={`${meta.host} · ${label}`} className="group block bg-off p-3 sm:p-10">
      <Browser shot={shots[0]} host={meta.host} sizes="(max-width: 1024px) 95vw, 1200px" />
    </MaybeLink>
  );
}

// Secondary desktop screenshots, shown inside the technical details
function MoreScreens({ meta, alts, title }: { meta: (typeof projectMeta)[number]; alts: string[]; title: string }) {
  if (meta.gallery[0].device === "mobile" || meta.gallery.length < 2) return null;
  const rest = meta.gallery.slice(1).map((shot, i) => ({ ...shot, alt: alts[i + 1] }));
  return (
    <div className="lg:col-span-12">
      <h4 className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{title}</h4>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
        {rest.map((s) => (
          <div key={s.src} className="bg-off p-3 sm:p-6">
            <Browser shot={s} host={meta.host} sizes="(max-width: 640px) 95vw, 600px" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MaybeLink({ href, label, className, children }: { href?: string; label: string; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  );
}

function BrowserBar({ host, external }: { host: string; external: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] text-muted">
      <span>{host}</span>
      {external && (
        <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </div>
  );
}

function Browser({ shot, host, sizes }: { shot: ProjectShot & { alt: string }; host: string; sizes: string }) {
  return (
    <figure className={`overflow-hidden rounded-[4px] border border-line bg-paper ${shadow}`}>
      <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 truncate font-mono text-[10px] text-muted">{host}</span>
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01]"
      />
    </figure>
  );
}

function Phone({ shot }: { shot: ProjectShot & { alt: string } }) {
  return (
    <figure className={`overflow-hidden rounded-[1.75rem] border-[5px] border-[#111] bg-[#111] ${shadow} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1`}>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 640px) 62vw, 300px" className="h-auto w-full rounded-[1.4rem]" />
    </figure>
  );
}

// Compact list of early client work, below the case studies
function ClientSites({ t, newTab }: { t: ProjectsDict; newTab: string }) {
  const c = t.clients;
  return (
    <div className="mt-28 sm:mt-40">
      <Reveal>
        <div className="grid gap-6 border-t border-ink pt-6 lg:grid-cols-12">
          <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl lg:col-span-7">{c.label}</h3>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">{c.intro}</p>
        </div>
      </Reveal>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {clientSites.map((site, i) => {
          const item = c.items[site.id];
          return (
            <li key={site.id}>
              <Reveal delay={i * 90} className="h-full">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid h-full grid-cols-[38%_1fr] items-center gap-6 bg-off p-5 sm:gap-8 sm:p-8"
                >
                  <figure className={`overflow-hidden rounded-[1.25rem] border-[4px] border-[#111] bg-[#111] ${shadow} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1`}>
                    <Image
                      src={site.image.src}
                      alt={item.imageAlt}
                      width={site.image.width}
                      height={site.image.height}
                      sizes="(max-width: 640px) 35vw, 200px"
                      className="h-auto w-full rounded-[1rem]"
                    />
                  </figure>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{item.kind}</p>
                    <h4 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em]">{item.name}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em]">{c.role}</p>
                    <p className="mt-1 font-mono text-xs text-muted">{site.stack.join(" · ")}</p>
                    <span className="link-line mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                      {c.visit}
                      <ArrowUpRight size={14} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="sr-only">{newTab}</span>
                    </span>
                  </div>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
