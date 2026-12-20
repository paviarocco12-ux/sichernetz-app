import type { Metadata } from "next";

import { ExerciseFlow } from "@/components/exercise/ExerciseFlow";

export const metadata: Metadata = {
  title: "Anruf-Übung: Betrugsanruf gefahrlos durchspielen | SicherNetz",
  description:
    "Übe einen nachgestellten Betrugsanruf direkt im Browser. Ein KI-Anrufer spielt den Enkeltrick – du übst, ruhig zu bleiben und aufzulegen.",
};

export default function UebungPage() {
  return <ExerciseFlow />;
}
