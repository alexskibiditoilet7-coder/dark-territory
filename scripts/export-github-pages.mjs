import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "site");
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] || "dark-territory";
const base = `/${repository}/`;

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, "dist", "client"), output, { recursive: true });

const workerUrl = new URL(`../dist/server/index.js?export=${Date.now()}`, import.meta.url);
const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request("https://dark-territory.example/", { headers: { accept: "text/html" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);

if (!response.ok) throw new Error(`Static render failed with ${response.status}`);

let html = await response.text();
html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel=["']modulepreload["'][^>]*\/?\s*>/gi, "")
  .replace(/(href|src|srcSet)="\/(?!\/)/g, `$1="${base}`)
  .replace("</body>", `<script src="${base}static.js" defer></script></body>`);

const cssDirectory = path.join(output, "_next", "static", "css");
for (const filename of await readdir(cssDirectory)) {
  if (!filename.endsWith(".css")) continue;
  const cssPath = path.join(cssDirectory, filename);
  let css = await readFile(cssPath, "utf8");
  css = css.replace(/url\(\/fonts\//g, `url(${base}fonts/`);
  await writeFile(cssPath, css);
}

const behavior = `
const header = document.querySelector('.glass-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) entry.target.classList.add('is-revealed');
}, { threshold: 0.12, rootMargin: '0px 0px -6%' });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
`;

await Promise.all([
  writeFile(path.join(output, "index.html"), html),
  writeFile(path.join(output, "static.js"), behavior),
  writeFile(path.join(output, ".nojekyll"), ""),
]);

console.log(`Exported GitHub Pages site to ${output} with base ${base}`);
