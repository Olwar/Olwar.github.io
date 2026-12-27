// Writes the rendered pages into dist/ (English, Finnish, the course page and
// the 404 page), so crawlers that do not run JavaScript (AI crawlers, link
// previews) still see the full content. Also writes sitemap.xml and llms.txt.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { render, enHead, fiHead, courseHead, homeGraph, courseGraph, llmsTxt } = await import(
  pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href
);

// The day the text of a page last changed, from git: the lines of one object
// in copy.tsx, plus the other files that hold content. The sitemap and the
// structured data tell it to search engines. The deploy needs the full git
// history for it (fetch-depth: 0 in the workflow).
const git = (...args) =>
  execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1e8 }).trim().split("\n")[0];
if (git("rev-parse", "--is-shallow-repository") === "true")
  throw new Error("The git history is shallow, so the dates in the sitemap would be wrong");
const changed = (objects, file) =>
  [
    ...objects.map((start) => git("log", "-s", "-n1", "--format=%cs", "-L", `/^${start}/,/^};/:src/copy.tsx`)),
    git("log", "-n1", "--format=%cs", "--", file),
  ]
    .sort()
    .at(-1);
const modified = {
  en: changed(["const en: Copy", "export const enHead"], "src/site-data.ts"),
  fi: changed(["const fi: Copy", "export const fiHead"], "src/site-data.ts"),
  course: changed(["export const course =", "export const courseHead"], "src/pages/Course.tsx"),
};

// The CSS goes into the page itself, so the first paint does not wait for a
// second file.
const template = fs
  .readFileSync(path.join(root, "dist/index.html"), "utf8")
  .replace(/<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/, (_, href) => {
    const css = fs.readFileSync(path.join(root, "dist", href), "utf8");
    return `<style>${css.trim()}</style>`;
  })
  // The page is complete without the script, so the fonts and the art go first.
  .replace('<script type="module" crossorigin', '<script type="module" fetchpriority="low" crossorigin');
if (/<link rel="stylesheet"/.test(template)) throw new Error("The CSS is not in the page");
if (!template.includes('fetchpriority="low"')) throw new Error("The script tag did not match");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`${marker} not found in dist/index.html`);

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Puts `value` after the one match of `pattern` (its first group). A change
// to index.html that breaks a pattern stops the build, so the Finnish page
// never keeps an English tag by accident.
function swap(html, pattern, value) {
  const count = html.match(new RegExp(pattern.source, "g"))?.length ?? 0;
  if (count !== 1) throw new Error(`${pattern} matched ${count} times, not 1`);
  return html.replace(pattern, (_, start) => start + value);
}

// Fills the empty ld+json tag of index.html.
const withData = (html, data) =>
  swap(html, /(<script type="application\/ld\+json">)/, JSON.stringify(data).replace(/</g, "\\u003c"));

