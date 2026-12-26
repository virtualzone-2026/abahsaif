"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#fff', borderTop: '4px solid #004a8e', padding: '60px 0 0 0', marginTop: '60px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

        {/* KOLOM 1: BRAND & SOSIAL MEDIA */}
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', marginBottom: '20px' }}>
            <Image src="/abah-saif.jpeg" alt="Logo" width={50} height={50} style={{ borderRadius: '50%' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '24px', fontWeight: '900', color: '#004a8e', lineHeight: '1' }}>
                ABAH<span style={{ color: '#2ca44f' }}>SAIF</span><span style={{ color: '#aaa', fontWeight: '400', fontSize: '18px' }}>.WEB.ID</span>
              </span>
              <span style={{ fontSize: '11px', color: '#555', fontWeight: '600', marginTop: '4px' }}>Menggali Ilmu, Membuka Cahaya</span>
            </div>
          </Link>
          <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginBottom: '25px', textAlign: 'justify' }}>
            Wadah edukasi dan literasi Islam yang berkomitmen menyajikan konten murni, menyejukkan, dan mencerahkan. Menggali kedalaman ilmu untuk membuka cahaya kebaikan bagi umat.
          </p>

        </div>

        {/* KOLOM 2: KATEGORI UTAMA */}
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 'bold', borderLeft: '4px solid #2ca44f', paddingLeft: '10px', marginBottom: '20px', color: '#333' }}>Kategori Utama</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#666', lineHeight: '2.2' }}>
            <li><Link href="/berita" style={{ textDecoration: 'none', color: 'inherit' }}>Berita</Link></li>
            <li><Link href="/artikel" style={{ textDecoration: 'none', color: 'inherit' }}>Artikel</Link></li>
            <li><Link href="/quran-hadits" style={{ textDecoration: 'none', color: 'inherit' }}>Qur'an Hadits</Link></li>
            <li><Link href="/khutbah" style={{ textDecoration: 'none', color: 'inherit' }}>Khutbah</Link></li>
            <li><Link href="/dzikir-doa" style={{ textDecoration: 'none', color: 'inherit' }}>Dzikir & Doa</Link></li>
          </ul>
        </div>

        {/* KOLOM 3: INFORMASI */}
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 'bold', borderLeft: '4px solid #004a8e', paddingLeft: '10px', marginBottom: '20px', color: '#333' }}>Informasi</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#666', lineHeight: '2.2' }}>
            <li><Link href="/tentang" style={{ textDecoration: 'none', color: 'inherit' }}>Tentang Kami</Link></li>
            <li><Link href="/redaksi" style={{ textDecoration: 'none', color: 'inherit' }}>Redaksi & Manajemen</Link></li>
            <li><Link href="/kontak" style={{ textDecoration: 'none', color: 'inherit' }}>Hubungi Kami</Link></li>
            <li><Link href="/pedoman" style={{ textDecoration: 'none', color: 'inherit' }}>Pedoman Media Siber</Link></li>
          </ul>
        </div>

        {/* KOLOM 4: JARINGAN MEDIA */}
        <div>
          <h4 style={{ fontSize: '16px', fontWeight: 'bold', borderLeft: '4px solid #ce1111', paddingLeft: '10px', marginBottom: '20px', color: '#333' }}>Jaringan Media</h4>
          <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#666', lineHeight: '2.2' }}>
            <li><Link href="https://onislam.web.id" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>Media Islam Online</Link></li>
            <li><Link href="https://youtube.com/@ilham-tv" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>Ilham TV (YouTube)</Link></li>
            <li style={{ marginTop: '10px' }}>
              <Link href="/kontak" style={{ color: '#004a8e', fontWeight: 'bold', textDecoration: 'none' }}>Pasang Iklan / Kerjasama</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT AREA */}
      <div style={{ backgroundColor: '#f8f9fa', marginTop: '50px', padding: '25px 0', borderTop: '1px solid #eee', textAlign: 'center', fontSize: '13px', color: '#888' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <p style={{ margin: 0 }}>
            © {currentYear} <strong>ABAHSAIF.WEB.ID</strong> — Media Dakwah Digital. Terus Menggali Ilmu, Membuka Cahaya.
          </p>
        </div>
      </div>
    </footer>
  );
}