import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, Phone, PhoneIncoming, TriangleAlert } from "lucide-react";

import { Reveal } from "@/components/home/Reveal";
import { getLesson } from "@/data/lessons";

export const metadata: Metadata = {
  title: "Enkeltrick erkennen – Lektion in 2 Minuten | SicherNetz",
  description: "Jemand gibt sich am Telefon als Enkel oder Verwandter aus und braucht dringend Geld. So erkennst du die Masche.",
};

export default function EnkeltrickPage() {
  const lesson = getLesson("enkeltrick");
  if (!lesson) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <Reveal>
        <p className="font-bold text-accent">Lektion · {lesson.minutes} Minuten · gratis</p>
        <h1 className="mt-3 text-[40px] sm:text-[56px]">{lesson.title}</h1>
        <p className="mt-4 text-[20px] text-soft">{lesson.teaser}</p>
      </Reveal>

      <Reveal className="mt-10 rounded-[24px] border border-line bg-surface p-6 sm:p-8">
        <p className="flex items-center gap-2 text-sm text-mute">
          <PhoneIncoming className="size-4" aria-hidden="true" />
          {lesson.firstSentence.channel}
        </p>
        <p className="mt-3 rounded-[16px_16px_16px_4px] bg-raised px-5 py-4 font-display text-[26px] font-bold">
          „{lesson.firstSentence.text}“
        </p>
        <p className="mt-4 text-soft">{lesson.firstSentence.note}</p>
      </Reveal>

      <section className="mt-14" aria-labelledby="ablauf">
        <Reveal>
          <h2 id="ablauf" className="text-[32px]">
            So läuft die Masche ab
          </h2>
        </Reveal>
        <ol className="mt-6 space-y-4">
          {lesson.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="flex gap-4 rounded-[20px] border border-line bg-surface p-5">
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-accent font-display font-bold text-bg">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[22px]">{step.title}</h3>
                <p className="mt-1 text-soft">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="mt-14" aria-labelledby="warnsignale">
        <Reveal>
          <h2 id="warnsignale" className="text-[32px]">
            Die Warnsignale
          </h2>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {lesson.warningSigns.map((sign, i) => (
            <Reveal as="li" key={sign.title} delay={i * 0.08} className="rounded-[20px] border border-signal/35 bg-signal/8 p-5">
              <TriangleAlert className="size-6 text-signal-light" aria-hidden="true" />
              <h3 className="mt-3 text-[20px]">{sign.title}</h3>
              <p className="mt-1 text-base text-soft">{sign.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <Reveal className="mt-14 rounded-[24px] bg-accent p-7 text-bg sm:p-9">
        <CircleCheck className="size-8" aria-hidden="true" />
        <h2 className="mt-3 text-[34px]">{lesson.rule.headline}</h2>
        <p className="mt-3 text-lg">{lesson.rule.text}</p>
      </Reveal>

      <Reveal className="mt-10 flex flex-col items-start gap-3">
        <p className="text-lg text-soft">Jetzt ausprobieren – mit einem KI-Anrufer, der den Enkeltrick spielt.</p>
        <Link
          href="/uebung"
          className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-accent px-7 text-lg font-bold text-bg ring-1 ring-accent-light transition hover:-translate-y-0.5"
        >
          <Phone className="size-5" aria-hidden="true" />
          Übung starten
        </Link>
      </Reveal>
    </article>
  );
}
