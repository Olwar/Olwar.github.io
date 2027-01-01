// Writes the rendered pages into dist/ (English, Finnish, the course page, the
// newsletter page and the 404 page), so crawlers that do not run JavaScript (AI crawlers, link
// previews) still see the full content. Also writes sitemap.xml and llms.txt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { render, enHead, fiHead, courseHead, newsletterHead, notFound, homeGraph, courseGraph, newsletterGraph, llmsTxt } = await import(
  pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href
);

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

// A page in Finnish only (the course, the newsletter). It is not a translation
// of the home page, so it has no hreflang links and its own structured data.
// `art` is the illustration at the top of the page.
function finnishPage(html, head, art) {
  html = withHead(html, head);
  html = swap(html, /(<meta property="og:type" content=")[^"]*/, "website");
  html = swap(html, /(<link rel="preload" href=")\/art\/ice\.webp/, `/art/${art}.webp`);
  html = swap(html, /(<link rel="preload" href=")\/art\/ice\.png/, `/art/${art}.png`);
  for (const origin of head.preconnect ?? [])
    html = swap(html, /(<link rel="canonical" href="[^"]*" \/>)/, `\n    <link rel="preconnect" href="${origin}" />`);
  if (head.image) {
    html = swap(html, /(<meta property="og:image" content=")[^"]*/, head.image);
    html = swap(html, /(<meta name="twitter:image" content=")[^"]*/, head.image);
  }
  for (const pattern of [
    /\s*<link rel="alternate" hreflang="en"[^>]*>/,
    /\s*<link rel="alternate" hreflang="fi"[^>]*>/,
    /\s*<link rel="alternate" hreflang="x-default"[^>]*>/,
    /\s*<meta property="og:locale:alternate"[^>]*>/,
    /\s*<meta property="profile:first_name"[^>]*>/,
    /\s*<meta property="profile:last_name"[^>]*>/,
  ])
    html = drop(html, pattern);

  return html;
}

// GitHub Pages shows this page for each address that does not exist.
function notFoundPage(html) {
  html = swap(html, /(<title>)[^<]*/, esc(notFound.head));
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

// What a reader gets from a page: its title, description, text and links.
// The year in the footer is not a change of the page.
const content = (html) =>
  [
    html.match(/<title>[^<]*/)?.[0],
    html.match(/<meta\s+name="description"\s+content="[^"]*/)?.[0].replace(/\s+/g, " "),
    ...[...html.matchAll(/<a [^>]*?href="([^"]*)/g)].map((m) => m[1]),
    html
      .slice(html.indexOf('<div id="root">'))
      .replace(/<!--.*?-->|<script[\s\S]*?<\/script>/g, "")
      .replace(/© \d{4}/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  ].join("\n");

// The day the content of a page last changed, for the sitemap and the
// structured data. The live site knows it: a page with the same content keeps
// its date, and a page with new content gets the date of today. Search engines
// use the dates only when they are true, so without the live site there are
// none. A deploy without them would lose the old dates, so it stops instead.
const live = async (url, tries = 3) => {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok && res.status !== 404) throw new Error(`${url}: ${res.status}`);
    return res.ok ? await res.text() : "";
  } catch (error) {
    if (tries === 1) throw error;
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return live(url, tries - 1);
  }
};
const today = new Date().toISOString().slice(0, 10);
const changed = [];
async function lastChange(url, html) {
  try {
    const [page, map] = await Promise.all([live(url), live("https://olliairola.com/sitemap.xml")]);
    if (content(page) === content(html)) {
      const entry = map.split("<url>").find((part) => part.includes(`<loc>${url}</loc>`));
      return entry?.match(/<lastmod>([^<]+)/)?.[1];
    }
  } catch (error) {
    if (process.env.CI) throw error;
    console.warn(`No date for ${url}: ${error.message}`);
    return undefined;
  }
  changed.push(url);
  return today;
}

const write = (file, text) => {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), text);
  console.log(`Wrote ${file}`);
};
const withBody = (html, url) => html.replace(marker, () => `<div id="root">${render(url)}</div>`);

const homeLinks = ["en", "fi", "x-default"]
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${l === "fi" ? fiHead.url : enHead.url}" />\n`)
  .join("");
const pages = [
  { html: withHead(template, enHead), head: enHead, data: (date) => homeGraph("en", date), links: homeLinks },
  { html: withHead(template, fiHead), head: fiHead, data: (date) => homeGraph("fi", date), links: homeLinks },
  { html: finnishPage(template, courseHead, "workshop"), head: courseHead, data: courseGraph, links: "" },
  { html: finnishPage(template, newsletterHead, "patient"), head: newsletterHead, data: newsletterGraph, links: "" },
];

let sitemap = "";
for (const { html, head, data, links } of pages) {
  const { pathname } = new URL(head.url);
  const page = withBody(html, pathname);
  const date = await lastChange(head.url, page);
  const full = withData(page, data(date));
  if (/content=""|href=""/.test(full)) throw new Error(`${pathname} has an empty tag in <head>`);
  // Google takes the name of the site from this node, so there must be one.
  if (full.match(/"@type":"WebSite"/g)?.length !== 1) throw new Error(`${pathname} must have one WebSite`);
  write(`dist${pathname}index.html`, full);
  sitemap += `  <url>\n    <loc>${head.url}</loc>\n${links}${date ? `    <lastmod>${date}</lastmod>\n` : ""}  </url>\n`;
}
write("dist/404.html", withBody(notFoundPage(template), "/404"));
write(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap}</urlset>\n`
);
write("dist/llms.txt", llmsTxt());

// The deploy sends this to IndexNow, which tells Bing, and the AI engines that
// use Bing, to read the changed pages again. The key is public by design:
// public/<key>.txt proves that the request comes from this site.
const key = fs.readdirSync(path.join(root, "public")).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("The IndexNow key file is not in public/");
write("dist-ssr/indexnow.json", changed.length ? JSON.stringify({ host: "olliairola.com", key, urlList: changed }) : "");
console.log("Changed pages:", changed.join(" ") || "none");
