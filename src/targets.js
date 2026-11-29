// Per-agent target definitions. Paths are project-relative or under os.homedir().
export const TARGETS = {
  opencode: {
    label: 'Opencode',
    project: {
      'agents/frontui-web.md': '.opencode/agents/frontui-web.md',
      'commands/frontui-web.md': '.opencode/commands/frontui-web.md',
      'commands/frontui-audit.md': '.opencode/commands/frontui-audit.md',
      'commands/frontui-palette.md': '.opencode/commands/frontui-palette.md',
    },
    global: {
      'agents/frontui-web.md': 'agents/frontui-web.md',
      'commands/frontui-web.md': 'commands/frontui-web.md',
      'commands/frontui-audit.md': 'commands/frontui-audit.md',
      'commands/frontui-palette.md': 'commands/frontui-palette.md',
    },
    detect: ['.opencode', 'opencode.json', 'opencode.jsonc'],
  },
  'claude-code': {
    label: 'Claude Code',
    project: {
      'skills/frontui-web/SKILL.md': '.claude/skills/frontui-web/SKILL.md',
      'commands/frontui-web.md': '.claude/commands/frontui-web.md',
      'commands/frontui-audit.md': '.claude/commands/frontui-audit.md',
      'commands/frontui-palette.md': '.claude/commands/frontui-palette.md',
    },
    global: {
      'skills/frontui-web/SKILL.md': 'skills/frontui-web/SKILL.md',
      'commands/frontui-web.md': 'commands/frontui-web.md',
      'commands/frontui-audit.md': 'commands/frontui-audit.md',
      'commands/frontui-palette.md': 'commands/frontui-palette.md',
    },
    detect: ['.claude', 'CLAUDE.md'],
  },
  kiro: {
    label: 'Kiro',
    project: { 'steering/frontui-web.md': '.kiro/steering/frontui-web.md' },
    global: { 'steering/frontui-web.md': 'steering/frontui-web.md' },
    detect: ['.kiro'],
  },
  generic: {
    label: 'Generic AGENTS.md',
    project: { 'AGENTS.md': 'AGENTS.md', 'frontui-web.prompt.md': 'agents/frontui-web.prompt.md' },
    global: { 'AGENTS.md': 'AGENTS.md' },
    detect: ['AGENTS.md'],
  },
};

export function getTarget(name) {
  return TARGETS[name] || null;
}

export function listTargets() {
  return Object.keys(TARGETS);
}