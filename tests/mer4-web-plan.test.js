"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik");
const sibling=path.join(__dirname,"../mechatronika/vyuka/3-rocnik");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const index=read("index.html"),css=read("course.css"),catalog=read("catalog.js"),
      pageJS=read("lesson-page.js"),source=read("lessons.js");
const hub=fs.readFileSync(path.join(__dirname,"../mechatronika/index.html"),"utf8");
const plan=fs.readFileSync(path.join(__dirname,"../.github/vyuka/TP_4_ROCNIK_2026_27.md"),"utf8");
const rows=plan.split("\n").filter(x=>/^\|\s*\d{2}\s*\|\s*[A-E]\s*\|/.test(x)).map(line=>line.split("|").slice(1,-1).map(s=>s.trim())).map(c=>{
 const m=c[3].match(/^\*\*1\. dvojhodina:\*\*\s*(.*?)\s+\*\*2\. dvojhodina:\*\*\s*(.*)$/);
 assert.ok(m,"Missing halves for "+c[0]);
 return {n:Number(c[0]),area:c[1],title:c[2].replace(/^\*\*|\*\*$/g,""),first:m[1],second:m[2],
   U:[...c[4].matchAll(/\bU(\d{2})\b/g)].map(x=>Number(x[1])),
   V:[...c[4].matchAll(/\bV(\d{3})\b/g)].map(x=>Number(x[1]))};
});
const ctx={window:{}};vm.runInNewContext(source,ctx,{timeout:2000});
const course=ctx.window.MER4_COURSE;
const plain=v=>JSON.parse(JSON.stringify(v));
test("4th year has exactly the same course-catalog structural contract as year three",()=>{
 assert.match(index,/<h1>Výuková témata<\/h1>/);
 assert.doesNotMatch(index,/<h1>Tematický plán<\/h1>/);
 assert.match(index,/4\. ROČNÍK/);
 assert.match(index,/128 vyučovacích hodin/);
 for(const cl of ["course-content","hero","course-facts","course-jump","course-search","course-groups","course-empty"])assert.ok(index.includes(cl),cl);
 for(const id of "abcde")assert.ok(index.includes('href="#skupina-'+id+'"'));
 assert.match(index,/<script src="lessons\.js"><\/script>/);
 assert.match(index,/<script src="catalog\.js"><\/script>/);
 assert.match(catalog,/window\.MER4_COURSE/);
 assert.match(catalog,/class="question active"/);
 assert.match(catalog,/href="\$\{escapeText\(lesson\.slug\)\}\/"/);
 assert.equal(css.replace("/* VY-4","/* VY-3"),fs.readFileSync(path.join(sibling,"course.css"),"utf8"));
 assert.doesNotMatch(index,/<details class="plan-topic"/);
 assert.doesNotMatch(index,/Návrh k revizi · školní rok/);
});
test("All topics preserve exactly what source ŠVP plan promises, 128 hours and all 42 outcomes",()=>{
 assert.equal(rows.length,32);
 assert.equal(course.lessons.length,32);
 assert.equal(course.groups.length,5);
 assert.equal(course.hours,128);
 assert.equal(course.lessons.reduce((s,l)=>s+l.hours,0),128);
 assert.deepEqual(plain(course.groups.map(g=>course.lessons.filter(t=>t.group===g.id).length)),[6,12,4,5,5]);
 const u=new Set(),v=new Set();
 for(let i=0;i<32;i++){
   const r=rows[i],l=course.lessons[i];
   assert.equal(l.number,i+1);assert.equal(r.n,i+1);
   assert.equal(l.slug,String(i+1).padStart(2,"0"));
   assert.equal(l.title,r.title);assert.equal(l.group,r.area);
   assert.equal(l.description,r.first);assert.equal(l.practice,r.second);
   assert.equal(l.first,r.first);assert.equal(l.second,r.second);
   assert.equal(l.status,[1,2,3,4,5,6,10].includes(l.number)?"draft":"outline");
   assert.deepEqual(plain(l.svpUnits),r.U);assert.deepEqual(plain(l.svpOutcomes),r.V);
   l.svpUnits.forEach(x=>u.add(x));l.svpOutcomes.forEach(x=>v.add(x));
 }
 assert.deepEqual([...u].sort((a,b)=>a-b),Array.from({length:18},(_,i)=>i+1));
 assert.deepEqual([...v].sort((a,b)=>a-b),Array.from({length:42},(_,i)=>i+1));
});
test("Every listed topic has real accessible standalone page, and links resolve",()=>{
 for(const t of course.lessons){
  const filename=t.slug+"/index.html";
  const page=read(filename);
  assert.match(page,new RegExp('data-lesson="'+t.number+'"'));
  if(![1,2,3,4,5,6,10].includes(t.number)) assert.match(page,/id="detail"/);
  assert.match(page,/href="\.\.\/"/);
  if(![1,2,3,4,5,6,10].includes(t.number)){
    assert.ok(page.includes('src="../lessons.js"'));
    assert.ok(page.includes('src="../lesson-page.js"'));
  }else{
    assert.ok(page.includes('src="./lesson.js"'));
    for(const s of ["laborator/","studijni-material/","pracovni-list/","test/"])
      assert.ok(fs.existsSync(path.resolve(root,t.slug,s,"index.html")));
  }
  for(const [,url] of page.matchAll(/\b(?:src|href)="([^"]+)"/g)){
   if(url.startsWith("http")||url.startsWith("#"))continue;
   const dest=path.resolve(root,t.slug,url);
   assert.ok(fs.existsSync(dest),"Broken link "+filename+": "+url);
  }
 }
 for(const [,url] of index.matchAll(/\b(?:src|href)="([^"]+)"/g)){
   if(url.startsWith("http")||url.startsWith("#"))continue;
   assert.ok(fs.existsSync(path.resolve(root,url)),"Broken course link: "+url);
 }
 assert.match(pageJS,/window\.MER4_COURSE/);
 assert.match(pageJS,/PRVNÍ DVOJHODINA/);
 assert.match(pageJS,/DRUHÁ DVOJHODINA/);
 assert.match(pageJS,/Podrobný výklad, interaktivní laboratoř/);
 assert.match(pageJS,/next\.slug/);
});
test("Main school subject menu shows Výuka for both year groups, and maturity separately",()=>{
 assert.equal((hub.match(/<h2>Výuka →<\/h2>/g)||[]).length,2);
 assert.match(hub,/href="vyuka\/3-rocnik\/"/);
 assert.match(hub,/href="vyuka\/4-rocnik\/"/);
 assert.doesNotMatch(hub,/<h2>Tematický plán →<\/h2>/);
 assert.match(hub,/href="maturita\/"/);
 assert.match(hub,/Maturitní příprava/);
});
