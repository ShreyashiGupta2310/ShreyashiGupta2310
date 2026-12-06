// Rewrites the auto-generated blocks in README.md from the public GitHub API.
// Zero dependencies. Needs Node 18+ (built-in fetch).
//
// Why a script and not a third-party stats card?
//   Third-party cards break when their free server gets rate-limited, and they show
//   numbers I don't control. This runs in MY repo, with MY token, and only writes
//   facts that I can point to.
import { readFile, writeFile } from "node:fs/promises";

const USER = process.env.GH_USER ?? "ShreyashiGupta2310";
const README = new URL("../README.md", import.meta.url);
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": `${USER}-profile-readme`,
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${path}`);
  return res.json();
}

/** Replace everything between <!--NAME:START--> and <!--NAME:END--> */
function replaceBlock(text, name, body) {
  const re = new RegExp(`(<!--${name}:START-->)[\\s\\S]*?(<!--${name}:END-->)`);
  if (!re.test(text)) throw new Error(`Marker block ${name} not found in README`);
  return text.replace(re, (_, start, end) => `${start}\n${body}\n${end}`);
}

const truncate = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const esc = (s) => s.replace(/\|/g, "\\|");

async function main() {
  const repos = (await gh(`/users/${USER}/repos?per_page=100&sort=pushed&type=owner`)).filter(
    (r) => !r.fork && !r.archived && r.name.toLowerCase() !== USER.toLowerCase(),
  );

  // Block 1: repo pulse. No run timestamps, so the file only changes when the data does.
  const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
  const langCount = {};
  for (const r of repos) if (r.language) langCount[r.language] = (langCount[r.language] ?? 0) + 1;
  const langs = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([l, n]) => `${l} (${n})`)
    .join(" · ");
  const stats =
    "```text\n" +
    `public repos (own, non-fork) : ${repos.length}\n` +
    `stars received               : ${stars}\n` +
    `main languages (by repo)     : ${langs || "n/a"}\n` +
    "```";

  // Block 2: latest commit from each of the most recently pushed repos.
  const recent = [];
  for (const r of repos.slice(0, 6)) {
    try {
      const commits = await gh(`/repos/${USER}/${r.name}/commits?per_page=1&author=${USER}`);
      const c = commits[0];
      if (!c) continue;
      recent.push({
        repo: r.name,
        url: c.html_url,
        msg: c.commit.message.split("\n")[0],
        date: c.commit.author.date.slice(0, 10),
      });
    } catch {
      /* empty repo or no access: skip it */
    }
  }
  recent.sort((a, b) => b.date.localeCompare(a.date));
  const activity =
    "| when | repo | last commit |\n|---|---|---|\n" +
    recent
      .slice(0, 5)
      .map(
        (c) =>
          `| ${c.date} | [${c.repo}](https://github.com/${USER}/${c.repo}) | [${esc(truncate(c.msg, 70))}](${c.url}) |`,
      )
      .join("\n");

  let text = await readFile(README, "utf8");
  text = replaceBlock(text, "STATS", stats);
  text = replaceBlock(text, "ACTIVITY", activity);
  await writeFile(README, text);
  console.log(`updated: ${repos.length} repos, ${recent.length} recent commits`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
