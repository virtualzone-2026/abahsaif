import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, subcategories, categoryDefinition, categoryTitle, parentCategory, postHref, informationPages, formatDate, cleanSearch, searchPatterns, safeContentLink } from "../lib/site-content.ts";
test("All primary category paths are canonical, including aliases", () => {
  for (const category of categories) assert.equal(parentCategory(category.slug), category.slug);
  assert.equal(parentCategory("Tafsir"), "quran-hadits");
  assert.equal(parentCategory("Dzikir & Doa"), "dzikir-doa");
  assert.equal(categoryDefinition("unknown"), undefined);
  assert.equal(categoryTitle("quran-hadits"), "Qur'an Hadits");
});
test("Subcategories map to known parents and do not become false post categories", () => {
  for (const sub of subcategories) assert.equal(parentCategory(sub.slug), sub.parent);
  assert.equal(postHref({ category: "berita", slug: "contoh" }), "/berita/contoh");
  assert.equal(postHref({ category: "dzikir-doa", slug: "doa harian" }), "/dzikir-doa/doa%20harian");
  assert.equal(postHref({ category: "quran", slug: "surat" }), "/quran-hadits/surat");
  assert.equal(postHref({ category: "unknown", slug: "post" }), "/");
});
test("Four information routes use unique stable CMS document IDs", () => {
  assert.deepEqual(informationPages.map(page => page.slug), ["tentang","redaksi","kontak","pedoman"]);
  assert.equal(new Set(informationPages.map(page => page.id)).size, 4);
  for (const page of informationPages) assert.equal(page.id, "informationPage-" + page.slug);
});
test("Search is bounded and treats wildcard/control characters as text", () => {
  assert.equal(cleanSearch("   kajian  Islam   "), "kajian Islam");
  assert.equal(cleanSearch("x".repeat(150)).length, 100);
  assert.deepEqual(searchPatterns("doa * \"kajian\""), ["doa*", "kajian*"]);
  assert.deepEqual(searchPatterns("*"), []);
});
test("Unknown dates and unsafe content links do not leak into rendered output", () => {
  assert.equal(formatDate("invalid"), "");
  assert.equal(formatDate(null), "");
  assert.equal(safeContentLink("javascript:alert(1)"), undefined);
  assert.equal(safeContentLink("//untrusted.test"), undefined);
  assert.equal(safeContentLink("/\\untrusted.test"), undefined);
  assert.equal(safeContentLink("/kontak"), "/kontak");
  assert.equal(safeContentLink("https://example.test"), "https://example.test/");
  assert.equal(safeContentLink("mailto:admin@example.test"), "mailto:admin@example.test");
});
