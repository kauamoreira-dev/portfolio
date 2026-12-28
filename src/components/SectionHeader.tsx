import { ScrambleText, WordReveal } from "./motion";
import { Reveal } from "./Reveal";

// Editorial section opener: index + label on a rule, then a large title on the 12-column grid
export function SectionHeader({
  index,
  label,
  title,
  intro,
  inverted = false,
}: {
  index: number;
  label: string;
  title: React.ReactNode;
  intro?: string;
  inverted?: boolean;
}) {
  const muted = inverted ? "text-paper/65" : "text-muted";
  return (
    <Reveal className="mb-16 sm:mb-20">
      <div className={`flex items-center gap-4 border-t pt-5 font-mono text-xs uppercase tracking-[0.18em] ${inverted ? "border-paper/25" : "border-ink"}`}>
        <span>{String(index).padStart(2, "0")}</span>
        <ScrambleText text={label} className={muted} />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:col-span-8">
          {typeof title === "string" ? <WordReveal segments={[{ text: title }]} /> : title}
        </h2>
        {intro && <p className={`max-w-md text-lg leading-relaxed lg:col-span-4 lg:self-end ${muted}`}>{intro}</p>}
      </div>
    </Reveal>
  );
}
