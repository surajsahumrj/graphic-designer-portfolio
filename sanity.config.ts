"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { projectSchema } from "./src/sanity/schemaTypes/project";
import { siteSettingsSchema } from "./src/sanity/schemaTypes/siteSettings";
import { experimentSchema } from "./src/sanity/schemaTypes/experiment";

export default defineConfig({
  name: "shalini-verma",
  title: "Shalini Verma Studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "replace-with-sanity-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: { types: [projectSchema, siteSettingsSchema, experimentSchema] },
});
