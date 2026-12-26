import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getInformationPage } from "@/lib/sanity.query";
import type { InformationPageDefinition } from "@/lib/site-content";
import RichContent from "./RichContent";

export async function informationMetadata(definition: InformationPageDefinition): Promise<Metadata> {
  const page = await getInformationPage(definition.id);
  return { title: page?.title || definition.title, description: page?.summary, alternates: { canonical: "/" + definition.slug }, ...(!page ? { robots: { index: false } } : {}) };
}
export default async function InformationPage({ definition }: { definition: InformationPageDefinition }) {
  const page = await getInformationPage(definition.id);
  return <main className="container information-page">
    <nav aria-label="Breadcrumb"><Link href="/">Beranda</Link> / <span>Informasi</span></nav>
    <article className="information-card">
      <h1 className="listing-title">{page?.title || definition.title}</h1>
      {page?.summary && <p className="information-summary">{page.summary}</p>}
      {page?.image && <div className="information-image"><Image src={page.image} alt={page.imageAlt || page.title} fill sizes="(max-width: 900px) 100vw, 800px" style={{ objectFit: "contain" }} /></div>}
      {page?.body?.length ? <RichContent value={page.body} /> : <p className="empty-state">Informasi ini belum dipublikasikan. Silakan kunjungi kembali.</p>}
    </article>
    <Link className="information-back" href="/">← Kembali ke Beranda</Link>
  </main>;
}
