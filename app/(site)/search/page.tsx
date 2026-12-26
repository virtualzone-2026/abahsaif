import { cleanSearch } from "@/lib/site-content";
import { searchPosts } from "@/lib/sanity.query";
import PostList from "@/components/PostList";
export const metadata = { title: "Pencarian", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = cleanSearch(typeof q === "string" ? q : "");
  const posts = query ? await searchPosts(query) : [];
  return <main className="container listing-page">
    <h1 className="listing-title">Pencarian</h1>
    <form method="get" action="/search" className="search-page-form">
      <input type="search" name="q" aria-label="Cari materi" defaultValue={query} maxLength={100} required />
      <button type="submit">Cari</button>
    </form>
    {query ? posts.length ? <><p style={{ marginBottom: 20 }}>Hasil untuk “{query}”</p><PostList posts={posts} /></>
      : <p className="empty-state">Tidak ada hasil untuk “{query}”. Coba kata kunci lain.</p>
      : <p className="empty-state">Masukkan kata kunci untuk mencari berita atau materi.</p>}
  </main>;
}
