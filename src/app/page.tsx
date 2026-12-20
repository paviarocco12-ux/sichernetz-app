import Link from "next/link";
import { ArrowRight, Check, Info, Phone } from "lucide-react";

import { CallDemo } from "@/components/home/CallDemo";
import { Quiz } from "@/components/home/Quiz";
import { Reveal } from "@/components/home/Reveal";
import { plans, promises, scams } from "@/data/site";

const wrap = "mx-auto max-w-[1180px] px-5 sm:px-7";
const kicker = "mb-2 text-sm font-bold uppercase tracking-[.08em] text-accent";
const btnPrimary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-accent px-6 text-[17px] font-bold text-bg transition hover:-translate-y-0.5";

function Photo({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-raised p-4 text-center text-sm text-mute ${className}`}
      aria-hidden="true"
    >
      Foto: {label}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="glow pointer-events-none absolute -top-32 -right-20 size-[620px] rounded-full bg-[radial-gradient(circle,rgba(77,141,255,.35),rgba(77,141,255,0)_65%)]"
        />
        <div className={`${wrap} relative grid items-center gap-14 py-14 md:grid-cols-[1.15fr_1fr] md:py-24`}>
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line-strong px-3.5 py-1.5 text-sm font-medium text-soft">
              <span className="blink size-2 rounded-full bg-mint" />
              KI-Übungsanrufe für Familien
            </p>
            <h1 className="text-[42px] sm:text-[64px]">
              Erkenne den Betrug, <span className="text-accent">bevor er passiert.</span>
            </h1>
            <p className="mt-6 mb-8 max-w-[520px] text-[20px] text-soft">
              Ein KI-Anrufer spielt Enkeltrick, Schockanruf oder falsche Polizei nach. Du übst, ruhig
              zu bleiben und aufzulegen. Direkt im Browser, angekündigt, ohne Risiko.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/uebung" className={`${btnPrimary} shadow-[0_0_0_6px_rgba(77,141,255,.18)]`}>
                <Phone className="size-5" aria-hidden="true" />
                Übung starten
              </Link>
              <Link
                href="/lektionen/enkeltrick"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-line-strong px-6 text-[17px] font-bold transition hover:-translate-y-0.5"
              >
                Erst lesen: Enkeltrick
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-1.5">
                  <Check className="size-4 text-mint" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="flex justify-center">
            <CallDemo />
          </Reveal>
        </div>
      </section>

      {/* Emotion */}
      <section className={`${wrap} py-12`}>
        <Reveal className="grid items-center gap-10 md:grid-cols-2">
          <Photo label="Oma telefoniert entspannt und lächelt" className="aspect-[4/3] rounded-[28px] border border-dashed border-[#3A4A6C]" />
          <div>
            <h2 className="text-[34px] sm:text-[44px]">
              Damit Mama ruhig bleibt, <span className="text-accent">wenn es klingelt.</span>
            </h2>
            <p className="mt-5 text-[19px] text-soft">
              Betrüger setzen auf Angst und Zeitdruck. Wer einmal geübt hat, erkennt die Masche und legt
              einfach auf. Ganz ohne Panik.
            </p>
          </div>
        </Reveal>
      </section>

      {/* So funktioniert's */}
      <section className={`${wrap} py-12`}>
        <Reveal>
          <p className={kicker}>So funktioniert die Übung</p>
          <h2 className="max-w-[700px] text-[34px] sm:text-[46px]">Drei Schritte. Ganz einfach.</h2>
        </Reveal>
        <ol className="mt-9 grid gap-4 md:grid-cols-3">
          {[
            ["Masche wählen", "Enkeltrick, leicht oder schwer. Auf Wunsch mit echten Vornamen aus deiner Familie."],
            ["Anruf annehmen", "Ein KI-Anrufer meldet sich – vorher klar angekündigt. Du redest ganz normal."],
            ["Rückmeldung hören", "Am Ende sagt dir der Anrufer, was gut war und worauf du achten solltest."],
          ].map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i * 0.1} className="h-full rounded-[22px] border border-line bg-surface p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent font-display font-bold text-bg">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[24px]">{title}</h3>
                <p className="mt-2 text-soft">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Quiz */}
      <section id="quiz" className={`${wrap} py-10`}>
        <Reveal className="grid items-center gap-10 rounded-[28px] border border-line bg-surface p-6 sm:p-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className={kicker}>Mini-Quiz</p>
            <h2 className="text-[34px] sm:text-[44px]">Echt oder Fake?</h2>
            <p className="mt-3.5 text-soft">Diese Nachricht kommt auf dein Handy. Was meinst du?</p>
          </div>
          <Quiz />
        </Reveal>
      </section>

      {/* Maschen */}
      <section id="maschen" className={`${wrap} scroll-mt-6 py-16`}>
        <Reveal>
          <h2 className="text-[34px] sm:text-[46px]">Die 6 häufigsten Maschen</h2>
        </Reveal>
        <ul className="mt-8 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
          {scams.map((scam, i) => {
            const ready = scam.slug === "enkeltrick";
            const card = (
              <>
                <Photo label={scam.photo} className="aspect-[4/3] w-full" />
                <div className="flex flex-col gap-1.5 px-5.5 pt-5 pb-5.5">
                  <span className="flex items-center justify-between font-display text-sm font-bold text-accent">
                    {scam.num}
                    <span className={ready ? "text-mint" : "text-mute"}>{ready ? "Jetzt üben" : "Folgt bald"}</span>
                  </span>
                  <span className="font-display text-[24px] leading-tight font-bold">{scam.title}</span>
                  <span className="text-base text-mute italic">{scam.line}</span>
                </div>
              </>
            );
            return (
              <Reveal as="li" key={scam.slug} delay={(i % 3) * 0.08} className="h-full">
                  {ready ? (
                    <Link
                      href="/uebung"
                      className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface transition hover:-translate-y-1 hover:border-accent"
                    >
                      {card}
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface opacity-80">
                      {card}
                    </div>
                  )}
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Preise */}
      <section id="preise" className={`${wrap} scroll-mt-6 py-16`}>
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className={kicker}>Kein Abo</p>
          <h2 className="text-[36px] sm:text-[48px]">Eine Übung ist eine Übung.</h2>
          <p className="mt-3.5 text-soft">Jede Übung läuft direkt im Browser. Die Lektionen sind immer gratis.</p>
        </Reveal>
        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, i) => {
            const family = plan.style === "family";
            const start = plan.style === "start";
            return (
              <Reveal key={plan.tag + plan.count} delay={i * 0.08}>
                <div
                  className={`flex h-full flex-col gap-1.5 rounded-[24px] p-7 ${
                    family
                      ? "border border-accent bg-accent text-bg"
                      : start
                        ? "border border-dashed border-mint bg-surface"
                        : "border border-line bg-surface"
                  }`}
                >
                  <span className={`text-sm font-bold ${start ? "text-mint" : family ? "text-bg" : "text-mute"}`}>
                    {plan.tag}
                  </span>
                  <span className="font-display text-[56px] leading-none font-bold">{plan.count}</span>
                  <span className="text-[19px] font-bold">{plan.unit}</span>
                  <span className="text-base opacity-85">{plan.desc}</span>
                  <span className="mt-3.5 mb-1.5 font-display text-[30px] font-bold">{plan.price}</span>
                  <Link
                    href="/uebung"
                    className={`mt-auto inline-flex min-h-[52px] items-center justify-center rounded-xl font-bold transition hover:-translate-y-0.5 ${
                      start
                        ? "bg-mint text-bg"
                        : family
                          ? "bg-bg text-ink"
                          : "border border-line-strong"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-4.5">
          <p className="flex items-start gap-3.5 rounded-[18px] border border-line bg-surface px-5.5 py-4.5 text-base text-soft">
            <Info className="mt-0.5 size-5.5 flex-none text-accent" aria-hidden="true" />
            <span>
              <b className="text-ink">Warum wir deine Handynummer bestätigen:</b> Jede Übung ist ein echtes
              Gespräch und kostet uns Geld. Damit niemand mit vielen Konten immer wieder kostenlos übt,
              gibt es die Start-Übung nur einmal pro Handynummer. Du bekommst dafür einmalig einen Code per
              SMS. Wir nutzen deine Nummer für nichts anderes und rufen dich nie unangekündigt an.
            </span>
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className={`${wrap} pt-8 pb-20`}>
        <Reveal className="relative overflow-hidden rounded-[28px] border border-line bg-surface px-6 py-16 text-center sm:px-10 sm:py-20">
          <Photo label="Familie lacht gemeinsam am Küchentisch" className="absolute inset-0 !items-start !justify-end" />
          <div aria-hidden="true" className="absolute inset-0 bg-bg/72" />
          <h2 className="relative mx-auto max-w-[760px] text-[34px] sm:text-[48px]">
            Einmal üben ist besser als einmal reinfallen.
          </h2>
          <div className="relative mt-7">
            <Link href="/uebung" className={btnPrimary}>
              Übung starten
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
