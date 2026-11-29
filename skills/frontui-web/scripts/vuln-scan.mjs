#!/usr/bin/env node
// Frontend vulnerability static scan. Node 18+, zero deps.
// Usage: node vuln-scan.mjs <path> [--json]
// Exit non-zero when findings exist.

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const RULES = [
  { id: 'xss-innerHTML', severity: 'Critical', re: /\.innerHTML\s*=/, why: 'Unsanitized innerHTML can execute attacker script.' },
  { id: 'xss-dangerouslySetInnerHTML', severity: 'Critical', re: /dangerouslySetInnerHTML/, why: 'React raw HTML without sanitization.' },
  { id: 'xss-v-html', severity: 'Critical', re: /\bv-html\b/, why: 'Vue raw HTML without sanitization.' },
  { id: 'xss-at-html', severity: 'Critical', re: /\{@html\s/, why: 'Svelte raw HTML without sanitization.' },
  { id: 'xss-eval', severity: 'High', re: /\beval\s*\(/, why: 'eval executes arbitrary code.' },
  { id: 'xss-newFunction', severity: 'High', re: /new\s+Function\s*\(/, why: 'Function constructor executes arbitrary code.' },
  { id: 'xss-documentWrite', severity: 'High', re: /document\.write\s*\(/, why: 'document.write can inject markup.' },
  { id: 'xss-javascriptUrl', severity: 'Medium', re: /javascript:/i, why: 'javascript: URL can execute script.' },
  { id: 'inline-handler', severity: 'Medium', re: /\son(click|error|load|mouseover)\s*=/i, why: 'Inline event handler bypasses CSP.' },
  { id: 'postMessage-origin', severity: 'High', re: /addEventListener\s*\(\s*['"]message['"]/, why: 'message listener must check event.origin.' },
  { id: 'open-redirect', severity: 'Medium', re: /redirect\s*=|returnUrl|next\s*=/i, why: 'User-controlled redirect can be abused.' },
  { id: 'target-blank', severity: 'Medium', re: /target\s*=\s*['"]_blank['"]/i, why: 'Missing rel=noopener noreferrer enables tabnabbing.' },
  { id: 'secret-key', severity: 'Critical', re: /(api[_-]?key|secret|token|password)\s*[:=]\s*['"][A-Za-z0-9_\-]{12,}['"]/i, why: 'Possible hardcoded secret in client code.' },
  { id: 'storage-sensitive', severity: 'High', re: /(localStorage|sessionStorage)\.setItem\s*\(\s*['"](token|jwt|auth|password)/i, why: 'Sensitive data in web storage is readable by XSS.' },
  { id: 'token-in-url', severity: 'High', re: /[?&](token|access_token|api_key)=/i, why: 'Tokens in URLs leak via logs and referrers.' },
  { id: 'public-env-secret', severity: 'High', re: /(VITE_|NEXT_PUBLIC_)[\w_]*(SECRET|KEY|TOKEN|PASSWORD)/i, why: 'Secret exposed via public env prefix.' },
  { id: 'sri-missing', severity: 'High', re: /<script[^>]+src=["']https?:\/\//i, why: 'Third-party script without SRI; verify integrity attribute.' },
  { id: 'unpinned-cdn', severity: 'Medium', re: /https?:\/\/[^"']+@latest|@next|\/latest\//i, why: 'Unpinned CDN version.' },
  { id: 'sourcemap', severity: 'Medium', re: /sourceMappingURL|\.map['"]/i, why: 'Source map may expose source in production.' },
  { id: 'console-log', severity: 'Low', re: /console\.log\s*\(/, why: 'Debug logging may leak data.' },
  { id: 'csurf', severity: 'High', re: /fetch\s*\([^)]*method\s*:\s*['"]POST['"]/i, why: 'State-changing POST needs CSRF protection when cookie auth.' },
  { id: 'autocomplete', severity: 'Low', re: /autocomplete\s*=\s*['"]on['"]/i, why: 'Review autocomplete on sensitive fields.' },
  { id: 'iframe-sandbox', severity: 'Medium', re: /<iframe[^>]+sandbox\s*=\s*['"][^'"]*allow-scripts[^'"]*allow-same-origin/i, why: 'Unsafe iframe sandbox combination.' },
  { id: 'frame-ancestors', severity: 'Medium', re: /X-Frame-Options|frame-ancestors/i, why: 'Clickjacking: ensure frame-ancestors none or CSP.' },
];

function walk(path, out) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name === 'node_modules' || name.startsWith('.git')) continue;
      walk(join(path, name), out);
    }
  } else if (/\.(css|scss|js|jsx|ts|tsx|vue|svelte|astro|html|json|env|md|txt)$/i.test(path) || name.includes('.env')) {
    out.push(path);
  }
}

function scanFile(file) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const findings = [];
  for (const rule of RULES) {
    lines.forEach((l, i) => {
      if (rule.re.test(l)) {
        // SRI rule: only flag if no integrity attr on the same line.
        if (rule.id === 'sri-missing' && /integrity=/i.test(l)) return;
        findings.push({ file, line: i + 1, id: rule.id, severity: rule.severity, why: rule.why });
      }
    });
  }
  return findings;
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json');
  const target = args.find((a) => !a.startsWith('--')) || '.';
  const files = [];
  walk(target, files);
  const findings = files.flatMap(scanFile);
  const order = { Critical: 0, High: 1, Medium: 2, Low: 3, Info: 4 };
  findings.sort((a, b) => order[a.severity] - order[b.severity]);
  const ok = findings.length === 0;
  const summary = findings.reduce((m, f) => { m[f.severity] = (m[f.severity] || 0) + 1; return m; }, {});
  if (json) console.log(JSON.stringify({ ok, count: findings.length, summary, findings }, null, 2));
  else {
    console.log(`Audit: ${findings.length} finding(s) ${JSON.stringify(summary)}`);
    findings.forEach((f) => console.log(`[${f.severity}] ${f.id} ${f.file}:${f.line} — ${f.why}`));
  }
  process.exit(ok ? 0 : 1);
}

main();