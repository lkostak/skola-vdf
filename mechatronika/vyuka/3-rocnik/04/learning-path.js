"use strict";
/* Téma 04: scénáře volby snímače a hledání místa diagnostiky, bez hardwaru */
(function(){
 const id=name=>document.getElementById(name);
 const choice={
  steel:{question:"Ocelová součást prochází těsně kolem snímače. Hledáme bezdotykové spínací rozpoznání.",preferred:"inductive",success:"Indukční snímač je vhodný výchozí kandidát: reaguje na kovový cíl. Vždy ověř konkrétní vzdálenost, druh kovu a montáž.",other:"I optický či jiný princip může detekovat ocel, ale zde hledáme přímý spolehlivý výchozí princip pro kov. Hallův reaguje na magnetické pole, nikoli libovolný kov."},
  mixed:{question:"Na pásu se střídají matné neprůhledné ocelové a plastové díly. Potřebujeme detekovat oba druhy.",preferred:"optical",success:"Správný výchozí kandidát je vhodně nastavený optický snímač, například se spolehlivým přerušením paprsku. Ověř odrazivost, prach, osvětlení, dosah a montáž.",other:"Indukční princip není vhodný pro běžný nekovový plast. Kapacitní může být také alternativou po ověření dosahu a prostředí. Hallův snímač potřebuje magnetické pole."},
  piston:{question:"Ve dvojčinném válci je zabudovaný magnet v pístu. Potřebujeme bezdotykově potvrdit koncovou polohu.",preferred:"hall",success:"Hallův snímač reaguje na magnetické pole. Pokud je píst osazen vhodným magnetem a snímač správně namontován, může potvrdit koncovou polohu.",other:"Pro válec s vhodným magnetem je přirozeným výchozím principem magnetická detekce. Mechanický koncový spínač může být alternativou, ale vyžaduje kontakt."}
 };
 const chooseButtons=[...document.querySelectorAll("[data-choice-case]")];
 let chosen="steel";
 function setCase(key){
  if(!choice[key])return;
  chosen=key;
  chooseButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.choiceCase===key)));
  if(id("mer4-choice-situation"))id("mer4-choice-situation").textContent=choice[key].question;
  if(id("mer4-choice-answer"))id("mer4-choice-answer").value="";
  if(id("mer4-choice-feedback"))id("mer4-choice-feedback").textContent="Nejdřív se rozhodni, potom klikni na ověření. Uvažuj i podmínky skutečné montáže.";
 }
 function checkChoice(){
  if(!id("mer4-choice-answer")||!id("mer4-choice-feedback"))return;
  const selected=id("mer4-choice-answer").value,item=choice[chosen];
  const feedback=!selected?"Nejdřív zvol princip snímače.":selected===item.preferred?
   "Dobrá výchozí volba. "+item.success:"Tuto variantu je nutné více zdůvodnit. "+item.other;
  id("mer4-choice-feedback").textContent=feedback;
 }
 chooseButtons.forEach(button=>button.addEventListener("click",()=>setCase(button.dataset.choiceCase)));
 if(id("mer4-choice-check"))id("mer4-choice-check").addEventListener("click",checkChoice);
 const diagnosis={
  plastic:{question:"Indukční snímač spolehlivě reaguje na ocel, ale plastový díl nezachytí. Je nutné nejprve měnit program PLC?",correct:"physics",feedback:"Začni fyzikálním principem: indukční snímač reaguje na kovový cíl, pro běžný plast obvykle není správný. Podle požadavků zvaž optický či vhodný kapacitní snímač."},
  plc:{question:"Indikační LED snímače při průchodu dílu svítí, ale vstup PLC zůstává v nule. Co bezpečně ověříš před přepisem programu?",correct:"wiring",feedback:"Začni výstupní a vstupní cestou: napájení, společný potenciál, PNP/NPN kompatibilita, vodič OUT a diagnostika vstupu. LED sama neprokazuje, že PLC dostává správnou úroveň."},
  pt:{question:"Pt100 v lázni má 60 °C, ale údaj je 70,39 °C. Ve dvouvodičovém modelu mají oba přívody po 2 Ω. Kde začít?",correct:"leads",feedback:"Začni metodou měření a odporem přívodů: při dvouvodičovém zapojení se jejich odpory přičítají ke snímači. Ve zjednodušeném výpočtu jde o +10,39 °C. Ověř zapojení, kalibraci a případnou kompenzaci."}
 };
 let diagnosed="plastic";const diagButtons=[...document.querySelectorAll("[data-diagnosis-case]")];
 function setDiagnosis(key){
  if(!diagnosis[key])return;
  diagnosed=key;
  diagButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.diagnosisCase===key)));
  if(id("mer4-diagnosis-question"))id("mer4-diagnosis-question").textContent=diagnosis[key].question;
  if(id("mer4-diagnosis-answer"))id("mer4-diagnosis-answer").value="";
  if(id("mer4-diagnosis-feedback"))id("mer4-diagnosis-feedback").textContent="Kterou část informační cesty bys prověřil jako první?";
 }
 function checkDiagnosis(){
  if(!id("mer4-diagnosis-answer")||!id("mer4-diagnosis-feedback"))return;
  const selected=id("mer4-diagnosis-answer").value,item=diagnosis[diagnosed];
  id("mer4-diagnosis-feedback").textContent=!selected?
    "Vyber část cesty, kterou bys ověřil jako první.":(selected===item.correct?"Správná první kontrola. ":"Zvolený krok nemusí být nejvhodnější první kontrola. ")+item.feedback;
 }
 diagButtons.forEach(button=>button.addEventListener("click",()=>setDiagnosis(button.dataset.diagnosisCase)));
 if(id("mer4-diagnosis-check"))id("mer4-diagnosis-check").addEventListener("click",checkDiagnosis);
 setCase("steel");setDiagnosis("plastic");
})();