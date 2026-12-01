'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/10');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('RS, D, JK, register and counter keep correct sequential behavior',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
 const m=context.window.MER3Lesson10Model;
 assert.ok(m,'exported pure model');
 assert.equal(m.rsNext(1,0,0).q,1);
 assert.equal(m.rsNext(0,0,0).q,0);
 assert.equal(m.rsNext(0,1,0).q,1);
 assert.equal(m.rsNext(1,0,1).q,0);
 assert.equal(m.rsNext(1,1,1).invalid,true);
 assert.equal(m.dNext(0,1,false),0);
 assert.equal(m.dNext(0,1,true),1);
 assert.equal(m.jkNext(0,1,1,true),1);
 assert.equal(m.jkNext(1,1,1,true),0);
 assert.equal(m.registerNext('0000','1010',false),'0000');
 assert.equal(m.registerNext('0000','1010',true),'1010');
 let q=0;for(let i=0;i<10;i++)q=m.counterNext(q,{pulse:true,enable:1});
 assert.equal(q,2);
 assert.equal(m.counterNext(7,{pulse:true,enable:1}),0);
});

test('Two loss-of-permit variants differ in remembered Q and in restart behavior',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
 const m=context.window.MER3Lesson10Model;
 assert.equal(m.permitNext(1,0,0,0,false),1,'A retains Q');
 assert.equal(m.permitNext(1,0,0,0,true),0,'B clears Q');
 assert.equal(m.permitNext(0,1,0,0,true),0,'B does not accept START while E=0');
 assert.equal(m.permitNext(0,1,0,1,true),1,'B starts anew after E recovers');
 assert.equal(m.permitNext(1,1,1,1,true),0,'STOP wins even during simultaneous START');
 assert.equal(m.permitNext(0,0,0,1,true),0,'no automatic new START');
});

test('Three-hour exposition hides the model solution behind a student-designed state table',()=>{
 const html=read('index.html');
 assert.equal((html.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((html.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((html.match(/class="mer-deep"/g)||[]).length,4);
 assert.ok(html.includes('13 minut samostatná tabulka RS'));
 assert.ok(html.includes('15 minut samostatný návrh START/STOP'));
 assert.ok(html.includes('mer-design-reveal'));
 assert.ok(html.indexOf('15 minut samostatný návrh START/STOP')<html.indexOf('Až po 15 minutách: zobrazit kontrolní řešení'));
 assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
 assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
});

test('Laboratory, worksheet, test and study text distinguish stored and output state',()=>{
 const lab=read('laborator/index.html');
 const sheet=read('pracovni-list/index.html');
 const study=read('studijni-material/index.html');
 const exam=read('test/index.html');
 assert.ok(lab.includes('data-startstop-clear'));
 assert.ok(lab.includes('mer-design-reveal'));
 assert.ok(lab.includes('15 minut vlastní práce'));
 assert.ok(lab.includes('Varianta B'));
 assert.ok(lab.includes('data-startstop-q'));
 assert.ok(sheet.includes('hlavní samostatný návrh 15 minut'));
 assert.ok(study.includes('Úplná studijní opora'));
 assert.ok(exam.includes('variant(u|y) B')||exam.includes('variantu B')||exam.includes('B (při ztrátě E'));
 for(const html of [lab,sheet,study,exam]){
  assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
  assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
 }
});
