/* Maturitní otázka 07. 15 výukových kroků, bez externích knihoven a ukládání výsledků. */
(function(){
"use strict";
const d=window.MER07_DATA;
const root=document.getElementById("rychlokurz");
if(!root)return;
const byId=id=>document.getElementById(id);
if(!d||!Array.isArray(d.steps)||d.steps.length!==15){
 byId("guidedStage").textContent="Výukové podklady se nepodařilo načíst. Obnov stránku.";
 return;
}
const steps=d.steps, exam=d.finalQuiz, count=steps.length;
const defaults=i=>({
 value:0, temp:26, sample:26, mode:0, power:true, selection:-1, explanation:false,
 extra:false, events:0, pending:false, handled:false
});
let state={index:0, demos:steps.map((s,i)=>defaults(i))};
const storageKey="skola-vdf-maturita07-krok-v1";
try{
 const saved=Number(localStorage.getItem(storageKey));
 if(Number.isInteger(saved)&&saved>=0&&saved<count)state.index=saved;
}catch(error){}
function save(){
 try{localStorage.setItem(storageKey,String(state.index));}catch(error){}
}
function esc(s){return String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));}
function btn(action,label,disabled=false,extra=""){
 return '<button type="button" data-action="'+action+'" '+(disabled?"disabled":"")+extra+'>'+label+'</button>';
}
function flow(nodes,active=-1){
 return '<div class="mer07-flow">'+nodes.map((n,i)=>
 (i?'<span class="mer07-arrow" aria-hidden="true">→</span>':"")+
 '<div class="mer07-flow-box'+(i===active?' is-highlight':'')+'">'+n+'</div>').join("")+'</div>';
}
function boxes(names,active){
 return '<div class="mer07-boxes">'+names.map((n,i)=>
 '<div class="mer07-part'+(i===active?' is-highlight':'')+'">'+n+'</div>').join("")+'</div>';
}
function note(txt){return '<p class="mer07-demo-note">'+txt+'</p>';}
const prog=["0 · NAČTI teplotu","1 · POROVNEJ s 28 °C","2 · NASTAV výstup","3 · SKOČ na začátek"];
const serial=[1,0,1,1];
function demo(i){
 const s=state.demos[i],v=s.value;
 switch(i){
 case 0:
  return '<h4>Vyzkoušej teplotní spínač</h4>'+flow(["Snímač: "+s.temp+" °C","Program: je teplota ≥ 28 °C?","Ventilátor: "+(s.temp>=28?"ZAPNUTÝ":"VYPNUTÝ")],s.temp>=28?2:0)+
  '<div class="guide-demo">'+btn("temp-down","−2 °C",s.temp<=18)+btn("temp-up","+2 °C",s.temp>=36)+'</div>'+note('Změna naměřené teploty změní rozhodnutí našeho zjednodušeného modelu. Ve skutečném zařízení rozhoduje o výstupu vykonávaný program.');
 case 1:
  return '<h4>Najdi tři hlavní bloky</h4>'+boxes(["CPU<br><small>Vykonává instrukce</small>","Paměť<br><small>Program a data</small>","I/O<br><small>Snímače a výstupy</small>"],v)+
   '<div class="guide-demo">'+btn("next","Zvýrazni další blok")+'</div>'+
   note(["CPU je výpočetní a řídicí část systému.","Paměť drží instrukce a pracovní data.","I/O spojuje systém se skutečným světem."][v]);
 case 2:{
  const names=["Mikroprocesor","Mikrořadič","Mikropočítačový systém"];
  const desc=["Zaměřujeme se na procesorový čip a jeho výpočetní funkci.","CPU, paměti a běžné periferie jsou typicky v jednom čipu.","Funkční celek zahrnuje čip, potřebné propojení, napájení a zařízení."];
  return '<h4>Tři názvy, tři různé pohledy</h4>'+boxes(["CPU","Paměť","I/O / deska"],v)+
   '<div class="guide-demo">'+names.map((name,j)=>btn("mode",name,false,' data-value="'+j+'" class="'+(v===j?"is-active":"")+'"')).join("")+'</div>'+
   note('<strong>'+names[v]+':</strong> '+desc[v]);
 }
 case 3:{
  const phases=["Registry: A = 5, B = 3","Řadič: vybere operaci SČÍTEJ","ALU: provede 5 + 3 = 8","Registr výsledku: 8"];
  return '<h4>Co udělá procesor s čísly 5 a 3?</h4>'+boxes(["Registry","Řadič","ALU","Registr výsledku"],v)+
   note('<strong>'+phases[v]+'</strong>')+
   '<div class="guide-demo">'+btn("next","Další část výpočtu",v===3)+btn("reset-demo","Znovu")+'</div>';
 }
 case 4:{
  const phases=["Instrukce ADD 5,3 čeká v paměti.","FETCH: CPU přečte instrukci.","DECODE: CPU rozpozná operaci sčítání.","EXECUTE: ALU vypočítá 8."];
  return '<h4>Jedna instrukce, tři fáze</h4>'+flow(["FETCH<br><small>Načti</small>","DECODE<br><small>Rozpoznej</small>","EXECUTE<br><small>Proveď</small>"],v-1)+
   note(phases[v])+'<div class="guide-demo">'+btn("next","Další fáze",v>=3)+btn("reset-demo","Znovu od začátku")+'</div>';
 }
 case 5:
  return '<h4>Vykonávej malý program</h4>'+ 
   '<div class="mer07-memory-list">'+prog.map((row,j)=>'<div class="'+(j===v?"is-current":"")+'">'+esc(row)+'</div>').join("")+'</div>'+
   '<p class="mer07-demo-value">PC = <strong>'+v+'</strong> · adresa instrukce k načtení</p>'+
   '<div class="guide-demo">'+btn("next","Načíst další instrukci")+btn("reset-demo","Na začátek")+'</div>'+
   note('Zde je každá instrukce na jedné očíslované adrese. Skutečné instrukce mohou mít různou délku; skok se od obyčejného pokračování liší.');
 case 6:{
  const names=["Flash · program","RAM · měřená teplota","Registr CPU · právě zpracovávané číslo"];
  const vals=["Program: čti snímač; porovnej; nastav výstup",s.power?"Proměnná teplota = 24 °C":"Pracovní údaj po vypnutí není zachován",s.power?"Registr A = 24":"Obsah registru po vypnutí není zachován"];
  return '<h4>Co zůstane po vypnutí napájení?</h4>'+boxes(["Flash","RAM","Registr"],v)+
   '<div class="guide-demo">'+names.map((name,j)=>btn("mode",name,false,' data-value="'+j+'" class="'+(v===j?"is-active":"")+'"')).join("")+'</div>'+
   '<p class="mer07-demo-value">'+esc(vals[v])+'</p>'+
   '<div class="guide-demo">'+btn("power",s.power?"Vypnout napájení":"Znovu zapnout zařízení")+'</div>'+
   note('Flash je v tomto příkladu nevolatilní. Obsah běžné RAM a registrů se bez napájení nezachová.');
 }
 case 7:{
  const address=v%2===0?"0x20":"0x21",val=v%2===0?"24":"28";
  return '<h4>Vyber adresu a přečti data</h4>'+flow(["CPU<br><small>Adresa: "+address+"</small>","Paměť<br><small>READ</small>","Data: "+val],2)+
   '<div class="guide-demo">'+btn("next","Přečíst druhou adresu")+'</div>'+
   note('Adresová cesta: '+address+'. Řídicí signál: READ. Datová cesta: '+val+'. Adresa a hodnota nejsou totéž.');
 }
 case 8:{
  const harvard=v%2===1;
  return '<h4>Porovnej cesty k paměti</h4>'+
   (harvard?'<div class="mer07-arch"><div>CPU</div><div>↗ instrukce<br>↘ data</div><div>Paměť programu<br>Paměť dat</div></div>':
    '<div class="mer07-arch"><div>CPU</div><div>↔ společná cesta</div><div>Společná paměť<br>instrukcí a dat</div></div>')+
   '<div class="guide-demo">'+btn("next",harvard?"Zobraz von Neumannův model":"Zobraz harvardský model")+'</div>'+
   note(harvard?"Harvard: oddělené cesty pro instrukce a data.":"Von Neumann: instrukce a data sdílejí paměťovou cestu.");
 }
 case 9:
  return '<h4>Hodiny ≠ hotové instrukce</h4>'+
   '<div class="mer07-clockline">'+Array.from({length:8},(_,j)=>'<span class="'+(j<v%9?'is-on':'')+'">'+(j+1)+'</span>').join("")+'</div>'+
   '<p class="mer07-demo-value">Hodinové hrany: <strong>'+v+'</strong> · RESET vrátí model na začátek</p>'+
   '<div class="guide-demo">'+btn("next","Další hodina CLK",v>=8)+btn("reset-demo","RESET")+'</div>'+
   note('Každý stisk představuje jednu hodinovou hranu. Z této informace samotné nelze určit, kolik celých instrukcí CPU dokončila.');
 case 10:
  return '<h4>Digitální signál a výkonový výstup</h4>'+
   flow(["Digitální snímač<br><small>"+(v%2===1?"1 · limit překročen":"0 · limit nepřekročen")+"</small>","I/O + CPU","Výstupní budič → motor<br><small>"+(v%2===1?"ZAPNUTO":"VYPNUTO")+"</small>"],v%2===1?2:0)+
   '<div class="guide-demo">'+btn("next",v%2===1?"Vrátit vstup na 0":"Nastavit vstup na 1")+'</div>'+
   note('Logická 1 na řídicím výstupu je povel pro budič. Samotný pin mikrořadiče zde nebudí motor přímo.');
 case 11:
  return '<h4>Odesílej jeden bit po druhém</h4>'+
   '<div class="mer07-serialbits">'+serial.map((bit,j)=>'<span class="'+(j<v?'is-sent':j===v?'is-next':'')+'">'+bit+'</span>').join("")+'</div>'+
   '<p class="mer07-demo-value">Odesláno: <strong>'+v+' / 4 bitů</strong></p>'+
   '<div class="guide-demo">'+btn("next","Odeslat další bit",v>=4)+btn("reset-demo","Odeslat znovu")+'</div>'+
   note(v===4?"Všechny čtyři bity byly odeslány za sebou.":"Každý stisk odešle jediný bit. Skutečné UART rámce mají navíc start/stop a další pravidla.");
 case 12:{
  const interrupt=s.mode===1;
  const status=s.handled?"Událost byla obsloužena.":s.pending?"Událost čeká na pravidelnou kontrolu.":"Zatím žádná nová událost.";
  return '<h4>Kontrolovat, nebo přijmout upozornění?</h4>'+
   '<div class="guide-demo">'+btn("poll","Polling",false,' class="'+(!interrupt?"is-active":"")+'"')+btn("interrupt","Přerušení",false,' class="'+(interrupt?"is-active":"")+'"')+'</div>'+
   boxes(["Hlavní program","Příchod události","Obsluha snímače"],s.handled?2:s.pending?1:0)+
   '<p class="mer07-demo-value">'+status+'</p>'+
   '<div class="guide-demo">'+btn("sensor-event","Snímač hlásí událost")+(!interrupt?btn("check-event","Program zkontroluje vstup"): "")+btn("reset-demo","Nový pokus")+'</div>'+
   note(interrupt?"Didaktický model: požadavek přerušení vyvolá obsluhu. Ve skutečnosti může existovat zpoždění.":"Při pollingu se událost vyhodnotí až při další kontrole vstupu.");
 }
 case 13:{
  const fan=s.sample>=28,hasChanged=s.sample!==s.temp;
  return '<h4>Celý řídicí cyklus</h4>'+
   flow(["Snímač: "+s.temp+" °C","CPU naposledy přečetla: "+s.sample+" °C","Budič / ventilátor: "+(fan?"ON":"OFF")],hasChanged?0:2)+
   '<div class="guide-demo">'+btn("temp-down","−2 °C",s.temp<=18)+btn("temp-up","+2 °C",s.temp>=36)+btn("process","Provést řídicí cyklus")+'</div>'+
   note(hasChanged?"Změřeno je něco jiného, než co CPU zpracovala. Klikni na „Provést řídicí cyklus“.":"CPU nyní pracuje s poslední naměřenou hodnotou; výstup odpovídá tomuto zpracování.");
 }
 case 14:{
  const tasks=[
   ["Bateriový teploměr","Úsporný mikrořadič","Nízká spotřeba, několik I/O, jednoduchý program."],
   ["Kamera se zpracováním obrazu","Výkonnější jednodeskový počítač","Větší RAM, výpočetní výkon a softwarové prostředí."],
   ["Výrobní linka v náročném provozu","Průmyslové PLC","Odolnost, servisovatelnost, bezpečnost a vhodné průmyslové I/O."]
  ];
  return '<h4>Tři úlohy, různá vhodná řešení</h4>'+
   '<div class="guide-demo">'+tasks.map((p,j)=>btn("mode",p[0],false,' data-value="'+j+'" class="'+(v===j?"is-active":"")+'"')).join("")+'</div>'+
   '<p class="mer07-demo-value"><strong>'+tasks[v][1]+'</strong></p>'+note(tasks[v][2]+' Jde o typický výchozí výběr, ne jediné možné řešení.');
 }
 }
 return "";
}
const stage=byId("guidedStage"),nav=byId("guideStepNav"),progress=byId("guideProgressBar"),progressText=byId("guideProgressText");
function render(){
 const i=state.index,s=steps[i],v=state.demos[i];
 progressText.textContent="Krok "+(i+1)+" z "+count;
 progress.style.width=(100*(i+1)/count)+"%";
 nav.innerHTML=steps.map((s,j)=>'<button type="button" data-nav="'+j+'"'+(j===i?' aria-current="step"':'')+' aria-label="Krok '+(j+1)+': '+esc(s.title)+'">'+(j+1)+'</button>').join("");
 const options=s.answers.map((answer,j)=>
 '<label><input name="guide-practice" type="radio" value="'+j+'"'+(v.selection===j?' checked':'')+'><span>'+answer+'</span></label>').join("");
 const result=v.selection>=0?'<div class="guide-feedback '+(v.selection===s.correct?'is-correct':'is-wrong')+'" role="status">'+
 (v.selection===s.correct?"Správně. ":"Ještě ne. ")+s.why+'</div>':
 v.explanation?'<div class="guide-feedback is-reveal" role="status">'+s.why+'</div>':'';
 const details=v.extra?'<div class="mer07-deep-content">'+s.deep.map(p=>'<p>'+p+'</p>').join("")+'</div>':"";
 const topic=s.group;
 stage.innerHTML='<div class="guide-card-header"><span class="guide-step-number">'+topic+' · KROK '+(i+1)+' Z '+count+'</span>'+
 '<span class="guide-time">Vysvětlení · Pokus · Otázka</span></div>'+
 '<h3>'+s.title+'</h3>'+s.paragraphs.map(p=>'<p>'+p+'</p>').join("")+
 '<div class="guide-example">'+demo(i)+'</div>'+
 '<div class="guide-check guide-practice"><div class="guide-check-tag">Zkus si to sám</div>'+
 '<h4>'+s.question+'</h4><div class="guide-options" role="group" aria-label="Možnosti odpovědi">'+options+'</div>'+
 result+'<button type="button" class="guide-explain" data-action="explain">Ukázat vysvětlení</button>'+
 '<p class="guide-ungraded">Otázka je pouze na procvičení. Nezamyká pokračování.</p></div>'+
 '<div class="guide-more"><button type="button" class="guide-more-trigger" aria-expanded="'+(v.extra?"true":"false")+'" data-action="details">'+
 (v.extra?"Skrýt odborné podrobnosti":"Chci vědět víc: odborné vysvětlení")+'</button>'+details+'</div>'+
 '<div class="guide-check"><div class="guide-check-tag">Zkus to říct bez nápovědy</div>'+
 '<p>Co se v tomto kroku změnilo a proč? Zkus princip vysvětlit vlastními slovy.</p></div>'+
 '<div class="guide-actions">'+
 btn("previous","← Předchozí krok",i===0,' class="guide-secondary"')+
 (i<count-1?btn("next-step","Další krok →",false,' class="guide-next"'):
 btn("final","Přejít k závěrečnému testu →",false,' class="guide-next"'))+
 '<span class="guide-actions-note">'+(i===count-1?"Hotovo. Teď si ověříš celé učivo v závěrečném testu.":"Pokračuj, až budeš rozumět příkladu. Nemusíš nic hádat.")+'</span></div>';
 save();
}
function navigate(i,scroll=true){
 if(!Number.isInteger(i)||i<0||i>=count)return;
 state.index=i;render();
 if(scroll)root.scrollIntoView({behavior:"smooth",block:"start"});
}
root.addEventListener("change",event=>{
 if(!event.target.matches('input[name="guide-practice"]'))return;
 state.demos[state.index].selection=Number(event.target.value);
 render();
});
root.addEventListener("click",event=>{
 const target=event.target.closest("[data-nav],[data-action]");
 if(!target||target.disabled)return;
 if(target.dataset.nav!==undefined){navigate(Number(target.dataset.nav));return;}
 const action=target.dataset.action,ds=state.demos[state.index],i=state.index;
 if(action==="previous"){navigate(i-1);return;}
 if(action==="next-step"){navigate(i+1);return;}
 if(action==="final"){byId("zaverecny-test").scrollIntoView({behavior:"smooth",block:"start"});return;}
 if(action==="explain"){ds.explanation=true;render();return;}
 if(action==="details"){ds.extra=!ds.extra;render();return;}
 if(action==="reset-demo"){ds.value=0;ds.temp=26;ds.sample=26;ds.pending=false;ds.handled=false;render();return;}
 if(action==="mode"){ds.value=Number(target.dataset.value);render();return;}
 if(action==="temp-up"){ds.temp=Math.min(36,ds.temp+2);render();return;}
 if(action==="temp-down"){ds.temp=Math.max(18,ds.temp-2);render();return;}
 if(action==="power"){ds.power=!ds.power;render();return;}
 if(action==="process"){ds.sample=ds.temp;render();return;}
 if(action==="next"){
  const max={1:2,3:3,4:3,5:3,9:8,11:4}[i];
  ds.value=i===1?(ds.value+1)%3:i===5?(ds.value+1)%4:max===undefined?ds.value+1:Math.min(max,ds.value+1);
  render();return;
 }
 if(action==="poll"||action==="interrupt"){ds.mode=action==="interrupt"?1:0;ds.pending=false;ds.handled=false;render();return;}
 if(action==="sensor-event"){ds.pending=ds.mode===0;ds.handled=ds.mode===1;render();return;}
 if(action==="check-event"){if(ds.pending){ds.pending=false;ds.handled=true;}render();return;}
});
byId("guideReset").addEventListener("click",()=>{
 if(!window.confirm("Vrátit se k prvnímu kroku?"))return;
 state={index:0,demos:steps.map((s,i)=>defaults(i))};
 render();root.scrollIntoView({behavior:"smooth"});
});
const oral=byId("ustni-priprava");
if(oral)oral.addEventListener("click",event=>{
 const a=event.target.closest("[data-guide-jump]");
 if(!a)return;
 event.preventDefault();
 navigate(Number(a.dataset.guideJump));
});
const quiz=byId("finalQuiz"),quizItems=byId("finalQuizQuestions");
if(quiz&&quizItems){
 quizItems.innerHTML=exam.map((q,i)=>
 '<fieldset class="guide-quiz-question"><legend>'+(i+1)+'. '+q.q+'</legend>'+
 q.o.map((x,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'"> '+x+'</label>').join("")+
 '<p class="quiz-feedback" id="quizFeedback'+i+'" aria-live="polite"></p></fieldset>').join("");
 quiz.addEventListener("submit",event=>{
  event.preventDefault();
  let score=0,filled=0;
  exam.forEach((q,i)=>{
   const marked=quiz.querySelector('input[name="q'+i+'"]:checked');
   const feedback=byId("quizFeedback"+i);
   if(!marked){feedback.textContent="Zatím bez odpovědi.";feedback.className="quiz-feedback";return;}
   filled++;
   const ok=Number(marked.value)===q.a;
   if(ok)score++;
   feedback.textContent=(ok?"Správně. ":"Ještě ne. ")+q.why;
   feedback.className="quiz-feedback "+(ok?"is-correct":"is-wrong");
  });
  const result=byId("quizSummary");
  result.textContent="Správně "+score+" z "+exam.length+". Vyplněno "+filled+" z "+exam.length+
   ". Vrať se k nejasným tématům a zkus je vysvětlit bez nápovědy.";
  result.scrollIntoView({behavior:"smooth",block:"nearest"});
 });
 quiz.addEventListener("reset",()=>{
  exam.forEach((q,i)=>{const f=byId("quizFeedback"+i);f.textContent="";f.className="quiz-feedback";});
  byId("quizSummary").textContent="";
 });
}
render();
})();