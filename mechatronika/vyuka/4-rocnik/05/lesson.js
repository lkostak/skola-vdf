"use strict";
/* MER4-05: pedagogické simulace pohonů. Ideální počty kroků a PWM příkazy
  nepředstavují naměřené otáčky, polohu ani bezpečný elektrický návrh.
  Není to program pro ovládání skutečného stroje. */
(function(){
  const numeric=x=>typeof x==="number"&&Number.isFinite(x);
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const fmt=(n,d=3)=>Number(n).toLocaleString("cs-CZ",{maximumFractionDigits:d});
  const MOTORS=Object.freeze({
    dc:{name:"Kartáčový DC motor",drive:"H-můstek (výkonový DC driver)",command:"Směr + výkonové PWM; zpětná vazba je samostatná",
      speed:"PWM může ovlivnit moment a otáčky, ale 60 % PWM neznamená automaticky 60 % otáček.",
      danger:"Směr měň až po požadovaném zastavení; dimenzuj proud při rozběhu/zablokování a ochranu indukční zátěže."},
    stepper:{name:"Krokový motor",drive:"Proudově omezený STEP/DIR driver",command:"DIR + STEP impulzy, povolení driveru a rychlostní profil",
      speed:"Počet impulzů určuje požadovanou změnu úhlu; frekvence impulzů požadovanou rychlost krokování.",
      danger:"Bez správného proudu a rampy může přeskočit krok. Mikrostep není zárukou odpovídající absolutní polohové přesnosti."},
    bldc:{name:"Bezkartáčový DC / BLDC",drive:"Elektronický komutační budič / ESC",command:"Povel momentu/rychlosti a směr podle schopností ESC",
      speed:"ESC realizuje řízenou elektronickou komutaci; pouhé přepólování DC napájení není univerzální reverzace.",
      danger:"Je nutné ověřit specifikaci ESC, způsob snímání polohy rotoru a limity proudů i brzdění."},
    induction:{name:"Třífázový asynchronní motor",drive:"Frekvenční měnič / VFD",command:"Povolení chodu, žádaná frekvence/rychlost, směr a stavové údaje měniče",
      speed:"Měnič vytváří odpovídající trojfázový výstup s nastaveným frekvenčním profilem; skutečné otáčky se liší od synchronních vlivem skluzu.",
      danger:"Motor nepřipojuj přímo na mikrokontrolér. Silovou část i reverzaci musí řešit určený certifikovaný systém a kvalifikovaná osoba."}
  });
  function motor(type){return Object.hasOwn(MOTORS,type)?MOTORS[type]:null;}
  const BRIDGE=Object.freeze({forward:"PVPŘED",reverse:"VZAD",coast:"VOLNÝ DOBĚH",brake:"ELEKTRICKÉ BRZDĚNÍ"});
  function pwmModel(mode,duty,supply=24){
    if(!Object.hasOwn(BRIDGE,mode)||!numeric(duty)||!numeric(supply)||duty<0||duty>100||supply<=0||supply>120)return null;
    const drive=mode==="forward"||mode==="reverse",sign=mode==="forward"?1:mode==="reverse"?-1:0;
    const ideal=drive?Math.round(sign*supply*duty*1000)/1000:0;
    const meaning=mode==="coast"?"Modelový driver odpojuje motor do režimu volného doběhu. Motor se může stále otáčet.":
      mode==="brake"?"Modelový H-můstek přepíná do režimu dynamického elektrického brzdění. Proud a doba zastavení závisejí na skutečném motoru a driveru.":
      "Příkaz PWM: motor je v modelu napájen po "+fmt(duty,1)+" % periody. Zobrazené napětí je jen idealizovaný průměr přikázaných pulzů, nikoli naměřené napětí na motoru či jeho otáčky.";
    return {mode,duty,supply,sign,idealAverageCommandV:ideal,drive,
      phase:mode==="forward"?"+U → motor → 0 V":mode==="reverse"?"0 V ← motor ← +U":mode==="coast"?"Výstupy modelového driveru vypnuté":"Driver zapojí modelové dynamické brzdění",
      meaning,requiresInterlock:mode==="reverse"||mode==="forward"};
  }
  function stepperPlan(angle,stepsPerRev,microsteps,pulsesPerSecond){
    if(![90,180,360,720].includes(stepsPerRev)||![1,2,4,8,16,32].includes(microsteps)||
       !numeric(angle)||!numeric(pulsesPerSecond)||angle<-720||angle>720||pulsesPerSecond<=0||pulsesPerSecond>100000)return null;
    const pulsesPerRev=stepsPerRev*microsteps,pulses=angle/360*pulsesPerRev;
    const exact=Math.abs(pulses-Math.round(pulses))<1e-8;
    const commanded=exact?Math.round(pulses):Math.round(pulses);
    const achievedAngle=commanded/pulsesPerRev*360;
    const rpm=pulsesPerSecond/pulsesPerRev*60;
    const idealSeconds=Math.abs(commanded)/pulsesPerSecond;
    return {angle,stepsPerRev,microsteps,pulsesPerSecond,pulsesPerRev,rawPulses:pulses,
      commandedPulses:commanded,achievedCommandAngle:Math.round(achievedAngle*10000)/10000,
      idealRpm:Math.round(rpm*10000)/10000,idealDurationS:Math.round(idealSeconds*10000)/10000,
      exact,info:exact?"Počet impulzů pro tento požadavek je celé číslo. Výsledek stále předpokládá, že motor neztratí žádný krok.":
         "Požadovaný úhel neodpovídá celému počtu impulzů; model zaokrouhluje na nejbližší dosažitelný povel."};
  }
  function initialState(){return {mode:"STOP",direction:0,feedbackMoving:false,faultActive:false,faultLatched:false,last:"Připraveno. Chod lze vyžádat pouze z potvrzeného STOP."};}
  const ACTIONS=Object.freeze(["START_F","START_R","STOP","MOVE","ZERO","FAULT","CLEAR","RESET"]);
  function transition(s,event){
    if(!s||!["STOP","CHOD_VPRED","CHOD_VZAD","DOBEH","PORUCHA"].includes(s.mode)||
       ![0,1,-1].includes(s.direction)||typeof s.feedbackMoving!=="boolean"||
       typeof s.faultActive!=="boolean"||typeof s.faultLatched!=="boolean"||
       !ACTIONS.includes(event))return null;
    const x={...s},reject=msg=>({...x,last:msg});
    if(event==="FAULT")return {...x,mode:"PORUCHA",direction:0,faultLatched:true,faultActive:true,
      last:"PORUCHA: výstupní povel je vypnut. Nezaručuje to bezpečné odpojení energie ani okamžité zastavení motoru."};
    if(event==="CLEAR")return {...x,faultActive:false,
      last:x.faultLatched?"Příčina hlášení odstraněna; PORUCHA zůstává uzamčena do potvrzení nulového pohybu a RESET.":"Není aktivní zaznamenaná porucha."};
    if(event==="ZERO"){
      if(x.mode==="DOBEH")return {...x,mode:"STOP",direction:0,feedbackMoving:false,last:"Otáčky potvrzeny na nule. STOP; nový směr vyžaduje samostatný povel START."};
      if(x.mode==="PORUCHA")return {...x,feedbackMoving:false,last:"V poruše je potvrzena nulová rychlost. Stále je potřeba odstranit příčinu a zvlášť potvrdit RESET."};
      if(x.mode==="STOP")return {...x,feedbackMoving:false,last:"Potvrzena nula. STOP."};
      return reject("Při aktivním příkazu CHOD nelze v tomto modelu použít ZERO k předstírání zastavení. Nejprve STOP.");
    }
    if(event==="MOVE"){
      if(x.mode==="CHOD_VPRED"||x.mode==="CHOD_VZAD")return {...x,feedbackMoving:true,last:"Pohyb potvrzen zpětnou vazbou. Signalizace CHOD nyní označuje potvrzenou aktivitu."};
      if(x.mode==="DOBEH"||x.mode==="PORUCHA")return {...x,feedbackMoving:true,last:"Hřídel se stále pohybuje, i když je provozní příkaz vypnut."};
      return reject("Ve stavu STOP se neočekává potvrzení běhu. Nejprve povel START.");
    }
    if(event==="STOP"){
      if(x.mode==="CHOD_VPRED"||x.mode==="CHOD_VZAD")return {...x,mode:"DOBEH",direction:0,
        last:"Provozní výstup OFF. Čekáme na potvrzení nulových otáček, reverzace je zablokována."};
      if(x.mode==="PORUCHA")return reject("Porucha je uzamčena: běžný STOP není bezpečnostní reset.");
      return reject(x.mode==="DOBEH"?"Motor dobíhá, dokud není potvrzena nula.":"STOP: žádný běh není přikázán.");
    }
    if(event==="RESET"){
      if(x.mode!=="PORUCHA")return reject("RESET je v tomto modelu určen pouze pro uzamčenou PORUCHU.");
      if(x.faultActive)return reject("RESET zakázán: příčina poruchy je stále aktivní.");
      if(x.feedbackMoving)return reject("RESET zakázán: hřídel se stále pohybuje; nutné ověřit nulu.");
      return {...x,mode:"STOP",faultLatched:false,direction:0,last:"RESET přijat; STOP. Žádný automatický restart: nový START musí přijít zvlášť."};
    }
    if(event==="START_F"||event==="START_R"){
      if(x.mode!=="STOP"||x.faultLatched||x.faultActive||x.feedbackMoving)
        return reject("START zamítnut. Musí být potvrzený STOP, nulové otáčky a žádná uzamčená porucha.");
      const forward=event==="START_F";
      return {...x,mode:forward?"CHOD_VPRED":"CHOD_VZAD",direction:forward?1:-1,feedbackMoving:false,
        last:"Vydán povel "+(forward?"VPŘED":"VZAD")+". Signalizace CHOD čeká na zpětnou vazbu skutečného pohybu."};
    }
    return reject("Neznámý povel.");
  }
  function indicators(s){
    if(!s||!["STOP","CHOD_VPRED","CHOD_VZAD","DOBEH","PORUCHA"].includes(s.mode))return null;
    const commanded=s.mode==="CHOD_VPRED"||s.mode==="CHOD_VZAD";
    return {STOP:s.mode==="STOP"&&!s.feedbackMoving,CHOD:commanded&&s.feedbackMoving,
      PORUCHA:s.faultLatched||s.mode==="PORUCHA",DOBEH:s.mode==="DOBEH",
      command:commanded?(s.direction===1?"VPŘED":"VZAD"):"OFF",
      info:commanded&&!s.feedbackMoving?"Povel CHOD existuje, ale pohyb zatím není potvrzen.":s.last};
  }
  window.MER4Lesson05Model={MOTORS,BRIDGE,ACTIONS,motor,pwmModel,stepperPlan,initialState,transition,indicators};
  if(typeof document==="undefined")return;
  const $=(p,s)=>p.querySelector(s),txt=(p,s,v)=>{const a=$(p,s);if(a)a.textContent=String(v);};
  document.querySelectorAll("[data-motors-model]").forEach(panel=>{
    const choose=$(panel,"[data-motor-type]");
    function show(){
      const r=motor(choose.value);
      txt(panel,"[data-motor-drive]",r.drive);txt(panel,"[data-motor-command]",r.command);
      txt(panel,"[data-motor-speed]",r.speed);txt(panel,"[data-motor-danger]",r.danger);
    }
    choose.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-pwm-model]").forEach(panel=>{
    const dir=$(panel,"[data-pwm-mode]"),duty=$(panel,"[data-pwm-duty]");
    function show(){
      const r=pwmModel(dir.value,Number(duty.value));
      txt(panel,"[data-pwm-duty-label]",fmt(r.duty,0)+" %");
      txt(panel,"[data-pwm-command]",(r.idealAverageCommandV>0?"+":"")+fmt(r.idealAverageCommandV,2)+" V");
      txt(panel,"[data-pwm-state]",BRIDGE[r.mode]);txt(panel,"[data-pwm-path]",r.phase);
      txt(panel,"[data-pwm-message]",r.meaning);
      const bar=$(panel,"[data-pwm-bar]");if(bar)bar.style.width=r.duty+"%";
    }
    dir.addEventListener("change",show);duty.addEventListener("input",show);show();
  });
  document.querySelectorAll("[data-stepper-model]").forEach(panel=>{
    const angle=$(panel,"[data-stepper-angle]"),steps=$(panel,"[data-stepper-steps]"),
      micro=$(panel,"[data-stepper-micro]"),rate=$(panel,"[data-stepper-rate]");
    function show(){
      const r=stepperPlan(Number(angle.value),Number(steps.value),Number(micro.value),Number(rate.value));
      txt(panel,"[data-stepper-ppr]",fmt(r.pulsesPerRev,0)+" impulzů/ot.");
      txt(panel,"[data-stepper-pulses]",fmt(r.commandedPulses,0)+" impulzů");
      txt(panel,"[data-stepper-rpm]",fmt(r.idealRpm,3)+" ot/min");
      txt(panel,"[data-stepper-time]",fmt(r.idealDurationS,3)+" s (bez rampy)");
      txt(panel,"[data-stepper-note]",r.info+" Skutečný pohyb dále závisí na zatížení, momentu, proudu driveru a rampě zrychlení.");
    }
    for(const a of [angle,steps,micro,rate])a.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-fsm-model]").forEach(panel=>{
    let s=initialState();
    function show(){
      const i=indicators(s);
      txt(panel,"[data-fsm-state]",s.mode.replace("_"," "));
      txt(panel,"[data-fsm-command]",i.command);txt(panel,"[data-fsm-feedback]",s.feedbackMoving?"POTVRZENÝ POHYB":"POHYB NEPOTVRZEN / NULA");
      txt(panel,"[data-fsm-message]",s.last);txt(panel,"[data-fsm-run]",i.CHOD?"CHOD · SVÍTÍ":"CHOD · NESVÍTÍ");
      txt(panel,"[data-fsm-stop]",i.STOP?"STOP · SVÍTÍ":"STOP · NESVÍTÍ");
      txt(panel,"[data-fsm-fault]",i.PORUCHA?"PORUCHA · SVÍTÍ":"PORUCHA · NESVÍTÍ");
      txt(panel,"[data-fsm-coast]",i.DOBEH?"DOBĚH · ČEKÁ NA NULU":"DOBĚH · NEAKTIVNÍ");
    }
    panel.querySelectorAll("[data-fsm-event]").forEach(btn=>btn.addEventListener("click",()=>{s=transition(s,btn.dataset.fsmEvent);show();}));
    show();
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const qs=[...form.querySelectorAll("[data-answer]")],res=$(form,"[data-score]");
    form.addEventListener("submit",e=>{e.preventDefault();let good=0;
      qs.forEach((f,i)=>{const picked=$(f,"input:checked"),info=$(f,"[data-feedback]");if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(picked&&picked.value===f.dataset.answer);if(ok)good++;
        info.hidden=false;info.textContent=(i+1)+". "+(!picked?"Nezodpovězeno. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });if(res)res.textContent="Výsledek: "+good+" z "+qs.length+".";});
    form.addEventListener("reset",()=>{if(res)res.textContent="";qs.forEach(f=>{const el=$(f,"[data-feedback]");if(el)el.hidden=true;});});
  });
})();
