// Run against a local production build; performs only GETs to published content.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { spawn } from "node:child_process";

const probe = createServer();
probe.listen(0, "127.0.0.1");
await once(probe, "listening");
const port = probe.address().port;
await new Promise(resolve => probe.close(resolve));
const origin = `http://127.0.0.1:${port}`;
const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  stdio: ["ignore", "inherit", "inherit"],
});
async function get(path) {
  return fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(45000) });
}
async function page(path) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.doesNotMatch(html, /Konten belum dapat dimuat/, path);
  return html;
}
try {
  for (let i = 0; i < 30; i++) {
    try { const result = await get("/studio"); if (result.status === 200) break; } catch {}
    if (next.exitCode !== null || i === 29) throw new Error("Next did not start");
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  const home = await page("/");
  assert.match(home, /action="\/search"/);
  const berita = await page("/berita");
  assert.match(berita, /class="post-list"/);
  const link = berita.match(/href="(\/berita\/[^"#?]+)"/)?.[1];
  assert.ok(link, "published news link");
  assert.match(home, /href="\/berita\/[^"]+"/, "home news uses correct category");
  const detail = await page(link);
  assert.match(detail, /class="rich-content"/);
  assert.equal((await get("/artikel/" + link.split("/").at(-1))).status, 308, "legacy wrong category redirects");
  for (const route of ["/tentang", "/redaksi", "/kontak", "/pedoman"]) {
    assert.match(await page(route), /class="information-card"/, route);
  }
  const search = await page("/search?q=doa");
  assert.match(search, /class="post-list"/, "search returns published results");
  const alias = await get("/tafsir");
  assert.equal(alias.status, 308);
  assert.equal(alias.headers.get("location"), "/quran-hadits");
  assert.equal((await get("/pasang-iklan")).status, 308);
  assert.equal((await get("/bukan-rubrik-valid")).status, 404);
  assert.equal((await get("/berita/slug-tidak-ada-uji-2026")).status, 404);
  assert.doesNotMatch(await page("/studio"), /class="header-container"/, "editor independent of public chrome");
  console.log("PASS: homepage, category, detail, legacy redirect, 4 information routes, search, aliases, 404, and embedded Studio.");
} finally {
  next.kill("SIGTERM");
}
