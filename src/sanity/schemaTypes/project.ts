import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["Brand Identity", "Packaging", "Editorial", "Advertising", "Campaign", "Illustration", "Typography", "Photography", "UI/UX", "Experiment"] } }),
    defineField({ name: "discipline", title: "Discipline", type: "string" }),
    defineField({ name: "year", title: "Year", type: "string" }),
    defineField({ name: "accent", title: "Accent colour", type: "color" }),
    defineField({ name: "surface", title: "Surface colour", type: "color" }),
    defineField({ name: "status", title: "Status", type: "string", options: { list: ["Published", "Draft", "Ongoing"] } }),
    defineField({ name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } }),
    defineField({ name: "heroImage", title: "Hero artwork", type: "image", options: { hotspot: true } }),
    defineField({ name: "overview", title: "Overview", type: "text", rows: 4 }),
    defineField({ name: "brief", title: "Design brief", type: "text", rows: 5 }),
    defineField({
      name: "sections",
      title: "Case study sections",
      type: "array",
      of: [
        { type: "object", name: "textSection", fields: [
          { name: "heading", type: "string" },
          { name: "body", type: "text", rows: 5 },
          { name: "image", type: "image", options: { hotspot: true } },
        ] },
      ],
    }),
  ],
  orderings: [{ title: "Project order", name: "projectOrder", by: [{ field: "_createdAt", direction: "asc" }] }],
});
