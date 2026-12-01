"use strict";
/* Téma 03: výukové výpočty a funkční modely. Nejsou určeny k návrhu či ovládání skutečných zařízení. */
(function(){
  function calculateElectric({voltage,coilCurrent,motorCurrent,efficiency,command,permit,supply}){
    if([voltage,coilCurrent,motorCurrent,efficiency].some(x=>!Number.isFinite(x))||
      voltage<=0||coilCurrent<0||motorCurrent<0||efficiency<0||efficiency>1||
      [command,permit,supply].some(x=>typeof x!=="boolean"))return null;
    const coilOn=command&&permit,motorOn=coilOn&&supply;
    const coilPower=voltage*coilCurrent,motorPower=voltage*motorCurrent;
    return {coilOn,motorOn,coilPower,motorPower,shaftPower:motorPower*efficiency,
      actualCoilPower:coilOn?coilPower:0,actualMotorPower:motorOn?motorPower:0,
      actualPower:(coilOn?coilPower:0)+(motorOn?motorPower:0)};
  }
  function calculatePneumatic({pressureBar,pistonMm,rodMm,direction,airOn}){
    if([pressureBar,pistonMm,rodMm].some(x=>!Number.isFinite(x))||
      pressureBar<0||pistonMm<=0||rodMm<=0||rodMm>=pistonMm||
      !["extend","retract"].includes(direction)||typeof airOn!=="boolean")return null;
    const pressurePa=pressureBar*1e5,pistonArea=Math.PI*(pistonMm/1000)**2/4;
    const rodArea=Math.PI*(rodMm/1000)**2/4;
    const extendForce=pressurePa*pistonArea,retractForce=pressurePa*(pistonArea-rodArea);
    return {pressurePa,pistonArea,rodArea,extendForce,retractForce,
      difference:extendForce-retractForce,direction,airOn,
      selectedIdealForce:direction==="extend"?extendForce:retractForce,
      modelAvailableForce:airOn?(direction==="extend"?extendForce:retractForce):0,
      path:direction==="extend"?"P → A; B → odfuk":"P → B; A → odfuk"};
  }
  function calculateHydraulic({pressureBar,flowLpm,diameterMm,strokeMm}){
    if([pressureBar,flowLpm,diameterMm,strokeMm].some(x=>!Number.isFinite(x))||
      pressureBar<0||flowLpm<=0||diameterMm<=0||strokeMm<=0)return null;
    const pressurePa=pressureBar*1e5,flowM3s=flowLpm/60000;
    const area=Math.PI*(diameterMm/1000)**2/4;
    const force=pressurePa*area,speed=flowM3s/area,strokeM=strokeMm/1000;
    return {pressurePa,flowM3s,area,force,speed,time:strokeM/speed,power:pressurePa*flowM3s};
  }
  window.MER3Lesson03AdvancedModel={calculateElectric,calculatePneumatic,calculateHydraulic};
  const get=id=>document.getElementById(id);
  const fmt=(n,d=1)=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  const el={command:get("electric-command"),permit:get("electric-permit"),supply:get("electric-supply"),
    coil:get("electric-coil"),motor:get("electric-motor"),efficiency:get("electric-efficiency")};
  function renderElectric(){
    if(!el.command||!get("electric-result"))return;
    const v={voltage:24,coilCurrent:Number(el.coil.value),motorCurrent:Number(el.motor.value),
      efficiency:Number(el.efficiency.value)/100,command:el.command.checked,
      permit:el.permit.checked,supply:el.supply.checked};
    const m=calculateElectric(v);if(!m)return;
    get("electric-coil-label").textContent=fmt(v.coilCurrent,2)+" A";
    get("electric-motor-label").textContent=fmt(v.motorCurrent,1)+" A";
    get("electric-efficiency-label").textContent=fmt(v.efficiency*100,0)+" %";
    get("electric-coil-power").textContent=fmt(m.coilPower)+" W";
    get("electric-motor-power").textContent=fmt(m.motorPower,0)+" W";
    get("electric-shaft-power").textContent=fmt(m.shaftPower,1)+" W";
    get("electric-actual-power").textContent=fmt(m.actualPower,1)+" W";
    get("electric-result").textContent=m.motorOn?"Stykač sepnut · motor v chodu":
      m.coilOn?"Cívka sepnutá · motor bez napájení":"Cívka rozepnutá · motor stojí (model)";
    get("electric-explanation").textContent=m.motorOn
      ?"Povel i obě energetické větve jsou dostupné. Motor čerpá elektrickou energii ze samostatného zdroje, nikoli z výstupu PLC."
      :m.coilOn?"PLC požaduje chod a cívka je napájená, ale výkonový zdroj motoru chybí. Samotný povel mechanickou práci nevykoná."
      :!v.command?"PLC nepožaduje chod. V reálném zařízení může být nutné řešit doběh, zbytkovou energii a bezpečné zastavení."
      :"Chybí provozní povolení, proto model cívku neaktivuje. Tento signál není bezpečnostní funkce.";
  }
  Object.values(el).filter(Boolean).forEach(node=>{
    node.addEventListener("input",renderElectric);
    node.addEventListener("change",renderElectric);
  });
  const electricPresets={run:[true,true,true], "no-supply":[true,true,false],
    stop:[false,true,true],blocked:[true,false,true]};
  document.querySelectorAll("[data-electric-preset]").forEach(button=>button.addEventListener("click",()=>{
    const p=electricPresets[button.dataset.electricPreset];if(!p)return;
    [el.command,el.permit,el.supply].forEach((node,i)=>node.checked=p[i]);
    renderElectric();
  }));
  renderElectric();

  const pn={pressure:get("pneumatic-pressure"),diameter:get("pneumatic-diameter"),
    rod:get("pneumatic-rod"),air:get("pneumatic-air")};
  let direction="extend";
  function renderPneumatic(){
    if(!pn.pressure||!get("pneumatic-result"))return;
    const v={pressureBar:Number(pn.pressure.value),pistonMm:Number(pn.diameter.value),
      rodMm:Number(pn.rod.value),direction,airOn:pn.air.checked};
    const m=calculatePneumatic(v);if(!m)return;
    get("pneumatic-pressure-label").textContent=fmt(v.pressureBar,0)+" bar";
    get("pneumatic-diameter-label").textContent=fmt(v.pistonMm,0)+" mm";
    get("pneumatic-rod-label").textContent=fmt(v.rodMm,0)+" mm";
    get("pneumatic-area").textContent=fmt(m.pistonArea*1e6,1)+" mm²";
    get("pneumatic-extend-force").textContent=fmt(m.extendForce,0)+" N";
    get("pneumatic-retract-force").textContent=fmt(m.retractForce,0)+" N";
    get("pneumatic-force-difference").textContent=fmt(m.difference,0)+" N";
    get("pneumatic-result").textContent=m.airOn
      ?(direction==="extend"?"Vysouvání: ":"Zasouvání: ")+fmt(m.selectedIdealForce,0)+" N"
      :"Bez pracovního přetlaku: modelově 0 N";
    get("pneumatic-path").textContent="Poloha 5/2: "+m.path+
      (m.airOn?" · pracovní přetlak dostupný.":" · model předpokládá nulový pracovní tlakový rozdíl.");
    get("pneumatic-explanation").textContent=m.airOn
      ?"Přepínání zobrazuje požadovaný směr, nikoli skutečný pohyb. Zanedbán protitlak, tření, tlakové ztráty a stlačitelnost."
      :"Vypnutí přetlaku zde vynuluje výpočtovou sílu. Reálný okruh může obsahovat zbytkový tlak a zatížený válec se může pohybovat.";
    const a=get("pneumatic-chamber-a"),b=get("pneumatic-chamber-b");
    if(a)a.setAttribute("opacity",direction==="extend"&&m.airOn?".8":".18");
    if(b)b.setAttribute("opacity",direction==="retract"&&m.airOn?".8":".18");
    document.querySelectorAll("[data-pneumatic-direction]").forEach(button=>
      button.setAttribute("aria-pressed",String(button.dataset.pneumaticDirection===direction)));
  }
  Object.values(pn).filter(Boolean).forEach(node=>{
    node.addEventListener("input",renderPneumatic);node.addEventListener("change",renderPneumatic);
  });
  document.querySelectorAll("[data-pneumatic-direction]").forEach(button=>button.addEventListener("click",()=>{
    direction=button.dataset.pneumaticDirection;renderPneumatic();
  }));
  const pneumaticPresets={extend:[6,32,12,true,"extend"],retract:[6,32,12,true,"retract"],
    low:[3,32,12,true,"extend"],off:[6,32,12,false,"extend"]};
  document.querySelectorAll("[data-pneumatic-preset]").forEach(button=>button.addEventListener("click",()=>{
    const p=pneumaticPresets[button.dataset.pneumaticPreset];if(!p)return;
    pn.pressure.value=String(p[0]);pn.diameter.value=String(p[1]);pn.rod.value=String(p[2]);
    pn.air.checked=p[3];direction=p[4];renderPneumatic();
  }));
  renderPneumatic();

  const hy={pressure:get("hydraulic-pressure"),flow:get("hydraulic-flow"),
    diameter:get("hydraulic-diameter"),stroke:get("hydraulic-stroke")};
  function renderHydraulic(){
    if(!hy.pressure||!get("hydraulic-result"))return;
    const v={pressureBar:Number(hy.pressure.value),flowLpm:Number(hy.flow.value),
      diameterMm:Number(hy.diameter.value),strokeMm:Number(hy.stroke.value)};
    const m=calculateHydraulic(v);if(!m)return;
    get("hydraulic-pressure-label").textContent=fmt(v.pressureBar,0)+" bar";
    get("hydraulic-flow-label").textContent=fmt(v.flowLpm,0)+" l/min";
    get("hydraulic-diameter-label").textContent=fmt(v.diameterMm,0)+" mm";
    get("hydraulic-stroke-label").textContent=fmt(v.strokeMm,0)+" mm";
    get("hydraulic-force").textContent=fmt(m.force,0)+" N";
    get("hydraulic-speed").textContent=fmt(m.speed*1000,1)+" mm/s";
    get("hydraulic-time").textContent=fmt(m.time,2)+" s";
    get("hydraulic-power").textContent=fmt(m.power,0)+" W";
    get("hydraulic-result").textContent="Síla "+fmt(m.force,0)+" N · rychlost "+fmt(m.speed*1000,1)+" mm/s";
    get("hydraulic-explanation").textContent="Ideální odhad: F = pA, v = Q/A, t = s/v, P = pQ. Předpokládáme stálý tlakový rozdíl a průtok bez ztrát; nelze z něj stanovit bezpečnou nosnost.";
  }
  Object.values(hy).filter(Boolean).forEach(node=>node.addEventListener("input",renderHydraulic));
  const hydraulicPresets={base:[80,4,32,200],"double-flow":[80,8,32,200],
    "double-diameter":[80,4,64,200],"half-pressure":[40,4,32,200]};
  document.querySelectorAll("[data-hydraulic-preset]").forEach(button=>button.addEventListener("click",()=>{
    const p=hydraulicPresets[button.dataset.hydraulicPreset];if(!p)return;
    [hy.pressure,hy.flow,hy.diameter,hy.stroke].forEach((node,i)=>node.value=String(p[i]));
    renderHydraulic();
  }));
  renderHydraulic();
})();
