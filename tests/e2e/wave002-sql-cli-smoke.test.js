// SPDX-License-Identifier: MIT
/**
 * Wave 002 — sql-cli-core: sync seeded track and exercise A→B dependency chain.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../src/config.js';
import { closeDb, openDb } from '../../src/db/sqlite.js';
import { main } from '../../src/cli.js';
import { getQueue } from '../../src/planning/queue.js';
import { makeTmp } from '../helpers.js';

const REPO_ROOT = join(fileURLToPath(new URL('../..', import.meta.url)));

function queueRefs(root, track) {
  const { paths } = loadConfig({ cwd: root, root });
  const db = openDb(paths.state);
  try {
    return getQueue(db, { track }).ready.map((t) => t.ref);
  } finally {
    closeDb(db);
  }
}

describe('e2e wave 002 sql-cli-core smoke', () => {
  it('syncs wave-002 track and unlocks B only after A is done', async () => {
    const root = makeTmp('whw-wave002-');
    const run = (argv) => main(argv, { cwd: root, quiet: true });
    assert.equal(await run(['init', '--project', 'W002']), 0);
    mkdirSync(join(root, 'planning'), { recursive: true });
    copyFileSync(
      join(REPO_ROOT, 'planning', 'wave-002-sql-cli-core.todos.sql'),
      join(root, 'planning', 'wave-002-sql-cli-core.todos.sql'),
    );
    assert.equal(await run(['sync', 'wave-002-sql-cli-core']), 0);
    assert.deepEqual(queueRefs(root, 'wave-002-sql-cli-core'), ['wave002-A']);

    assert.equal(await run(['claim', 'wave002-A', '--actor', 'wave002-smoke']), 0);
    assert.equal(
      await run([
        'done',
        'wave002-A',
        '--actor',
        'wave002-smoke',
        '--evidence',
        'tests/e2e/wave002-sql-cli-smoke.test.js',
      ]),
      0,
    );
    assert.deepEqual(queueRefs(root, 'wave-002-sql-cli-core'), ['wave002-B']);
    assert.equal(await run(['status', 'wave-002-sql-cli-core']), 0);
  });
});