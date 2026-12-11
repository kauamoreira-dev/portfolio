import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Kauã Moreira",
  description: "Página não encontrada.",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${fontVariables} antialiased`}>
      <body className="flex min-h-dvh flex-col justify-between px-4 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em]">Kauã Moreira</p>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">404</p>
          <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">
            Página não encontrada.
          </h1>
          <p className="mt-4 text-muted">Page not found.</p>
        </div>
        <Link href="/" className="link-line w-fit font-mono text-xs uppercase tracking-[0.15em]">
          Voltar ao início · Back home
        </Link>
      </body>
    </html>
  );
}
