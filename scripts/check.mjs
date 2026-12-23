import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

function* skillFiles(root, directory = '') {
  for (const item of readdirSync(join(root, directory), { withFileTypes: true })) {
    if (item.name === '.git' || item.name === 'node_modules') continue;
    const path = posix.join(directory, item.name);
    if (item.isDirectory()) yield* skillFiles(root, path);
    else if (item.name.toLowerCase() === 'skill.md') yield path;
  }
}

function checkMetadata(read, directory, name) {
  const file = `${directory}/SKILL.md`;
  const lines = read(file).split(/\r?\n/);
  const end = lines.indexOf('---', 1);
  assert(lines[0] === '---' && end > 1, `${file}: missing YAML frontmatter`);
  const metadata = parse(lines.slice(1, end).join('\n'));
  assert.equal(metadata?.name, name, `${file}: name must match directory`);
  assert(nonempty(metadata.description) && metadata.description.length <= 1024,
    `${file}: expected a description of 1-1024 characters`);

  const picker = `${directory}/agents/openai.yaml`;
  const config = parse(read(picker));
  assert(nonempty(config?.interface?.display_name) && nonempty(config.interface.short_description),
    `${picker}: missing display_name or short_description`);
  const manual = metadata['disable-model-invocation'];
  const implicit = config.policy?.allow_implicit_invocation;
  assert((manual === true && implicit === false) || (manual === undefined && implicit === undefined),
    `${directory}: set both explicit invocation flags or omit both`);
}

export function check(root) {
  const read = path => readFileSync(join(root, path), 'utf8');
  const pkg = JSON.parse(read('package.json'));
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  const market = JSON.parse(read('.claude-plugin/marketplace.json'));
  assert.equal(pkg.name, 'devleader-skills');
  assert.equal(plugin.name, pkg.name);
  assert(nonempty(pkg.version), 'Missing package version');
  assert.equal(plugin.version, pkg.version, 'Plugin version must match package.json');
  assert.equal(market.name, 'devleader');
  assert.equal(market.owner?.name, 'Dev Leader');
  assert.equal(market.plugins.length, 1);
  const [entry] = market.plugins;
  assert.equal(entry.name, plugin.name);
  assert.equal(entry.source, './');
  if ('version' in entry) assert.equal(entry.version, pkg.version, 'Marketplace version mismatch');

  const names = new Set();
  const expected = [];
  for (const file of skillFiles(root)) {
    const [, category, name] = file.split('/');
    assert(file === `skills/${category}/${name}/SKILL.md` && slug.test(category) &&
      slug.test(name) && name.length <= 64, `Unexpected skill path: ${file}`);
    assert(!names.has(name), `Duplicate skill: ${name}`);
    names.add(name);
    const directory = posix.dirname(file);
    expected.push(`./${directory}`);
    checkMetadata(read, directory, name);
    const guide = `docs/${category}/${name}.md`;
    assert(nonempty(read(guide)), `${guide}: empty guide`);
    for (const index of ['README.md', `skills/${category}/README.md`]) {
      const link = posix.relative(posix.dirname(index), file);
      assert(read(index).includes(`](${link})`), `${index}: missing link to ${link}`);
    }
  }
  assert(Array.isArray(plugin.skills), 'Expected a plugin skills array');
  assert.deepEqual(plugin.skills.sort(), expected.sort(), 'Plugin skills must match the catalog');
  return names.size;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`Catalog OK: ${check(process.cwd())} skills`);
}
