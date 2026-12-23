import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { check } from './check.mjs';

const directory = 'skills/testing/check-output';
const picker = 'interface:\n  display_name: Check output\n  short_description: Compare results\n';

function fixture(t, populated = true) {
  const root = mkdtempSync(join(tmpdir(), 'devleader-catalog-'));
  t.after(() => rmSync(root, { recursive: true }));
  function write(path, data) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, typeof data === 'string' ? data : JSON.stringify(data));
  }
  const pkg = { name: 'devleader-skills', version: '1.0.0' };
  write('package.json', pkg);
  write('.claude-plugin/marketplace.json', {
    name: 'devleader', owner: { name: 'Dev Leader' }, plugins: [{ name: pkg.name, source: './' }],
  });
  const plugin = { ...pkg, skills: populated ? [`./${directory}`] : [] };
  write('.claude-plugin/plugin.json', plugin);
  if (populated) {
    write('README.md', `[Check](${directory}/SKILL.md)`);
    write('skills/testing/README.md', '[Check](check-output/SKILL.md)');
    write(`${directory}/SKILL.md`, '---\nname: check-output\ndescription: Compare results\n---\nCompare.');
    write(`${directory}/agents/openai.yaml`, picker);
    write('docs/testing/check-output.md', '# Compare results');
  }
  return { root, write, plugin };
}

test('empty catalog accepts no skills, including hidden drafts', t => {
  const { root, write } = fixture(t, false);
  assert.equal(check(root), 0);
  write('.agents/draft/SKILL.md', 'Draft');
  assert.throws(() => check(root), /Unexpected skill path/);
});

test('a complete reusable skill must also be listed by the plugin', t => {
  const { root, write, plugin } = fixture(t);
  assert.equal(check(root), 1);
  write('.claude-plugin/plugin.json', { ...plugin, skills: [] });
  assert.throws(() => check(root), /Plugin skills must match/);
});

test('a published skill needs a guide', t => {
  const { root } = fixture(t);
  rmSync(join(root, 'docs/testing/check-output.md'));
  assert.throws(() => check(root), /ENOENT.*check-output\.md/);
});

test('explicit invocation must be paired across both metadata files', t => {
  const { root, write } = fixture(t);
  write(`${directory}/agents/openai.yaml`, `${picker}policy:\n  allow_implicit_invocation: false`);
  assert.throws(() => check(root), /invocation flags/);
  write(`${directory}/SKILL.md`, '---\nname: check-output\ndescription: Compare results\ndisable-model-invocation: true\n---\nCompare.');
  assert.equal(check(root), 1);
});
