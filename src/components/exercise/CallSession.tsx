"use client";

import { ConversationProvider, useConversation } from "@elevenlabs/react";
import { useEffect, useRef, useState } from "react";
import { PhoneOff, Mic, Volume2 } from "lucide-react";

import { Wave } from "@/components/Logo";
import type { Difficulty } from "@/data/exercises";

export type CallSettings = {
  agentId: string;
  difficulty: Difficulty;
  salutation: string;
  userName: string;
  relativeName: string;
};

export type CallEnd = { seconds: number; reason: "ended" | "error"; message?: string };

type Props = { settings: CallSettings; onEnd: (end: CallEnd) => void };

/**
 * Der eigentliche KI-Übungsanruf. Diese Datei wird erst geladen, wenn jemand
 * auf „Anruf starten“ drückt – vorher gibt es keine Verbindung zu ElevenLabs.
 */
export default function CallSession(props: Props) {
  return (
    <ConversationProvider>
      <Call {...props} />
    </ConversationProvider>
  );
}

function Call({ settings, onEnd }: Props) {
  const startedAt = useRef<number | null>(null);
  const finished = useRef(false);
  const [seconds, setSeconds] = useState(0);

  const finish = (end: Omit<CallEnd, "seconds">) => {
    if (finished.current) return;
    finished.current = true;
    const total = startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : 0;
    onEnd({ ...end, seconds: total });
  };

  const conversation = useConversation({
    onConnect: () => {
      startedAt.current = Date.now();
    },
    onDisconnect: () => finish({ reason: "ended" }),
    onError: () =>
      finish({
        reason: "error",
        message:
          "Die Verbindung zum Übungsanruf hat nicht geklappt. Prüf bitte deine Internetverbindung und versuch es gleich noch einmal.",
      }),
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        finish({
          reason: "error",
          message:
            "Ohne Mikrofon geht die Übung nicht. Bitte erlaube den Zugriff und versuch es noch einmal.",
        });
        return;
      }
      if (cancelled) return;
      conversation.startSession({
        agentId: settings.agentId,
        connectionType: "webrtc",
        dynamicVariables: {
          schwierigkeit: settings.difficulty,
          anrede: settings.salutation,
          nutzer_name: settings.userName,
          enkel_name: settings.relativeName,
        },
      });
    })();
    return () => {
      cancelled = true;
      conversation.endSession();
    };
    // Nur einmal beim Öffnen starten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (conversation.status !== "connected") return;
    const timer = window.setInterval(() => {
      if (startedAt.current) setSeconds(Math.round((Date.now() - startedAt.current) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [conversation.status]);

  const connected = conversation.status === "connected";
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, "0");

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,.45)] sm:p-10">
      <p className="flex items-center justify-center gap-2 text-sm text-mute">
        <span className="blink size-2 rounded-full bg-signal" />
        KI-Übungsanruf · {settings.difficulty}
      </p>

      <div className="relative mx-auto mt-8 flex size-32 items-center justify-center">
        {connected && conversation.isSpeaking && (
          <>
            <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full border-2 border-accent" />
            <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full border-2 border-accent [animation-delay:.6s]" />
          </>
        )}
        <div
          aria-hidden="true"
          className={`flex size-32 items-center justify-center rounded-full transition-colors ${
            connected && conversation.isSpeaking ? "bg-accent text-bg" : "bg-raised text-ink"
          }`}
        >
          {connected && conversation.isSpeaking ? <Volume2 className="size-12" /> : <Mic className="size-12" />}
        </div>
      </div>

      <p className="mt-6 font-display text-[28px] font-bold" role="status" aria-live="polite">
        {!connected ? "Verbinde …" : conversation.isSpeaking ? "Der Anrufer spricht" : "Du bist dran"}
      </p>
      {connected && (
        <p className="mt-1 text-lg text-mute">
          {minutes}:{rest}
        </p>
      )}
      <div className={connected ? "opacity-100" : "opacity-30"}>
        <Wave bars={9} height={32} />
      </div>

      <button
        type="button"
        className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#E5484D] px-8 text-lg font-bold text-white transition hover:-translate-y-0.5 sm:w-auto"
        onClick={() => {
          conversation.endSession();
          finish({ reason: "ended" });
        }}
      >
        <PhoneOff className="size-5" aria-hidden="true" />
        Auflegen
      </button>
      <p className="mt-4 text-base text-mute">Auflegen ist immer richtig. Nenne in der Übung keine echten Daten.</p>
    </div>
  );
}
