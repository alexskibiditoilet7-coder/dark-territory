import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the complete Dark Territory landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>DARK TERRITORY/);
  assert.match(html, /src="\/dark-territory-logo\.png"/);
  assert.match(html, /src="\/dark-territory-hero\.png"/);
  assert.match(html, /srcSet="\/dark-territory-hero-mobile\.png"/);
  assert.match(html, /id="services"/);
  assert.match(html, /id="works"/);
  assert.match(html, /id="contacts"/);
  assert.match(html, /АНТИГРАВИЙНАЯ ЗАЩИТА/);
  assert.match(html, /ПОЛИРОВКА/);
  assert.match(html, /ЗАЩИТНЫЕ ПОКРЫТИЯ/);
  assert.match(html, /РЕМОНТ СТЁКОЛ/);
  assert.match(html, /КУЗОВНЫЕ РАБОТЫ/);
  assert.doesNotMatch(html.toLowerCase(), /тониров/);
});

test("uses an uppercase editorial system, glass navigation and motion", async () => {
  const [page, css, header, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/ScrollHeader.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<section className="hero-frame"/);
  assert.match(page, /className="display-title(?:\s[^"}]*)?"/);
  assert.match(page, /target="_blank"/);
  assert.match(css, /text-transform:\s*uppercase/);
  assert.match(css, /backdrop-filter:\s*blur/);
  assert.match(css, /\.glass-header\s*\{[^}]*transform:\s*translateY\(-140%\)/s);
  assert.match(css, /\.glass-header\.is-scrolled\s*\{[^}]*transform:\s*translateY\(0\)/s);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(header, /addEventListener\("scroll", onScroll, \{ passive: true \}\)/);
  assert.doesNotMatch(layout, /next\/font\/google/);
  assert.doesNotMatch(`${page}\n${layout}`.toLowerCase(), /тониров/);
});

test("self-hosts the real Cyrillic Cormorant SC instead of falling back to sans-serif", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /@font-face\s*\{[^}]*font-family:\s*"Cormorant SC"[^}]*CormorantSC-Bold\.ttf/s);
  assert.match(css, /--font-display:\s*"Cormorant SC"/);
  assert.doesNotMatch(css, /--font-display:\s*ui-sans-serif/);
});

test("gives the contact footer full-screen presence and readable supporting text", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /\.contacts\s*\{[^}]*min-height:\s*100svh/s);
  assert.match(css, /\.display-title--contact\s*\{[^}]*180px/s);
  assert.match(css, /\.contacts__actions a\s*\{[^}]*font-size:\s*16px/s);
  assert.match(css, /\.contacts__body\s*\{[^}]*grid-template-columns:\s*1fr/s);
  assert.match(css, /\.contacts__actions\s*\{[^}]*max-width:\s*680px[^}]*margin-left:\s*auto/s);
  assert.match(css, /footer\s*\{[^}]*font-size:\s*12px/s);
});
