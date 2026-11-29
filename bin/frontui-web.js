#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { install, uninstall, detectTargets } from '../src/install.js';
import { doctor } from '../src/doctor.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next && !next.startsWith('--')) {
        out[key] = next;
        i++;
      } else out[key] = true;
    } else out._.push(a);
  }
  return out;
}

function runScript(rel, args) {
  const r = spawnSync(process.execPath, [join(root, 'skills/frontui-web/scripts', rel), ...args], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
}

function help() {
  console.log(`frontui-web <command>

Commands:
  install    [--target <name|all>] [--project|--global] [--dry-run] [--force]
  uninstall  --target <name> [--project|--global]
  doctor
  list
  palette    [--hue <0-360>] [--json]
  lint       [path] [--json]
  audit      [path] [--json]
`);
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];

if (!cmd || cmd === '--help' || args.help) {
  help();
  process.exit(0);
}

if (cmd === 'install') {
  const target = args.target || 'all';
  const scope = args.global ? 'global' : 'project';
  install({ target, scope, dryRun: !!args['dry-run'], force: !!args.force });
} else if (cmd === 'uninstall') {
  if (!args.target || args.target === true) {
    console.error('uninstall requires --target <name>');
    process.exit(2);
  }
  uninstall({ target: args.target, scope: args.global ? 'global' : 'project' });
} else if (cmd === 'doctor') {
  doctor();
} else if (cmd === 'list') {
  const found = detectTargets(process.cwd());
  console.log(found.length ? `Detected: ${found.join(', ')}` : 'No known agents detected in this directory.');
} else if (cmd === 'palette') {
  const hue = args.hue ?? '28';
  runScript('palette-gen.mjs', [`--hue=${hue}`, ...(args.json ? ['--json'] : [])]);
} else if (cmd === 'lint') {
  runScript('slop-lint.mjs', [...(args._[1] ? [args._[1]] : ['.']), ...(args.json ? ['--json'] : [])]);
} else if (cmd === 'audit') {
  runScript('vuln-scan.mjs', [...(args._[1] ? [args._[1]] : ['.']), ...(args.json ? ['--json'] : [])]);
} else {
  console.error(`Unknown command: ${cmd}`);
  help();
  process.exit(2);
}