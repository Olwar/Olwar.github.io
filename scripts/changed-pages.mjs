// Prints the IndexNow request for the pages that changed with the last commit
// (from dist/sitemap.xml), or nothing. IndexNow tells Bing, and the AI
// engines that use Bing, to read those pages again. The key is public by
// design: public/<key>.txt proves that the request comes from this site.
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const today = execFileSync("git", ["log", "-1", "--format=%cs"], { encoding: "utf8" }).trim();
const urlList = [
  ...fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)</g),
]
  .filter(([, , date]) => date === today)
  .map(([, url]) => url);
const key = fs.readdirSync("dist").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("The IndexNow key file is not in dist/");
if (urlList.length) console.log(JSON.stringify({ host: "olliairola.com", key, urlList }));
