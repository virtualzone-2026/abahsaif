import type { SchemaTypeDefinition } from "sanity";
import post from "./post";
import informationPage from "./informationPage";
export const schema: { types: SchemaTypeDefinition[] } = { types: [post, informationPage] };
