"use strict";
/* Téma 02: tři krátké formativní interakce přímo ve výkladu. Bez ukládání dat. */
(function(){
 const id=name=>document.getElementById(name);
 const root=id("mer2-choice");
 if(root){
  const cases=[
   {prompt:"Tisíc stejných dílů denně přemístíme mezi dvěma pevnými body. Co bys nejdřív zvažoval?",answer:"podavac",explain:"Správně. Pro pevnou, opakovanou dráhu může stačit jednoúčelový podavač. Ještě ověříme dosah, potřebnou sílu, takt a bezpečnost."},
   {prompt:"Díly přicházejí na různých místech a je třeba je pokaždé jinak natočit. Co bys nejdřív zvažoval?",answer:"robot",explain:"Správně. Více řízených os a změnitelný program mohou být výhodou. I teď ale musíme volbu podložit konkrétním úkolem, náklady a bezpečností."}
  ];
  let step=0,solved=false;
  const buttons=[...root.querySelectorAll("[data-choice]")],next=id("mer2-choice-next"),out=id("mer2-choice-result"),prompt=id("mer2-choice-prompt");
  function reset(){
   prompt.textContent=cases[step].prompt;out.textContent="Vyber možnost a vysvětli proč.";next.disabled=true;solved=false;
   buttons.forEach(b=>b.setAttribute("aria-pressed","false"));
   next.textContent=step===cases.length-1?"Zopakovat obě situace ↻":"Další situace →";
  }
  buttons.forEach(b=>b.addEventListener("click",()=>{
   if(solved)return;
   const ok=b.dataset.choice===cases[step].answer;
   buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
   out.textContent=ok?cases[step].explain:"Zamysli se, kolik různých pohybů stroj potřebuje. Zkus druhou možnost.";
   if(ok){solved=true;next.disabled=false;}
  }));
  next.addEventListener("click",()=>{if(!solved)return;step=(step+1)%cases.length;reset();});
  reset();
 }
 const modes=[...document.querySelectorAll("[data-coordinate-mode]")];
 modes.forEach(b=>b.addEventListener("click",()=>{
  const relative=b.dataset.coordinateMode==="G91",x=relative?15:-5,y=relative?25:10;
  modes.forEach(z=>z.setAttribute("aria-pressed",String(z===b)));
  id("mer2-coordinate-result").textContent=relative?
    "G91: X20 + (−5) = X15; Y15 + 10 = Y25. Čísla byla posuny od aktuální polohy.":
    "G90: cílový bod je X−5 Y10 mm. Čísla znamenají absolutní polohu vzhledem k pracovní nule.";
  id("mer2-coordinate-line").setAttribute("d","M275 95 L"+(75+x*10)+" "+(170-y*5));
  id("mer2-coordinate-dot").setAttribute("cx",String(75+x*10));
  id("mer2-coordinate-dot").setAttribute("cy",String(170-y*5));
  id("mer2-coordinate-dot").setAttribute("visibility","visible");
 }));
 let wheel="normal",abs="on";
 const wb=[...document.querySelectorAll("[data-abs-wheel]")],ab=[...document.querySelectorAll("[data-abs-enable]")];
 function updateAbs(){
  wb.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.absWheel===wheel)));
  ab.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.absEnable===abs)));
  const model=window.MER3Lesson02Model;
  if(!model || !id("mer2-abs-result"))return;
  const state=model.decide(abs,wheel);
  id("mer2-abs-result").textContent=state.result;
  id("mer2-abs-why").textContent=state.detail+" "+state.feedback;
 }
 wb.forEach(b=>b.addEventListener("click",()=>{wheel=b.dataset.absWheel;updateAbs();}));
 ab.forEach(b=>b.addEventListener("click",()=>{abs=b.dataset.absEnable;updateAbs();}));
 updateAbs();
})();