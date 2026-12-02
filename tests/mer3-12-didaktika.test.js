'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/12');
const docs=path.join(__dirname,'../.github/vyuka');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('New diagnostic transfer at RAM[7]/RAM[8] distinguishes address and bit faults',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('lesson.js'),context,{timeout:1500});
 const m=context.window.MER3Lesson12Model;
 const memory=m.freshMemory();
 assert.equal(memory[7],19);assert.equal(memory[8],77);
 const wrongAddress=m.faultRead(memory,7,'address-plus-one');
 assert.equal(wrongAddress.expectedAddress,7);
 assert.equal(wrongAddress.actualAddress,8);
 assert.equal(wrongAddress.expectedValue,19);
 assert.equal(wrongAddress.actualValue,77);
 assert.equal(wrongAddress.mismatch,true);
 const wrongData=m.faultRead(memory,7,'data-bit-zero-flip');
 assert.equal(wrongData.expectedAddress,7);
 assert.equal(wrongData.actualAddress,7);
 assert.equal(wrongData.expectedValue,19);
 assert.equal(wrongData.actualValue,18);
 assert.equal(wrongData.actualBits,'00010010');
});

test('Topic12 keeps 3x45 structure and postpones completed model and diagnostic answers',()=>{
 const main=read('index.html');
 const lab=read('laborator/index.html');
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.ok(main.includes('17 minut samostatného trasování'));
 assert.ok(main.includes('16 MINUT'));
 assert.ok(main.includes('mer-design-reveal'));
 assert.ok(main.indexOf('HLAVNÍ SAMOSTATNÁ DIAGNOSTIKA')<main.indexOf('Po 16 minutách: ověřit výsledek'));
 assert.ok(main.indexOf('17 minut samostatného trasování')<main.indexOf('Po vlastním zápisu: odkrýt fáze LOAD'));
 assert.ok(lab.includes('VOLITELNÉ ROZŠÍŘENÍ'));
 assert.ok(lab.includes('16 minutách vlastního řešení'));
 for(const html of [main,lab,read('studijni-material/index.html'),read('pracovni-list/index.html'),read('test/index.html')]){
  assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
  assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
 }
});

test('Methodology and teacher preparation include evidence-based cognitive audit without pretending to have piloted the lesson',()=>{
 const standard=fs.readFileSync(path.join(docs,'STRUKTURA_LEKCE_3_ROCNIK.md'),'utf8');
 const review=fs.readFileSync(path.join(docs,'REVIEW.md'),'utf8');
 const template=fs.readFileSync(path.join(docs,'TEMPLATE.md'),'utf8');
 const prep=fs.readFileSync(path.join(docs,'VY_3_12_2026_27.md'),'utf8');
 for(const key of ['Komplexní didaktický audit','Kognitivní zátěž','miskoncepce','Formativní','pilotáž'])
  assert.ok(standard.toLowerCase().includes(key.toLowerCase()),key);
 assert.ok(review.includes('Komplexní didaktický audit'));
 assert.ok(template.includes('Výchozí expertní hodnocení'));
 for(const term of ['Výchozí','ŠVP','Miskoncepce','Hodina 1 (0–45 min)','Hodina 2 (45–90 min)','Hodina 3 (90–135 min)','NEPROVEDENO','16 minut'])
  assert.ok(prep.toLowerCase().includes(term.toLowerCase()),term);
});

test('Transfer worksheet and exam ask a genuinely new case, preserving 50-point grade',()=>{
 const sheet=read('pracovni-list/index.html');
 const exam=read('test/index.html');
 const study=read('studijni-material/index.html');
 assert.equal((sheet.match(/class="worksheet-task"/g)||[]).length,10);
 assert.ok(sheet.includes('Celkem 50 bodů'));
 assert.ok(sheet.includes('RAM[7]'));
 assert.ok(sheet.includes('RAM[8]'));
 const task10=sheet.split('10. Diagnostika adres a dat')[1].split('Celkem 50 bodů')[0];
 assert.ok(!task10.includes('hodnotu 18'),'worksheet must not contain answer');
 assert.ok(exam.includes('RAM[7]=19'));
 assert.ok(study.includes('Úplná studijní opora'));
});
