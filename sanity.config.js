import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/studioStructure";
import { informationPages } from "./lib/site-content";

/** @type {import("sanity").WorkspaceOptions} */
const config = {
  name: "default",
  title: "Abah Saif Studio",
  projectId: "v9y48nrd",
  dataset: "production",
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schema.types,
    templates: previous => [
      ...previous.filter(template => template.schemaType !== "informationPage"),
      ...informationPages.map(page => ({
        id: page.id, title: page.title, schemaType: "informationPage", value: { title: page.title },
      })),
    ],
  },
  document: {
    newDocumentOptions: (previous, context) => context.creationContext.type === "global"
      ? previous.filter(template => !informationPages.some(page => page.id === template.templateId))
      : previous,
    actions: (previous, context) => context.schemaType === "informationPage"
      ? previous.filter(action => action.action !== "duplicate" && action.action !== "delete")
      : previous,
  },
};
export default config;
