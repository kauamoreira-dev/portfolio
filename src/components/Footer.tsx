import { ArrowUp } from "lucide-react";
import { profile, type Dictionary } from "@/content";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./brand-icons";

export function Footer({ t, newTab }: { t: Dictionary["footer"]; newTab: string }) {
  const social = [
    { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
    { href: profile.github, label: "GitHub", icon: GithubIcon },
    { href: profile.instagram, label: "Instagram", icon: InstagramIcon },
  ];

  return (
    <footer className="bg-off px-4 pb-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-semibold">© 2026 {profile.name}</p>
          <p className="mt-1 font-mono text-xs text-muted">{t.built}</p>
        </div>
        <div className="flex items-center gap-6">
          {social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-ink">
              <s.icon width={18} height={18} />
              <span className="sr-only">
                {s.label} {newTab}
              </span>
            </a>
          ))}
          <span aria-hidden className="h-4 w-px bg-line" />
          <a href="#top" className="link-line inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em]">
            {t.top} <ArrowUp size={13} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
