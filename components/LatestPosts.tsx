import { postHref, formatDate, categoryTitle } from "@/lib/site-content";
// components/LatestPosts.tsx
import { getAllPosts } from "@/lib/sanity.query";
import Link from "next/link";

export default async function LatestPosts() {
  // Mengambil SEMUA data postingan terbaru
  const posts = await getAllPosts();

  return (
    <section style={{ marginTop: '40px', paddingBottom: '50px' }}>
      {/* PENGHAPUSAN GRID:
          Kita hapus wrapper grid di sini agar komponen ini
          hanya mengisi kolom kiri yang disediakan oleh page.tsx
      */}
      <div>
        <h2 style={{
          fontSize: '20px',
          color: '#004a8e',
          fontWeight: 'bold',
          marginBottom: '25px',
          borderBottom: '2px solid #004a8e',
          display: 'inline-block',
          paddingBottom: '5px'
        }}>
          Postingan Terbaru
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          {posts.map((post: any) => {

            return (
              <Link
                href={postHref(post)}
                key={post._id}
                className="post-card-group"
                style={{ display: 'flex', gap: '20px', textDecoration: 'none', alignItems: 'flex-start' }}
              >
                <div style={{
                  width: '180px',
                  height: '110px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  backgroundColor: '#f0f0f0'
                }}>
                  <img
                    src={post.image || "/images/placeholder.jpg"}
                    alt={post.title}
                    className="post-thumb-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <span style={{
                    fontSize: '11px',
                    color: post.category?.toLowerCase() === 'berita' ? '#e64d31' : '#28a745',
                    fontWeight: 'bold',
                    textTransform: 'uppercase'
                  }}>
                    {categoryTitle(post.category)}
                  </span>

                  <h3 className="post-title-heading" style={{
                    fontSize: '17px',
                    fontWeight: 'bold',
                    color: '#333',
                    margin: 0,
                    lineHeight: '1.4',
                    transition: 'color 0.2s'
                  }}>
                    {post.title}
                  </h3>

                  <span style={{ fontSize: '12px', color: '#888' }}>
                    {formatDate(post.publishedAt)}
                  </span>
                </div>
              </Link>
            );
          })}

          {posts.length === 0 && (
             <p style={{ color: '#888' }}>Belum ada postingan terbaru.</p>
          )}
        </div>

        <div style={{ marginTop: '40px' }}>
          <Link href="/berita" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#e64d31',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            Indeks Berita <span style={{ fontSize: '18px' }}>➔</span>
          </Link>
        </div>
      </div>
    </section>
  );
}