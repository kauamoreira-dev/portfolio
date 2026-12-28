"use client";

// Four small motion effects, written in plain JS (no animation library).
// All of them stay static when the visitor prefers reduced motion.
import { useEffect, useRef, useState } from "react";

type Segment = { text: string; className?: string; breakBefore?: boolean };

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const words = (segments: Segment[]) =>
  segments.flatMap((seg, s) =>
    seg.text
      .split(" ")
      .filter(Boolean)
      .map((word, i) => ({ word, className: seg.className, breakBefore: seg.breakBefore && i === 0, key: `${s}-${i}` })),
  );

// Effect 16 · Each word rises from its own mask, one after another
export function WordReveal({ segments }: { segments: Segment[] }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.3);
  return (
    <span ref={ref} className={inView ? "words-in" : undefined}>
      {words(segments).map((w, i) => (
        <span key={w.key}>
          {w.breakBefore && <br />}
          <span className="word">
            <span className={w.className} style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>
              {w.word}
            </span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

// Effect 04 · Words fill in as the block crosses the viewport, and fade back when scrolling up
export function ScrollFillText({ segments }: { segments: Segment[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const list = words(segments);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-fill]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
      const lit = progress * spans.length;
      spans.forEach((span, i) => {
        span.style.opacity = String(0.22 + 0.78 * Math.min(1, Math.max(0, lit - i)));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={ref}>
      {list.map((w) => (
        <span key={w.key}>
          {w.breakBefore && <br />}
          <span data-fill className={`transition-opacity duration-150 ${w.className ?? ""}`}>
            {w.word}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

// Effect 05 · The content is uncovered by a mask that opens downwards
export function MaskReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    // The observed wrapper keeps its full box; only the inner layer is clipped
    <div ref={ref} className={className}>
      <div className={`mask ${inView ? "mask-in" : ""}`}>{children}</div>
    </div>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_#";

// Effect 15 · Letters shuffle and settle left to right when the parent is hovered or focused
export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    let frame = 0;
    const run = () => {
      if (reducedMotion()) return;
      cancelAnimationFrame(frame);
      const start = performance.now();
      const duration = 420;
      const tick = (now: number) => {
        const settled = Math.floor(((now - start) / duration) * text.length);
        setDisplay(
          text
            .split("")
            .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
        if (settled < text.length) frame = requestAnimationFrame(tick);
        else setDisplay(text);
      };
      frame = requestAnimationFrame(tick);
    };
    host.addEventListener("mouseenter", run);
    host.addEventListener("focusin", run);
    return () => {
      host.removeEventListener("mouseenter", run);
      host.removeEventListener("focusin", run);
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{display}</span>
    </span>
  );
}
