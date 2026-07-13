import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Bewertung",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Bewertungstext",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "rating",
      title: "Sterne (1-5)",
      type: "number",
      validation: (rule) => rule.min(1).max(5).required(),
    }),
    defineField({
      name: "order",
      title: "Reihenfolge",
      type: "number",
    }),
  ],
});
