import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "designation", title: "Designation", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "introduction",
      title: "Hero introduction",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "prints",
      title: "Shuffle artwork",
      type: "array",
      description:
        "Choose three to five images for the home page. The first appears on top.",
      validation: (r) => r.min(3).max(5),
      of: [
        {
          type: "image",
          fields: [{ name: "alt", type: "string", title: "Image description" }],
        },
      ],
    }),
    defineField({ name: "about", title: "About text", type: "text", rows: 5 }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({
      name: "behanceUrl",
      title: "Behance portfolio URL",
      type: "url",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn profile URL",
      type: "url",
    }),
    defineField({
      name: "languages",
      title: "Languages",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "replaceProjects",
      title: "Show only Studio projects",
      description:
        "Hide all bundled projects once your own collection is ready.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "replaceExperiments",
      title: "Show only Studio playground images",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "resume",
      title: "Résumé (PDF)",
      type: "file",
      options: { accept: ".pdf" },
    }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [
        {
          type: "object",
          name: "educationItem",
          fields: [
            { name: "degree", title: "Degree", type: "string" },
            { name: "period", title: "Period", type: "string" },
            { name: "detail", title: "Specialisation", type: "string" },
            { name: "institution", title: "Institution", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "skills",
      title: "Design skills",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "software",
      title: "Software",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "exhibitions",
      title: "Exhibitions & workshops",
      type: "array",
      of: [
        {
          type: "object",
          name: "activityItem",
          fields: [
            { name: "name", title: "Name", type: "string" },
            { name: "detail", title: "Description", type: "string" },
            { name: "date", title: "Date", type: "string" },
            { name: "certificate", title: "Certificate", type: "image" },
          ],
        },
      ],
    }),
  ],
});
