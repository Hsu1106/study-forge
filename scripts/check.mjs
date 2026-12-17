#!/usr/bin/env node
// Static checks for the study-forge skill. Run: node scripts/check.mjs
// - SKILL.md frontmatter: name matches folder, description present and <= 1024 chars
// - every phases/*.md path mentioned in SKILL.md exists, and every phase file is mentioned
// - every companion named in SKILL.md's table is listed in companions.json, and vice versa
// - plugin manifests parse and agree on the name

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillDir = join(root, "skills", "study-forge");
const errors = [];
const fail = (m) => errors.push(m);

// Frontmatter
const skill = readFileSync(join(skillDir, "SKILL.md"), "utf8").replace(/\r\n/g, "\n");
const fm = /^---\n([\s\S]*?)\n---\n/.exec(skill);
if (!fm) fail("SKILL.md: missing frontmatter");
const field = (k) => new RegExp(`^${k}:\\s*(.*)$`, "m").exec(fm?.[1] ?? "")?.[1]?.trim();
const name = field("name");
const description = field("description");
if (name !== basename(skillDir)) fail(`SKILL.md: name "${name}" does not match folder "${basename(skillDir)}"`);
if (!description) fail("SKILL.md: description missing");
else if (description.length > 1024) fail(`SKILL.md: description is ${description.length} chars (max 1024)`);

// Phase files
const mentioned = new Set([...skill.matchAll(/phases\/[\w.-]+\.md/g)].map((m) => m[0]));
for (const p of mentioned) if (!existsSync(join(skillDir, p))) fail(`SKILL.md mentions missing file ${p}`);
for (const f of readdirSync(join(skillDir, "phases"))) {
  if (!mentioned.has(`phases/${f}`)) fail(`phases/${f} is never mentioned in SKILL.md`);
}
// Phase files that point at each other
for (const f of readdirSync(join(skillDir, "phases"))) {
  const text = readFileSync(join(skillDir, "phases", f), "utf8");
  for (const m of text.matchAll(/phases\/([\w.-]+\.md)/g)) {
    if (!existsSync(join(skillDir, "phases", m[1]))) fail(`phases/${f} mentions missing phases/${m[1]}`);
  }
}

// Companions
const { companions, plugins } = JSON.parse(readFileSync(join(root, "scripts", "companions.json"), "utf8"));
const known = new Set(companions.map((c) => c.name));
const table = skill.split("## Companion skills")[1]?.split("\n## ")[0] ?? "";
const inTable = new Set([...table.matchAll(/^\|[^|]*\|\s*`([\w-]+)`/gm)].map((m) => m[1]));
for (const n of inTable) if (!known.has(n)) fail(`SKILL.md companion \`${n}\` is not in companions.json`);
for (const n of known) if (!inTable.has(n)) fail(`companions.json lists ${n} but SKILL.md's table does not`);
for (const c of companions) {
  for (const k of ["name", "tier", "repo", "path", "license", "needs", "role"]) if (!c[k]) fail(`companions.json: ${c.name ?? "?"} missing ${k}`);
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(c.repo ?? "")) fail(`companions.json: ${c.name} repo is not a GitHub URL`);
  if (!["core", "optional"].includes(c.tier)) fail(`companions.json: ${c.name} tier must be core or optional`);
}
for (const p of plugins) if (!p.name || !p.marketplace) fail("companions.json: plugin entry needs name and marketplace");

// Plugin manifests
const plugin = JSON.parse(readFileSync(join(root, ".claude-plugin", "plugin.json"), "utf8"));
const market = JSON.parse(readFileSync(join(root, ".claude-plugin", "marketplace.json"), "utf8"));
if (plugin.name !== name) fail(`plugin.json name "${plugin.name}" != skill name "${name}"`);
if (!market.plugins?.some((p) => p.name === name)) fail("marketplace.json does not list the study-forge plugin");

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✓ study-forge: ${mentioned.size} phase files, ${known.size} companions, ${plugins.length} plugin(s), description ${description.length} chars`);
