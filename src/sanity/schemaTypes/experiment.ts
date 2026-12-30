import { defineField, defineType } from "sanity";

export const experimentSchema = defineType({
  name: "experiment",
  title: "Playground experiment",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({ name: "artwork", title: "Original artwork", type: "image", options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: "alt", title: "Image description", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "published", title: "Published", type: "boolean", initialValue: false }),
  ],
  orderings: [{ title: "Display order", name: "experimentOrder", by: [{ field: "order", direction: "asc" }] }],
});
