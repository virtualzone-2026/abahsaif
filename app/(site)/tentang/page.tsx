import InformationPage, { informationMetadata } from "@/components/InformationPage";
import { informationPages } from "@/lib/site-content";
const definition = informationPages[0];
export const dynamic = "force-dynamic";
export async function generateMetadata() { return informationMetadata(definition); }
export default function Page() { return <InformationPage definition={definition} />; }
