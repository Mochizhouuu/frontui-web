#!/usr/bin/env node
// Zero-dependency test runner. Node 18+.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const scripts = join(root, 'skills/frontui-web/scripts');
const fixtures = join(__dirname, 'fixtures');

let failures = 0;
function run(name, cmd, args, expect) {
  const r = spawnSync(cmd, args, { cwd: root, encoding: 'utf8' });
  const out = (r.stdout || '') + (r.stderr || '');
  const ok = expect === 'pass' ? r.status === 0 : r.status !== 0;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name} (exit ${r.status})`);
  if (!ok) {
    failures++;
    console.log(out.split('\n').slice(0, 8).join('\n'));
  }
}

// Slop lint: sloppy should fail, clean should pass.
run('slop-lint sloppy fails', process.execPath, [join(scripts, 'slop-lint.mjs'), join(fixtures, 'sloppy.html')], 'fail');
run('slop-lint clean passes', process.execPath, [join(scripts, 'slop-lint.mjs'), join(fixtures, 'clean.html')], 'pass');

// Vuln scan: sloppy should fail, clean should pass.
run('vuln-scan sloppy fails', process.execPath, [join(scripts, 'vuln-scan.mjs'), join(fixtures, 'sloppy.html')], 'fail');
run('vuln-scan clean passes', process.execPath, [join(scripts, 'vuln-scan.mjs'), join(fixtures, 'clean.html')], 'pass');

// Palette gen and contrast on its own output.
const pal = spawnSync(process.execPath, [join(scripts, 'palette-gen.mjs'), '--hue=28'], { cwd: root, encoding: 'utf8' });
const css = join(fixtures, '.generated-tokens.css');
import { writeFileSync, unlinkSync } from 'node:fs';
writeFileSync(css, pal.stdout);
run('contrast generated passes', process.execPath, [join(scripts, 'contrast-check.mjs'), css], 'pass');
try { unlinkSync(css); } catch {}

// Gradient check: sloppy has a clashing gradient.
run('gradient-check sloppy fails', process.execPath, [join(scripts, 'gradient-check.mjs'), join(fixtures, 'sloppy.html')], 'fail');

if (failures) {
  console.error(`\n${failures} test(s) failed`);
  process.exit(1);
}
console.log('\nAll tests passed');