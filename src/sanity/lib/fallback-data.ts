/**
 * Platzhalter-Inhalte für den Fall, dass Sanity noch nicht befüllt/konfiguriert ist.
 * Alle Werte werden im Sanity Studio (/studio) editierbar sein und sollten vor
 * Go-Live durch echte Daten der Inhaberin ersetzt werden (siehe README).
 */
import type { Service, SiteSettings, TeamMember, Testimonial } from "./types";

export const fallbackSiteSettings: SiteSettings = {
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
    { days: "Dienstag – Freitag", hours: "08:30 – 18:00 Uhr" },
    { days: "Samstag", hours: "08:00 – 13:00 Uhr" },
    { days: "Montag & Sonntag", hours: "geschlossen" },
  ],
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com" },
    { platform: "Facebook", url: "https://facebook.com" },
  ],
  seoDescription:
    "Friseur Hanne in Lindau-Reutin: Haarschnitt, Farbe & Balayage, Styling. Inhabergeführt, 4,8★ bei Google. Termine unter 08382 6470.",
};

// Platzhalter-Preise — werden später über Sanity durch echte Preise ersetzt.
export const fallbackServices: Service[] = [
  { _id: "d1", title: "Damenhaarschnitt", description: "inkl. Waschen, Schneiden, Föhnen", price: "ab 42 €", category: "damen", order: 1 },
  { _id: "d2", title: "Waschen, Schneiden, Föhnen (Kurzhaar)", description: "für kurze bis mittlere Haarlängen", price: "ab 34 €", category: "damen", order: 2 },
  { _id: "d3", title: "Föhnfrisur", description: "ohne Schnitt, für den besonderen Anlass", price: "ab 24 €", category: "damen", order: 3 },
  { _id: "h1", title: "Herrenhaarschnitt", description: "Schneiden mit Schere und Maschine", price: "ab 26 €", category: "herren", order: 1 },
  { _id: "h2", title: "Bart trimmen", description: "Konturenschnitt und Pflege", price: "ab 12 €", category: "herren", order: 2 },
  { _id: "h3", title: "Kinderhaarschnitt", description: "bis 12 Jahre", price: "ab 18 €", category: "herren", order: 3 },
  { _id: "f1", title: "Färben komplett", description: "Ansatz und Längen, inkl. Pflege", price: "ab 58 €", category: "farbe", order: 1 },
  { _id: "f2", title: "Balayage", description: "sanfter, natürlicher Verlauf", price: "ab 95 €", category: "farbe", order: 2 },
  { _id: "f3", title: "Strähnen (Folie)", description: "je nach Aufwand und Kopfgröße", price: "ab 65 €", category: "farbe", order: 3 },
  { _id: "p1", title: "Intensivpflege-Kur", description: "für strapaziertes Haar", price: "ab 15 €", category: "pflege", order: 1 },
  { _id: "p2", title: "Dauerwelle", description: "inkl. Schnitt und Föhnen", price: "ab 75 €", category: "pflege", order: 2 },
  { _id: "p3", title: "Hochsteckfrisur", description: "für Hochzeit, Ball & Feste", price: "ab 45 €", category: "pflege", order: 3 },
];

// Platzhalter-Team — Fotos vor Go-Live durch echte Teamfotos ersetzen.
export const fallbackTeam: TeamMember[] = [
  {
    _id: "t1",
    name: "Hannelore Weiler",
    role: "Inhaberin & Meisterfriseurin",
    bio: "Seit über 25 Jahren mit Leidenschaft für ihr Handwerk — und ein offenes Ohr für jede Kundin und jeden Kunden.",
  },
  {
    _id: "t2",
    name: "Team Friseur Hanne",
    role: "Friseurmeister:innen & Auszubildende",
    bio: "Ein eingespieltes Team, das Lindau und Reutin seit Jahren mit Schnitt, Farbe und guter Beratung verwöhnt.",
  },
];

// Platzhalter-Bewertungen — echte Google-Bewertungen später über Sanity einpflegen.
export const fallbackTestimonials: Testimonial[] = [
  {
    _id: "r1",
    name: "Sabine M.",
    text: "Seit Jahren meine erste Adresse in Reutin. Immer freundlich, immer ein gutes Ergebnis.",
    rating: 5,
  },
  {
    _id: "r2",
    name: "Karin B.",
    text: "Tolle Beratung zur Balayage, das Ergebnis war genau das, was ich mir vorgestellt hatte.",
    rating: 5,
  },
  {
    _id: "r3",
    name: "Thomas R.",
    text: "Unkompliziert, schnell einen Termin bekommen, sehr sauberer Herrenschnitt.",
    rating: 4,
  },
];

// Platzhalter-Bilder (lizenzfrei) — vor Go-Live durch echte Fotos aus dem Salon ersetzen.
export const fallbackGallery: {
  _id: string;
  url: string;
  alt: string;
  category: "salon" | "frisuren" | "team";
}[] = [
  {
    _id: "g1",
    url: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&q=80",
    alt: "Platzhalter: Friseursalon-Innenraum, hell und einladend",
    category: "salon",
  },
  {
    _id: "g2",
    url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200&q=80",
    alt: "Platzhalter: Haarschnitt in Arbeit",
    category: "frisuren",
  },
  {
    _id: "g3",
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80",
    alt: "Platzhalter: Frisierstuhl und Spiegel im Salon",
    category: "salon",
  },
  {
    _id: "g4",
    url: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=1200&q=80",
    alt: "Platzhalter: Föhnstyling im Salon",
    category: "frisuren",
  },
  {
    _id: "g5",
    url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1200&q=80",
    alt: "Platzhalter: Styling-Produkte im Regal",
    category: "salon",
  },
  {
    _id: "g6",
    url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1200&q=80",
    alt: "Platzhalter: Fertige Frisur von hinten",
    category: "frisuren",
  },
];
