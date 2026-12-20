"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { Wave } from "@/components/Logo";

const steps = [
  { kind: "caller", text: "„Oma, ich bin's! Ich hatte einen Unfall und brauche sofort Geld.“" },
  { kind: "sign", text: "Warnsignal erkannt: Zeitdruck + Geld" },
  { kind: "you", text: "„Ich lege auf und rufe dich selbst zurück.“" },
  { kind: "result", text: "" },
] as const;

/** Nachgestellter Übungsanruf, der sich Schritt für Schritt aufbaut und dann neu beginnt. */
export function CallDemo() {
  const reduce = useReducedMotion();
  const [step, setShown] = useState(0);
  const shown = reduce ? steps.length : step;
  const [seconds, setSeconds] = useState(71);

  useEffect(() => {
    if (reduce) return;
    const tick = window.setInterval(() => setShown((n) => (n >= steps.length + 2 ? 0 : n + 1)), 1300);
    const clock = window.setInterval(() => setSeconds((s) => (s >= 179 ? 60 : s + 1)), 1000);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(clock);
    };
  }, [reduce]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div
      className="w-full max-w-[400px] rounded-[28px] border border-line bg-surface p-6 shadow-[0_30px_80px_rgba(0,0,0,.45)]"
      role="img"
      aria-label="Beispiel einer Übung: Der KI-Anrufer gibt sich als Enkel aus und will Geld. Du erkennst das Warnsignal und legst auf. Ergebnis: bestanden."
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-mute">Übung · Enkeltrick</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/12 px-2.5 py-1 text-[13px] font-bold text-signal-light">
          <span className="blink size-[7px] rounded-full bg-signal" />
          LIVE {mm}:{ss}
        </span>
      </div>
      <div className="my-4">
        <Wave />
      </div>
      <div className="flex min-h-[260px] flex-col gap-2.5 text-base" aria-hidden="true">
        <AnimatePresence>
          {steps.slice(0, Math.min(shown, steps.length)).map((step) => (
            <motion.div
              key={step.kind}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className={
                step.kind === "caller"
                  ? "rounded-[14px_14px_14px_4px] bg-raised px-3.5 py-2.5"
                  : step.kind === "sign"
                    ? "self-start rounded-[10px] border border-signal/40 px-2.5 py-1 text-sm font-bold text-signal-light"
                    : step.kind === "you"
                      ? "max-w-[85%] self-end rounded-[14px_14px_4px_14px] bg-accent px-3.5 py-2.5 font-medium text-bg"
                      : "mt-1 flex items-center justify-between border-t border-line pt-3.5"
              }
            >
              {step.kind === "caller" && <span className="block text-xs text-mute">Anrufer · KI-Stimme</span>}
              {step.kind === "result" ? (
                <>
                  <span className="font-bold text-mint">Bestanden</span>
                  <span className="font-display text-[26px] font-bold">
                    3/3 <span className="font-sans text-sm font-medium text-mute">Warnsignale</span>
                  </span>
                </>
              ) : (
                step.text
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
