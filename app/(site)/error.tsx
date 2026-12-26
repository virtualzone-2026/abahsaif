"use client";
export default function SiteError({ reset }: { error: Error; reset: () => void }) {
  return <main className="container listing-page">
    <h1 className="listing-title">Konten belum dapat dimuat</h1>
    <div className="empty-state"><p>Silakan coba lagi beberapa saat.</p><button type="button" onClick={reset} className="btn-blue-pill" style={{ marginTop: 15, cursor: "pointer" }}>Coba lagi</button></div>
  </main>;
}
