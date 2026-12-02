'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('textbook is included in complete prepared lecture, study and graded tasks',()=>{
 for(const id of ['01','02','05','06','07','08','09','10']){
   const lecture=read(id+'/index.html'),study=read(id+'/studijni-material/index.html'),sheet=read(id+'/pracovni-list/index.html');
   assert.match(lecture,/textbook-bridge/,id+' lecture');
   assert.match(study,/textbook-bridge/,id+' study');
   assert.match(sheet,/textbook-bridge/,id+' worksheet');
   assert.match(lecture,/ucebnice-/i,id+' textbook anchor');
   assert.equal((lecture.match(/<section\b/g)||[]).length,(lecture.match(/<\/section>/g)||[]).length,id+' section balance');
   assert.equal((lecture.match(/<details\b/g)||[]).length,(lecture.match(/<\/details>/g)||[]).length,id+' details balance');
 }
 const w7=read('07/pracovni-list/index.html'),w8=read('08/pracovni-list/index.html'),w9=read('09/pracovni-list/index.html'),w10=read('10/pracovni-list/index.html');
 assert.match(w7,/Základní zákony Booleovy algebry/);
 assert.match(w7,/Dvě rovnice: ekvivalence a protipříklad/);
 assert.match(w8,/OR pouze z hradel NAND/);
 assert.match(w9,/SOP a POS/);
 assert.match(w9,/Karnaughova mapa a majorita/);
 assert.match(w9,/Polosčítačka/);
 assert.match(w9,/Úplná sčítačka/);
 assert.match(w9,/Dekodér 2→4/);
 assert.match(w10,/NOR a NAND RS/);
 for(const id of ['07','08','09','10']){
   const exam=read(id+'/test/index.html');
   assert.equal((exam.match(/<fieldset data-answer=/g)||[]).length,9,id+' nine graded MCs');
 }
});

test('three-input majority simulation uses all eight combinations and distinguishes exactly two',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('09/book-majority.js'),context,{timeout:1000});
 const m=context.window.MER3BookMajorityModel;
 assert.ok(m,'pure majority model exported');
 const rows=m.truthTable();
 assert.equal(rows.length,8);
 assert.deepEqual(rows.filter(x=>x.majority===1).map(x=>''+x.a+x.b+x.c).join(','),'011,101,110,111');
 assert.equal(m.exactlyTwo(1,1,1),0);
 assert.equal(m.majority(1,1,1),1);
 assert.equal(m.majority(0,0,1),0);
 assert.match(read('09/laborator/index.html'),/data-book-majority/);
 assert.match(read('09/laborator/index.html'),/book-majority\.js/);
});

test('all six newly developed topics have five navigable views, syllabus and correct workloads',()=>{
 const dcontext={window:{}};
 vm.runInNewContext(read('ucebnice-moduly-data.js'),dcontext,{timeout:1000});
 const data=dcontext.window.MER3_BOOK_UNIT_DATA;
 const renderer=read('ucebnice-moduly.js');
 for(const id of ['16','17','18','19','24','25']){
   const d=data[id];
   assert.ok(d,id+' data');
   assert.equal(d.chapters.length,3,id+' chapters');
   assert.equal(d.labs.length,3,id+' labs');
   assert.equal(d.worksheet.length,6,id+' worksheet tasks');
   assert.equal(d.worksheet.reduce((n,x)=>n+x.points,0),50,id+' points');
   assert.equal(d.quiz.length,5,id+' graded quiz');
   assert.equal(d.open.length,2,id+' open tasks');
   for(const view of ['vyklad','laborator','studijni-material','pracovni-list','test']){
     const sub=view==='vyklad'?'':view+'/';
     const page=read(id+'/'+sub+'index.html');
     assert.match(page,/ucebnice-moduly-data\.js/);
     assert.match(page,/ucebnice-moduly\.js/);
     const app={innerHTML:'',textContent:''};
     const context={
       window:{MER3_BOOK_UNIT_DATA:data},
       document:{
         body:{getAttribute:k=>({'data-topic':id,'data-view':view,'data-root':'./'})[k]},
         getElementById:k=>k==='book-module-root'?app:null
       }
     };
     vm.runInNewContext(renderer,context,{timeout:1000});
     assert.ok(app.innerHTML.length>1000,id+' '+view+' must render substantive output');
     assert.ok(app.innerHTML.includes(d.title),id+' '+view+' title');
     assert.match(app.innerHTML,/lesson-tabs/,id+' '+view+' tabs');
     assert.match(app.innerHTML,/K REVIZI/,id+' '+view+' audit state');
   }
 }
 const listing=read('lessons.js');
 for(const id of [16,17,18,19,24,25]){
   const match=listing.match(new RegExp('"number": '+id+',([\\s\\S]*?)(?:"number": |\\}\s*\\]\s*\\})'));
   assert.ok(match&&match[1].includes('"status": "draft"'),'course '+id+' visibly draft');
 }
});

test('coverage register retains historical 81 reference rows without pretending source is complete',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../.github/vyuka/UCEBNICE_AUTOMATIZACE_REGISTR_POKRYTI.md'),'utf8');
 const k1=[...source.matchAll(/\|\s*\*\*K1-(\d\d)\*\*\s*\|/g)].map(m=>Number(m[1]));
 const k2=[...source.matchAll(/\|\s*\*\*K2-(\d\d)\*\*\s*\|/g)].map(m=>Number(m[1]));
 assert.equal(k1.length,24);
 assert.equal(k2.length,57);
 assert.ok(k1.every((n,i)=>n===i+1));
 assert.ok(k2.every((n,i)=>n===i+1));
 assert.match(source,/Strana 24/);
 assert.match(source,/K REVIZI/);
});
