"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { LIMITS, readContact, validateContact, type ContactInput, type FieldErrors } from "@/lib/contact";
import type { Dictionary, Lang } from "@/content";

type Status = "idle" | "sending" | "success" | "invalid" | "server" | "network";

export function ContactForm({ t, lang }: { t: Dictionary["contact"]; lang: Lang }) {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [sentName, setSentName] = useState("");

  function clearFieldError(field: keyof ContactInput) {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status === "invalid") setStatus("idle");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const input = readContact(data);

    const errors = validateContact(input);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("invalid");
      form.querySelector<HTMLElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    let res: Response;
    try {
      res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
    } catch {
      setStatus("network");
      return;
    }

    if (res.ok) {
      setSentName(input.name.split(" ")[0]);
      form.reset();
      setStatus("success");
      return;
    }
    const payload = await res.json().catch(() => ({}));
    if (res.status === 400 && payload.fields) {
      setFieldErrors(payload.fields);
      setStatus("invalid");
    } else {
      setStatus("server");
    }
  }

  const field = (name: keyof ContactInput) =>
    `w-full border-0 border-b bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted/70 focus:ring-0 ${
      fieldErrors[name] ? "border-red-700 focus:border-red-700 dark:border-red-400 dark:focus:border-red-400" : "border-ink/30 focus:border-ink"
    }`;

  const errorText = (name: keyof ContactInput) =>
    fieldErrors[name] && (
      <span id={`${name}-error`} className="mt-2 block text-sm text-red-700 dark:text-red-400">
        {t.fieldErrors[fieldErrors[name]!]}
      </span>
    );

  const message = {
    success: { text: t.success.replace("{name}", sentName), cls: "text-ink" },
    invalid: { text: t.errorInvalid, cls: "text-red-700 dark:text-red-400" },
    server: { text: t.errorServer, cls: "text-red-700 dark:text-red-400" },
    network: { text: t.errorNetwork, cls: "text-red-700 dark:text-red-400" },
  }[status as "success" | "invalid" | "server" | "network"];

  const label = "block font-mono text-[11px] uppercase tracking-[0.15em] text-muted";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      {/* honeypot: hidden from people, filled by bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{t.name}</span>
          <input
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            placeholder={t.namePh}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            onInput={() => clearFieldError("name")}
            className={field("name")}
          />
          {errorText("name")}
        </label>
        <label className="block">
          <span className={label}>{t.email}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            placeholder={t.emailPh}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            onInput={() => clearFieldError("email")}
            className={field("email")}
          />
          {errorText("email")}
        </label>
      </div>
      <label className="block">
        <span className={label}>{t.message}</span>
        <textarea
          name="message"
          rows={5}
          maxLength={LIMITS.messageMax}
          placeholder={t.messagePh}
          aria-invalid={!!fieldErrors.message}
          aria-describedby={fieldErrors.message ? "message-error" : undefined}
          onInput={() => clearFieldError("message")}
          className={`${field("message")} resize-none`}
        />
        {errorText("message")}
      </label>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-3 rounded-sm bg-ink px-7 py-4 text-sm font-medium text-paper transition active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.send}
          <ArrowRight size={16} strokeWidth={1.75} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <p aria-live="polite" className="text-sm">
          {message && <span className={message.cls}>{message.text}</span>}
        </p>
      </div>
    </form>
  );
}
