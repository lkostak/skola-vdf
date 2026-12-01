const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../web/model.js');

test('pilotní data mají nezávislé stavy materiálů a učení', () => {
  const data = M.newState();
  const first = data.questions[0];
  assert.equal(first.materials, 'hotovo');
  assert.equal(first.learning, 'ucim-se');
  first.learning = 'umim';
  assert.equal(first.materials, 'hotovo');
});

test('statistika počítá materiály, naučení a úkoly zvlášť', () => {
  const s = M.stats(M.newState());
  assert.equal(s.total, 6);
  assert.equal(s.completed, 3);
  assert.equal(s.learned, 1);
  assert.equal(s.done, 1);
});

test('importované záznamy se validují a nebezpečné URL zahazují', () => {
  const d = M.newState();
  d.questions[0].url = 'javascript:alert(1)';
  const result = M.normalizeState(d);
  assert.equal(result.questions[0].url, '');
  assert.equal(result.questions.length, 6);
  assert.throws(() => M.normalizeState({questions:[],tasks:[]}), /formát/);
});

test('export/import JSON zachová dovolená data', () => {
  const original = M.newState();
  const restored = M.normalizeState(JSON.parse(JSON.stringify(original)));
  assert.deepEqual(restored, original);
});
