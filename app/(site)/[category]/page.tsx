import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getPostsByCategory } from "@/lib/sanity.query";
import { categoryDefinition } from "@/lib/site-content";
import Link from "next/link";
import PostList from "@/components/PostList";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  return { title: categoryDefinition(category)?.title || "Halaman tidak ditemukan" };
}
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const definition = categoryDefinition(category);
  if (!definition) notFound();
  if (definition.slug !== category) permanentRedirect("/" + definition.slug);
  const posts = await getPostsByCategory(definition.slug);
  return <main className="container listing-page">
    <h1 className="listing-title">{definition.title}</h1>
    {posts.length > 0 ? <PostList posts={posts} /> : <div className="empty-state">
      <p>Belum ada postingan untuk kategori <strong>{definition.title}</strong>.</p>
      <Link href="/">Kembali ke Beranda</Link>
    </div>}
  </main>;
}
