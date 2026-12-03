"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const file=path.join(__dirname,"../.github/vyuka/TP_4_ROCNIK_2026_27.md");
const document=fs.readFileSync(file,"utf8");
const rows=document.split("\n").filter(l=>/^\|\s*\d{2}\s*\|\s*[A-E]\s*\|/.test(l)).map(line=>{
 const cells=line.split("|").slice(1,-1).map(x=>x.trim());
 assert.equal(cells.length,5,"Expected five columns in each lesson table row");
 return {number:Number(cells[0]),area:cells[1],name:cells[2],content:cells[3],links:cells[4]};
});
test("Four-year topic plan has 32 four-hour blocks in five areas, a total of 128h",()=>{
 assert.equal(rows.length,32);
 assert.deepEqual(rows.map(r=>r.number),Array.from({length:32},(_,i)=>i+1));
 const groups={A:6,B:12,C:4,D:5,E:5};
 for(const [area,n] of Object.entries(groups))assert.equal(rows.filter(r=>r.area===area).length,n,area);
 assert.equal(rows.length*4,128);
 assert.match(document,/2 × 2 vyučovací hodiny týdně/);
 assert.match(document,/64 dvouhodin × 2 vyučovací hodiny = 128 vyučovacích hodin/);
 assert.equal(document.split("\n").filter(line=>line.startsWith("| **D")&&/^[0-9]{2}$/.test(line.slice(5,7))).length,64);
 assert.match(document,/Příloha: všech 32 čtyřhodinových výukových témat/);
 assert.match(document,/Kalendář maturity/);
 assert.match(document,/Stav: NÁVRH TEMATICKÉHO PLÁNU K REVIZI/);
});
test("Every lesson contains two separately described 90-minute halves",()=>{
 for(const r of rows){
  assert.match(r.name,/^\*\*.+\*\*$/);
  assert.match(r.content,/\*\*1\. dvojhodina:\*\*/);
  assert.match(r.content,/\*\*2\. dvojhodina:\*\*/);
  assert.ok(r.content.length>125,"Insufficient description at "+r.number);
 }
});
test("All 18 ŠVP U blocks and 42 ŠVP V outputs have at least one proposed topic",()=>{
 const U=new Set(),V=new Set();
 for(const r of rows){
  for(const [,n] of r.links.matchAll(/\bU(\d{2})\b/g))U.add(Number(n));
  for(const [,n] of r.links.matchAll(/\bV(\d{3})\b/g))V.add(Number(n));
 }
 assert.deepEqual([...U].sort((a,b)=>a-b),Array.from({length:18},(_,i)=>i+1));
 assert.deepEqual([...V].sort((a,b)=>a-b),Array.from({length:42},(_,i)=>i+1));
});
test("High-stakes specialized content is not absent from the syllabus design",()=>{
 for(const must of ["zákmit","A/D a D/A","Fourier","Laplace","PID","snímače","spínací","PLC","robotika","autonomního","LAD","FBD","I²C","SPI","UART","RS-485"])
  assert.ok(document.toLowerCase().includes(must.toLowerCase()),"Missing term: "+must);
 assert.match(document,/sestavit jednoduchý autonomní systém|sestavení a základní oživení jednoduchého autonomního systému/i);
 assert.match(document,/U16, V038/);
 assert.match(document,/není úředně schváleným/i);
});
