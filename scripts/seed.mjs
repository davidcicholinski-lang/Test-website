import { createClient } from "@sanity/client";
import { config } from "dotenv";

config({ path: ".env.local" });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-06-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const siteSettings = {
  _id: "siteSettings",
  _type: "siteSettings",
  title: "Friseur Hanne",
  claim: "Ihr Friseursalon in Lindau-Reutin — seit vielen Jahren mit Herz dabei",
  inhaberin: "Hannelore Weiler",
  address: {
    street: "Rickenbacher Str. 30",
    zip: "88131",
    city: "Lindau (Bodensee)",
    district: "Reutin",
  },
  phone: "08382 6470",
  whatsapp: "4983826470",
  email: "info@friseur-hanne.de",
  googleRating: 4.8,
  googleReviewCount: 78,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rickenbacher+Str.+30+88131+Lindau",
  openingHours: [
    { _key: "d1", days: "Dienstag – Freitag", hours: "08:30 – 18:00 Uhr" },
    { _key: "d2", days: "Samstag", hours: "08:00 – 13:00 Uhr" },
    { _key: "d3", days: "Montag & Sonntag", hours: "geschlossen" },
  ],
  socialLinks: [
    { _key: "s1", platform: "Instagram", url: "https://instagram.com" },
    { _key: "s2", platform: "Facebook", url: "https://facebook.com" },
  ],
  seoDescription:
    "Friseur Hanne in Lindau-Reutin: Haarschnitt, Farbe & Balayage, Styling. Inhabergeführt, 4,8★ bei Google. Termine unter 08382 6470.",
};

const services = [
  { title: "Damenhaarschnitt", description: "inkl. Waschen, Schneiden, Föhnen", price: "ab 42 €", category: "damen", order: 1 },
  { title: "Waschen, Schneiden, Föhnen (Kurzhaar)", description: "für kurze bis mittlere Haarlängen", price: "ab 34 €", category: "damen", order: 2 },
  { title: "Föhnfrisur", description: "ohne Schnitt, für den besonderen Anlass", price: "ab 24 €", category: "damen", order: 3 },
  { title: "Herrenhaarschnitt", description: "Schneiden mit Schere und Maschine", price: "ab 26 €", category: "herren", order: 1 },
  { title: "Bart trimmen", description: "Konturenschnitt und Pflege", price: "ab 12 €", category: "herren", order: 2 },
  { title: "Kinderhaarschnitt", description: "bis 12 Jahre", price: "ab 18 €", category: "herren", order: 3 },
  { title: "Färben komplett", description: "Ansatz und Längen, inkl. Pflege", price: "ab 58 €", category: "farbe", order: 1 },
  { title: "Balayage", description: "sanfter, natürlicher Verlauf", price: "ab 95 €", category: "farbe", order: 2 },
  { title: "Strähnen (Folie)", description: "je nach Aufwand und Kopfgröße", price: "ab 65 €", category: "farbe", order: 3 },
  { title: "Intensivpflege-Kur", description: "für strapaziertes Haar", price: "ab 15 €", category: "pflege", order: 1 },
  { title: "Dauerwelle", description: "inkl. Schnitt und Föhnen", price: "ab 75 €", category: "pflege", order: 2 },
  { title: "Hochsteckfrisur", description: "für Hochzeit, Ball & Feste", price: "ab 45 €", category: "pflege", order: 3 },
];

const team = [
  {
    name: "Hannelore Weiler",
    role: "Inhaberin & Meisterfriseurin",
    bio: "Seit über 25 Jahren mit Leidenschaft für ihr Handwerk — und ein offenes Ohr für jede Kundin und jeden Kunden.",
    order: 1,
  },
  {
    name: "Team Friseur Hanne",
    role: "Friseurmeister:innen & Auszubildende",
    bio: "Ein eingespieltes Team, das Lindau und Reutin seit Jahren mit Schnitt, Farbe und guter Beratung verwöhnt.",
    order: 2,
  },
];

const testimonials = [
  { name: "Sabine M.", text: "Seit Jahren meine erste Adresse in Reutin. Immer freundlich, immer ein gutes Ergebnis.", rating: 5, order: 1 },
  { name: "Karin B.", text: "Tolle Beratung zur Balayage, das Ergebnis war genau das, was ich mir vorgestellt hatte.", rating: 5, order: 2 },
  { name: "Thomas R.", text: "Unkompliziert, schnell einen Termin bekommen, sehr sauberer Herrenschnitt.", rating: 4, order: 3 },
];

async function run() {
  console.log("Seeding siteSettings...");
  await client.createOrReplace(siteSettings);

  console.log("Seeding services...");
  for (const s of services) {
    await client.create({ _type: "service", ...s });
  }

  console.log("Seeding team members...");
  for (const t of team) {
    await client.create({ _type: "teamMember", ...t });
  }

  console.log("Seeding testimonials...");
  for (const t of testimonials) {
    await client.create({ _type: "testimonial", ...t });
  }

  console.log("Done.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
