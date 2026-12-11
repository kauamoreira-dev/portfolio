import type { Dictionary } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Engineering({ index, t }: { index: number; t: Dictionary["engineering"] }) {
  return (
    <section id="engineering" className="scroll-mt-16 bg-off px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader index={index} label={t.label} title={t.title} intro={t.intro} />

        <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.map((p, i) => (
            <li key={p.title} className="border-b border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Reveal delay={i * 80} className="h-full">
                <div className="group h-full p-6 transition-colors duration-500 hover:bg-paper sm:p-8">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-10">
          <SkillList title={t.practiceTitle} note={t.practiceNote} items={t.practice} filled />
          <SkillList title={t.learningTitle} note={t.learningNote} items={t.learning} />
        </div>
      </div>
    </section>
  );
}

// Filled marker = used in shipped work; outlined = currently learning. No levels or percentages.
function SkillList({ title, note, items, filled = false }: { title: string; note: string; items: string[]; filled?: boolean }) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-6 border-b border-ink pb-4">
        <h3 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.02em]">
          <span aria-hidden className={`h-2.5 w-2.5 rounded-full border border-ink ${filled ? "bg-ink" : ""}`} />
          {title}
        </h3>
        <p className="text-right text-sm text-muted">{note}</p>
      </div>
      <ul>
        {items.map((s) => (
          <li key={s} className="border-b border-line py-3.5 text-[15px]">
            {s}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
