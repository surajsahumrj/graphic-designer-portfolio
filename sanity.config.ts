"use client";

import { ImportPortfolio } from "./src/sanity/import-portfolio";
import { colorInput } from "@sanity/color-input";
import { projectId, dataset } from "./src/sanity/config";
import { defineConfig, defineSingleton } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { projectSchema } from "./src/sanity/schemaTypes/project";
import { siteSettingsSchema } from "./src/sanity/schemaTypes/siteSettings";
import { experimentSchema } from "./src/sanity/schemaTypes/experiment";

export default defineConfig({
  name: "shalini-verma",
  title: "Shalini Verma Studio",
  projectId,
  dataset,
  basePath: "/studio",
  document: {
    singletons: [
      defineSingleton({
        id: "profile",
        schemaType: "siteSettings",
        documentId: "portfolio-settings",
        title: "Site settings",
      }),
    ],
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Portfolio")
          .items([
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("experiment").title("Playground"),
            S.divider(),
            S.listItem().singleton("profile"),
          ]),
    }),
    colorInput(),
    visionTool(),
  ],
  tools:
    process.env.NEXT_PUBLIC_ENABLE_PORTFOLIO_IMPORT === "true"
      ? [
          {
            name: "import",
            title: "Import portfolio",
            component: ImportPortfolio,
          },
        ]
      : [],
  schema: { types: [projectSchema, siteSettingsSchema, experimentSchema] },
});
