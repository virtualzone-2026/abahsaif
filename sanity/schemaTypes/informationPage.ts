import type { SchemaTypeDefinition } from "sanity";

const informationPage: SchemaTypeDefinition = {
  name: "informationPage",
  title: "Halaman Informasi",
  type: "document",
  fields: [
    { name: "title", title: "Judul halaman", type: "string", validation: rule => rule.required().max(120) },
    { name: "summary", title: "Ringkasan / deskripsi", type: "text", rows: 3, validation: rule => rule.max(300) },
    {
      name: "mainImage", title: "Gambar (opsional)", type: "image", options: { hotspot: true },
      fields: [{ name: "alt", title: "Teks alternatif", type: "string" }],
    },
    {
      name: "body", title: "Isi halaman", type: "array",
      description: "Isi resmi halaman. Dapat ditambahkan paragraf, judul, daftar, dan tautan email/telepon/website.",
      of: [{ type: "block" }, { type: "image", options: { hotspot: true }, fields: [
        { name: "alt", title: "Teks alternatif", type: "string" },
        { name: "caption", title: "Keterangan gambar", type: "string" },
      ] }],
      validation: rule => rule.required().min(1),
    },
  ],
  preview: { select: { title: "title", media: "mainImage" } },
};
export default informationPage;
