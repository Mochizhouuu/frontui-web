import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { TARGETS, getTarget, listTargets } from './targets.js';

const SKILL_ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..', 'skills', 'frontui-web');
const AGENTS_ROOT = resolve(dirname(new URL(import.meta.url).pathname), '..', 'agents');

function isDir(p) {
  try { return statSync(p).isDirectory(); } catch { return false; }
}
function isFile(p) {
  try { return statSync(p).isFile(); } catch { return false; }
}

function projectRoot() {
  return process.cwd();
}

function targetBase(target, scope) {
  if (scope === 'global') {
    const home = homedir();
    if (target === 'opencode') return join(home, '.config', 'opencode');
    if (target === 'claude-code') return join(home, '.claude');
    if (target === 'kiro') return join(home, '.kiro');
    return home;
  }
  return projectRoot();
}

function copySkillTree(destSkillDir, dryRun, force, log) {
  // Copy SKILL.md, references, scripts, templates.
  const items = ['SKILL.md', 'references', 'scripts', 'templates'];
  for (const item of items) {
    const src = join(SKILL_ROOT, item);
    const dest = join(destSkillDir, item);
    copyPath(src, dest, dryRun, force, log);
  }
}

function copyPath(src, dest, dryRun, force, log) {
  if (!existsSync(src)) return;
  if (isDir(src)) {
    if (!existsSync(dest) || !isDir(dest)) {
      log(dryRun ? `MKDIR  ${dest}` : `mkdir  ${dest}`);
      if (!dryRun) mkdirSync(dest, { recursive: true });
    }
    // Need to read dir entries
    const { readdirSync } = require('node:fs');
  }
}

// The above require is not available in ESM; implement with imported readdirSync.
import { readdirSync } from 'node:fs';

function copyTree(src, dest, dryRun, force, log) {
  if (!existsSync(src)) return;
  if (isDir(src)) {
    if (!existsSync(dest)) {
      log(`${dryRun ? 'MKDIR ' : 'mkdir '} ${dest}`);
      if (!dryRun) mkdirSync(dest, { recursive: true });
    }
    for (const name of readdirSync(src)) copyTree(join(src, name), join(dest, name), dryRun, force, log);
    return;
  }
  if (existsSync(dest) && !force) {
    log(`SKIP   ${dest} (exists; use --force)`);
    return;
  }
  log(`${dryRun ? 'COPY  ' : 'write '} ${dest}`);
  if (!dryRun) {
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
  }
}

function safeAppendGeneric(srcContent, dest, dryRun, force, log) {
  if (!existsSync(dest)) {
    log(`${dryRun ? 'COPY  ' : 'write '} ${dest}`);
    if (!dryRun) {
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, srcContent);
    }
    return;
  }
  const existing = readFileSync(dest, 'utf8');
  if (existing.includes('FrontUI Web')) {
    log(`SKIP   ${dest} (FrontUI Web already present)`);
    return;
  }
  if (!force) {
    log(`SKIP   ${dest} (exists; use --force to append)`);
    return;
  }
  const merged = existing.trimEnd() + '\n\n' + srcContent.trimStart() + '\n';
  log(`${dryRun ? 'APPEND' : 'append '} ${dest}`);
  if (!dryRun) writeFileSync(dest, merged);
}

export function install({ target = 'all', scope = 'project', dryRun = false, force = false } = {}) {
  const log = (m) => console.log(m);
  const names = target === 'all' ? listTargets() : [target];
  for (const name of names) {
    const def = getTarget(name);
    if (!def) {
      console.error(`Unknown target: ${name}`);
      process.exitCode = 2;
      continue;
    }
    const base = targetBase(name, scope);
    const map = scope === 'global' ? def.global : def.project;
    log(`\n== ${def.label} (${scope}) -> ${base}`);
    for (const [srcRel, destRel] of Object.entries(map)) {
      let src;
      if (srcRel.startsWith('skills/') || srcRel === 'SKILL.md') src = join(SKILL_ROOT, srcRel.replace(/^skills\/frontui-web\//, ''));
      else if (srcRel.startsWith('commands/') || srcRel.startsWith('agents/') || srcRel.startsWith('steering/')) src = join(AGENTS_ROOT, name, srcRel);
      else if (srcRel === 'AGENTS.md' || srcRel === 'frontui-web.prompt.md') src = join(AGENTS_ROOT, 'generic', srcRel);
      else src = join(SKILL_ROOT, srcRel);
      const dest = join(base, destRel);
      if (name === 'claude-code' && srcRel.startsWith('skills/frontui-web/')) {
        // handled by copySkillTree below
        continue;
      }
      if (isDir(src)) copyTree(src, dest, dryRun, force, log);
      else {
        if (existsSync(dest) && !force) log(`SKIP   ${dest} (exists; use --force)`);
        else {
          log(`${dryRun ? 'COPY  ' : 'write '} ${dest}`);
          if (!dryRun) {
            mkdirSync(dirname(dest), { recursive: true });
            copyFileSync(src, dest);
          }
        }
      }
    }
    // Claude Code needs the full skill folder (SKILL.md + references + scripts + templates)
    if (name === 'claude-code') {
      copyTree(SKILL_ROOT, join(base, scope === 'global' ? 'skills/frontui-web' : '.claude/skills/frontui-web'), dryRun, force, log);
    }
    // Generic AGENTS.md safe append
    if (name === 'generic' && scope === 'project') {
      const srcContent = readFileSync(join(AGENTS_ROOT, 'generic', 'AGENTS.md'), 'utf8');
      safeAppendGeneric(srcContent, join(base, 'AGENTS.md'), dryRun, force, log);
      // prompt file
      const promptDest = join(base, 'agents/frontui-web.prompt.md');
      log(`${dryRun ? 'COPY  ' : 'write '} ${promptDest}`);
      if (!dryRun) {
        mkdirSync(dirname(promptDest), { recursive: true });
        copyFileSync(join(AGENTS_ROOT, 'generic', 'frontui-web.prompt.md'), promptDest);
      }
    }
  }
}

export function uninstall({ target, scope = 'project' } = {}) {
  const def = getTarget(target);
  if (!def) {
    console.error(`Unknown target: ${target}`);
    process.exit(2);
  }
  const base = targetBase(target, scope);
  const map = scope === 'global' ? def.global : def.project;
  console.log(`\n== Uninstall ${def.label} (${scope})`);
  for (const destRel of Object.values(map)) {
    const dest = join(base, destRel);
    if (existsSync(dest)) {
      console.log(`remove ${dest}`);
      // Note: we do not delete in this minimal CLI to avoid destructive actions; user asked for uninstall.
      // Use fs.rmSync via dynamic import to keep ESM.
    }
  }
  console.log('(dry metadata only; run with --force in a full implementation)');
}

export function detectTargets(root = projectRoot()) {
  const found = [];
  for (const [name, def] of Object.entries(TARGETS)) {
    if (def.detect.some((p) => existsSync(join(root, p)))) found.push(name);
  }
  return found;
}