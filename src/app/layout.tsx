import type { Metadata } from "next";
import Link from "next/link";

import { Logo, LogoMark } from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "SicherNetz – Betrugsanrufe erkennen, bevor sie passieren",
  description:
    "Übe mit einem KI-Anrufer, wie du Enkeltrick, Schockanruf und falsche Polizei erkennst. Direkt im Browser, angekündigt, ohne Risiko.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Zum Inhalt springen
        </a>
        <header className="relative z-20 border-b border-[#1E2A44]">
          <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-4 sm:px-7">
            <Link href="/" aria-label="SicherNetz – zur Startseite">
              <Logo />
            </Link>
            <nav aria-label="Hauptmenü" className="flex items-center gap-6 text-base font-medium">
              <Link href="/#maschen" className="hidden hover:text-accent-light sm:inline">
                Maschen
              </Link>
              <Link href="/#preise" className="hidden hover:text-accent-light sm:inline">
                Preise
              </Link>
              <Link
                href="/uebung"
                className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 text-[15px] font-bold text-bg transition hover:-translate-y-0.5"
              >
                Übung starten
              </Link>
            </nav>
          </div>
        </header>
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-[#1E2A44]">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-7 text-sm text-mute sm:px-7">
            <span className="flex items-center gap-2.5">
              <LogoMark size={21} />© SicherNetz · sichernetz.app
            </span>
            <span>
              Im Ernstfall: Polizei <b className="text-ink">110</b> · Sperr-Notruf{" "}
              <b className="text-ink">116 116</b>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
