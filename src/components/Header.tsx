"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Lang, SectionId } from "@/content";

export function Header({
  lang,
  nav,
  a11y,
  sections,
}: {
  lang: Lang;
  nav: Dictionary["nav"];
  a11y: Dictionary["a11y"];
  sections: SectionId[];
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const otherHref = lang === "pt" ? "/en" : "/";
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keep the reader in the same section when switching language
  function switchLanguage(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    const current = [...sections]
      .reverse()
      .find((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 120);
    if (!current) return;
    e.preventDefault();
    router.push(`${otherHref}#${current}`);
  }

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  // Icons swap via the dark: variant, so server and client render the same markup
  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={a11y.theme}
      title={a11y.theme}
      className="-m-2 p-2 text-muted transition-colors hover:text-ink"
    >
      <Moon size={17} strokeWidth={1.75} className="dark:hidden" aria-hidden />
      <Sun size={17} strokeWidth={1.75} className="hidden dark:block" aria-hidden />
    </button>
  );

  const langLink = (
    <Link
      href={otherHref}
      onClick={switchLanguage}
      hrefLang={lang === "pt" ? "en" : "pt-BR"}
      className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-ink"
    >
      <span className={lang === "pt" ? "text-ink" : ""}>PT</span>
      <span className="mx-1.5">/</span>
      <span className={lang === "en" ? "text-ink" : ""}>EN</span>
      <span className="sr-only"> · {a11y.langSwitch}</span>
    </Link>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 transition-[background-color,border-color] duration-300 sm:px-8 ${
        scrolled || open ? "border-b border-line bg-paper/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label={lang === "pt" ? "Principal" : "Main"} className="mx-auto flex h-16 max-w-7xl items-center justify-between">
        <a href="#top" className="font-display text-[15px] font-semibold tracking-tight">
          Kauã Moreira
        </a>

        <div className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-7 text-sm">
            {sections.map((s) => (
              <li key={s}>
                <a href={`#${s}`} className="link-line text-muted transition-colors hover:text-ink">
                  {nav[s]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6">
            {langLink}
            {themeButton}
          </div>
        </div>

        <div className="flex items-center gap-5 md:hidden">
          {langLink}
          {themeButton}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? a11y.menuClose : a11y.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 p-2"
          >
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="-mx-4 h-[calc(100dvh-4rem)] border-t border-line bg-paper px-4 md:hidden">
          <ul className="pt-6">
            {sections.map((s, i) => (
              <li key={s} className="fade-in border-b border-line" style={{ "--d": `${i * 50}ms` } as React.CSSProperties}>
                <a
                  href={`#${s}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-5 font-display text-3xl font-semibold tracking-tight"
                >
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {nav[s]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
