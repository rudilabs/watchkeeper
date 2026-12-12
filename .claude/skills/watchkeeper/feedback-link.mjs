// Prints a GitHub link that opens a new Watchkeeper issue with the feedback already filled in.
// The user clicks it, checks the text, and submits it themselves.
// Usage: node feedback-link.mjs "<title>" <path to feedback.md>
import { readFileSync } from "node:fs";

const REPO = "rudilabs/watchkeeper";
const MAX = 6000; // keep the whole link well under what browsers and GitHub accept

const [title, file] = process.argv.slice(2);
if (!title || !file) {
  console.error('Usage: node feedback-link.mjs "<title>" <path to feedback.md>');
  process.exit(1);
}

let body = readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
const base = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(title)}&body=`;
const note = "\n\n(Shortened to fit in a link. The full note is in .watchkeeper/scratch/feedback.md.)";

let url = base + encodeURIComponent(body);
if (url.length > MAX) {
  while (body.length > 0 && (base + encodeURIComponent(body + note)).length > MAX) {
    body = body.slice(0, Math.floor(body.length * 0.9));
  }
  url = base + encodeURIComponent(body + note);
}
console.log(url);
