/* Pět pohledů učebnicových lekcí. Obsah je ve vedlejším souboru ucebnice-moduly-data.js. */
(function(){
"use strict";
var all=window.MER3_BOOK_UNIT_DATA||{};
var body=document.body, id=body.getAttribute("data-topic"), view=body.getAttribute("data-view")||"vyklad";
var root=body.getAttribute("data-root")||"./", app=document.getElementById("book-module-root"), unit=all[id];
if(!app||!unit){if(app)app.textContent="Obsah lekce není dostupný.";return;}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function navHref(k){return k==="vyklad"?root:root+k+"/";}
function tabs(){var names=[["vyklad","Výklad"],["laborator","Laboratoř"],["studijni-material","Studijní materiál"],["pracovni-list","Pracovní list"],["test","Test"]];
return '<nav class="lesson-tabs" aria-label="Části tématu '+esc(id)+'">'+names.map(function(p){return '<a href="'+navHref(p[0])+'"'+(view===p[0]?' class="active" aria-current="page"':'')+'>'+p[1]+'</a>';}).join("")+"</nav>";}
function header(){return '<a class="course-back" href="'+root+'../">← Všechna témata 3. ročníku</a>'+tabs()+
'<header class="resource-hero"><div class="eyebrow">MECHATRONIKA A ROBOTIKA · 3. ROČNÍK · TÉMA '+esc(id)+' · K REVIZI</div><h1>'+esc(unit.title)+'</h1><p>'+esc(unit.lead)+'</p><div class="lesson-meta"><span>3 × 45 minut</span><span>'+esc(unit.area)+'</span></div></header>';}
function footer(){return '<section class="resource-section"><div class="resource-callout"><strong>Vazba na učebnici:</strong> '+esc(unit.ref)+'. Obsah vychází pouze z fotografií, které byly poskytnuty. Není záznamem odučených hodin ani dokladem zvládnutí učiva; výuková pilotáž zbývá.</div>'+
'<p>Pro složitější logické návrhy lze použít <a href="'+root+'../cviceni-logika/">sbírku úloh z logických systémů</a>; časové, stavové a bezpečnostní meze vždy vyhodnoť u konkrétního zařízení.</p></section>'+
'<nav class="course-next"><a href="'+root+'../">← Přehled výuky</a><a href="'+root+'../'+String(Number(id)+1).padStart(2,"0")+'/">Následující téma →</a></nav>';}
function lecture(){
var map='<nav class="mer-hour-map" aria-label="Tři vyučovací hodiny"><p class="kicker">VÝUKA · 3 × 45 MINUT</p><div class="mer-hour-grid">'+unit.chapters.map(function(ch,i){return '<a href="#hodina-'+(i+1)+'"><span>'+(i+1)+'. HODINA</span><strong>'+esc(ch.title.split("· ").pop())+'</strong></a>';}).join("")+'</div></nav>';
var goals='<section class="lesson-goals"><h2>Co na konci skutečně předvedeš?</h2><ol>'+unit.goal.map(function(g){return '<li>'+esc(g)+'</li>';}).join("")+'</ol></section>';
return map+goals+unit.chapters.map(function(ch,i){return '<section class="resource-section book-hour" id="hodina-'+(i+1)+'"><div class="kicker">HODINA '+(i+1)+' · VÝKLAD A VLASTNÍ NÁVRH</div><h2>'+esc(ch.title)+'</h2>'+ch.html+'<div class="mer-guided-activity"><strong>Nejdřív vlastní postup (12–16 min):</strong> '+esc(ch.task)+'</div><details><summary>Kontrola až po vlastním řešení</summary><p>'+esc(ch.answer)+'</p></details><p class="book-exit"><strong>Exit ticket:</strong> Jednou větou vysvětli hlavní princip a uveď vstup, pro který by intuitivní, ale chybný postup selhal.</p></section>';}).join("")+
'<section class="resource-section"><h2>Další práce</h2><p>Ve <a href="laborator/">laboratoři</a> ověř jinou variantu zadání; <a href="pracovni-list/">pracovní list</a> obsahuje šest samostatných úloh za 50 bodů a <a href="test/">test</a> kontroluje porozumění.</p></section>';}
function labs(){
var first='<div class="resource-callout"><strong>Laboratorní cyklus:</strong> vlastní předpověď → pozorování/simulace → vysvětlení rozdílu → změna jedné podmínky. Pouhý správný výstup v modelu není fyzické měření ani bezpečnostní certifikace.</div>';
return first+unit.labs.map(function(l,i){return '<section class="resource-section" id="lab-'+(i+1)+'"><h2>Experiment '+(i+1)+' · '+esc(l.title)+'</h2><p><strong>Předpověď:</strong> '+esc(l.prediction)+'</p><p><strong>Postup:</strong> '+esc(l.method)+'</p><details><summary>Kontrolní pozorování</summary><p>'+esc(l.check)+'</p></details></section>';}).join("")+
'<section class="resource-section"><h2>Experimentální model · vyzkoušej hraniční vstupy</h2><p>Nejprve si hodnoty stanov a výsledek odvoď na papíře. Až potom použij tento výpočtový model.</p>'+modelHtml()+'</section>';}
function study(){return '<div class="resource-actions screen-only"><button type="button" id="book-print">Vytisknout / uložit jako PDF</button></div>'+
unit.study.map(function(sec,i){return '<section class="resource-section"><h2>'+(i+1)+'. '+esc(sec.title)+'</h2><p>'+esc(sec.text)+'</p></section>';}).join("")+
unit.chapters.map(function(ch,i){return '<section class="resource-section"><h2>Řešená situace '+(i+1)+' · '+esc(ch.title)+'</h2>'+ch.html+'<p><strong>Otázka k vlastnímu řešení:</strong> '+esc(ch.task)+'</p><details><summary>Kontrolní odpověď</summary><p>'+esc(ch.answer)+'</p></details></section>';}).join("")+
'<section class="resource-section"><h2>Souhrnné opakování</h2><ol>'+unit.goal.map(function(g){return '<li>'+esc(g)+'</li>';}).join("")+'</ol></section>';}
function worksheet(){return '<div class="resource-actions screen-only"><button type="button" id="book-print">Vytisknout / uložit jako PDF</button></div>'+
'<section class="resource-section"><p>Jméno: _________________________ &nbsp; Třída: ______ &nbsp; Datum: __________</p><p><strong>50 bodů celkem.</strong> V každém úkolu zaznamenej své kroky a pojmenuj signály. Hodnotí se postup, nikoli jen číslo na konci. Úlohy rozvrhni do odpovídajících hodin; kompletní list slouží i k domácímu procvičení.</p></section>'+
'<section class="resource-section">'+unit.worksheet.map(function(t,i){return '<article class="worksheet-task"><h3>'+(i+1)+'. '+esc(t.q)+' ('+t.points+' b.)</h3><div class="answer-lines tall"></div></article>';}).join("")+'</section>'+
'<section class="resource-section"><h2>Kritéria kontroly</h2><ul><li>Úplná tabulka nebo časová stopa odpovídá všem požadovaným vstupům.</li><li>Jednotky, negace a staré/nové stavy jsou jednoznačné.</li><li>Je uveden hraniční nebo poruchový scénář a přesnost modelu.</li></ul></section>';}
function test(){
var questions=unit.quiz.map(function(q,i){return '<fieldset data-q="'+i+'"><legend>'+(i+1)+'. '+esc(q.q)+'</legend><div class="quiz-options">'+q.o.map(function(o,j){return '<label><input type="radio" name="book-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>';}).join("")+'</div><p data-explain hidden></p></fieldset>';}).join("");
var open=unit.open.map(function(q,i){return '<fieldset><legend><strong>Otevřená úloha '+(i+1)+'</strong></legend><p>'+esc(q.q)+'</p><div class="answer-lines tall"></div><details><summary>Kritéria kontroly po samostatném vypracování</summary><p>'+esc(q.answer)+'</p></details></fieldset>';}).join("");
return '<section class="resource-section"><h2>Pět uzavřených otázek</h2><p>Nejdříve odpověz, teprve poté zobraz vysvětlení. Výsledek se nikam neukládá.</p><form class="lesson-quiz" id="book-quiz">'+questions+'<div class="quiz-actions"><button type="submit">Vyhodnotit odpovědi</button><button type="reset">Zkusit znovu</button></div><p class="quiz-result" id="book-quiz-result" role="status" aria-live="polite"></p></form></section>'+
'<section class="resource-section"><h2>Dvě samostatné technické úlohy</h2>'+open+'</section>';}
function field(label,id,value,min,max,step){return '<label class="book-input-label">'+esc(label)+' <input id="'+id+'" type="number" value="'+value+'" min="'+min+'" max="'+max+'" step="'+(step||1)+'"></label>';}
function select(label,id,values){return '<label class="book-input-label">'+esc(label)+' <select id="'+id+'">'+values.map(function(v){return '<option value="'+esc(v[0])+'">'+esc(v[1])+'</option>';}).join("")+'</select></label>';}
function modelHtml(){
var html='<div class="book-simulator"><div class="book-input-row">';
if(id==="16"){html+=select("Časovač","book-mode",[["TON","TON"],["TOF","TOF"],["TP","TP"]])+field("PT (s)","book-pt",1,0.1,100,0.1)+field("Doba IN=1 (s)","book-duration",2,0.1,100,0.1);}
else if(id==="17"){html+=select("Starý stav Q","book-q",[["0","0"],["1","1"]])+select("START S","book-s",[["0","0"],["1","1"]])+select("STOP T","book-t",[["0","0"],["1","1"]]);}
else if(id==="18"){html+=field("Počet náběžných hran","book-pulses",3,0,100,1)+field("PV","book-pv",3,1,100,1)+select("Reset","book-reset",[["0","0"],["1","1"]]);}
else if(id==="19"){html+=select("Aktivní krok","book-state",[["S0","S0 · čeká"],["S1","S1 · vpravo"],["S2","S2 · vlevo"]])+select("Událost","book-event",[["none","Žádná"],["START","START"],["P","Pravý spínač P"],["L","Levý spínač L"]]);}
else if(id==="24"){html+=field("Žádaná hodnota w","book-w",23,-100,200,1)+field("Měření y","book-y",20,-100,200,1)+select("Režim","book-loop",[["closed","Uzavřená smyčka"],["open","Otevřená smyčka"]]);}
else {html+=field("Požadovaná hladina w (cm)","book-w",60,0,200,1)+field("Měření y (cm)","book-y",45,0,200,1)+field("Porucha d (cm)","book-d",0,-100,100,1);}
return html+'</div><button type="button" id="book-run-model">Vypočítat a ověřit předpověď</button><p id="book-model-result" role="status" aria-live="polite">Vyber vstupy a předem napiš svoji předpověď.</p><p class="book-note">Didaktický model má ideální vstupy a zjednodušené chování; není to měření reálného zařízení.</p></div>';}
function computeModel(){
function num(k){return Number(document.getElementById(k).value);}
function sel(k){return document.getElementById(k).value;}
var result="";
if(id==="16"){var mode=sel("book-mode"),pt=num("book-pt"),dur=num("book-duration");if(!(pt>0&&dur>0)){result="Doba musí být kladná."; }
else if(mode==="TON")result="TON: "+(dur>=pt?"Q dosáhne 1 po "+pt+" s a zůstane do konce impulzu.":"Q zůstane 0; IN trvá kratší dobu než PT.")+" Po poklesu IN=0 se neretentivní TON resetuje.";
else if(mode==="TOF")result="TOF: Q je 1 při IN=1 a po poklesu IN zůstává ještě "+pt+" s. V tomto zjednodušeném modelu vypne v t="+(dur+pt)+" s.";
else result="TP: impuls přibližně "+pt+" s od spouštěcí hrany. Chování při opakovaném triggeru ověř v dokumentaci použitého PLC.";}
else if(id==="17"){var q=Number(sel("book-q")),s=Number(sel("book-s")),t=Number(sel("book-t"));var next=t?0:(s||q?1:0);result="Q⁺=¬T(S+Q) → "+next+". "+(t?"STOP má přednost.":s?"Nový START nastaví Q=1.":"Bez tlačítek drží Q starý stav.");}
else if(id==="18"){var p=num("book-pulses"),pv=num("book-pv"),reset=sel("book-reset")==="1";if(!Number.isInteger(p)||p<0||!Number.isInteger(pv)||pv<1)result="Počet hran a PV musejí být celá nezáporná/kladná čísla.";else result="CTU při samostatných hranách: CV="+(reset?0:p)+"; dosažení PV="+(reset?"ne":p>=pv?"ano":"ne")+". Každý nový náběh je jedna událost, ne každý cyklus se stavem 1.";}
else if(id==="19"){var st=sel("book-state"),ev=sel("book-event"),nextSt=st;if(st==="S0"&&ev==="START")nextSt="S1";if(st==="S1"&&ev==="P")nextSt="S2";if(st==="S2"&&ev==="L")nextSt="S0";result="Stav "+st+" + událost "+ev+" → "+nextSt+". "+(nextSt===st?"Není splněn relevantní přechod; krok zůstává aktivní.":"Změnil se aktivní krok a jeho akce.")+" Model nepokrývá bezpečnostní stop a selhání spínače.";}
else if(id==="24"){var w=num("book-w"),y=num("book-y"),closed=sel("book-loop")==="closed",e=w-y;result="e=w−y="+e+". "+(closed?"Uzavřená smyčka: regulátor může podle odchylky upravit zásah.":"Otevřená smyčka: povel není automaticky opraven podle výsledné hodnoty.")+" Vlastní stabilita záleží na dynamice.";}
else {var w=num("book-w"),y=num("book-y"),d=num("book-d"),e=w-y;result="e=w−y="+e+" cm. Při e>0 by napouštěcí regulátor měl zpravidla zvýšit průtok. Porucha d="+d+" cm je zde samostatně popsaný vliv, nikoli automatická korekce měření.";}
document.getElementById("book-model-result").textContent=result;
}
var html=header();
if(view==="vyklad")html+=lecture();
else if(view==="laborator")html+=labs();
else if(view==="studijni-material")html+=study();
else if(view==="pracovni-list")html+=worksheet();
else if(view==="test")html+=test();
else html+='<p>Neznámý pohled.</p>';
app.innerHTML=html+footer();
var print=document.getElementById("book-print");if(print)print.addEventListener("click",function(){window.print();});
var run=document.getElementById("book-run-model");if(run)run.addEventListener("click",computeModel);
var quiz=document.getElementById("book-quiz");if(quiz){
quiz.addEventListener("submit",function(ev){ev.preventDefault();var okCount=0;unit.quiz.forEach(function(q,i){var field=quiz.querySelector('[data-q="'+i+'"]'),selected=field.querySelector('input:checked'),p=field.querySelector("[data-explain]"),ok=selected&&Number(selected.value)===q.a;if(ok)okCount++;p.hidden=false;p.textContent=(ok?"Správně. ":"Chybně / bez odpovědi. ")+q.why;});document.getElementById("book-quiz-result").textContent="Výsledek: "+okCount+" z "+unit.quiz.length+".";});
quiz.addEventListener("reset",function(){quiz.querySelectorAll("[data-explain]").forEach(function(p){p.hidden=true;p.textContent="";});document.getElementById("book-quiz-result").textContent="";});
}
})();