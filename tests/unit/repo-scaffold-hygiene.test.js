// SPDX-License-Identifier: MIT
/**
 * Wave 001 C — verify repo-scaffold hygiene manifest matches the tree.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fileExists, readJson } from '../../src/util.js';

const root = join(fileURLToPath(new URL('../..', import.meta.url)));
const manifestPath = join(root, 'planning', 'wave-001-repo-scaffold.hygiene.json');

test('wave-001 hygiene manifest exists and parses', () => {
  assert.equal(fileExists(manifestPath), true);
  const manifest = readJson(manifestPath);
  assert.equal(manifest.track, 'wave-001-repo-scaffold');
  assert.ok(Array.isArray(manifest.rootFiles));
  assert.ok(manifest.rootFiles.length >= 10);
});

test('wave-001 required root files are present', () => {
  const { rootFiles } = readJson(manifestPath);
  const missing = rootFiles.filter((rel) => !fileExists(join(root, rel)));
  assert.deepEqual(missing, [], `missing hygiene files: ${missing.join(', ')}`);
});

test('wave-001 package.json matches hygiene contract', () => {
  const manifest = readJson(manifestPath);
  const pkg = readJson(join(root, 'package.json'));
  assert.equal(pkg.license, manifest.package.license);
  const min = manifest.package.enginesNodeMin;
  assert.match(String(pkg.engines?.node ?? ''), new RegExp(min.replace('.', '\\.')));
  const deps = pkg.dependencies ?? {};
  if (manifest.package.runtimeDependenciesMustBeEmpty) {
    assert.deepEqual(deps, {}, 'runtime dependencies must stay empty');
  }
});

test('whw.config.json is valid JSON with project key', () => {
  const cfg = readJson(join(root, 'whw.config.json'));
  assert.equal(typeof cfg.project, 'string');
  assert.ok(cfg.dirs?.planning);
});

test('LICENSE contains MIT permission grant', () => {
  const text = readFileSync(join(root, 'LICENSE'), 'utf8');
  assert.match(text, /MIT License/i);
  assert.match(text, /Permission is hereby granted/i);
});
