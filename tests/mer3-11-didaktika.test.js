'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'../mechatronika/vyuka/3-rocnik/11');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');

test('Microprocessor models preserve board facts, stateful pseudo-instructions and diagnostic boundaries',()=>{
 const context={window:{},document:{querySelectorAll:()=>[]}};
 vm.runInNewContext(read('lesson.js'),context,{timeout:1000});
 const m=context.window.MER3Lesson11Model;
 assert.ok(m,'exported pure model');
 const uno=m.getPlatform('uno'),pico=m.getPlatform('pico'),pi=m.getPlatform('pi');
 assert.equal(uno.ram,2048);
 assert.equal(pico.ram,270336);
 assert.match(pico.flash,/externí Flash/);
 assert.match(pi.kind,/SBC/);
 let cpu=m.initialCpu();
 cpu=m.cpuStep(cpu,0).after;
 assert.equal(cpu.acc,0);
 cpu=m.cpuStep(cpu,1).after;
 assert.equal(cpu.flag,0);
 cpu=m.cpuStep(cpu,1).after;
 assert.equal(cpu.out,0,'changed sensor after READ cannot affect this WRITE');
 cpu=m.cpuStep(cpu,1).after;
 cpu=m.cpuStep(cpu,1).after;
 cpu=m.cpuStep(cpu,1).after;
 cpu=m.cpuStep(cpu,1).after;
 assert.equal(cpu.out,1,'next READ plus TEST/WRITE updates output');
 assert.equal(m.adcControl(599).duty,0);
 assert.equal(m.adcControl(600).duty,75);
 assert.equal(m.adcControl(600).pwm.filter(Boolean).length,15);
 assert.equal(m.capturePulse(2).pollCaptured,false);
 assert.equal(m.capturePulse(3).pollCaptured,true);
 assert.equal(m.memoryBudget('uno',600).remaining,848);
 assert.equal(m.memoryBudget('uno',1200).rawFits,false);
 const broken=m.diagnose(700,'driver-open');
 assert.equal(broken.command,true);
 assert.equal(broken.actuatorRunning,false);
});

test('Topic 11 starts with a technical problem and reserves 16 min for independent system design',()=>{
 const html=read('index.html');
 assert.equal((html.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((html.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((html.match(/class="mer-deep"/g)||[]).length,4);
 assert.ok(html.includes('16 minut samostatný návrh řídicí stanice'));
 assert.ok(html.includes('13 minut vlastní práce před simulátorem'));
 assert.ok(html.includes('mer-guided-activity'));
 assert.ok(html.includes('mer-design-reveal'));
 assert.ok(html.indexOf('13 minut vlastní práce před simulátorem')<html.indexOf('Ověřit vlastní trasování'));
 assert.ok(html.indexOf('16 minut samostatný návrh řídicí stanice')<html.indexOf('Až po 16 minutách: odkryj'));
 assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
 assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
});

test('Laboratory, worksheet, study text, and final test require independent reasoning',()=>{
 const lab=read('laborator/index.html');
 const sheet=read('pracovni-list/index.html');
 const study=read('studijni-material/index.html');
 const exam=read('test/index.html');
 assert.ok(lab.includes('mer-design-reveal'));
 assert.ok(lab.includes('13 minut vlastní práce'));
 assert.ok(lab.includes('16 minutách vlastního návrhu'));
 assert.ok(lab.includes('VOLITELNÉ ROZŠÍŘENÍ RAM'));
 assert.ok(sheet.includes('16 minut vlastní práce'));
 assert.ok(study.includes('Úplná studijní opora')||study.includes('úplná studijní opora'));
 assert.ok(exam.includes('Otevřené technické úlohy'));
 for(const html of [lab,sheet,study,exam]){
  assert.equal(html.split('<section').length-1,html.split('</section>').length-1);
  assert.equal(html.split('<details').length-1,html.split('</details>').length-1);
 }
});
