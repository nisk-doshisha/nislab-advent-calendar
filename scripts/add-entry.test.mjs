import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const existing = { day: 3, url: 'https://zenn.dev/nislab/articles/existing' };
const article = {
  path: '/nislab/articles/new',
  title: 'New article',
  user: { name: 'Author', avatar_small_url: 'https://example.com/avatar.png' },
  publication: { name: 'nislab' },
};
const stub = `data:text/javascript,${encodeURIComponent(`globalThis.fetch = async () => Response.json(${JSON.stringify({ article })});`)}`;

function run(t, url, flags, day = '3') {
  const root = mkdtempSync(join(tmpdir(), 'advent-entry-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'src/data/years'), { recursive: true });
  copyFileSync(new URL('./add-entry.mjs', import.meta.url), join(root, 'scripts/add-entry.mjs'));
  const file = join(root, 'src/data/years/2026.json');
  writeFileSync(file, JSON.stringify({ entries: [existing] }));

  const result = spawnSync(process.execPath, ['--import', stub, 'scripts/add-entry.mjs', ...flags, day, url], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, YEAR: '2026' },
  });
  assert.ifError(result.error);
  return { ...result, entries: JSON.parse(readFileSync(file, 'utf8')).entries };
}

test('registration refuses to replace a different article on the same day', (t) => {
  const result = run(t, 'https://zenn.dev/nislab/articles/new', ['--no-push', '--no-overwrite']);
  assert.equal(result.status, 1);
  assert.deepEqual(result.entries, [existing]);
});

test('rerunning registration for the same article succeeds without a git commit', (t) => {
  const result = run(t, `${existing.url}?from=retry`, ['--no-overwrite']);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.entries, [existing]);
});

test('registration adds an article on a free day', (t) => {
  const result = run(t, 'https://zenn.dev/nislab/articles/new', ['--no-push', '--no-overwrite'], '2');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.entries, [{
    day: 2,
    author: 'Author',
    icon_url: 'https://example.com/avatar.png',
    title: 'New article',
    url: 'https://zenn.dev/nislab/articles/new',
  }, existing]);
});

test('the original command can still replace an article', (t) => {
  const result = run(t, 'https://zenn.dev/nislab/articles/new', ['--no-push']);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].url, 'https://zenn.dev/nislab/articles/new');
});
