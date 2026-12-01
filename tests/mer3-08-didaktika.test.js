'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/08');
const read=fn=>fs.readFileSync(path.join(root,fn),'utf8');

test('logic gates and station model implement the expected truth tables',()=>{
  const context={window:{},document:{querySelectorAll:()=>[]}};
  vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
  const m=context.window.MER3Lesson08Model;
  assert.ok(m,'exported pure gate model');
  assert.equal(m.gate('AND',1,0),0);
  assert.equal(m.gate('OR',1,0),1);
  assert.equal(m.gate('NOT',1),0);
  assert.equal(m.gate('NAND',1,1),0);
  assert.equal(m.gate('NOR',0,0),1);
  assert.equal(m.gate('XOR',1,1),0);
  assert.equal(m.gate('XNOR',1,1),1);
  assert.equal(m.gate('XOR',1,0),1);
  assert.equal(m.circuit(0,1,1,'left'),1);
  assert.equal(m.circuit(0,1,1,'right'),0);
  assert.equal(m.station(0,0,0,1),0);
  assert.equal(m.station(1,1,1,0),1);
  assert.equal(m.station(1,0,0,1),1);
  assert.equal(m.station(1,1,0,0),0);
  const bad=m.diagnose(0,0,0,1,'wrong-bracket');
  assert.equal(bad.expected,0);
  assert.equal(bad.output,1);
  assert.equal(bad.diff,true);
  const stuck=m.diagnose(1,1,0,0,'stuck-sensor');
  assert.equal(stuck.expected,0);
  assert.equal(stuck.readP,1);
  assert.equal(stuck.output,1);
});

test('Topic 08 exposes three complete lessons and hides design answer until after student work',()=>{
 const html=read('index.html');
 assert.equal((html.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((html.match(/class="mer-section"/g)||[]).length,7);
 assert.ok(html.includes('17 minut samostatné práce'),'visible independent time');
 assert.ok(html.includes('mer-design-reveal'),'delayed verification model');
 assert.ok(html.includes('mer-guided-activity'),'problem-led prediction prompts');
 assert.ok(html.indexOf('17 minut samostatné práce')<html.indexOf('Po 17 minutách: zobrazit řešení'),'own answer first');
 assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
 assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
});

test('Laboratory, worksheet, study text, and final test agree on independent design',()=>{
 const lab=read('laborator/index.html');
 const sheet=read('pracovni-list/index.html');
 const study=read('studijni-material/index.html');
 const exam=read('test/index.html');
 assert.ok(lab.includes('mer-design-reveal'),'lab model behind reveal');
 assert.ok(lab.includes('17 minut'),'lab route');
 assert.ok(lab.includes('id="experiment-f"'),'diagnostic model');
 assert.ok(lab.includes('data-prediction-check'),'prediction before simulation');
 assert.ok(sheet.includes('Samostatný návrh bez hotového výrazu'));
 const task9=sheet.split('9. Podavač s ručním režimem')[1].split('10. Hledání')[0];
 assert.ok(!task9.includes('Y=E AND ((A AND P) OR M)'),'no leaked formula');
 assert.ok(study.includes('17 minut'),'study guidance');
 assert.ok(exam.includes('Otevřené úlohy'),'assesses autonomous work');
});
