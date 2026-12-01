"use strict";
/* Téma 01 · Pokročilá laboratoř. Deterministické didaktické modely, nikoli bezpečnostní řízení. */
(function(){
  function evaluateTiming({distance,speed,actuatorDelay,material="metal",sensorWorking=true,detectDelay=0.05,plcDelay=0.02}){
    if([distance,speed,actuatorDelay,detectDelay,plcDelay].some(x=>!Number.isFinite(x))||
       distance<=0||speed<=0||actuatorDelay<0||detectDelay<0||plcDelay<0||
       !["metal","other"].includes(material)||typeof sensorWorking!=="boolean")return null;
    const travel=distance/speed,reaction=detectDelay+plcDelay+actuatorDelay;
    const margin=travel-reaction,hasTime=margin>=-1e-12;
    const detected=material==="metal"&&sensorWorking;
    const canDivert=detected&&hasTime;
    const destination=canDivert?"KOV":"OSTATNÍ";
    return {travel,reaction,margin,hasTime,detected,canDivert,destination,
      correct:(material==="metal")===canDivert,sensorWorking,material};
  }
  const INITIAL={state:"ZAVŘENO",obstacle:false};
  const knownEvents=["OPEN_REQUEST","OPEN_LIMIT","CLOSE_REQUEST","CLOSE_LIMIT","OBSTACLE_ON","OBSTACLE_OFF","FAULT","SERVICE_RESET"];
  function transition(current,event){
    if(!current||!["ZAVŘENO","OTEVÍRÁ","OTEVŘENO","ZAVÍRÁ","PORUCHA"].includes(current.state)||
      typeof current.obstacle!=="boolean"||!knownEvents.includes(event))return null;
    const next={state:current.state,obstacle:current.obstacle,accepted:false,reason:"Povel nemá v tomto stavu povolený přechod."};
    if(event==="OBSTACLE_ON"){
      next.obstacle=true;next.accepted=true;
      if(current.state==="ZAVÍRÁ"){next.state="OTEVÍRÁ";next.reason="Překážka během zavírání: model požaduje přerušení zavírání a otevření.";}
      else next.reason="Překážka zaznamenána; zavření bude blokováno.";
      return next;
    }
    if(event==="OBSTACLE_OFF"){next.obstacle=false;next.accepted=true;next.reason="Překážka odstraněna; další přechody závisí na stavu.";return next;}
    if(event==="FAULT"){next.state="PORUCHA";next.accepted=true;next.reason="Zjištěna porucha. Běžné pohybové povely jsou blokovány.";return next;}
    if(event==="SERVICE_RESET"){
      if(current.state==="PORUCHA"&&!current.obstacle){
        next.state="ZAVŘENO";next.accepted=true;
        next.reason="Model předpokládá, že servis ověřil odstranění poruchy, volný prostor a skutečnou zavřenou polohu. Není to automatický reset.";
      }else next.reason="Servisní potvrzení je možné pouze z PORUCHY a při volném prostoru; vyžaduje fyzické ověření.";
      return next;
    }
    if(current.state==="PORUCHA"){next.reason="Běžné povely jsou během poruchy blokovány.";return next;}
    if(event==="OPEN_REQUEST"&&(current.state==="ZAVŘENO"||current.state==="ZAVÍRÁ")){
      next.state="OTEVÍRÁ";next.accepted=true;next.reason="Povolen požadavek otevření.";return next;
    }
    if(event==="OPEN_LIMIT"&&current.state==="OTEVÍRÁ"){
      next.state="OTEVŘENO";next.accepted=true;next.reason="Potvrzena horní poloha.";return next;
    }
    if(event==="CLOSE_REQUEST"&&current.state==="OTEVŘENO"){
      if(current.obstacle){next.reason="Překážka je přítomna: zavření se nepovolí.";}
      else{next.state="ZAVÍRÁ";next.accepted=true;next.reason="Prostor je v modelu volný, povoleno zavírání.";}
      return next;
    }
    if(event==="CLOSE_LIMIT"&&current.state==="ZAVÍRÁ"&&!current.obstacle){
      next.state="ZAVŘENO";next.accepted=true;next.reason="Potvrzena dolní poloha.";return next;
    }
    return next;
  }
  window.MER3Lesson01AdvancedModel={evaluateTiming,transition,INITIAL};
  const get=id=>document.getElementById(id);
  const fields={distance:get("timing-distance"),speed:get("timing-speed"),actuator:get("timing-actuator"),
    material:get("timing-material"),sensor:get("timing-sensor-working")};
  const num=(n,d=2)=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  function renderTiming(){
    if(!fields.distance||!get("timing-result"))return;
    const distance=Number(fields.distance.value),speed=Number(fields.speed.value),actuatorDelay=Number(fields.actuator.value);
    const model=evaluateTiming({distance,speed,actuatorDelay,material:fields.material.value,sensorWorking:fields.sensor.checked});
    if(!model)return;
    get("timing-distance-label").textContent=num(distance,1)+" m";
    get("timing-speed-label").textContent=num(speed,1)+" m/s";
    get("timing-actuator-label").textContent=num(actuatorDelay,2)+" s";
    get("timing-travel").textContent=num(model.travel)+" s";
    get("timing-reaction").textContent=num(model.reaction)+" s";
    get("timing-margin").textContent=(model.margin>=0?"+":"")+num(model.margin,3)+" s";
    get("timing-destination").textContent=model.destination;
    get("timing-result").textContent=model.correct?"Výsledek modelu: správný zásobník":"Výsledek modelu: chybný zásobník";
    get("timing-explanation").textContent=!model.sensorWorking
      ?"Snímač nepracuje. Kov se nerozpozná; nekov může projít správně i při skryté poruše."
      :model.material==="other"
        ?"Nekovový díl nevyžaduje vyřazovací pohyb. Záporná časová rezerva by však ohrozila třídění kovu."
        :!model.hasTime
          ?"Kov byl rozpoznán, ale součet zpoždění přesahuje dobu průjezdu. Vyřazovač by reagoval pozdě."
          :"Kov byl rozpoznán a v modelu je dost času. Skutečné řízení musí ještě správně načasovat zásah.";
  }
  Object.values(fields).filter(Boolean).forEach(field=>field.addEventListener("input",renderTiming));
  if(fields.sensor)fields.sensor.addEventListener("change",renderTiming);
  const presets={
    normal:[0.8,0.4,0.25,"metal",true],
    fast:[0.8,3,0.25,"metal",true],
    slow:[0.2,0.8,0.8,"metal",true],
    fault:[0.8,0.4,0.25,"metal",false]
  };
  document.querySelectorAll("[data-timing-preset]").forEach(button=>button.addEventListener("click",()=>{
    const p=presets[button.dataset.timingPreset];if(!p)return;
    fields.distance.value=String(p[0]);fields.speed.value=String(p[1]);fields.actuator.value=String(p[2]);
    fields.material.value=p[3];fields.sensor.checked=p[4];renderTiming();
  }));
  renderTiming();

  let barrier={...INITIAL};
  const history=get("barrier-history");
  const eventLabels={
    OPEN_REQUEST:"Požadavek otevřít",OPEN_LIMIT:"Horní poloha",CLOSE_REQUEST:"Požadavek zavřít",
    CLOSE_LIMIT:"Dolní poloha",OBSTACLE_ON:"Překážka zjištěna",OBSTACLE_OFF:"Překážka odstraněna",
    FAULT:"Porucha",SERVICE_RESET:"Servisní potvrzení"
  };
  function renderBarrier(reason="Čeká na požadavek otevřít.",accepted=true){
    if(!get("barrier-state"))return;
    get("barrier-state").textContent=barrier.state;
    get("barrier-obstacle").textContent=barrier.obstacle?"ANO":"NE";
    get("barrier-accepted").textContent=accepted?"Přechod přijat":"Přechod odmítnut";
    get("barrier-why").textContent=reason;
  }
  document.querySelectorAll("[data-barrier-event]").forEach(button=>button.addEventListener("click",()=>{
    const event=button.dataset.barrierEvent;
    const result=transition(barrier,event);
    if(!result)return;
    barrier={state:result.state,obstacle:result.obstacle};
    renderBarrier(result.reason,result.accepted);
    if(history){
      const li=document.createElement("li");
      li.textContent=eventLabels[event]+": "+barrier.state+" ("+(result.accepted?"přijato":"odmítnuto")+"). "+result.reason;
      history.appendChild(li);
      if(history.children.length>15)history.removeChild(history.firstElementChild);
    }
  }));
  const reset=get("barrier-reset-model");
  if(reset)reset.addEventListener("click",()=>{
    barrier={...INITIAL};
    if(history)history.textContent="";
    if(history){const li=document.createElement("li");li.textContent="Start: ZAVŘENO, prostor volný.";history.appendChild(li);}
    renderBarrier("Model vrácen do výchozího stavu.",true);
  });
  renderBarrier();
})();
