#!/usr/bin/env node
// Generate light + dark design tokens from a base hue. Node 18+, zero deps.
// Usage: node palette-gen.mjs --hue <0-360> [--name <name>] [--json]

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) => Math.round(255 * x).toString(16).padStart(2, '0');
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function build(hue, name = 'Custom') {
  const h = ((hue % 360) + 360) % 360;
  const accent = (h + 150) % 360;
  const neutral = (h + 20) % 360;
  const light = {
    bg: hslToHex(neutral, 30, 97),
    surface: hslToHex(neutral, 24, 94),
    'surface-2': hslToHex(neutral, 20, 90),
    border: hslToHex(neutral, 18, 84),
    text: hslToHex(h, 25, 12),
    'text-muted': hslToHex(h, 15, 38),
    brand: hslToHex(h, 55, 42),
    'brand-strong': hslToHex(h, 60, 32),
    accent: hslToHex(accent, 50, 45),
    success: hslToHex(145, 55, 35),
    warning: hslToHex(38, 70, 42),
    danger: hslToHex(5, 60, 48),
    info: hslToHex(205, 55, 42),
  };
  const dark = {
    bg: hslToHex(h, 20, 6),
    surface: hslToHex(h, 18, 10),
    'surface-2': hslToHex(h, 16, 14),
    border: hslToHex(h, 14, 22),
    text: hslToHex(neutral, 20, 94),
    'text-muted': hslToHex(neutral, 12, 68),
    brand: hslToHex(h, 60, 62),
    'brand-strong': hslToHex(h, 65, 72),
    accent: hslToHex(accent, 55, 64),
    success: hslToHex(145, 50, 58),
    warning: hslToHex(38, 65, 62),
    danger: hslToHex(5, 60, 64),
    info: hslToHex(205, 55, 62),
  };
  return { name, hue: h, light, dark };
}

function toCss(p) {
  const lines = [':root {'];
  for (const [k, v] of Object.entries(p.light)) lines.push(`  --color-${k}: ${v};`);
  lines.push('}', '', '[data-theme="dark"] {');
  for (const [k, v] of Object.entries(p.dark)) lines.push(`  --color-${k}: ${v};`);
  lines.push('}', '');
  return lines.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const hueArg = args.find((a) => a.startsWith('--hue'));
  const nameArg = args.find((a) => a.startsWith('--name'));
  const hue = hueArg ? Number(hueArg.split('=')[1] ?? args[args.indexOf(hueArg) + 1]) : 28;
  const name = nameArg ? (nameArg.split('=')[1] ?? args[args.indexOf(nameArg) + 1]) : 'Custom';
  if (!Number.isFinite(hue)) {
    console.error('Invalid --hue');
    process.exit(2);
  }
  const p = build(hue, name);
  if (json) console.log(JSON.stringify(p, null, 2));
  else console.log(toCss(p));
}

main();