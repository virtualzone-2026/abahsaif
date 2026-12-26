import Link from "next/link";
export default function NotFound() {
  return <main className="container listing-page">
    <h1 className="listing-title">Halaman tidak ditemukan</h1>
    <div className="empty-state"><p>Alamat ini mungkin telah berubah atau konten belum tersedia.</p><Link href="/">Kembali ke Beranda</Link></div>
  </main>;
}
