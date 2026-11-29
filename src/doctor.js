import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { TARGETS, getTarget, listTargets } from './targets.js';

function targetBase(target, scope) {
  if (scope === 'global') {
    const home = homedir();
    if (target === 'opencode') return join(home, '.config', 'opencode');
    if (target === 'claude-code') return join(home, '.claude');
    if (target === 'kiro') return join(home, '.kiro');
    return home;
  }
  return process.cwd();
}

export function doctor() {
  let ok = true;
  const targets = listTargets();
  console.log('FrontUI Web doctor');
  for (const name of targets) {
    const def = getTarget(name);
    const projectMap = def.project;
    const missing = Object.values(projectMap).filter((rel) => {
      // For Claude Code skill folder, check SKILL.md.
      const p = name === 'claude-code' && rel.includes('skills/') ? join(process.cwd(), rel) : join(process.cwd(), rel);
      return !existsSync(p);
    });
    if (missing.length === 0) {
      console.log(`OK    ${def.label}: project files present`);
    } else {
      console.log(`MISS  ${def.label}: ${missing.length} missing (run install)`);
      ok = false;
    }
  }
  // Global check (best-effort)
  for (const name of targets) {
    const def = getTarget(name);
    const base = targetBase(name, 'global');
    const any = Object.values(def.global).some((rel) => existsSync(join(base, rel)));
    console.log(`${any ? 'OK   ' : 'INFO '} ${def.label}: global ${any ? 'present' : 'not installed'}`);
  }
  if (!ok) process.exitCode = 1;
}