"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const read=x=>fs.readFileSync(path.join(root,x),"utf8");
const doc=read(".github/vyuka/TP_4_ROCNIK_2026_27.md");
const html=read("mechatronika/vyuka/4-rocnik/tematicky-plan/index.html");
const home=read("mechatronika/vyuka/4-rocnik/index.html");
const original=doc.split("\n").filter(x=>/^\|\s*\d{2}\s*\|\s*[A-E]\s*\|/.test(x));
const row=original.map(x=>{const c=x.split("|").slice(1,-1).map(s=>s.trim());const m=c[3].match(/^\*\*1\. dvojhodina:\*\*\s*(.*?)\s+\*\*2\. dvojhodina:\*\*\s*(.*)$/);assert.ok(m);return {n:Number(c[0]),area:c[1],title:c[2].replace(/^\*\*|\*\*$/g,""),parts:[m[1],m[2]],svp:c[4]};});
const escaped=t=>t.replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const p=n=>String(n).padStart(2,"0");
test("32 teaching themes retained; primary plan has 64 sessions and five named areas",()=>{
 assert.equal(row.length,32);
 assert.match(doc,/## Rozpis po oblastech a jednotlivých dvojhodinách/);
 assert.equal((doc.match(/^\| \*\*D\d\d\*\* \|/gm)||[]).length,64);
 assert.equal((html.match(/class="session" id="d\d\d"/g)||[]).length,64);
 assert.equal((html.match(/class="plan-group"/g)||[]).length,5);
 assert.equal((html.match(/class="session-topic"/g)||[]).length,64);
 assert.match(doc,/64 dvouhodin × 2 vyučovací hodiny = 128 vyučovacích hodin/);
 for(const a of ["A","B","C","D","E"])assert.match(html,new RegExp('id="oblast-'+a.toLowerCase()+'"'));
});
test("Every primary two-hour block is sourced verbatim from original 32 weekly topics",()=>{
 for(const r of row){
  for(const half of [1,2]){
   const n=(r.n-1)*2+half,code="D"+p(n);
   assert.ok(doc.includes("| **"+code+"** |"),code+" missing in md");
   assert.ok(doc.includes(r.parts[half-1]),code+" description not in md");
   const start=html.indexOf('class="session" id="d'+p(n)+'"');
   assert.ok(start>=0,code+" not in html");
   const end=html.indexOf('</div>\n',start);
   const item=html.slice(start,start+1500);
   assert.ok(item.includes(escaped(r.parts[half-1])),code+" content changed in HTML");
   assert.ok(item.includes("T"+p(r.n)+" · "+escaped(r.title)),code+" title wrong");
   assert.ok(item.includes("../"+p(r.n)+"/"),code+" topic link wrong");
   assert.ok(item.includes("část "+half+"/2"),code+" half wrong");
   assert.ok(item.includes(escaped(r.svp)),code+" ŠVP refs changed");
  }
 }
});
test("Area allocation matches 12 + 24 + 8 + 10 + 10 two-hour blocks and existing teaching",()=>{
 const groups={A:[1,6],B:[7,18],C:[19,22],D:[23,27],E:[28,32]};
 for(const [a,[start,end]] of Object.entries(groups)){
   assert.equal(row.filter(x=>x.area===a).length,end-start+1);
   const slice=html.slice(html.indexOf('id="oblast-'+a.toLowerCase()+'"'),html.indexOf('</section>',html.indexOf('id="oblast-'+a.toLowerCase()+'"')));
   assert.equal((slice.match(/class="session" id="d\d\d"/g)||[]).length,2*(end-start+1));
 }
 assert.match(home,/href="tematicky-plan\/"/);
 assert.ok(fs.existsSync(path.join(root,"mechatronika/vyuka/4-rocnik/tematicky-plan/index.html")));
});
test("Existing ŠVP links and status identifiers are not rewritten as completed outcomes",()=>{
 for(const t of ["MER4-V001","MER4-V042"]){
  const inv=read(".github/kurikulum/VYSTUPY_4_ROCNIK.md");
  assert.ok(inv.includes(t));
 }
 assert.match(doc,/Pracovní plán|NÁVRH TEMATICKÉHO PLÁNU K REVIZI/i);
 assert.match(html,/nikoli potvrzeným kalendářem/);
 assert.match(html,/Vazby na ŠVP se týkají celého výukového tématu/);
 assert.match(html,/Vytisknout \/ uložit jako PDF/);
});