// Fills the <head> of index.html with the texts of one page.
function withHead(html, head) {
  const meta = (attr, name) => new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*`);
  const tags = [
    [/(<html lang=")en/, head.locale.slice(0, 2)],
    [/(<title>)[^<]*/, head.title],
    [meta("name", "description"), head.description],
    [/(<link rel="canonical" href=")[^"]*/, head.url],
    [meta("property", "og:url"), head.url],
    [meta("property", "og:title"), head.title],
    [meta("property", "og:description"), head.ogDescription ?? head.description],
    [meta("property", "og:image:alt"), head.imageAlt],
    [meta("property", "og:locale"), head.locale],
    [meta("property", "og:locale:alternate"), head.locale === "fi_FI" ? "en_US" : "fi_FI"],
    [meta("name", "twitter:title"), head.title],
    [meta("name", "twitter:description"), head.ogDescription ?? head.description],
    [meta("name", "twitter:image:alt"), head.imageAlt],
  ];
  for (const [pattern, value] of tags) html = swap(html, pattern, esc(value));
  return html;
}

// Removes the one match of `pattern`. Like swap(), it stops the build when
// the tag is missing or appears more than once.
function drop(html, pattern) {
  const count = html.match(new RegExp(pattern.source, "g"))?.length ?? 0;
  if (count !== 1) throw new Error(`${pattern} matched ${count} times, not 1`);
  return html.replace(pattern, "");
}

// The Finnish-only course waitlist page. It is not a translation of the
// home page, so it has no hreflang links and its own structured data.
function coursePage(html) {
  html = withHead(html, courseHead);
  html = swap(html, /(<meta property="og:type" content=")[^"]*/, "website");
  html = swap(html, /(<link rel="preload" href=")\/art\/ice\.webp/, "/art/workshop.webp");
  html = swap(html, /(<link rel="preload" href=")\/art\/ice\.png/, "/art/workshop.png");
  for (const pattern of [
    /\s*<link rel="alternate" hreflang="en"[^>]*>/,
    /\s*<link rel="alternate" hreflang="fi"[^>]*>/,
    /\s*<link rel="alternate" hreflang="x-default"[^>]*>/,
    /\s*<meta property="og:locale:alternate"[^>]*>/,
    /\s*<meta property="profile:first_name"[^>]*>/,
    /\s*<meta property="profile:last_name"[^>]*>/,
  ])
    html = drop(html, pattern);

  return withData(html, courseGraph(modified.course));
}

// GitHub Pages shows this page for each address that does not exist.
function notFoundPage(html) {
  html = swap(html, /(<title>)[^<]*/, "Page not found — Olli Airola");
  html = swap(html, /(<meta name="robots" content=")[^"]*/, "noindex");
  for (const pattern of [
    /\s*<meta\s+name="description"[^>]*>/,
    /\s*<link rel="canonical"[^>]*>/,
    /\s*<link rel="alternate" hreflang="en"[^>]*>/,
    /\s*<link rel="alternate" hreflang="fi"[^>]*>/,
    /\s*<link rel="alternate" hreflang="x-default"[^>]*>/,
    /\s*<script type="application\/ld\+json"><\/script>/,
    /\s*<link rel="preload" href="\/art\/ice\.webp"[^>]*>/,
    /\s*<link rel="preload" href="\/art\/ice\.png"[^>]*>/,
  ])
    html = drop(html, pattern);
  return html.replace(/\s*<meta\s+(property="(og|profile):|name="twitter:)[^>]*>/g, "");
}

const pages = [
  { url: "/", file: "dist/index.html", html: withData(withHead(template, enHead), homeGraph("en", modified.en)) },
  { url: "/fi/", file: "dist/fi/index.html", html: withData(withHead(template, fiHead), homeGraph("fi", modified.fi)) },
  { url: "/kurssi/", file: "dist/kurssi/index.html", html: coursePage(template) },
  { url: "/404", file: "dist/404.html", html: notFoundPage(template) },
];

for (const page of pages) {
  if (/content=""|href=""|json"><\/script>/.test(page.html)) throw new Error(`${page.url} has an empty tag in <head>`);
  const file = path.join(root, page.file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    page.html.replace(marker, () => `<div id="root">${render(page.url)}</div>`)
  );
  console.log(`Prerendered ${file}`);
}

const home = ["en", "fi", "x-default"]
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="https://olliairola.com/${l === "fi" ? "fi/" : ""}" />\n`)
  .join("");
const sitemap = [
  ["https://olliairola.com/", home, modified.en],
  ["https://olliairola.com/fi/", home, modified.fi],
  [courseHead.url, "", modified.course],
]
  .map(([url, links, date]) => `  <url>\n    <loc>${url}</loc>\n${links}    <lastmod>${date}</lastmod>\n  </url>\n`)
  .join("");
fs.writeFileSync(
  path.join(root, "dist/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap}</urlset>\n`
);
fs.writeFileSync(path.join(root, "dist/llms.txt"), llmsTxt());
console.log("Wrote sitemap.xml and llms.txt", modified);
