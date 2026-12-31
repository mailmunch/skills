#!/usr/bin/env node
// Writes the shared "Connect Mailmunch first" section (scripts/connect.md) into each skill, and makes
// dist/agent-skills/: the index and files for www.mailmunch.com/.well-known/agent-skills/
// Usage: node scripts/build.mjs [--check]
// --check changes nothing. It fails if a skill is out of date or badly formed, or uses a command or option
// that the installed Mailmunch command line tool (npm install -g @mailmunch/cli) doesn't have.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const connect = readFileSync(join(root, 'scripts/connect.md'), 'utf8').trim();
const problems = [];

const skills = readdirSync(join(root, 'skills')).filter((d) => !d.startsWith('.')).sort().map((dir) => {
  const path = join(root, 'skills', dir, 'SKILL.md');
  const now = readFileSync(path, 'utf8');
  const text = now.replace(/(<!-- standalone:connect -->\n)[\s\S]*?(\n<!-- \/standalone:connect -->)/, (_, a, b) => a + connect + b);
  const name = text.match(/^name: (.+)$/m)?.[1];
  const description = text.match(/^description: (.+)$/m)?.[1] ?? '';
  if (name !== dir || !/^mailmunch(-[a-z0-9]+)+$/.test(dir)) problems.push(`${dir}: the name must match the folder and start with mailmunch-`);
  if (!description || description.length > 1024 || description.includes(': ')) problems.push(`${dir}: description is missing, over 1024 characters, or has ": " (some readers skip such a file)`);
  if (text !== now) check ? problems.push(`${dir}: connect section is out of date, run node scripts/build.mjs`) : writeFileSync(path, text);
  return { name, description, text };
});

if (check) {
  const { commands } = JSON.parse(execFileSync('mailmunch', ['--help', '--json'], { encoding: 'utf8' })).data;
  let checked = 0;
  for (const s of skills) for (const [, line] of s.text.matchAll(/`(mailmunch [^`]+)`/g)) {
    if (line.includes('<group>') || line.startsWith('mailmunch --help')) continue;
    checked++;
    const words = line.split(' ').slice(1);
    const command = commands.find((c) => c.command === words.slice(0, 2).join(' ')) ?? commands.find((c) => c.command === words[0]);
    if (!command) { problems.push(`${s.name}: no such command: ${line}`); continue; }
    const known = new Set(['--json', '--site', '--help', ...command.options.map((o) => o.option.split(' ')[0])]);
    for (const [, flag] of line.matchAll(/ (--[a-z-]+)/g)) if (!known.has(flag)) problems.push(`${s.name}: no option ${flag}: ${line}`);
  }
  if (!problems.length) console.log(`${skills.length} skills and ${checked} commands are fine.`);
} else if (!problems.length) {
  const out = join(root, 'dist/agent-skills');
  rmSync(out, { recursive: true, force: true });
  for (const s of skills) {
    mkdirSync(join(out, s.name), { recursive: true });
    writeFileSync(join(out, s.name, 'SKILL.md'), s.text);
  }
  writeFileSync(join(out, 'index.json'), JSON.stringify({
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: skills.map((s) => ({
      name: s.name, type: 'skill-md', description: s.description,
      url: `/.well-known/agent-skills/${s.name}/SKILL.md`,
      digest: `sha256:${createHash('sha256').update(s.text).digest('hex')}`,
    })),
  }, null, 2) + '\n');
  console.log(`${skills.length} skills built. Website files: dist/agent-skills/`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
