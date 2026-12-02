"use strict";
/* Téma 03: krátké průběžné modely k pochopení média a rozváděče. */
(function(){
 const id=name=>document.getElementById(name);
 const energy={
  electric:{title:"Elektrický podavač",signal:"Informace: snímač → PLC → povel stykači či měniči.",power:"Energie: elektrický zdroj → výkonový prvek → motor → mechanický převod.",loss:"Bez elektrického výkonového napájení není běžný motorový provoz možný. Zbytkový pohyb a bezpečnostní stav je nutné posoudit."},
  pneumatic:{title:"Pneumatický podavač",signal:"Informace: snímač → PLC → elektromagnet směrového rozváděče.",power:"Energie: kompresor a rozvod vzduchu → rozváděč → válec.",loss:"Bez přívodu nového vzduchu nemusí vzniknout očekávaný pracovní pohyb. Zbytkový tlak však může zůstat; nelze automaticky tvrdit, že je zařízení bezpečně odtlakované."},
  hydraulic:{title:"Hydraulický podavač nebo zdvih",signal:"Informace: snímač → PLC → ovládání hydraulického rozváděče.",power:"Energie: pohon čerpadla a hydraulický okruh → rozváděč → válec.",loss:"Bez dodávky průtoku může pohyb ustávat, ale zatížení a uzavřený tlak v okruhu mohou přetrvávat. Bez ochranných prvků nesmíme předpokládat bezpečný stav."}
 };
 const buttons=[...document.querySelectorAll("[data-energy-choice]")];
 function showEnergy(which){
  const item=energy[which];if(!item || !id("mer3-energy-title"))return;
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.energyChoice===which)));
  id("mer3-energy-title").textContent=item.title;
  id("mer3-energy-signal").textContent=item.signal;
  id("mer3-energy-power").textContent=item.power;
  id("mer3-energy-loss").textContent=item.loss;
 }
 buttons.forEach(b=>b.addEventListener("click",()=>showEnergy(b.dataset.energyChoice)));
 const valves=[...document.querySelectorAll("[data-valve-position]")];
 function showValve(position){
  const extend=position==="extend";
  valves.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.valvePosition===position)));
  if(!id("mer3-valve-route"))return;
  id("mer3-valve-route").textContent=extend?
   "P → A; B → S (výfuk). Komora A dostává vzduch; v našem modelu pístnice vysouvá.":
   "P → B; A → R (výfuk). Komora B dostává vzduch; v našem modelu pístnice zasouvá.";
  id("mer3-valve-why").textContent="Poloha rozváděče mění spojení portů. Povel jej jen přestaví; sílu vytváří tlak vzduchu na píst. Tento model nepopisuje skutečné bezpečnostní chování.";
  const piston=id("mer3-piston"),rod=id("mer3-rod");
  if(piston)piston.setAttribute("x",extend?"435":"305");
  if(rod)rod.setAttribute("d",extend?"M448 70 H623":"M318 70 H493");
 }
 valves.forEach(button=>button.addEventListener("click",()=>showValve(button.dataset.valvePosition)));
 showEnergy("electric");showValve("extend");
})();