import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function initializeTheme(saved, systemDark, storageBlocked = false) {
  const dataset = { themeStorageKey: 'profilespace-theme' };
  runInNewContext(script, {
    document: { documentElement: { dataset } },
    localStorage: { getItem() { if (storageBlocked) throw new Error('Storage blocked'); return saved; } },
    window: { matchMedia: () => ({ matches: systemDark }) },
  });
  return dataset;
}

test('first visit follows the system, including when storage is blocked', () => {
  assert.equal(initializeTheme(null, true).theme, 'dark');
  assert.equal(initializeTheme(null, false).theme, 'light');
  assert.equal(initializeTheme(null, true, true).themePreference, 'system');
  assert.equal(initializeTheme(null, true, true).theme, 'dark');
});

test('saved choices override the system and invalid values are ignored', () => {
  assert.equal(initializeTheme('light', true).theme, 'light');
  assert.equal(initializeTheme('dark', false).theme, 'dark');
  assert.equal(initializeTheme('unknown', true).theme, 'dark');
});
