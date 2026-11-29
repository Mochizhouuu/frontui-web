#!/usr/bin/env node
// Flag clashing gradients. Node 18+, zero deps.
// Usage: node gradient-check.mjs <file-or-dir> [--json]

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

function hexToHsl(hex) {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  const r = parseInt(n.slice(0, 2), 16) / 255;
  const g = parseInt(n.slice(2, 4), 16) / 255;
  const b = parseInt(n.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let hh = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: hh = (g - b) / d + (g < b ? 6 : 0); break;
      case g: hh = (b - r) / d + 2; break;
      default: hh = (r - g) / d + 4;
    }
    hh *= 60;
  }
  return { h: hh, s: s * 100, l: l * 100 };
}

function hueDiff(a, b) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function walk(path, out) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name === 'node_modules' || name.startsWith('.git')) continue;
      walk(join(path, name), out);
    }
  } else if (/\.(css|scss|js|jsx|ts|tsx|vue|svelte|astro|html)$/i.test(path)) {
    out.push(path);
  }
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const target = args.find((a) => !a.startsWith('--')) || '.';
  const files = [];
  walk(target, files);
  const findings = [];
  const gradRe = /linear-gradient\s*\(([^)]*)\)/gi;
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    let m;
    while ((m = gradRe.exec(text))) {
      const stops = [...m[1].matchAll(/#[0-9a-f]{3,8}/gi)].map((x) => x[0]);
      if (stops.length < 2) continue;
      const hs = stops.map(hexToHsl);
      for (let i = 0; i < hs.length - 1; i++) {
        const diff = hueDiff(hs[i].h, hs[i + 1].h);
        const lDiff = Math.abs(hs[i].l - hs[i + 1].l);
        if (diff > 40 && lDiff < 15) {
          findings.push({ file, gradient: m[0].slice(0, 80), from: stops[i], to: stops[i + 1], hueDiff: Math.round(diff), lDiff: Math.round(lDiff) });
          break;
        }
      }
    }
  }
  const ok = findings.length === 0;
  if (json) console.log(JSON.stringify({ ok, count: findings.length, findings }, null, 2));
  else {
    if (ok) console.log('Gradient check OK');
    else findings.forEach((f) => console.log(`CLASH ${f.file}: ${f.from} -> ${f.to} (hue ${f.hueDiff}°, light ${f.lDiff}%)`));
  }
  process.exit(ok ? 0 : 1);
}

main();