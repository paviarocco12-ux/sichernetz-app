/** Inhalte der Startseite. Seiten zeigen diese Daten nur an. */

export type Scam = {
  slug: string;
  num: string;
  title: string;
  line: string;
  teaser: string;
  /** Beschreibung für das spätere Foto. */
  photo: string;
};

export const scams: Scam[] = [
  {
    slug: "schockanruf",
    num: "01",
    title: "Schockanruf",
    line: "„Mama, ich hatte einen Unfall …“",
    teaser: "Ein weinender Anrufer, ein angeblicher Unfall und eine Kaution, die sofort fällig ist.",
    photo: "Ältere Frau am Telefon, besorgt",
  },
  {
    slug: "falsche-polizei",
    num: "02",
    title: "Falsche Polizei",
    line: "„Hier ist die Kriminalpolizei …“",
    teaser: "Angebliche Beamte wollen dein Geld oder deinen Schmuck „in Sicherheit bringen“.",
    photo: "Mann am Telefon an der Haustür",
  },
  {
    slug: "falscher-bankberater",
    num: "03",
    title: "Falscher Bankberater",
    line: "„Ihr Konto wurde gehackt …“",
    teaser: "Jemand von „deiner Bank“ bittet um eine TAN oder einen Code.",
    photo: "Paar am Küchentisch mit Bankkarte",
  },
  {
    slug: "enkeltrick",
    num: "04",
    title: "Enkeltrick",
    line: "„Rate mal, wer dran ist!“",
    teaser: "Jemand gibt sich als Enkel aus und braucht dringend Geld.",
    photo: "Opa mit Festnetztelefon im Sessel",
  },
  {
    slug: "hallo-mama",
    num: "05",
    title: "„Hallo Mama“",
    line: "„Das ist meine neue Nummer …“",
    teaser: "Eine Nachricht von einer neuen Nummer – und kurz darauf die Bitte um Geld.",
    photo: "Mutter liest Nachricht auf dem Handy",
  },
  {
    slug: "gewinnversprechen",
    num: "06",
    title: "Gewinnversprechen",
    line: "„Sie haben gewonnen!“",
    teaser: "Du hast angeblich gewonnen, sollst aber vorher eine Gebühr bezahlen.",
    photo: "Seniorin öffnet Brief, überrascht",
  },
];

export type Plan = {
  tag: string;
  count: string;
  unit: string;
  desc: string;
  price: string;
  cta: string;
  style: "start" | "normal" | "family";
};

export const plans: Plan[] = [
  {
    tag: "Start-Übung",
    count: "1",
    unit: "Übung inklusive",
    desc: "Für jedes neue Konto, nach Bestätigung der Handynummer.",
    price: "0 €",
    cta: "Starten",
    style: "start",
  },
  {
    tag: "Paket",
    count: "3",
    unit: "Übungen",
    desc: "Die wichtigsten Maschen einmal üben. 3,30 € pro Übung.",
    price: "9,90 €",
    cta: "Auswählen",
    style: "normal",
  },
  {
    tag: "Paket",
    count: "5",
    unit: "Übungen",
    desc: "Üben, wiederholen, sicher werden. 2,98 € pro Übung.",
    price: "14,90 €",
    cta: "Auswählen",
    style: "normal",
  },
  {
    tag: "Familienpaket",
    count: "10",
    unit: "Übungen",
    desc: "Für dich, deine Eltern und Großeltern. 2,49 € pro Übung.",
    price: "24,90 €",
    cta: "Auswählen",
    style: "family",
  },
];

export const promises = ["Daten in der EU", "Nie heimliche Anrufe", "KI immer gekennzeichnet"];
