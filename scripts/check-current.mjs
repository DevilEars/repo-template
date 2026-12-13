#!/usr/bin/env node
// Says whether this repo is behind the latest LTS or stable release of what it runs on.
// Each check runs only if the repo uses that thing:
//   Node  .nvmrc                         against the newest Node LTS (nodejs.org)
//   Java  java-version: in a workflow    against the newest Java LTS (Adoptium)
//   Expo  "expo" in package.json         against npm's `latest` tag (stable SDKs only), dated
//                                        by Expo's changelog
// A release is reported only once it is GRACE_DAYS old, so early fixes can land first.
// Prints one line per check; with --json, prints the findings that are due as JSON.
// It changes nothing. Plain Node, no dependencies, not tied to any git host.
// Usage: node scripts/check-current.mjs [--json] [--grace-days N]

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const GRACE_DAYS = 14;
const DAY_MS = 86_400_000;

/** Major version from "v26.1.0", "26", "~58.1.2", "^58.0.0", "lts/*" (null if none). */
export function major(v) {
  const m = String(v ?? "").match(/(\d+)/);
  return m ? Number(m[1]) : null;
}

/** Newest Node LTS major and the day it became LTS, from nodejs.org/dist/index.json. */
export function latestNodeLts(index) {
  const lts = index.filter((r) => r.lts);
  if (!lts.length) throw new Error("no LTS releases in the Node index");
  const top = Math.max(...lts.map((r) => major(r.version)));
  const dates = lts.filter((r) => major(r.version) === top).map((r) => r.date).sort();
  return { major: top, since: dates[0] };
}

/** Newest Expo SDK major on npm's `latest` tag, and when that major was first published.
 *  Expo publishes plain versions during its beta (under `next`), so that date is the
 *  beta's start, not the stable release; expoReleaseDate() gives the real one. */
export function latestExpo(doc) {
  const latest = doc["dist-tags"]?.latest;
  if (!latest) throw new Error("npm has no latest tag for expo");
  const top = major(latest);
  const firsts = Object.entries(doc.time ?? {})
    .filter(([v]) => /^\d+\.\d+\.\d+$/.test(v) && major(v) === top)
    .map(([, t]) => t)
    .sort();
  return { major: top, firstPublished: firsts[0] ?? null };
}

/** Stable release date from Expo's changelog page for an SDK (its `published:` line). */
export function expoReleaseDate(markdown) {
  const m = String(markdown).match(/^published:\s*(.+)$/m);
  const t = m ? Date.parse(m[1].trim()) : NaN;
  return Number.isNaN(t) ? null : new Date(t).toISOString();
}

/** If Expo's changelog cannot be read, count from the first publish plus a typical beta. */
export const EXPO_BETA_DAYS = 28;

/** A finding is due when we are behind and the newer release is at least graceDays old. */
export function assess({ name, current, latest, since, now = Date.now(), graceDays = GRACE_DAYS }) {
  if (current == null) return { name, status: "unknown", current, latest, since };
  if (current >= latest) return { name, status: "current", current, latest, since };
  const age = since ? (now - Date.parse(since)) / DAY_MS : Infinity;
  const status = age >= graceDays ? "due" : "waiting";
  return { name, status, current, latest, since, title: `${name} ${latest} is out (we're on ${current})` };
}

/** Java majors named in workflow files (`java-version: "25"`), highest first. */
export function javaVersionsIn(text) {
  return [...text.matchAll(/java-version:\s*["']?(\d+)/g)].map((m) => Number(m[1])).sort((a, b) => b - a);
}

async function getJson(url) {
  const res = await fetch(url, { headers: { accept: "application/json", "user-agent": "check-current" } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function firstJavaGa(v) {
  const url = `https://api.adoptium.net/v3/assets/feature_releases/${v}/ga?image_type=jdk&os=linux&architecture=x64&jvm_impl=hotspot&page_size=1&sort_order=ASC`;
  const [first] = await getJson(url);
  return first?.timestamp ?? null;
}

export async function run(root = process.cwd(), opts = {}) {
  const graceDays = opts.graceDays ?? GRACE_DAYS;
  const findings = [];
  const read = (p) => readFileSync(join(root, p), "utf8");

  if (existsSync(join(root, ".nvmrc"))) {
    const l = latestNodeLts(await getJson("https://nodejs.org/dist/index.json"));
    findings.push(assess({ name: "Node LTS", current: major(read(".nvmrc")), latest: l.major, since: l.since, graceDays }));
  }

  const wf = join(root, ".github/workflows");
  const java = existsSync(wf)
    ? readdirSync(wf).filter((f) => /\.ya?ml$/.test(f)).flatMap((f) => javaVersionsIn(read(`.github/workflows/${f}`)))
    : [];
  if (java.length) {
    const lts = (await getJson("https://api.adoptium.net/v3/info/available_releases")).most_recent_lts;
    const current = Math.min(...java);
    const since = current < lts ? await firstJavaGa(lts) : null;
    findings.push(assess({ name: "Java LTS", current, latest: lts, since, graceDays }));
  }

  const pkg = existsSync(join(root, "package.json")) ? JSON.parse(read("package.json")) : {};
  const expo = pkg.dependencies?.expo ?? pkg.devDependencies?.expo;
  if (expo) {
    const l = latestExpo(await getJson("https://registry.npmjs.org/expo"));
    let since = null;
    if (major(expo) < l.major) {
      const res = await fetch(`https://expo.dev/changelog/sdk-${l.major}.md`).catch(() => null);
      since = res?.ok ? expoReleaseDate(await res.text()) : null;
      if (!since && l.firstPublished) since = new Date(Date.parse(l.firstPublished) + EXPO_BETA_DAYS * DAY_MS).toISOString();
    }
    findings.push(assess({ name: "Expo SDK", current: major(expo), latest: l.major, since, graceDays }));
  }
  return findings;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const args = process.argv.slice(2);
  const g = args.indexOf("--grace-days");
  const graceDays = g >= 0 ? Number(args[g + 1]) : GRACE_DAYS;
  const findings = await run(process.cwd(), { graceDays });
  if (args.includes("--json")) {
    console.log(JSON.stringify(findings.filter((f) => f.status === "due")));
  } else {
    for (const f of findings) {
      const note = f.status === "waiting" ? ` (out since ${f.since?.slice(0, 10)}; reported after ${graceDays} days)` : "";
      console.log(`${f.name}: ${f.status}, on ${f.current}, latest ${f.latest}${note}`);
    }
  }
}
