"use strict";
/* MER4-01: simplified classroom simulations. Logic/state and physical power are explicitly separate.
   This software is NOT suitable for safety control or direct connection to machinery. */
(function(){
  const STATES=Object.freeze(["STOP","READY","RUN","FAULT"]);
  const EVENTS=Object.freeze(["sync","start","stop","reset"]);
  const b=x=>x===true||x===1?1:x===false||x===0?0:null;
  function valid(c,keys){return c&&keys.every(k=>b(c[k])!==null);}
  function transition(state,event,inputs){
    if(!STATES.includes(state)||!EVENTS.includes(event)||!valid(inputs,["permit","jam"]))return null;
    const permit=b(inputs.permit),jam=b(inputs.jam);
    // A detected jam is latched. Clearing the signal cannot itself restore running.
    if(jam)return "FAULT";
    if(state==="FAULT")return event==="reset"?(permit?"READY":"STOP"):"FAULT";
    if(event==="stop")return permit?"READY":"STOP";
    if(!permit)return "STOP";
    if(state==="STOP")return event==="start"?"READY":"READY"; // explicit separate START after permission
    if(event==="start"&&state==="READY")return "RUN";
    return state;
  }
  function statusOutputs(state,inputs){
    if(!STATES.includes(state)||!valid(inputs,["permit","jam","part"]))return null;
    const run=state==="RUN",part=b(inputs.part),demand=Number(run);
    return {
      motorCommand:demand,
      partSensor:part,
      pusherRequest:Number(run&&part),
      lampGreen:Number(run),
      lampAmber:Number(state==="READY"||state==="STOP"),
      lampRed:Number(state==="FAULT")
    };
  }
  function chain(c){
    if(!valid(c,["command","permit","supply","motorOk","feedbackOk"]))return null;
    const z=Object.fromEntries(["command","permit","supply","motorOk","feedbackOk"].map(k=>[k,b(c[k])]));
    const command=z.command&z.permit,electricalDrive=command&z.supply,physicalMotion=electricalDrive&z.motorOk;
    const measuredMotion=physicalMotion&z.feedbackOk;
    const discrepancy=Number(command===1&&measuredMotion===0);
    return {command,electricalDrive,physicalMotion,measuredMotion,discrepancy,
      message:discrepancy?"Požadavek je 1, ale zpětné hlášení pohybu je 0. Z pouhého hlášení nerozhodneme, zda je chyba v napájení, pohonu nebo čidle.":command?"Logický požadavek a zjednodušená zpětná vazba se shodují. Skutečné zařízení by vyžadovalo další diagnostiku.":"PLC nevydává provozní požadavek na motor."};
  }
  const FLOW=Object.freeze({
    "sensor-plc":{type:"informace",explain:"Snímač předává řídicí jednotce měřenou informaci, ne výkon pro motor."},
    "plc-driver":{type:"informace",explain:"PLC posílá povel na vstup výkonového rozhraní."},
    "supply-driver":{type:"energie",explain:"Výkonové napájení dodává energii pro pohon."},
    "driver-motor":{type:"energie",explain:"Výstup driveru přenáší řízenou elektrickou energii do motoru."},
    "motor-belt":{type:"energie",explain:"Motor předává mechanickou energii dopravníku."},
    "belt-sensor":{type:"informace",explain:"Snímač zaznamenává skutečný stav pohybu; jde o návrat informace, nikoli energie."}
  });
  const flow=(name)=>Object.hasOwn(FLOW,name)?FLOW[name]:null;
  const RISKS=Object.freeze({
    jam:{label:"Zaseknutý díl",correct:"hazard",detail:"Hrozí kontakt člověka s pohybujícími částmi při odstraňování zaseknutého dílu. Je nutné samostatné posouzení rizik a navržení vhodných ochranných opatření; obyčejný STOP v programu sám o sobě nestačí."},
    power:{label:"Výpadek a návrat napájení",correct:"restart",detail:"Po obnovení energie nelze automaticky předpokládat bezpečný nový start. Je nutné vyřešit chování řídicího systému a vhodná opatření proti neočekávanému rozběhu."},
    feedback:{label:"Motor má povel, snímač nehlásí pohyb",correct:"diagnose",detail:"Povel Y není důkaz pohybu. Diagnostika musí rozlišit stav výstupu, výkonového napájení, motoru a zpětné vazby; jediný příznak chyby ještě neurčí její příčinu."},
    guard:{label:"Otevřený ochranný kryt",correct:"hazard",detail:"Samotný softwarový příznak otevřeného krytu nepředstavuje ověřenou bezpečnostní funkci. Je nutné posoudit nebezpečí, vhodné ochranné prostředky a jejich spolehlivost."}
  });
  function checkRisk(id,choice){
    if(!Object.hasOwn(RISKS,id)||!["hazard","restart","diagnose"].includes(choice))return null;
    const r=RISKS[id];return {correct:choice===r.correct,detail:r.detail,label:r.label};
  }
  window.MER4Lesson01Model={STATES,EVENTS,transition,statusOutputs,chain,flow,checkRisk,FLOW,RISKS};
  if(typeof document==="undefined")return;
  function show(root,attr,value){const el=root.querySelector(attr);if(el)el.textContent=String(value);}
  function toggleLabel(el,label,val){
    if(!el)return;
    el.setAttribute("aria-pressed",String(val===1));
    el.dataset.on=String(val===1);
    el.textContent=label+": "+val;
  }
  const stateNames={STOP:"STOP · Vypnuto",READY:"READY · Připraveno",RUN:"RUN · Provoz",FAULT:"FAULT · Porucha"};
  document.querySelectorAll("[data-state-model]").forEach(panel=>{
    let state="STOP",inputs={permit:0,jam:0,part:0},history=[];
    const log=(event)=>{history.push({event,state,inputs:{...inputs}});if(history.length>6)history.shift();};
    function render(msg){
      const o=statusOutputs(state,inputs);
      show(panel,"[data-state-name]",stateNames[state]);
      show(panel,"[data-state-motor]",o.motorCommand);
      show(panel,"[data-state-pusher]",o.pusherRequest);
      show(panel,"[data-state-part]",o.partSensor);
      for(const k of ["permit","jam","part"])toggleLabel(panel.querySelector('[data-state-input="'+k+'"]'),({permit:"Povolení E",jam:"Porucha J",part:"Díl P"})[k],inputs[k]);
      panel.querySelectorAll("[data-state-lamp]").forEach(el=>{
        const key=el.dataset.stateLamp,val={green:o.lampGreen,amber:o.lampAmber,red:o.lampRed}[key];
        el.dataset.on=String(val===1);el.setAttribute("aria-label",el.dataset.label+(val?" svítí":" nesvítí"));
      });
      show(panel,"[data-state-status]",msg);
      const li=panel.querySelector("[data-state-history]");
      if(li){li.replaceChildren(...history.map(x=>{const el=document.createElement("li");el.textContent=x.event+" → "+x.state+" (E="+x.inputs.permit+", J="+x.inputs.jam+", P="+x.inputs.part+")";return el;}));}
    }
    function apply(event,msg){
      const next=transition(state,event,inputs);state=next;log(event);
      render(msg||"Událost "+event+" → "+stateNames[state]+".");
    }
    panel.querySelectorAll("[data-state-input]").forEach(el=>el.addEventListener("click",()=>{
      const k=el.dataset.stateInput;inputs[k]=1-inputs[k];
      apply("sync",k==="jam"&&inputs.jam?"Detekována porucha: stav FAULT je zajištěn až do odstranění příčiny a RESET.":"Vstup "+k+" změněn, stav je nyní "+stateNames[transition(state,"sync",inputs)]+".");
    }));
    for(const ev of ["start","stop","reset"]){panel.querySelector('[data-state-'+ev+']').addEventListener("click",()=>{
      if(ev==="start"&&state==="STOP"&&inputs.permit){apply("sync","Po povolení je systém připravený. START potvrď znovu.");return;}
      apply(ev);
    });}
    const clear=panel.querySelector("[data-state-clear]");
    if(clear)clear.addEventListener("click",()=>{state="STOP";inputs={permit:0,jam:0,part:0};history=[];render("Výchozí stav: systém bez povolení, motor bez povelu.");});
    render("Nastav provozní povolení E=1. Pak stiskni START a sleduj stav RUN.");
  });
  document.querySelectorAll("[data-chain-model]").forEach(panel=>{
    let c={command:1,permit:1,supply:1,motorOk:1,feedbackOk:1};
    function render(){
      const r=chain(c);
      const labels={command:"Požadavek PLC",permit:"Provozní povolení",supply:"Výkonové napájení",motorOk:"Motor v pořádku",feedbackOk:"Čidlo pohybu v pořádku"};
      for(const k of Object.keys(c))toggleLabel(panel.querySelector('[data-chain-input="'+k+'"]'),labels[k],c[k]);
      for(const k of ["command","electricalDrive","physicalMotion","measuredMotion"]){
        show(panel,'[data-chain-'+k+']',r[k]);
        const el=panel.querySelector('[data-chain-stage="'+k+'"]');if(el)el.dataset.on=String(r[k]===1);
      }
      show(panel,"[data-chain-discrepancy]",r.discrepancy?"NESHODA":"SHODA / NEČINNOST");
      show(panel,"[data-chain-status]",r.message);
    }
    panel.querySelectorAll("[data-chain-input]").forEach(el=>el.addEventListener("click",()=>{
      const k=el.dataset.chainInput;c[k]=1-c[k];render();
    }));
    const reset=panel.querySelector("[data-chain-reset]");
    if(reset)reset.addEventListener("click",()=>{c={command:1,permit:1,supply:1,motorOk:1,feedbackOk:1};render();});
    render();
  });
  document.querySelectorAll("[data-flow-model]").forEach(panel=>{
    const chosen=panel.querySelector("[data-flow-select]"),answer=panel.querySelector("[data-flow-answer]");
    const out=panel.querySelector("[data-flow-result]");
    panel.querySelector("[data-flow-check]").addEventListener("click",()=>{
      const item=flow(chosen.value);if(!item)return;
      out.textContent=(answer.value===item.type?"Správně. ":"Zkus to znovu. ")+item.explain;
    });
  });
  document.querySelectorAll("[data-risk-model]").forEach(panel=>{
    const chosen=panel.querySelector("[data-risk-select]"),answer=panel.querySelector("[data-risk-answer]"),out=panel.querySelector("[data-risk-result]");
    panel.querySelector("[data-risk-check]").addEventListener("click",()=>{
      const a=checkRisk(chosen.value,answer.value);if(!a)return;
      out.textContent=(a.correct?"Správně zařazeno. ":"Toto není hlavní otázka. ")+a.detail;
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const items=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let right=0;
      items.forEach((field,i)=>{
        const selection=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const correct=Boolean(selection&&selection.value===field.dataset.answer);
        if(correct)right++;
        info.hidden=false;info.textContent=(i+1)+". "+(!selection?"Nezodpovězeno. ":correct?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+right+" z "+items.length+".";
    });
    form.addEventListener("reset",()=>{if(score)score.textContent="";items.forEach(f=>{const info=f.querySelector("[data-feedback]");if(info)info.hidden=true;});});
  });
})();
