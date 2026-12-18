/**
 * Write the titles, subtitles, and summaries of every post, tutorial, and
 * case study to `.vale-web/post-copy.md`, so Vale can check them.
 *
 * This copy lives in TypeScript string literals. Vale reads only the comments
 * of a `.ts` file, so without this file no prose check sees it. The summaries
 * feed the blog index, the meta description, and the RSS feed.
 *
 * `scripts/prose-check.sh` runs this script before it runs Vale.
 */
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { POSTS } from "../src/lib/blog";
import { TUTORIALS } from "../src/lib/tutorials";

interface Entry {
  slug: string;
  title: string;
  subtitle?: string;
  summary?: string;
}

const root = process.cwd();
const studiesDir = join(root, "src/content/case-studies");

// The site builds this list with import.meta.glob, which exists only in the
// bundler. Read the folder instead.
const studies: Entry[] = [];
for (const file of readdirSync(studiesDir).sort()) {
  if (!file.endsWith(".meta.ts")) continue;
  const mod = await import(pathToFileURL(join(studiesDir, file)).href);
  studies.push({ slug: file.replace(/\.meta\.ts$/, ""), ...mod.default });
}

const sections: [string, Entry[]][] = [
  ["blog", POSTS],
  ["tutorials", TUTORIALS],
  ["case-studies", studies],
];

const out: string[] = [];
for (const [section, entries] of sections) {
  for (const entry of entries) {
    // A comment names the entry. Vale skips comments, and a heading would
    // trip the heading rules on a title-case title.
    out.push(`<!-- ${section}/${entry.slug} -->`, "");
    for (const text of [entry.title, entry.subtitle, entry.summary]) {
      if (text) out.push(text, "");
    }
  }
}

mkdirSync(join(root, ".vale-web"), { recursive: true });
writeFileSync(join(root, ".vale-web/post-copy.md"), out.join("\n"));
