import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProfile } from '../src/utils/normalizeProfile.js';

test('trims profile fields and removes links with empty URLs', () => {
  const result = normalizeProfile({
    name: '  Manoj Singh  ',
    skills: [{ id: ' ai ', name: ' AI ', level: 80 }],
    links: [
      { id: ' gh ', label: ' GitHub ', url: ' https://github.com/example ' },
      { id: 'empty', label: 'Empty', url: '   ' },
      { id: 'missing', label: 'Missing' },
    ],
    workingHours: { days: [1, 2], start: 10, end: 19 },
  });
  assert.equal(result.name, 'Manoj Singh');
  assert.deepEqual(result.skills, [{ id: 'ai', name: 'AI', level: 80 }]);
  assert.deepEqual(result.links, [{ id: 'gh', label: 'GitHub', url: 'https://github.com/example' }]);
});

test('clamps numeric levels and replaces invalid values with zero', () => {
  const levels = [-5, 120, ' 42 ', 'invalid', NaN, Infinity, null, '', true];
  const result = normalizeProfile({ skills: levels.map((level) => ({ level })) });
  assert.deepEqual(result.skills.map((skill) => skill.level), [0, 100, 42, 0, 0, 0, 0, 0, 0]);
});
