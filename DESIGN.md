# Design-Konzept — Friseur Hanne

## Ausgangspunkt
Lindau liegt am Bodensee: Licht auf Wasser, warmer Vormittagsnebel über dem See,
Kies- und Kalksteinfassaden der Altstadt, dazu das Handwerk eines Friseursalons —
Schere, Struktur, präzise Linien. Das Konzept heißt **„Seelicht"**: helle,
wasserklare Flächen kombiniert mit einem satten, unaufgeregten Blaugrün als
Ankerfarbe (See bei bewölktem Himmel, nicht Postkarten-Türkis) und einem warmen
Kupfer-Rostton als Handwerks-Akzent (erinnert an Kupferkessel, Föhnhitze,
Herbstlicht — bewusst k e i n Terrakotta/Creme-Muster und kein Neon-auf-Schwarz).

## Farbpalette (6 benannte Werte)
| Name | Hex | Verwendung |
|---|---|---|
| Seeblau (Primär, dunkel) | `#1F3A3D` | Headlines, Footer, dunkle Flächen |
| Seeglanz (Primär, Akzent) | `#3F7C82` | Buttons, Links, Icons |
| Kupferrost (Sekundär-Akzent) | `#B5602F` | CTAs, Preis-Highlights, Signature-Linie |
| Nebelweiß (Hintergrund hell) | `#F6F3EC` | Seitenhintergrund |
| Kieselgrau (Neutral) | `#8C8A82` | Fließtext-Grau, Trennlinien |
| Muschelweiß (Karten) | `#FFFFFF` | Card-Flächen auf Nebelweiß |

Bewusste Abgrenzung von generischen KI-Defaults: keine Creme+Terrakotta-Serifen-
Kombi, kein Fast-Schwarz+Neon, kein reines Zeitungs-Broadsheet-Layout.

## Typografie (2 Rollen)
- **Display:** „Fraunces" (variabler Serif mit weichen, leicht organischen
  Formen — wirkt handwerklich-warm, nicht klassizistisch-steif wie Times/Playfair).
  Für H1–H3, Zitate, Preis-Zahlen.
- **Text:** „Inter" für Fließtext, Navigation, Formulare — hohe Lesbarkeit,
  neutral, funktioniert gut mobil.

## Signature-Element
Eine geschwungene, dünne **„Wasserlinie"** (SVG-Pfad, einer Wellenlinie am
Seeufer nachempfunden) trennt Sektionen statt harter Balken/Diagonalen. Sie
taucht in Kupferrost als wiederkehrendes Motiv auf: unter dem Hero-Titel, als
Trenner zwischen Sektionen, als Rahmenakzent um das Titelfoto im Team-Bereich.
Sie ersetzt generische Icon-Divider und macht die Seite wiedererkennbar.

## Layout-Prinzipien
- Grosszügige Weißräume auf Nebelweiß, Content in ruhigen 12-Spalten-Grids.
- Karten mit dezentem Schatten (kein hartes Neumorphism/Glassmorphism-Cliché).
- Mobile-first: Hero-Bild oben, Sticky-CTA-Leiste ("Anrufen" / "Termin anfragen")
  auf Mobile am unteren Bildschirmrand.
- Sichtbarer Fokusring (Kupferrost, 2px, Offset) auf allen interaktiven Elementen.
- `prefers-reduced-motion`: alle Scroll-/Fade-Animationen werden deaktiviert
  bzw. auf sofortige Zustände reduziert.

## Seitenstruktur
1. Header/Nav (sticky, transparent → Seeblau on scroll)
2. Hero (Claim, Bewertungs-Badge 4,8★/78, primäre CTA „Termin anfragen")
3. Leistungen & Preise (Sanity: `service`, gruppiert nach Kategorie)
4. Team (Sanity: `teamMember`)
5. Galerie (Sanity: `galleryImage`, Kategorie-Filter)
6. Bewertungen (Sanity: `testimonial`)
7. Öffnungszeiten & Anfahrt (Sanity: `siteSettings`, Karte/Adresse)
8. Kontakt / Terminanfrage (Formular + Telefon/WhatsApp-CTA)
9. Footer (Kontaktdaten, Social, Impressum-Platzhalter)
