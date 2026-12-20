export type Lesson = {
  slug: string;
  title: string;
  teaser: string;
  minutes: number;
  firstSentence: { channel: string; text: string; note: string };
  steps: { title: string; text: string }[];
  warningSigns: { title: string; text: string }[];
  rule: { headline: string; text: string };
};

const enkeltrick: Lesson = {
  slug: "enkeltrick",
  title: "Enkeltrick",
  teaser: "Jemand gibt sich am Telefon als Enkel oder Verwandter aus und braucht dringend Geld.",
  minutes: 2,
  firstSentence: {
    channel: "Anruf von einer unbekannten Nummer",
    text: "Hallo Oma, rate mal, wer hier ist!",
    note: "Die Person nennt keinen Namen. Sie wartet, bis du einen sagst – und gibt sich dann als genau diese Person aus.",
  },
  steps: [
    {
      title: "Vertrauen gewinnen",
      text: "Du sollst raten, wer anruft. Den Namen, den du nennst, übernimmt der Anrufer. Oft heißt es: „Ich habe eine neue Nummer.“",
    },
    {
      title: "Notlage und Zeitdruck",
      text: "Angeblich wird sofort viel Geld gebraucht – für einen Unfall, eine Wohnung oder eine Rechnung. Du sollst mit niemandem darüber sprechen.",
    },
    {
      title: "Übergabe an Fremde",
      text: "Der Anrufer kann nicht selbst kommen. Ein „Freund“ oder eine „Kollegin“ holt Geld oder Schmuck bei dir ab.",
    },
  ],
  warningSigns: [
    {
      title: "Du sollst raten, wer anruft",
      text: "Wer dich wirklich kennt, sagt seinen Namen.",
    },
    {
      title: "Es muss sofort und heimlich gehen",
      text: "Zeitdruck und Schweigen sind die wichtigsten Werkzeuge von Betrügern.",
    },
    {
      title: "Eine fremde Person holt Geld ab",
      text: "Deine Familie schickt keine Unbekannten an deine Tür.",
    },
  ],
  rule: {
    headline: "Auflegen. Selbst zurückrufen.",
    text: "Leg auf und ruf dein Familienmitglied unter der Nummer an, die du schon lange kennst. Echte Verwandte verstehen das.",
  },

};

export const lessons: Lesson[] = [enkeltrick];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export type ScamTopic = { slug: string; title: string; teaser: string };

/** Die sechs Maschen. Eine Lektion ist verfügbar, sobald sie in `lessons` steht. */
export const scamTopics: ScamTopic[] = [
  { slug: "enkeltrick", title: "Enkeltrick", teaser: enkeltrick.teaser },
  {
    slug: "schockanruf",
    title: "Schockanruf",
    teaser:
      "Ein weinender Anrufer, ein angeblicher Unfall und eine Kaution, die sofort fällig ist.",
  },
  {
    slug: "falsche-polizei",
    title: "Falsche Polizei",
    teaser: "Angebliche Beamte wollen dein Geld oder deinen Schmuck „in Sicherheit bringen“.",
  },
  {
    slug: "falscher-bankberater",
    title: "Falscher Bankberater",
    teaser:
      "Jemand von „deiner Bank“ bittet um eine TAN oder einen Code, um dein Konto zu schützen.",
  },
  {
    slug: "hallo-mama",
    title: "„Hallo Mama“ per WhatsApp",
    teaser:
      "Eine Nachricht von einer neuen Nummer – und kurz darauf die Bitte um eine Überweisung.",
  },
  {
    slug: "gewinnversprechen",
    title: "Gewinnversprechen",
    teaser: "Du hast angeblich gewonnen, sollst aber vorher eine Gebühr bezahlen.",
  },
];
