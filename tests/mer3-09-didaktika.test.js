'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/09');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('topic 09 truth tables, adder carry and decoder tests remain technically correct',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
 const m=context.window.MER3Lesson09Model;
 assert.ok(m,'exported pure model');
 const table=m.truthSorter();
 assert.equal(table.length,8);
 assert.equal(table.filter(x=>x.y===1).length,1);
 assert.equal(m.sorter(1,1,0).y,1);
 assert.equal(m.sorter(1,1,1).y,0);
 for(const a of [0,1])for(const b of [0,1]){
  const h=m.halfAdder(a,b);
  assert.equal(2*h.carry+h.sum,a+b);
  for(const cin of [0,1]){
   const f=m.fullAdder(a,b,cin);
   assert.equal(2*f.carry+f.sum,a+b+cin);
  }
 }
 for(const e of [0,1])for(const a of [0,1])for(const b of [0,1]){
  const d=m.decoder(e,a,b);
  assert.equal(d.outputs.reduce((sum,v)=>sum+v,0),e);
  assert.equal(d.outputs[e?2*a+b:0],e);
 }
 const bad=m.faultyDecoder(1,0,1,'a-stuck-1');
 assert.equal(bad.expected.outputs.join(''),'0100');
 assert.equal(bad.actual.outputs.join(''),'0001');
 const masked=m.faultyDecoder(0,0,1,'a-stuck-1');
 assert.equal(masked.mismatch,false);
});

test('three hour web shows student work before precomputed decoder equations',()=>{
 const html=read('index.html');
 assert.equal((html.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((html.match(/class="mer-section"/g)||[]).length,7);
 assert.ok(html.includes('17 minut samostatné práce'));
 assert.ok(html.includes('mer-design-reveal'));
 assert.ok(html.includes('mer-guided-activity'));
 const decoder=html.indexOf('id="dekoder"');
 const reveal=html.indexOf('Otevřít kontrolní schéma');
 assert.ok(decoder>0 && reveal>0);
 assert.ok(html.indexOf('17 minut samostatné práce')<html.indexOf('Až po vlastním návrhu: odkrýt tabulku'));
 assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
 assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
});

test('laboratory and worksheet align to independent decoder and diagnostic experiment',()=>{
 const lab=read('laborator/index.html');
 const sheet=read('pracovni-list/index.html');
 const study=read('studijni-material/index.html');
 const exam=read('test/index.html');
 assert.ok(lab.includes('mer-design-reveal'));
 assert.ok(lab.includes('17 minut vlastní práce'));
 assert.ok(lab.includes('VOLITELNÉ ROZŠÍŘENÍ'));
 assert.ok(lab.includes('POVINNÁ DIAGNOSTIKA'));
 assert.ok(sheet.includes('Hlavní samostatný návrh (17 minut)'));
 const task8=sheet.split('8. Dekodér 2→4 s povolením')[1].split('9. Komparátor')[0];
 assert.ok(!task8.includes('D2=E∧A∧¬B'),'worksheet does not leak answer');
 assert.ok(study.includes('Úplná studijní opora'));
 assert.ok(exam.includes('Otevřené technické úlohy'));
});
