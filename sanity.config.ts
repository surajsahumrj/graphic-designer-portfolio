"use client";

import { ImportPortfolio } from "./src/sanity/import-portfolio";
import { colorInput } from "@sanity/color-input";
import { projectId, dataset } from "./src/sanity/config";
import { defineConfig } from "sanity";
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
  plugins: [structureTool(), colorInput(), visionTool()],
  tools: [
    { name: "import", title: "Import portfolio", component: ImportPortfolio },
  ],
  schema: { types: [projectSchema, siteSettingsSchema, experimentSchema] },
});
