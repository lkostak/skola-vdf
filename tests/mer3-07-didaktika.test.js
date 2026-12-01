'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/07');
const read=fn=>fs.readFileSync(path.join(root,fn),'utf8');

test('binary values, flags, boolean rules and sensor-fault model preserve technical correctness',()=>{
  const context={window:{},document:{querySelectorAll:()=>[]}};
  vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
  const m=context.window.MER3Lesson07Model;
  assert.ok(m,'exported pure model');
  assert.equal(m.fromBinary('10110'),22);
  assert.equal(m.fromBinary('100101'),37);
  assert.equal(m.toBinary(27,8),'00011011');
  assert.equal(m.toBinary(255,8),'11111111');
  assert.equal(m.toBinary(256,8),null);
  assert.equal(m.fromBinary('102'),null);
  assert.equal(m.logic('AND',true,false),false);
  assert.equal(m.logic('OR',true,false),true);
  assert.equal(m.logic('NOT',true),false);
  assert.equal(m.decision(true,true,true),true);
  assert.equal(m.decision(true,true,false),false);
  assert.equal(m.sensorInput(false,true),true);
  assert.equal(m.flags(5).present,false);
  assert.equal(m.flags(5).quality,true);
  assert.equal(m.flags(5).ready,false);
  assert.equal(m.flags(5).alarm,true);
  assert.equal(m.masked(10,8),true);
  assert.equal(m.masked(10,1),false);
});

test('three-hour student sequence does not give the station formula before own work',()=>{
  const html=read('index.html');
  assert.equal((html.match(/class="mer-hour-banner"/g)||[]).length,3);
  assert.equal((html.match(/class="mer-section"/g)||[]).length,7);
  assert.ok(html.includes('16 MINUT'),'design time visibly stated');
  assert.ok(html.includes('mer-guided-activity'),'student prompts');
  assert.ok(html.includes('mer-design-reveal'),'model opens only after own solution');
  assert.ok(html.indexOf('Sám odvoď logický výraz')<html.indexOf('mer-design-reveal'));
  assert.equal((html.match(/<section\\b/g)||[]).length,(html.match(/<\\/section>/g)||[]).length,'paired sections');
  assert.equal((html.match(/<details\\b/g)||[]).length,(html.match(/<\\/details>/g)||[]).length,'paired details');
});

test('laboratory offers delayed feedback and optional mask in addition to sensor diagnostics',()=>{
 const lab=read('laborator/index.html');
 const js=read('lesson.js');
 assert.ok(lab.includes('data-prediction-check'));
 assert.ok(lab.includes('data-expected="11011"'));
 assert.ok(lab.includes('VOLITELNÉ ROZŠÍŘENÍ'));
 assert.ok(lab.includes('id="experiment-f"'));
 assert.ok(js.includes('[data-prediction-evaluate]'));
 assert.ok(js.includes('fromBinary(answer) === fromBinary(expected)'));
 const study=read('studijni-material/index.html');
 const sheet=read('pracovni-list/index.html');
 const testHtml=read('test/index.html');
 assert.ok(study.includes('Úplná studijní opora'));
 assert.ok(sheet.includes('16 minut'));
 assert.ok(testHtml.includes('Bez ukládání a odesílání'));
});
