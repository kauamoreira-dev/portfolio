import { ArrowUpRight, Mail } from "lucide-react";
import { profile, type Dictionary, type Lang } from "@/content";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "./brand-icons";
import { ContactForm } from "./ContactForm";
import { ScrambleText, WordReveal } from "./motion";
import { Reveal } from "./Reveal";

const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <Mail size={18} strokeWidth={1.75} aria-hidden className={props.className} />
);

export function Contact({ index, t, lang, newTab }: { index: number; t: Dictionary["contact"]; lang: Lang; newTab: string }) {
  const channels = [
    { label: "E-mail", value: profile.email, href: `mailto:${profile.email}?subject=${encodeURIComponent(t.emailSubject)}`, icon: MailIcon, external: false },
    { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin, icon: LinkedinIcon, external: true },
    { label: "GitHub", value: profile.githubHandle, href: profile.github, icon: GithubIcon, external: true },
    { label: "Instagram", value: profile.instagramHandle, href: profile.instagram, icon: InstagramIcon, external: true },
    { label: "WhatsApp", value: profile.phoneDisplay, href: `${profile.whatsapp}?text=${encodeURIComponent(t.whatsappText)}`, icon: WhatsappIcon, external: true },
  ];

  return (
    <section id="contact" className="scroll-mt-16 bg-off px-4 pt-24 pb-16 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-4 border-t border-ink pt-5 font-mono text-xs uppercase tracking-[0.18em]">
            <span>{String(index).padStart(2, "0")}</span>
            <ScrambleText text={t.label} className="text-muted" />
          </div>
          <h2 className="mt-12 font-display text-[clamp(2.75rem,9vw,8rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
            <WordReveal segments={[{ text: t.title[0] }, { text: t.title[1], className: "text-muted", breakBefore: true }]} />
          </h2>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{t.text}</p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <h3 className="border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.channelsTitle}</h3>
            <ul>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:border-ink"
                  >
                    <c.icon width={18} height={18} className="shrink-0" />
                    <span className="w-20 shrink-0 font-mono sm:w-24 text-[11px] uppercase tracking-[0.15em] text-muted">{c.label}</span>
                    <span className="min-w-0 flex-1 truncate">{c.value}</span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.75}
                      className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    />
                    {c.external && <span className="sr-only">{newTab}</span>}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-12 border border-ink p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{t.customTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t.customText}</p>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0 lg:col-span-6 lg:col-start-7">
            <h3 className="mb-8 border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{t.formTitle}</h3>
            <ContactForm t={t} lang={lang} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
