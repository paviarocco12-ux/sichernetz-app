"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CircleCheck, Phone, ShieldCheck, TriangleAlert } from "lucide-react";

import type { CallEnd, CallSettings } from "@/components/exercise/CallSession";
import {
  cleanName,
  defaultExercise,
  difficulties,
  exercises,
  getExercise,
  salutations,
  type Difficulty,
  type Salutation,
} from "@/data/exercises";

// ElevenLabs wird erst nach dem Klick auf „Anruf starten“ geladen.
const CallSession = dynamic(() => import("@/components/exercise/CallSession"), {
  ssr: false,
  loading: () => <p className="py-20 text-center text-xl font-bold">Anruf wird vorbereitet …</p>,
});

type Phase = { name: "setup" } | { name: "call"; settings: CallSettings } | { name: "done"; end: CallEnd };

const choice =
  "flex min-h-14 w-full flex-col items-start rounded-[18px] border px-5 py-4 text-left transition";
const on = "border-accent bg-[#16213A]";
const off = "border-line bg-surface hover:border-line-strong";
const field =
  "min-h-[52px] w-full rounded-xl border border-line-strong bg-surface px-4 text-lg text-ink placeholder:text-mute";
const btnPrimary =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-accent px-7 text-lg font-bold text-bg transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0";

const fade = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
};

