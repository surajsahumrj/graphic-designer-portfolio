import { defineField, defineType } from "sanity";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "profile", title: "Profile", default: true },
    { name: "contact", title: "Contact", default: false },
    { name: "background", title: "Background", default: false },
    { name: "collections", title: "Collections", default: false },
  ],
  fields: [
    defineField({
      name: "name",
      group: "profile",
      title: "Name",
      type: "string",
    }),
    defineField({
      name: "designation",
      group: "profile",
      title: "Designation",
      type: "string",
    }),
    defineField({
      name: "location",
      group: "profile",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "introduction",
      group: "profile",
      title: "Hero introduction",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "prints",
      group: "profile",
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
    defineField({
      name: "about",
      group: "profile",
      title: "About text",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "email",
      group: "contact",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "phone",
      group: "contact",
      title: "Phone",
      type: "string",
    }),
    defineField({
      name: "behanceUrl",
      group: "contact",
      title: "Behance portfolio URL",
      type: "url",
    }),
    defineField({
      name: "linkedinUrl",
      group: "contact",
      title: "LinkedIn profile URL",
      type: "url",
    }),
    defineField({
      name: "languages",
      group: "background",
      title: "Languages",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "replaceProjects",
      group: "collections",
      title: "Show only Studio projects",
      description:
        "Hide all bundled projects once your own collection is ready.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "replaceExperiments",
      group: "collections",
      title: "Show only Studio playground images",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "resume",
      group: "contact",
      title: "Résumé (PDF)",
      type: "file",
      options: { accept: ".pdf" },
    }),
    defineField({
      name: "education",
      group: "background",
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
      group: "background",
      title: "Design skills",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "software",
      group: "background",
      title: "Software",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "exhibitions",
      group: "background",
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
