"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"../mechatronika/vyuka/4-rocnik");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"course.css"),"utf8");
const js=fs.readFileSync(path.join(root,"catalog.js"),"utf8");
const plan=fs.readFileSync(path.join(__dirname,"../.github/vyuka/TP_4_ROCNIK_2026_27.md"),"utf8");
const mechatronika=fs.readFileSync(path.join(__dirname,"../mechatronika/index.html"),"utf8");
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const rows=plan.split("\n").filter(x=>/^\|\s*\d{2}\s*\|\s*[A-E]\s*\|/.test(x)).map(line=>line.split("|").slice(1,-1).map(s=>s.trim())).map(c=>{
 const m=c[3].match(/^\*\*1\. dvojhodina:\*\*\s*(.*?)\s+\*\*2\. dvojhodina:\*\*\s*(.*)$/);
 assert.ok(m,"Missing halves for topic "+c[0]);
 return {n:Number(c[0]),group:c[1],title:c[2].replace(/^\*\*|\*\*$/g,""),first:m[1].trim(),second:m[2].trim(),svp:c[4]};
});
test("Four-year web renders all 32 topics and 64 half-day sections, not fictitious lessons",()=>{
 assert.equal(rows.length,32);
 assert.equal((html.match(/<details class="plan-topic" data-card/g)||[]).length,32);
 assert.equal((html.match(/<summary>/g)||[]).length,32);
 assert.equal((html.match(/class="plan-half"/g)||[]).length,64);
 assert.equal((html.match(/class="course-group"/g)||[]).length,5);
 assert.equal((html.match(/class="plan-svp"/g)||[]).length,32);
 assert.match(html,/2 × 2 hodiny týdně/);
 assert.match(html,/128 vyučovacích hodin/);
 assert.match(html,/Návrh k revizi/);
 assert.match(html,/nikoli o hotové výukové lekce/);
 assert.doesNotMatch(html,/href="(?:\.\/)?0[1-9]\//);
 assert.doesNotMatch(html,/href="(?:\.\/)?[12][0-9]\//);
 assert.doesNotMatch(html,/href="(?:\.\/)?3[012]\//);
});
test("Every displayed title, half-day and SVP mapping exactly agrees with canonical Markdown plan",()=>{
 for(const r of rows){
  const n=String(r.n).padStart(2,"0");
  assert.ok(html.includes('id="tema-'+n+'"'),"Missing id "+n);
  assert.ok(html.includes("<strong>"+esc(r.title)+"</strong>"),"Title mismatch "+n);
  assert.ok(html.includes("<p>"+esc(r.first)+"</p>"),"First double lesson mismatch "+n);
  assert.ok(html.includes("<p>"+esc(r.second)+"</p>"),"Second double lesson mismatch "+n);
  assert.ok(html.includes("<span>"+esc(r.svp)+"</span>"),"SVP mismatch "+n);
 }
 assert.equal((html.match(/class="plan-topic"/g)||[]).length,32);
 for(const id of "abcde")assert.ok(html.includes('id="skupina-'+id+'"'));
});
test("Internal links point to existing file or directory; page IDs are unique",()=>{
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 const skip=url=>url.startsWith("#")||url.startsWith("http")||url.startsWith("mailto:");
 for(const [,url] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(skip(url))continue;
  const name=url.split("#")[0].split("?")[0];
  const target=path.resolve(root,name);
  assert.ok(fs.existsSync(target),"Broken link: "+url);
 }
 assert.match(mechatronika,/href="vyuka\/4-rocnik\/"/);
 assert.ok(fs.existsSync(path.resolve(__dirname,"../mechatronika/vyuka/4-rocnik/index.html")));
});
test("Text is available without JS; search hides unmatched sections and preserves accessible details",()=>{
 assert.match(html,/<details class="plan-topic" data-card/);
 assert.match(html,/<summary>/);
 assert.match(html,/data-course-search/);
 assert.match(html,/role="status" aria-live="polite"/);
 assert.match(js,/addEventListener\("input",filter\)/);
 assert.match(js,/row\.card\.hidden=!show/);
 assert.match(js,/group\.section\.hidden=visible===0/);
 assert.match(js,/normalize\("NFD"\)/);
 assert.doesNotMatch(js,/innerHTML|insertAdjacentHTML/);
 assert.match(css,/\.plan-halves\{display:grid/);
 assert.match(css,/@media \(max-width:760px\)/);
 assert.match(css, /:focus-visible/);
});
