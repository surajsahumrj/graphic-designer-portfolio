import { defineField, defineType } from "sanity";

export const projectSchema = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "artwork", title: "Artwork", default: false },
    { name: "story", title: "Story", default: false },
  ],
  fields: [
    defineField({
      name: "title",
      group: "basics",
      title: "Project name",
      description:
        "The smaller caption below the design discipline, for example Pop Pop.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      group: "basics",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule
          .required()
          .custom(
            (value) =>
              !value?.current ||
              /^[a-z0-9_-]+$/i.test(value.current) ||
              "Use letters, numbers, hyphens or underscores.",
          ),
    }),
    defineField({
      name: "category",
      group: "basics",
      title: "Category",
      type: "string",
    }),
    defineField({
      name: "discipline",
      group: "basics",
      title: "Design discipline (main heading)",
      description:
        "What you designed, for example Packaging design. Shown first on the homepage and project page. Leave blank to use the category.",
      type: "string",
    }),
    defineField({
      name: "year",
      group: "basics",
      title: "Year",
      type: "string",
    }),
    defineField({
      name: "accent",
      group: "artwork",
      title: "Accent colour",
      type: "color",
    }),
    defineField({
      name: "surface",
      group: "artwork",
      title: "Surface colour",
      type: "color",
    }),
    defineField({
      description:
        "This controls visibility in the portfolio. To keep a project private, leave the document unpublished.",
      name: "status",
      group: "basics",
      title: "Status",
      type: "string",
      options: { list: ["Published", "Draft", "Ongoing"] },
      initialValue: "Draft",
    }),
    defineField({
      name: "order",
      group: "basics",
      title: "Display order",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "featured",
      group: "basics",
      title: "Featured project",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "thumbnail",
      group: "artwork",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "thumbnailFit",
      group: "artwork",
      type: "string",
      title: "Cover layout",
      description:
        "Auto frames wide panoramas and vertical artwork. Use the image hotspot to direct a cropped preview.",
      options: {
        list: [
          { title: "Auto", value: "auto" },
          { title: "Show full design", value: "frame" },
          {
            title: "Illustration on a light tint (white artwork background)",
            value: "illustration",
          },
          { title: "Fill cover", value: "fill" },
        ],
      },
    }),
    defineField({
      name: "thumbnailAlt",
      group: "artwork",
      title: "Thumbnail description",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      group: "artwork",
      title: "Hero artwork",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroAlt",
      group: "artwork",
      title: "Hero image description",
      type: "string",
    }),
    defineField({
      name: "overview",
      group: "story",
      title: "Overview",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "brief",
      group: "story",
      title: "Design brief",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "sections",
      group: "story",
      title: "Case study sections",
      type: "array",
      of: [
        {
          type: "object",
          name: "textSection",
          fields: [
            { name: "heading", type: "string" },
            { name: "body", type: "text", rows: 5 },
            { name: "image", type: "image", options: { hotspot: true } },
            { name: "alt", type: "string" },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "discipline", media: "thumbnail" },
  },
  orderings: [
    {
      title: "Project order",
      name: "projectOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});
