"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const base=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/13");
const docs=path.join(__dirname,"../.github/vyuka");
const read=p=>fs.readFileSync(path.join(base,p),"utf8");
test("A 16-minute independent technical transfer has a genuinely different timer and delayed answer",()=>{
 const main=read("index.html");
 assert.match(main,/HLAVNÍ SAMOSTATNÝ TRANSFER · 16 MINUT/);
 assert.match(main,/id="samostatna-diagnostika"/);
 assert.match(main,/class="mer-design-reveal"/);
 const start=main.indexOf("HLAVNÍ SAMOSTATNÝ TRANSFER"),
       reveal=main.indexOf("Po 16 minutách: porovnat vlastní řešení",start);
 assert.ok(start>=0&&reveal>start);
 const before=main.slice(start,reveal);
 assert.match(before,/8 MHz/);assert.match(before,/256/);assert.match(before,/4 ms/);
 assert.ok(!before.includes("TOP=124"),"new answer must not precede self-work");
 const after=main.slice(reveal,reveal+700);
 assert.match(after,/TOP=124/);
 assert.match(main,/16 minut/);
});
test("A truly new final test requires a novel 8 ms case and hides its numerical solution",()=>{
 const exam=read("test/index.html");
 assert.match(exam,/8 ms/);assert.match(exam,/prescaler 256/);
 const task=exam.split("V samostatném transferovém případě")[1].split("<details>")[0];
 assert.ok(!task.includes("TOP=499"));
 assert.match(exam,/TOP=499/);
 const work=read("pracovni-list/index.html");
 assert.equal((work.match(/class="worksheet-task"/g)||[]).length,10);
 assert.match(work,/50 bodů/);
});
test("Teaching plan has 8-score cognitive audit, misconceptions, 16-min independent work and no fabricated pilot results",()=>{
 const teacher=fs.readFileSync(path.join(docs,"VY_3_13_2026_27.md"),"utf8");
 for(const word of ["Výchozí stav","Osm auditních hledisek","Kognitivní","Miskoncepce","Formativní",
   "Před (0–3)","Po (0–3)","NEPROVEDENO","16 minut","110–126","K REVIZI"])
  assert.ok(teacher.toLowerCase().includes(word.toLowerCase()),word);
 for(const key of ["TOP=250","PORT0=1","plovoucí","metastabil","fTick","DDR1=0"])
  assert.ok(teacher.includes(key),key);
});
test("Three-hour core is bounded while lab extensions and test status remain explicit",()=>{
 const main=read("index.html"),lab=read("laborator/index.html");
 assert.equal((main.match(/class="mer-hour-banner"/g)||[]).length,3);
 assert.equal((main.match(/class="mer-section"/g)||[]).length,7);
 assert.equal((main.match(/class="mer-deep"/g)||[]).length,4);
 assert.equal((lab.match(/id="experiment-/g)||[]).length,6);
 assert.match(lab,/rychlejší/);
 assert.match(main,/Debounce není totéž/);
 assert.match(main,/Mez modelu/);
});
