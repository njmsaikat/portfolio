// Refreshes data/github-stars.json with the current star count of every
// public repo of Saikat's two GitHub accounts. Run by the weekly
// "Update GitHub stars" workflow (and `npm run stars` locally). If the
// GitHub API fails, the existing file is kept so builds never break.
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../data/github-stars.json", import.meta.url);
const USERS = ["saikatnjm", "njmsaikat"];
const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-stars" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const stars = {};
for (const user of USERS) {
  const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, { headers });
  if (!res.ok) {
    console.error(`stars: GitHub API ${res.status} for ${user}; keeping the old file`);
    process.exit(0);
  }
  for (const repo of await res.json()) {
    if (!repo.fork) stars[repo.full_name.toLowerCase()] = repo.stargazers_count;
  }
}

const sorted = Object.fromEntries(Object.entries(stars).sort(([a], [b]) => a.localeCompare(b)));
const next = JSON.stringify(sorted, null, 2) + "\n";
const prev = await readFile(FILE, "utf8").catch(() => "");
if (next === prev) {
  console.log("stars: no change");
} else {
  await writeFile(FILE, next);
  console.log(`stars: updated ${Object.keys(sorted).length} repos`);
}
