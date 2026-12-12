// Builds docs/index.html (the Start here page and wheel) from the template and IDEAS.md.
// Run from the repo root after changing IDEAS.md or the template:  node tools/pages/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const ideasMd = readFileSync(join(root, ".claude/skills/watchkeeper/IDEAS.md"), "utf8").replace(/\r\n/g, "\n");

// The table gives kind, what you get and what it needs.
const table = new Map();
for (const m of ideasMd.matchAll(/^\| (\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm)) {
  table.set(Number(m[1]), { name: m[2].trim(), kind: m[3].trim(), gets: m[4].trim(), needs: m[5].trim() });
}

// Each section gives the prompt and the "not sure" answers.
const ideas = [];
for (const m of ideasMd.matchAll(/^## (\d+)\. (.+?)\n\n```\n([\s\S]+?)\n```\n\nIf you're not sure what to answer: ([\s\S]+?)\n/gm)) {
  const n = Number(m[1]);
  const t = table.get(n);
  if (!t) throw new Error(`Idea ${n} is missing from the table in IDEAS.md`);
  if (t.name !== m[2].trim()) throw new Error(`Idea ${n}: table says "${t.name}", heading says "${m[2].trim()}"`);
  ideas.push({
    n,
    name: t.name,
    kind: t.kind,
    gets: t.gets.toLowerCase().replace(/\.$/, ""),
    needs: t.needs.toLowerCase(),
    prompt: m[3].trim(),
    unsure: m[4].trim(),
  });
}

const numbers = ideas.map(i => i.n).join(",");
const expected = Array.from({ length: 12 }, (_, i) => i + 1).join(",");
if (numbers !== expected) throw new Error(`Expected ideas 1 to 12 in order, found ${numbers}`);

const template = readFileSync(join(here, "index.template.html"), "utf8");
if (!template.includes("/*IDEAS*/")) throw new Error("The template has no /*IDEAS*/ marker");
const html = template.replace("/*IDEAS*/", JSON.stringify(ideas, null, 2));
writeFileSync(join(root, "docs/index.html"), html);
console.log(`Wrote docs/index.html with ${ideas.length} ideas.`);
