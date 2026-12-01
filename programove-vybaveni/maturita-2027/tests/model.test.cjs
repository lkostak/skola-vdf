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

test('formátování studijního textu podporuje nadpisy a odrážky',()=>{
  const detail=require('../web/detail.js');
  const html=detail.renderMarkdown('# Výklad\n\n- První bod\n- Druhý bod');
  assert.match(html,/<h2>Výklad<\/h2>/);
  assert.match(html,/<li>První bod<\/li>/);
});
test('formátování nepřipustí vložení skriptu ani HTML z poznámek',()=>{
  const detail=require('../web/detail.js');
  const html=detail.renderMarkdown('<img src=x onerror=alert(1)>\n\n**tučné**');
  assert.doesNotMatch(html,/<img/);
  assert.match(html,/&lt;img/);
  assert.match(html,/<strong>tučné<\/strong>/);
});

test('studijní karta přežije export včetně více odkazů', () => {
  const d=M.newState();
  const question=d.questions.find(q=>q.id==='q7');
  assert.match(question.content,/Číselné soustavy/);
  assert.equal(question.resources.length,3);
  const loaded=M.normalizeState(JSON.parse(JSON.stringify(d)));
  assert.equal(loaded.questions[6].content,question.content);
  assert.deepEqual(loaded.questions[6].resources,question.resources);
});
test('historický export bez studijních polí zůstává čitelný',()=>{
  const legacy={version:1,questions:[{id:'one',title:'Vzor',subject:'IT',materials:'hotovo',learning:'umim',url:'https://example.com'}],tasks:[]};
  const restored=M.normalizeState(legacy);
  assert.equal(restored.questions[0].content,'');
  assert.deepEqual(restored.questions[0].resources,[]);
});
test('odstraní URL s nepovoleným protokolem',()=>{
  const d=M.newState();
  d.questions[6].resources.push({id:'bad',title:'Škodlivý odkaz',kind:'web',url:'javascript:alert(1)'});
  const loaded=M.normalizeState(d);
  assert.equal(loaded.questions[6].resources.length,3);
});
