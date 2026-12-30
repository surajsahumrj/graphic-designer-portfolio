import { defineCliConfig } from "sanity/cli";
import { projectId, dataset } from "./src/sanity/config";

export default defineCliConfig({ api: { projectId, dataset } });