export function ExerciseFlow() {
  const [scamSlug, setScamSlug] = useState("enkeltrick");
  const [difficulty, setDifficulty] = useState<Difficulty>("leicht");
  const [salutation, setSalutation] = useState<Salutation>("Opa");
  const [userName, setUserName] = useState("");
  const [relativeName, setRelativeName] = useState("");
  const [consent, setConsent] = useState(false);
  const [phase, setPhase] = useState<Phase>({ name: "setup" });

  const scam = getExercise(scamSlug) ?? defaultExercise;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [phase.name]);

  function start() {
    if (!scam.agentId || !consent) return;
    setPhase({
      name: "call",
      settings: {
        agentId: scam.agentId,
        difficulty,
        salutation,
        userName: cleanName(userName),
        relativeName: cleanName(relativeName) || "Max",
      },
    });
  }

  return (
    <AnimatePresence mode="wait">
      {phase.name === "call" && (
        <motion.div key="call" {...fade} className="mx-auto max-w-xl px-5 py-12">
          <CallSession settings={phase.settings} onEnd={(end) => setPhase({ name: "done", end })} />
        </motion.div>
      )}

      {phase.name === "done" && (
        <motion.div key="done" {...fade} className="mx-auto max-w-xl px-5 py-14">
          <div className="rounded-[28px] border border-line bg-surface p-7 sm:p-10">
            {phase.end.reason === "error" ? (
              <>
                <TriangleAlert className="size-10 text-signal" aria-hidden="true" />
                <h1 className="mt-4 text-[32px]">Die Übung konnte nicht starten</h1>
                <p className="mt-3 text-lg text-soft">
                  {phase.end.message ?? "Etwas hat nicht geklappt. Versuch es bitte gleich noch einmal."}
                </p>
              </>
            ) : (
              <>
                <CircleCheck className="size-10 text-mint" aria-hidden="true" />
                <h1 className="mt-4 text-[32px]">Übung beendet</h1>
                <p className="mt-3 text-lg text-soft">
                  Gut gemacht, dass du geübt hast. Die Rückmeldung hast du gerade vom Anrufer gehört.
                </p>
                <p className="mt-6 rounded-[14px] bg-accent/15 px-5 py-4 font-display text-[24px] font-bold text-accent-light">
                  {scam.rule}
                </p>
              </>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" className={btnPrimary} onClick={() => setPhase({ name: "setup" })}>
                Noch einmal üben
              </button>
              <Link
                href="/lektionen/enkeltrick"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-line-strong px-6 text-lg font-bold"
              >
                Lektion Enkeltrick
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {phase.name === "setup" && (
        <motion.div key="setup" {...fade} className="mx-auto max-w-3xl px-5 py-12">
          <p className="inline-flex items-center gap-2 font-bold text-accent">
            <Phone className="size-5" aria-hidden="true" />
            Anruf-Übung im Browser
          </p>
          <h1 className="mt-3 text-[38px] sm:text-[52px]">Einen Betrugsanruf gefahrlos durchspielen</h1>
          <p className="mt-4 text-lg text-soft">
            Ein KI-Anrufer spielt die Masche nach. Du übst, ruhig zu bleiben, nachzufragen und aufzulegen.
            Danach bekommst du eine kurze Rückmeldung.
          </p>

          <section className="mt-11" aria-labelledby="masche">
            <h2 id="masche" className="text-[26px]">
              1. Welche Masche möchtest du üben?
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {exercises.map((exercise) => {
                const available = Boolean(exercise.agentId);
                const selected = exercise.slug === scamSlug;
                return (
                  <li key={exercise.slug}>
                    <button
                      type="button"
                      disabled={!available}
                      aria-pressed={selected}
                      onClick={() => setScamSlug(exercise.slug)}
                      className={`${choice} ${selected ? on : off} disabled:cursor-not-allowed disabled:border-dashed disabled:opacity-60`}
                    >
                      <span className="font-display text-xl font-bold">{exercise.title}</span>
                      <span className="text-base text-mute">{available ? exercise.teaser : "Folgt bald"}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mt-11" aria-labelledby="stufe">
            <h2 id="stufe" className="text-[26px]">
              2. Wie schwer soll es sein?
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {difficulties.map((level) => (
                <li key={level.id}>
                  <button
                    type="button"
                    aria-pressed={difficulty === level.id}
                    onClick={() => setDifficulty(level.id)}
                    className={`${choice} ${difficulty === level.id ? on : off}`}
                  >
                    <span className="font-display text-xl font-bold">{level.title}</span>
                    <span className="text-base text-mute">{level.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-11" aria-labelledby="namen">
            <h2 id="namen" className="text-[26px]">
              3. Ein paar Angaben für mehr Echtheit
            </h2>
            <p className="mt-2 text-base text-mute">
              Nur Vornamen, alles freiwillig. Die Namen gelten nur für diesen einen Anruf und werden bei
              SicherNetz nicht gespeichert.
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-3">
              <label className="flex flex-col gap-2 font-bold">
                Wie wirst du genannt?
                <select
                  value={salutation}
                  onChange={(e) => setSalutation(e.target.value as Salutation)}
                  className={`${field} font-normal`}
                >
                  {salutations.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 font-bold">
                Dein Vorname
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  maxLength={30}
                  autoComplete="off"
                  placeholder="z. B. Walter"
                  className={`${field} font-normal`}
                />
              </label>
              <label className="flex flex-col gap-2 font-bold">
                Name des Enkels
                <input
                  value={relativeName}
                  onChange={(e) => setRelativeName(e.target.value)}
                  maxLength={30}
                  autoComplete="off"
                  placeholder="z. B. Max"
                  className={`${field} font-normal`}
                />
              </label>
            </div>
            {difficulty === "leicht" && (
              <p className="mt-3 text-base text-mute">
                Bei „Leicht“ nennt der Anrufer keine Namen – du kannst die Felder leer lassen.
              </p>
            )}
          </section>

          <section className="mt-11 rounded-[22px] border border-line bg-surface p-6" aria-labelledby="vorher">
            <h2 id="vorher" className="flex items-center gap-2 text-[26px]">
              <ShieldCheck className="size-6 text-accent" aria-hidden="true" />
              Bevor es losgeht
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-base text-soft">
              <li>Der Anrufer ist eine KI. Das sagt er dir auch gleich zu Beginn.</li>
              <li>Dein Browser fragt nach dem Mikrofon. Ohne Mikrofon geht die Übung nicht.</li>
              <li>
                Für die Stimme wird das Gespräch über unseren Dienstleister ElevenLabs verarbeitet. Erst nach
                deinem Klick wird eine Verbindung aufgebaut.
              </li>
              <li>Nenne keine echten Daten wie Adresse, Kontonummer, PIN oder Codewort.</li>
              <li>Du kannst jederzeit auflegen. Die Übung ist kurz und endet von selbst.</li>
            </ul>
            <label className="mt-5 flex cursor-pointer items-start gap-3 text-base font-bold">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 size-6 shrink-0 accent-[#4D8DFF]"
              />
              Verstanden. Ich möchte den Übungsanruf starten.
            </label>
          </section>

          <button
            type="button"
            className={`${btnPrimary} mt-8 w-full sm:w-auto`}
            disabled={!consent || !scam.agentId}
            onClick={start}
          >
            <Phone className="size-5" aria-hidden="true" />
            Anruf starten
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
