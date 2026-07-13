import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Website-Einstellungen",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Salonname",
      type: "string",
      initialValue: "Friseur Hanne",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "claim",
      title: "Claim / Slogan",
      type: "string",
      description: "Kurzer Satz unter dem Salonnamen im Hero-Bereich",
    }),
    defineField({
      name: "inhaberin",
      title: "Inhaberin",
      type: "string",
      initialValue: "Hannelore Weiler",
    }),
    defineField({
      name: "address",
      title: "Adresse",
      type: "object",
      fields: [
        defineField({ name: "street", title: "Straße & Hausnummer", type: "string" }),
        defineField({ name: "zip", title: "PLZ", type: "string" }),
        defineField({ name: "city", title: "Ort", type: "string" }),
        defineField({ name: "district", title: "Ortsteil", type: "string" }),
      ],
    }),
    defineField({
      name: "phone",
      title: "Telefonnummer",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp-Nummer (mit Ländercode, z.B. 4983826470)",
      type: "string",
    }),
    defineField({
      name: "email",
      title: "E-Mail",
      type: "string",
    }),
    defineField({
      name: "googleRating",
      title: "Google-Bewertung (Sternewert, z.B. 4.8)",
      type: "number",
    }),
    defineField({
      name: "googleReviewCount",
      title: "Anzahl Google-Bewertungen",
      type: "number",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Google Maps Link",
      type: "url",
    }),
    defineField({
      name: "openingHours",
      title: "Öffnungszeiten",
      type: "array",
      of: [
        {
          type: "object",
          name: "openingHoursRow",
          fields: [
            defineField({ name: "days", title: "Tag(e)", type: "string" }),
            defineField({ name: "hours", title: "Uhrzeit", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              title: "Plattform",
              type: "string",
              options: {
                list: ["Instagram", "Facebook", "TikTok"],
              },
            }),
            defineField({ name: "url", title: "URL", type: "url" }),
          ],
        },
      ],
    }),
    defineField({
      name: "seoDescription",
      title: "SEO-Beschreibung",
      type: "text",
      rows: 3,
    }),
  ],
});
