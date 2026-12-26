import { createClient } from "@sanity/client";
export const client = createClient({
  projectId: "v9y48nrd",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  perspective: "published",
  requestTagPrefix: "abahsaif",
});
