#!/usr/bin/env node
// Anti-AI-slop linter. Node 18+, zero deps.
// Usage: node slop-lint.mjs <path> [--json]
// Exit non-zero when slop is found.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}]/u;
const PURPLE_RE = /(purple|indigo|violet|#6366f1|#8b5cf6|#a855f7|from-purple|to-purple|via-purple)/i;
const COPY_RE = /(lorem ipsum|revolutionize|unleash the power|seamlessly|game-changer|cutting-edge)/i;

function walk(path, out) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name === 'node_modules' || name.startsWith('.git')) continue;
      walk(join(path, name), out);
    }
  } else if (/\.(css|scss|js|jsx|ts|tsx|vue|svelte|astro|html|md)$/i.test(path)) {
    out.push(path);
  }
}

function lintFile(file) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const findings = [];
  const add = (line, rule, detail) => findings.push({ file, line, rule, detail });
  lines.forEach((l, i) => {
    if (EMOJI_RE.test(l)) add(i + 1, 'emoji', 'Remove emoji from UI; use one icon family.');
    if (PURPLE_RE.test(l)) add(i + 1, 'default-purple', 'Avoid default purple/indigo/violet gradient.');
    if (COPY_RE.test(l)) add(i + 1, 'generic-copy', 'Replace generic marketing copy with real product copy.');
    if (/rounded-2xl/.test(l) && /shadow-lg/.test(l)) add(i + 1, 'repeated-card', 'Rounded-2xl + shadow-lg repeated card pattern.');
    if (/backdrop-blur/.test(l) && (lines.slice(Math.max(0, i - 2), i + 3).join('').match(/backdrop-blur/g) || []).length > 1) add(i + 1, 'glassmorphism', 'Limit glassmorphism to one surface.');
    if (/animate-pulse/.test(l) && !/loading|skeleton|busy/i.test(l)) add(i + 1, 'fake-loading', 'animate-pulse used as decoration.');
  });
  return findings;
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const target = args.find((a) => !a.startsWith('--')) || '.';
  const files = [];
  walk(target, files);
  const findings = files.flatMap(lintFile);
  const ok = findings.length === 0;
  if (json) console.log(JSON.stringify({ ok, count: findings.length, findings }, null, 2));
  else {
    if (ok) console.log('Slop lint OK');
    else findings.forEach((f) => console.log(`${f.file}:${f.line} [${f.rule}] ${f.detail}`));
  }
  process.exit(ok ? 0 : 1);
}

main();