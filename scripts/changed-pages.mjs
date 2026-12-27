// Prints the IndexNow request for the pages whose text differs from the live
// site, or nothing. Runs before the deploy. IndexNow tells Bing, and the AI
// engines that use Bing, to read those pages again. The key is public by
// design: public/<key>.txt proves that the request comes from this site.
import fs from "node:fs";

// What a search engine reads: no scripts, styles or class names.
const text = (html) =>
  [
    html.match(/<title>[^<]*/)?.[0],
    html.match(/<meta name="description"[^>]*/)?.[0],
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1],
    html.slice(html.indexOf("<body")).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " "),
  ].join("\n");

const urlList = [];
for (const [, url] of fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const built = fs.readFileSync(`dist${new URL(url).pathname}index.html`, "utf8");
  const live = await fetch(url).then((r) => (r.ok ? r.text() : ""), () => "");
  if (text(built) !== text(live)) urlList.push(url);
}
const key = fs.readdirSync("dist").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("The IndexNow key file is not in dist/");
if (urlList.length) console.log(JSON.stringify({ host: "olliairola.com", key, urlList }));
