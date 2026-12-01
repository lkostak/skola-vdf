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
  const context = { window: {}, document: { querySelectorAll: () => [] } };
  vm.runInNewContext(read('lesson.js'), context, { timeout: 1000 });
  const model = context.window.MER3Lesson06Model;
  assert.ok(model);
  const state = model.nextCoilState;
  assert.equal(state(false, true, true, true), true);
  assert.equal(state(true, false, true, true), true);
  assert.equal(state(true, true, false, true), false);
  assert.equal(state(true, true, true, false), false);
  assert.equal(state(false, false, true, true), false);
  const normal = model.evaluate(true, true, 'none');
  assert.equal(normal.coil, true);
  assert.equal(normal.contact, true);
  assert.equal(normal.motion, true);
  assert.equal(normal.sensor, true);
  const contactFailure = model.evaluate(true, true, 'contact');
  assert.equal(contactFailure.coil, true);
  assert.equal(contactFailure.contact, false);
  assert.equal(contactFailure.motion, false);
  const supplyFailure = model.evaluate(true, true, 'supply');
  assert.equal(supplyFailure.contact, true);
  assert.equal(supplyFailure.supply, false);
  assert.equal(supplyFailure.motion, false);
  const jam = model.evaluate(true, true, 'jam');
  assert.equal(jam.supply, true);
  assert.equal(jam.motion, false);
  const sensorFailure = model.evaluate(true, true, 'sensor');
  assert.equal(sensorFailure.motion, true);
  assert.equal(sensorFailure.sensor, false);
  const coilFailure = model.evaluate(true, true, 'coil');
  assert.equal(coilFailure.command, true);
  assert.equal(coilFailure.coil, false);
  assert.equal(coilFailure.contact, false);
  assert.equal(coilFailure.motion, false);
  // Znovunaběhnutí při drženém START po obnovení povolení.
  assert.equal(state(false, true, true, false), false);
  assert.equal(state(false, true, true, true), true);
  const forbidden = model.evaluate(true, false, 'none');
  assert.equal(forbidden.coil, false);
  assert.equal(forbidden.motion, false);
});

test('Topic 06 uses the same component order and visual stylesheet as topic 05', () => {
  const componentOrder = html => [...html.matchAll(/<(?:header|section) class="([^"]+)"/g)]
    .map(match => match[1]);
  for (const file of ['index.html', 'laborator/index.html', 'studijni-material/index.html',
    'pracovni-list/index.html', 'test/index.html']) {
    const reference = fs.readFileSync(path.join(root, '../05', file), 'utf8');
    const actual = read(file);
    assert.deepEqual(componentOrder(actual), componentOrder(reference), file);
    assert.match(actual, /href="(?:\.\.\/)+05\/lesson\.css"/);
  }
});

test('Topic 06 visibly explains electrical principles before the exercise', () => {
  const main = read('index.html');
  for (const anchor of ['retezec','vetve','volba','proud','ochrana','kontakty','samodrzeni',
    'restart','napajeni','diagnostika','navrh']) {
    assert.match(main,new RegExp('id="'+anchor+'"'));
  }
  for(const name of ['startstop-t','startstop-d','vyklad-vetve-t','vyklad-vetve-d']) {
    assert.match(main,new RegExp('id="'+name+'"'));
  }
  assert.match(main, /samodržení/);
  assert.match(main, /výkonov/);
  assert.match(main, /1,5 A/);
  assert.match(main, /4,5 A/);
  assert.match(main, /50 mA/);
  assert.match(main, /STOP_OK ∧ POVOLENÍ ∧/);
  assert.match(main, /KROK ZA KROKEM|krok za krokem|čtyřech krocích/);
  assert.match(main, /Bezpečnost/);
  assert.ok((main.match(/class="lesson-predict"/g)||[]).length >= 3);
  assert.equal((main.match(/<section\b/g)||[]).length,(main.match(/<\/section>/g)||[]).length);
});
test('Topic 06 controls are explicit buttons and diagnostic outputs are separate', () => {
  const main=read('index.html'), lab=read('laborator/index.html');
  for(const html of [main,lab]){
    for(const key of ['data-start','data-stop','data-permit','data-reset','data-stage="contact"',
      'data-stage="motion"','data-stage="sensor"'])assert.ok(html.includes(key),key);
    assert.ok(!/<input[^>]+type="checkbox"/i.test(html), 'avoid confusing switches presented as checkmarks');
  }
  assert.ok(lab.includes('data-mode="diagnostic"'));
  for(const fault of ['contact','supply','jam','sensor'])assert.ok(lab.includes('data-fault="'+fault+'"'));
  const study=read('studijni-material/index.html');
  assert.match(study,/id="rozsireni-vetve"/);
  assert.match(study,/id="srovnej-udaje"/);
  assert.match(read('pracovni-list/index.html'),/Pracovní kontakt se neuzavřel/);
});

test('Topic 06 revision has a prediction-before-solution workflow and held START control', () => {
  const overview=read('index.html');
  assert.match(overview,/mer-guided-activity/);
  assert.match(overview,/mer-reveal/);
  assert.match(overview,/15 minut vlastní práce/);
  const lab=read('laborator/index.html');
  for(const html of [overview,lab]){
    assert.match(html,/data-start-hold/);
    assert.match(html,/data-stage="command"/);
  }
  assert.match(lab,/data-fault="coil"/);
  assert.match(lab,/Držený START/);
  const js=read('lesson.js');
  assert.match(js,/heldStart/);
  assert.match(js,/fault !== "coil"/);
});
