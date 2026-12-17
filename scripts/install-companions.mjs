#!/usr/bin/env node
// Install the companion skills study-forge can call, straight from their upstream repos.
//
//   node scripts/install-companions.mjs              core companions only
//   node scripts/install-companions.mjs --all        core + optional
//   node scripts/install-companions.mjs --only seecode,teardown
//   node scripts/install-companions.mjs --list       show what is available
//   options: --target <dir>  (default ~/.claude/skills)   --force  (replace existing)   --dry-run
//
// Nothing is executed from the cloned repos: each one is shallow-cloned to a temp folder
// and only the skill folder is copied. Heavy runtime dependencies (Playwright, npm packages)
// are left for the companion itself to request when first used.

import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const { companions, plugins } = JSON.parse(readFileSync(join(here, "companions.json"), "utf8"));

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

if (flag("--help") || flag("-h")) {
  console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 12).join("\n").replace(/^\/\/ ?/gm, ""));
  process.exit(0);
}

if (flag("--list")) {
  for (const c of companions) console.log(`${c.tier.padEnd(8)} ${c.name.padEnd(26)} ${c.role}  [needs: ${c.needs}]`);
  for (const p of plugins) console.log(`plugin   ${p.name.padEnd(26)} ${p.role}`);
  process.exit(0);
}

const target = resolve(value("--target") ?? join(homedir(), ".claude", "skills"));
const force = flag("--force");
const dryRun = flag("--dry-run");
const only = value("--only")?.split(",").map((s) => s.trim()).filter(Boolean);

let selected;
if (only) {
  const unknown = only.filter((n) => !companions.some((c) => c.name === n));
  if (unknown.length) {
    console.error(`Unknown companion(s): ${unknown.join(", ")}. Run with --list.`);
    process.exit(2);
  }
  selected = companions.filter((c) => only.includes(c.name));
} else {
  selected = companions.filter((c) => flag("--all") || c.tier === "core");
}

const git = spawnSync("git", ["--version"], { encoding: "utf8" });
if (git.status !== 0) {
  console.error("git is required but was not found on PATH.");
  process.exit(1);
}

console.log(`Target: ${target}${dryRun ? "  (dry run)" : ""}\n`);
if (!dryRun) mkdirSync(target, { recursive: true });

let failed = 0;
for (const c of selected) {
  const dest = join(target, c.name);
  if (existsSync(dest) && !force) {
    console.log(`skip     ${c.name} (already installed; --force to replace)`);
    continue;
  }
  if (dryRun) {
    console.log(`would    ${c.name}  <- ${c.repo} (${c.path})`);
    continue;
  }
  const tmp = mkdtempSync(join(tmpdir(), "study-forge-"));
  try {
    const clone = spawnSync("git", ["clone", "--depth", "1", "--quiet", c.repo, tmp], { stdio: "inherit" });
    if (clone.status !== 0) throw new Error("git clone failed");
    const src = resolve(tmp, c.path);
    if (!src.startsWith(resolve(tmp)) || !existsSync(join(src, "SKILL.md"))) {
      throw new Error(`no SKILL.md at ${c.path} — the upstream layout may have changed`);
    }
    if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
    cpSync(src, dest, { recursive: true, filter: (p) => !/[\\/]\.git([\\/]|$)/.test(p) });
    console.log(`ok       ${c.name}  (${c.license}; needs: ${c.needs})`);
  } catch (e) {
    failed++;
    console.error(`FAILED   ${c.name}: ${e.message}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

if (plugins.length) {
  console.log("\nPlugins are installed from inside Claude Code, not by this script:");
  for (const p of plugins) {
    console.log(`  /plugin marketplace add ${p.marketplace}`);
    console.log(`  /plugin install ${p.name}${p.note ? `      # ${p.note}` : ""}`);
  }
}

console.log("\nRestart Claude Code (or start a new session) so it picks up new skills.");
process.exit(failed ? 1 : 0);
