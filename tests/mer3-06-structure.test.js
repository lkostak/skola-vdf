'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '../mechatronika/vyuka/3-rocnik/06');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('Topic 06 follows the full web lesson structure used by previous topics', () => {
  const overview = read('index.html');
  const components = ['mer-hero', 'mer-opening', 'lesson-goals', 'mer-hour-map',
    'lesson-outline', 'mer-contents', 'mer-hour-banner', 'lesson-check', 'mer-summary'];
  let previousOffset = -1;
  for (const component of components) {
    const offset = overview.indexOf(`class="${component}"`);
    assert.ok(offset > previousOffset, component);
    previousOffset = offset;
  }
  assert.equal(overview.match(/class="outline-answer"/g).length, 7);
  assert.equal(overview.match(/class="mer-hour-banner"/g).length, 3);
  assert.equal(overview.match(/class="mer-section"/g).length, 7);
  assert.equal(overview.match(/data-answer=/g).length, 4);
  const lab = read('laborator/index.html');
  for (const attribute of ['data-current-model', 'data-control-model']) {
    assert.ok(overview.includes(attribute));
    assert.ok(lab.includes(attribute));
  }
  const finalTest = read('test/index.html');
  assert.equal(finalTest.match(/data-answer=/g).length, 7);
  assert.equal(finalTest.match(/<fieldset><legend>/g).length, 2);
});

test('Topic 06 self-holding model releases on STOP or loss of permission', () => {
  const context = { document: { querySelectorAll: () => [] } };
  vm.runInNewContext(read('lesson.js'), context);
  const state = context.nextCoilState;
  assert.equal(state(false, true, true, true), true);
  assert.equal(state(true, false, true, true), true);
  assert.equal(state(true, true, false, true), false);
  assert.equal(state(true, true, true, false), false);
  assert.equal(state(false, false, true, true), false);
});
