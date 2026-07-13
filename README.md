# Friseur Hanne — Website

Produktions-Website für Friseur Hanne (Lindau-Reutin), gebaut mit Next.js
(App Router, TypeScript, Tailwind CSS) und Sanity als Headless-CMS.

## Design-Konzept

Siehe [`DESIGN.md`](./DESIGN.md) für Farb-, Typografie- und Layout-Konzept.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

Ohne Sanity-Konfiguration läuft die Seite mit Platzhalter-Inhalten
(`src/sanity/lib/fallback-data.ts`).

### Sanity anbinden

1. Werte aus `sanity-env.example.txt` in eine neue Datei `.env.local` kopieren
   und mit den echten Projektdaten befüllen.
2. `npm run dev` neu starten — Inhalte werden dann live aus Sanity geladen.
3. Studio ist unter `/studio` erreichbar.

## Build

```bash
npm run build
```

## Was die Inhaberin vor Go-Live noch selbst einpflegen sollte (im Studio unter `/studio`)

- Echte Fotos: Hero-Bild, Team-Fotos, Galerie-Bilder (aktuell lizenzfreie
  Platzhalterbilder von Unsplash)
- Finale, echte Preise und Leistungsbeschreibungen
- Echte Google-Bewertungen (aktuell Platzhaltertexte)
- Öffnungszeiten prüfen/aktualisieren
- Social-Media-Links (Instagram/Facebook) aktualisieren
