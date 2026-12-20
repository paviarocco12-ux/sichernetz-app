"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function Quiz() {
  const [answer, setAnswer] = useState<"echt" | "fake" | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[18px_18px_18px_6px] bg-raised px-5 py-4 text-[19px]">
        „Hallo Mama, das ist meine neue Nummer. Mein Handy ist kaputt. Kannst du heute noch eine
        Rechnung für mich zahlen?“
      </div>
      <div className="flex flex-wrap gap-3">
        {(
          [
            ["echt", "Echt", "border-mint"],
            ["fake", "Fake", "border-signal"],
          ] as const
        ).map(([id, label, border]) => (
          <button
            key={id}
            type="button"
            aria-pressed={answer === id}
            onClick={() => setAnswer(id)}
            className={`min-h-[52px] flex-[1_1_160px] rounded-xl border bg-transparent text-[17px] font-bold transition hover:-translate-y-0.5 ${border} ${
              answer === id ? "bg-white/5" : ""
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {answer && (
            <motion.p
              key={answer}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`rounded-[14px] px-4.5 py-4 ${answer === "fake" ? "bg-mint/12" : "bg-signal/12"}`}
            >
              <b className={answer === "fake" ? "text-mint" : "text-signal-light"}>
                {answer === "fake" ? "Richtig, das ist Fake." : "Vorsicht, das ist Fake."}
              </b>{" "}
              Neue Nummer plus Geldwunsch ist die „Hallo Mama“-Masche. Ruf die alte Nummer an und frag
              nach.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
