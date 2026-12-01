"use strict";
/* Téma 02: didaktické výpočty a modely. Nejsou určeny k řízení robotů, CNC ani vozidel. */
(function(){
  function calculateCycle({distance,speed,grip,release,overhead,utilization}){
    if([distance,speed,grip,release,overhead,utilization].some(v=>!Number.isFinite(v))||
      distance<=0||speed<=0||grip<0||release<0||overhead<0||utilization<0||utilization>100)return null;
    const travel=2*distance/speed,cycle=travel+grip+release+overhead;
    if(cycle<=0)return null;
    return {travel,cycle,theoretical:3600/cycle,effective:3600/cycle*utilization/100,utilization};
  }
  function applyMove(current,mode,x,y,bound=40){
    if(!current||!Number.isFinite(current.x)||!Number.isFinite(current.y)||
      !Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(bound)||bound<=0||
      !["G90","G91"].includes(mode))return null;
    const targetX=mode==="G90"?x:current.x+x;
    const targetY=mode==="G90"?y:current.y+y;
    if(Math.abs(targetX)>bound||Math.abs(targetY)>bound)
      return {accepted:false,x:current.x,y:current.y,length:0,reason:"Cílový bod je mimo výukový rozsah ±"+bound+" mm. Žádný pohyb se neprovedl."};
    const length=Math.hypot(targetX-current.x,targetY-current.y);
    return {accepted:true,x:targetX,y:targetY,length,reason:"Výukový krok "+mode+" dokončen. Jde o geometrický výpočet, ne potvrzení fyzického pohybu."};
  }
  function calculateSlip({speed,omega,radius,absOn,threshold=0.2}){
    if([speed,omega,radius,threshold].some(v=>!Number.isFinite(v))||
      speed<=0||omega<0||radius<=0||threshold<=0||threshold>=1||typeof absOn!=="boolean")return null;
    const wheelSpeed=radius*omega,slip=(speed-wheelSpeed)/speed;
    const outsideBraking=slip<0;
    const risk=!outsideBraking&&slip>=threshold;
    const decision=outsideBraking?"Mimo model brzdění":risk?(absOn?"Model: snížit tlak":"Bez korekce ABS"):"Bez korekce";
    return {wheelSpeed,slip,risk,outsideBraking,decision,absOn,threshold};
  }
  window.MER3Lesson02AdvancedModel={calculateCycle,applyMove,calculateSlip};
  const get=id=>document.getElementById(id);
  const fmt=(n,d=2)=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  const cycleFields={distance:get("cycle-distance"),speed:get("cycle-speed"),grip:get("cycle-grip"),
    release:get("cycle-release"),overhead:get("cycle-overhead"),util:get("cycle-util")};
  function renderCycle(){
    if(!cycleFields.distance||!get("cycle-result"))return;
    const v={distance:Number(cycleFields.distance.value),speed:Number(cycleFields.speed.value),
      grip:Number(cycleFields.grip.value),release:Number(cycleFields.release.value),
      overhead:Number(cycleFields.overhead.value),utilization:Number(cycleFields.util.value)};
    const m=calculateCycle(v);if(!m)return;
    for(const name of ["distance","speed","grip","release","overhead"])
      get("cycle-"+name+"-label").textContent=fmt(v[name],1)+(name==="distance"?" m":name==="speed"?" m/s":" s");
    get("cycle-util-label").textContent=fmt(v.utilization,0)+" %";
    get("cycle-travel").textContent=fmt(m.travel,2)+" s";
    get("cycle-time").textContent=fmt(m.cycle,2)+" s";
    get("cycle-theoretical").textContent=fmt(m.theoretical,0)+" kusů/h";
    get("cycle-result").textContent=fmt(m.effective,0)+" kusů/h při "+fmt(m.utilization,0)+" % využití";
    get("cycle-explanation").textContent=m.effective>=500
      ?"Podle zadaných předpokladů model dosahuje 500 kusů/h. Neřeší ale další stanice, rozjezdy ani poruchy."
      :"Podle zadaných předpokladů model nedosahuje 500 kusů/h. Změň jeden parametr a navrhni zlepšení.";
  }
  Object.values(cycleFields).filter(Boolean).forEach(el=>el.addEventListener("input",renderCycle));
  const cyclePresets={normal:[0.6,0.4,0.7,0.5,0.3,75],slow:[0.6,0.2,0.7,0.5,0.3,75],long:[1.2,0.4,0.7,0.5,0.3,75]};
  document.querySelectorAll("[data-cycle-preset]").forEach(button=>button.addEventListener("click",()=>{
    const preset=cyclePresets[button.dataset.cyclePreset];if(!preset)return;
    ["distance","speed","grip","release","overhead","util"].forEach((name,i)=>cycleFields[name].value=String(preset[i]));
    renderCycle();
  }));
  renderCycle();

  const cncMode=get("cnc-mode"),cncX=get("cnc-x"),cncY=get("cnc-y"),cncHistory=get("cnc-history");
  let cnc={x:0,y:0,total:0,count:0,points:[[0,0]],last:0,message:"Zvol režim a cílové souřadnice nebo posun."};
  function addCncLog(message){
    if(!cncHistory)return;
    const li=document.createElement("li");li.textContent=message;cncHistory.appendChild(li);
    if(cncHistory.children.length>15)cncHistory.removeChild(cncHistory.firstElementChild);
  }
  function renderCnc(){
    if(!get("cnc-position"))return;
    get("cnc-position").textContent="X"+fmt(cnc.x,0)+" Y"+fmt(cnc.y,0)+" mm";
    get("cnc-last-length").textContent=fmt(cnc.last)+" mm";
    get("cnc-total-length").textContent=fmt(cnc.total)+" mm";
    get("cnc-step-count").textContent=String(cnc.count);
    get("cnc-message").textContent=cnc.message;
    const line=get("cnc-path-line"),dot=get("cnc-path-dot");
    const coords=cnc.points.map(p=>(230+3*p[0])+","+(170-3*p[1])).join(" ");
    if(line)line.setAttribute("points",coords);
    if(dot){dot.setAttribute("cx",String(230+3*cnc.x));dot.setAttribute("cy",String(170-3*cnc.y));}
  }
  function cncStep(mode,x,y){
    const m=applyMove(cnc,mode,x,y);
    if(!m)return;
    if(m.accepted){
      cnc={...cnc,x:m.x,y:m.y,last:m.length,total:cnc.total+m.length,count:cnc.count+1,
        points:[...cnc.points,[m.x,m.y]],message:m.reason};
    }else cnc={...cnc,last:0,message:m.reason};
    addCncLog(mode+" G1 X"+x+" Y"+y+" → X"+fmt(cnc.x,0)+" Y"+fmt(cnc.y,0)+
      (m.accepted?" (pohyb "+fmt(m.length)+" mm)":" (odmítnuto)"));
    renderCnc();
  }
  function resetCnc(){
    cnc={x:0,y:0,total:0,count:0,points:[[0,0]],last:0,message:"Výchozí pracovní poloha X0 Y0. Nejde o referování os skutečného stroje."};
    if(cncHistory){cncHistory.textContent="";addCncLog("Start: pracovní X0 Y0.");}
    renderCnc();
  }
  const execute=get("cnc-execute");
  if(execute)execute.addEventListener("click",()=>{
    const x=Number(cncX.value),y=Number(cncY.value);
    if(cncX.value.trim()===""||cncY.value.trim()===""){cnc.message="Vyplň obě souřadnice.";renderCnc();return;}
    cncStep(cncMode.value,x,y);
  });
  const reset=get("cnc-reset");if(reset)reset.addEventListener("click",resetCnc);
  document.querySelectorAll("[data-cnc-preset]").forEach(button=>button.addEventListener("click",()=>{
    resetCnc();
    cncStep("G90",20,0);cncStep("G90",20,15);
    if(button.dataset.cncPreset==="correct"){cncMode.value="G91";cncX.value="-5";cncY.value="10";cncStep("G91",-5,10);}
    else if(button.dataset.cncPreset==="wrong"){cncMode.value="G90";cncX.value="-5";cncY.value="10";cncStep("G90",-5,10);}
  }));
  renderCnc();

  const slipFields={speed:get("slip-speed"),omega:get("slip-omega"),radius:get("slip-radius"),abs:get("slip-abs")};
  function renderSlip(){
    if(!slipFields.speed||!get("slip-result"))return;
    const v={speed:Number(slipFields.speed.value),omega:Number(slipFields.omega.value),
      radius:Number(slipFields.radius.value),absOn:slipFields.abs.checked};
    const m=calculateSlip(v);if(!m)return;
    get("slip-speed-label").textContent=fmt(v.speed,0)+" m/s";
    get("slip-omega-label").textContent=fmt(v.omega,0)+" rad/s";
    get("slip-radius-label").textContent=fmt(v.radius,2)+" m";
    get("slip-wheel-speed").textContent=fmt(m.wheelSpeed)+" m/s";
    get("slip-value").textContent=fmt(m.slip*100,1)+" %";
    get("slip-decision").textContent=m.decision;
    get("slip-result").textContent="Prokluz "+fmt(m.slip*100,1)+" % · "+m.decision;
    get("slip-explanation").textContent=m.outsideBraking
      ?"Obvod kola se pohybuje rychleji než vozidlo. Výukový model brzdného prokluzu se na tento stav nevztahuje."
      :m.risk?(m.absOn
        ?"Nad orientační hranicí 20 % školní model požaduje snížit tlak. Nejde o skutečný algoritmus ABS."
        :"Prokluz je výrazný, ale vypnutý systém ABS nevydá automatickou korekci. Brzdy tím nejsou vypnuté.")
      :"Model nevydá korekci. Hranice 20 % je pouze výukový předpoklad, nikoli obecný práh skutečného ABS.";
  }
  Object.values(slipFields).filter(Boolean).forEach(el=>el.addEventListener("input",renderSlip));
  if(slipFields.abs)slipFields.abs.addEventListener("change",renderSlip);
  const slipPresets={normal:[20,60,0.3,true],risk:[20,20,0.3,true],locked:[20,0,0.3,true],off:[20,20,0.3,false]};
  document.querySelectorAll("[data-slip-preset]").forEach(button=>button.addEventListener("click",()=>{
    const p=slipPresets[button.dataset.slipPreset];if(!p)return;
    slipFields.speed.value=String(p[0]);slipFields.omega.value=String(p[1]);slipFields.radius.value=String(p[2]);slipFields.abs.checked=p[3];
    renderSlip();
  }));
  renderSlip();
})();
