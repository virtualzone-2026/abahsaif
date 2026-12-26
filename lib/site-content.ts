export const categories = [
  { slug: "berita", title: "Berita" },
  { slug: "artikel", title: "Artikel" },
  { slug: "quran-hadits", title: "Qur'an Hadits" },
  { slug: "adab-fawaid", title: "Adab & Fawaid" },
  { slug: "fiqih", title: "Fiqih Praktis" },
  { slug: "hikmah", title: "Mutiara Hikmah" },
  { slug: "khutbah", title: "Khutbah" },
  { slug: "dzikir-doa", title: "Dzikir & Doa" },
] as const;

export const subcategories = [
  { slug: "quran", title: "Qur'an", parent: "quran-hadits" },
  { slug: "hadits", title: "Hadits", parent: "quran-hadits" },
  { slug: "adab", title: "Adab", parent: "adab-fawaid" },
  { slug: "fawaid", title: "Fawaid", parent: "adab-fawaid" },
] as const;

export const informationPages = [
  { slug: "tentang", id: "informationPage-tentang", title: "Tentang Kami" },
  { slug: "redaksi", id: "informationPage-redaksi", title: "Redaksi & Manajemen" },
  { slug: "kontak", id: "informationPage-kontak", title: "Hubungi Kami" },
  { slug: "pedoman", id: "informationPage-pedoman", title: "Pedoman Media Siber" },
] as const;
export type InformationPageDefinition = (typeof informationPages)[number];

const categoryAliases: Record<string, string> = {
  tafsir: "quran-hadits", "fiqih-praktis": "fiqih",
  "dzikir-dan-doa": "dzikir-doa", "mutiara-hikmah": "hikmah",
  "adab-dan-fawaid": "adab-fawaid", "quran-dan-hadits": "quran-hadits",
};
export function normalizeCategory(value: unknown): string {
  if (typeof value !== "string") return "";
  const normalized = value.toLowerCase().trim().replace(/['’]/g, "").replace(/\s*&\s*/g, "-dan-").replace(/\s+/g, "-");
  return categoryAliases[normalized] ?? normalized;
}
export function categoryDefinition(value: unknown) {
  const slug = normalizeCategory(value);
  return [...categories, ...subcategories].find((item) => item.slug === slug);
}
export function parentCategory(value: unknown): string {
  const slug = normalizeCategory(value);
  const sub = subcategories.find((item) => item.slug === slug);
  return sub?.parent ?? (categories.some((item) => item.slug === slug) ? slug : "");
}
export function postHref(post: { category?: string | null; slug?: string | null }): string {
  const parent = parentCategory(post.category);
  return parent && post.slug ? `/${parent}/${encodeURIComponent(post.slug)}` : "/";
}
export function categoryTitle(value: unknown): string {
  return categoryDefinition(value)?.title ?? (typeof value === "string" ? value : "Konten");
}
export function formatDate(value: unknown, short = false): string {
  if (typeof value !== "string" || !value || !Number.isFinite(Date.parse(value))) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: short ? "short" : "long", ...(short ? {} : { year: "numeric" }), timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}
export function cleanSearch(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, 100) : "";
}
export function searchPatterns(value: string): string[] {
  return cleanSearch(value).split(" ").map(word => word.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean).slice(0, 8).map(word => word + "*");
}
export function safeContentLink(value: unknown): string | undefined {
  if (typeof value !== "string" || /[\x00-\x1f\x7f]/.test(value)) return undefined;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    if (["https:", "http:", "mailto:", "tel:"].includes(url.protocol)) return url.href;
  } catch {}
  return undefined;
}
