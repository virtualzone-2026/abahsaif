import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.embedded.config";
export const dynamic = "force-static";
export default function StudioPage() { return <NextStudio config={config} />; }
