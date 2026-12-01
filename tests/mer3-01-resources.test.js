"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../mechatronika/vyuka/3-rocnik/01");
const views=[
  ["Výklad","index.html"],
  ["Laboratoř","laborator/index.html"],
  ["Studijní materiál","studijni-material/index.html"],
  ["Pracovní list","pracovni-list/index.html"],
  ["Test","test/index.html"]
];
const pages=views.map(([name,file])=>({name,file,html:fs.readFileSync(path.join(root,file),"utf8")}));
function divBlock(html,cls){
  const start=html.indexOf('<div class="'+cls);
  assert.notEqual(start,-1,cls+" must exist");
  const tags=/<\/?div\b[^>]*>/g;tags.lastIndex=start;
  let depth=0,match;
  while((match=tags.exec(html))){
    depth+=match[0].startsWith("</")?-1:1;
    if(depth===0)return html.slice(start,tags.lastIndex);
  }
  throw Error("unbalanced div "+cls);
}
test("All five maturita-style learning views exist and cross-link",()=>{
  for(const page of pages){
    assert.match(page.html,/class="lesson-tabs"/,page.name);
    for(const [name,file] of views){
      const target=file==="index.html"?"../":file.split("/")[0]+"/";
      assert.ok(page.html.includes(name),page.name+" should show "+name);
    }
    const current=(page.html.match(/aria-current="page"/g)||[]).length;
    assert.equal(current,1,page.name+" must have one active tab");
    const hrefs=[...page.html.matchAll(/\bhref="([^"]+)"/g)].map(x=>x[1]);
    for(const href of hrefs){
      if(href.startsWith("#")||href.startsWith("http")||href.startsWith("mailto:"))continue;
      const clean=href.split("#")[0].split("?")[0];
      if(!clean)continue;
      assert.ok(fs.existsSync(path.resolve(root,path.dirname(page.file),clean)),page.name+": missing relative path "+href);
    }
  }
});
test("Laboratory reuses the same two simulation components and script",()=>{
  const main=pages[0].html,lab=pages[1].html;
  for(const cls of ["conveyor-lab","heating-lab"]){
    assert.equal(divBlock(lab,cls),divBlock(main,cls),"shared "+cls+" markup");
  }
  assert.match(lab,/<script src="\.\.\/lesson\.js"><\/script>/);
  assert.match(lab,/data-sort-preset="metal-fault"/);
  assert.match(lab,/data-heat-preset="thermo-hot"/);
  const labJs=fs.readFileSync(path.join(root,"laborator/lab.js"),"utf8");
  assert.match(labJs,/data-material/);
  assert.match(labJs,/data-mode/);
  assert.doesNotMatch(labJs,/chooseSort|chooseHeat/,"No duplicate decision model");
});
test("Study material and worksheet have A4 print option and full learning content",()=>{
  const study=pages[2].html,worksheet=pages[3].html;
  for(const page of [study,worksheet])assert.match(page,/window\.print\(\)/);
  assert.match(study,/Řešený příklad: třídicí dopravník/);
  assert.match(study,/Řešený příklad: parkovací závora/);
  assert.match(study,/Časté chyby a záměny/);
  assert.match(study,/Tok informace a tok energie/);
  assert.equal((worksheet.match(/class="worksheet-task"/g)||[]).length,10);
  assert.match(worksheet,/Celkem <strong>50 bodů<\/strong>/);
  const css=fs.readFileSync(path.join(root,"resource.css"),"utf8");
  assert.match(css,/@media print/);
  assert.match(css,/@page\{size:A4/);
});
test("Final test combines seven graded questions and two open tasks",()=>{
  const html=pages[4].html;
  assert.equal((html.match(/data-correct="[0-2]"/g)||[]).length,7);
  assert.equal((html.match(/<textarea /g)||[]).length,2);
  assert.equal((html.match(/class="feedback"/g)||[]).length,7);
  assert.match(html,/Výsledek se nikam neodesílá ani neukládá/);
  assert.doesNotMatch(html,/<script[^>]+src="https?:/);
});
test("Final test feedback scores, explains and resets without sending data",()=>{
  const handlers={};
  const items=Array.from({length:7},(_,i)=>{
    const feedback={hidden:true,textContent:""};
    const answer={value:i%3===0?"0":i%3===1?"1":"2"};
    return {dataset:{correct:answer.value,explanation:"Vysvětlení "+i},feedback,answer,
      querySelector(selector){return selector.includes("radio")?this.answer:this.feedback}};
  });
  const form={
    querySelectorAll(selector){assert.equal(selector,"fieldset[data-correct]");return items},
    addEventListener(event,fn){handlers["form:"+event]=fn}
  };
  const button={addEventListener(event,fn){handlers["button:"+event]=fn}};
  const score={hidden:true,textContent:""};
  const document={getElementById(id){return ({"final-test":form,"evaluate-test":button,"final-score":score})[id]||null}};
  const source=fs.readFileSync(path.join(root,"test/test.js"),"utf8");
  vm.runInNewContext(source,{document},{timeout:1000});
  assert.equal(typeof handlers["button:click"],"function");
  handlers["button:click"]();
  assert.match(score.textContent,/Správně 7 ze 7/);
  assert.ok(items.every(item=>item.feedback.hidden===false));
  items[2].answer.value="9";
  handlers["button:click"]();
  assert.match(score.textContent,/Správně 6 ze 7/);
  assert.match(items[2].feedback.textContent,/Zkus si to vysvětlit/);
  handlers["form:reset"]();
  assert.equal(score.hidden,true);
  assert.ok(items.every(item=>item.feedback.hidden===true));
});
