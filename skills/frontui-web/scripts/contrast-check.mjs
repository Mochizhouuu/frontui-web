#!/usr/bin/env node
// WCAG contrast checker for token files. Node 18+, zero deps.
// Usage: node contrast-check.mjs <tokens.css|tokens.json> [--json]
// Exit non-zero on contrast failure.

import { readFileSync } from 'node:fs';

function srgb(c) {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function lum(hex) {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b);
}
function ratio(a, b) {
  const l1 = lum(a);
  const l2 = lum(b);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function parseTokens(text) {
  // Supports JSON or CSS custom properties in :root / [data-theme="dark"] blocks.
  const trimmed = text.trim();
  if (trimmed.startsWith('{')) return JSON.parse(trimmed);
  const tokens = { light: {}, dark: {} };
  const rootMatch = text.match(/:root\s*\{([\s\S]*?)\}/i);
  const darkMatch = text.match(/\[data-theme=["']?dark["']?\]\s*\{([\s\S]*?)\}/i);
  const read = (block, into) => {
    if (!block) return;
    const re = /--([\w-]+)\s*:\s*([^;]+);/g;
    let m;
    while ((m = re.exec(block))) into[m[1]] = m[2].trim();
  };
  read(rootMatch?.[1], tokens.light);
  read(darkMatch?.[1], tokens.dark);
  return tokens;
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const file = args.find((a) => !a.startsWith('--'));
  if (!file) {
    console.error('Usage: contrast-check.mjs <tokens.css|json> [--json]');
    process.exit(2);
  }
  const text = readFileSync(file, 'utf8');
  let data;
  try {
    data = parseTokens(text);
  } catch (e) {
    console.error('Parse error:', e.message);
    process.exit(2);
  }
  const pairs = [
    ['text', 'bg', 4.5],
    ['text', 'surface', 4.5],
    ['text-muted', 'bg', 4.5],
    ['text-muted', 'surface', 4.5],
    ['brand', 'surface', 3.0],
    ['brand', 'bg', 3.0],
    ['accent', 'surface', 3.0],
  ];
  const results = [];
  let failed = false;
  for (const mode of ['light', 'dark']) {
    const t = data[mode] || data.light || data;
    for (const [fg, bg, min] of pairs) {
      if (!t[fg] || !t[bg]) continue;
      if (!/^#[0-9a-f]{3,8}$/i.test(t[fg]) || !/^#[0-9a-f]{3,8}$/i.test(t[bg])) continue;
      const r = ratio(t[fg], t[bg]);
      const pass = r >= min;
      if (!pass) failed = true;
      results.push({ mode, fg, bg, ratio: Math.round(r * 100) / 100, min, pass });
    }
  }
  if (json) {
    console.log(JSON.stringify({ ok: !failed, results }, null, 2));
  } else {
    for (const r of results) {
      console.log(`${r.pass ? 'PASS' : 'FAIL'} [${r.mode}] ${r.fg} on ${r.bg} = ${r.ratio}:1 (min ${r.min}:1)`);
    }
    console.log(failed ? 'Contrast FAILED' : 'Contrast OK');
  }
  process.exit(failed ? 1 : 0);
}

main();