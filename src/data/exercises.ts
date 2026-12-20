/**
 * Anruf-Übungen: welche Maschen es als KI-Übungsanruf gibt und wie man sie einstellt.
 * Die Agent-ID ist kein Geheimnis; sie benennt nur den Übungs-Anrufer bei ElevenLabs.
 */

export type Difficulty = "leicht" | "schwer";

export type Exercise = {
  slug: string;
  title: string;
  teaser: string;
  /** Leer, solange es für diese Masche noch keinen Übungs-Anrufer gibt. */
  agentId?: string;
  /** Wie der Anrufer sich ausgibt, zum Beispiel als Enkel. */
  callerRole: string;
  rule: string;
};

export const difficulties: { id: Difficulty; title: string; text: string }[] = [
  {
    id: "leicht",
    title: "Leicht",
    text: "Der Anrufer kennt keine Namen. Er wartet, bis du selbst einen sagst.",
  },
  {
    id: "schwer",
    title: "Schwer",
    text: "Der Anrufer kennt Namen aus deiner Familie und bleibt hartnäckig – wie bei gut vorbereiteten Betrügern.",
  },
];

export const salutations = ["Oma", "Opa", "Mama", "Papa"] as const;
export type Salutation = (typeof salutations)[number];

export const exercises: Exercise[] = [
  {
    slug: "enkeltrick",
    title: "Enkeltrick",
    teaser: "Ein angeblicher Enkel braucht dringend Geld.",
    agentId: "agent_2001ma9kegjgef7vqym55ye35pjy",
    callerRole: "Enkel oder Kind",
    rule: "Auflegen. Selbst zurückrufen.",
  },
  {
    slug: "schockanruf",
    title: "Schockanruf",
    teaser: "Ein Unfall, eine Kaution, es muss sofort gehen.",
    callerRole: "Polizei oder Angehörige",
    rule: "Auflegen. Selbst zurückrufen.",
  },
  {
    slug: "falsche-polizei",
    title: "Falsche Polizei",
    teaser: "„Ihr Geld ist bei der Bank nicht mehr sicher.“",
    callerRole: "Polizist",
    rule: "Die Polizei holt nie Geld ab. Ruf selbst die 110.",
  },
  {
    slug: "falscher-bankberater",
    title: "Falscher Bankberater",
    teaser: "Angeblich verdächtige Abbuchungen – und du sollst eine TAN nennen.",
    callerRole: "Bankmitarbeiter",
    rule: "Nenne nie eine PIN oder TAN am Telefon.",
  },
];

export function getExercise(slug: string): Exercise | undefined {
  return exercises.find((exercise) => exercise.slug === slug);
}

/** Erlaubt nur einfache Vornamen: Buchstaben, Leerzeichen, Bindestrich, höchstens 30 Zeichen. */
export function cleanName(value: string): string {
  return value
    .replace(/[^\p{L}\s-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 30);
}

export const defaultExercise: Exercise = exercises[0]!;
