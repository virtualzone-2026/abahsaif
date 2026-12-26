# Abah Saif

Website publik Next.js dan Sanity Studio menggunakan project Sanity `v9y48nrd`, dataset `production`. Frontend membaca dokumen yang sudah **Publish**, bukan draft. Tidak perlu token Sanity untuk dataset publik, dan jangan menaruh token dalam kode atau variabel NEXT_PUBLIC.

## Halaman Informasi

Studio tertanam pada `/studio` (klik **Masuk**), atau jalankan `npm run studio` secara lokal. Studio lama yang dihosting terpisah di sanity.studio tidak otomatis diperbarui oleh deployment Next.js; jika masih digunakan, deploy ulang Studio dengan akun Sanity yang berwenang.

Buka **Halaman Informasi**, pilih dokumen, lalu isi judul, ringkasan, gambar opsional, dan isi (rich text). Tekan **Publish** agar terlihat di situs. Empat dokumen punya ID tetap sehingga URL tidak berubah jika judul diedit:

| Halaman | URL | ID dokumen |
|---|---|---|
| Tentang Kami | /tentang | informationPage-tentang |
| Redaksi & Manajemen | /redaksi | informationPage-redaksi |
| Hubungi Kami | /kontak | informationPage-kontak |
| Pedoman Media Siber | /pedoman | informationPage-pedoman |

Dokumen diawali judul sesuai menu. Teks resmi, nama redaksi, kontak, dan pedoman perlu diisi oleh pengelola; tidak ada fakta atau kebijakan yang direkayasa. Bila belum terbit, situs menampilkan pesan belum dipublikasikan, bukan daftar postingan kategori. Setelah Publish, muat ulang halaman untuk melihat perubahan.

Editor harus masuk dengan akun Sanity yang punya izin menulis dataset production. Origin domain produksi `https://abahsaif.web.id` perlu terdaftar pada CORS Sanity dengan kredensial diizinkan; preview/local origin yang belum terdaftar perlu ditambahkan hanya jika diperlukan.

## Menjalankan dan menguji

```sh
npm ci
npm test
npm run typecheck
npm run build
npm start
```

`npm run studio:build` membangun Studio mandiri; `npm run studio:deploy` membutuhkan login Sanity, menargetkan Studio yang dihosting terpisah.
