"use strict";
/* MER4-04: výukové logické a aritmetické modely 24V DC cívky.
  Nejde o zapojovací dokumentaci, výběr konkrétních součástek ani ochrannou funkci. */
(function(){
  const validNumber=x=>typeof x==="number"&&Number.isFinite(x);
  const fixed=(x,d=5)=>Number(x.toFixed(d));
  const MODES=Object.freeze({
    direct:{name:"Přímo z malého výstupu CPU",family:"bez výkonového rozhraní"},
    relay:{name:"Relé s výkonovým kontaktem",family:"kontaktní"},
    mosfet:{name:"MOSFET s vhodným budicím obvodem",family:"bezkontaktní"},
    ssrac:{name:"SSR pro spínání AC (triak)",family:"bezkontaktní"},
    ssrdc:{name:"SSR určené pro DC",family:"bezkontaktní"}
  });
  const PROJECT=Object.freeze({supplyV:24,powerW:8,coilA:1/3,logicOutputLimitA:0.1,relayControlA:0.06});
  function coilValues(volts,watts,rds=0.1){
    if(!validNumber(volts)||!validNumber(watts)||!validNumber(rds)||volts<=0||watts<=0||rds<0||rds>10)return null;
    const current=watts/volts,resistance=volts*volts/watts,loss=current*current*rds;
    return {volts,watts,current:fixed(current,6),equivResistance:fixed(resistance,5),
      mosfetConductionLoss:fixed(loss,6),directCpuOverload:current>PROJECT.logicOutputLimitA};
  }
  function interfaceChoice(mode,load=PROJECT){
    if(!Object.hasOwn(MODES,mode)||!load||!validNumber(load.supplyV)||!validNumber(load.coilA)
       ||!validNumber(load.logicOutputLimitA)||load.coilA<0||load.logicOutputLimitA<0)return null;
    const src=MODES[mode];
    if(mode==="direct")return {mode,family:src.family,conditionallySuitable:load.coilA<=load.logicOutputLimitA,
      input:"Logický / malý řídicí výstup",power:"Bez samostatného výkonového stupně",
      explanation:load.coilA>load.logicOutputLimitA?"Modelový proud cívky překračuje přípustných 0,1 A tohoto konkrétního malého CPU výstupu. Přímé připojení není přípustné.":"Proud je v hypotetickém limitu, ale i tak musí být ověřena indukční zátěž a přechodové děje."};
    if(mode==="relay")return {mode,family:src.family,conditionallySuitable:true,
      input:"Oddělený ovladač cívky relé (model 60 mA)",power:"Samostatný výkonový kontakt pro 24V DC indukční zátěž",
      explanation:"Koncepčně možné, ale kontakt musí mít povolené DC indukční zatížení a cívka relé vlastní vhodný budič a potlačení napěťové špičky. Výkonové kontakty nejsou automaticky bezpečně izolovány od CPU jen tím, že existuje relé."};
    if(mode==="mosfet")return {mode,family:src.family,conditionallySuitable:true,
      input:"Řídicí vstup vhodného gate driveru",power:"MOSFET (DC), výkonová cesta od 24 V přes cívku",
      explanation:"Koncepčně vhodný DC spínač. Je nutné ověřit VDS, ID, RDS(on) při skutečném VGS, gate drive, tepelné ztráty, ochranu proti napěťové špičce a společnou referenci či navržené oddělení."};
    if(mode==="ssrac")return {mode,family:src.family,conditionallySuitable:false,
      input:"Řídicí vstup SSR",power:"Triakové SSR určené pro AC",
      explanation:"Triakové AC SSR není vhodné pro tuto 24V DC cívku: proud po sepnutí neprochází střídavou nulou pro obvyklé vypnutí. Katalogové označení SSR nezaručuje kompatibilitu AC/DC."};
    return {mode,family:src.family,conditionallySuitable:true,
      input:"Řídicí vstup SSR",power:"DC SSR s povoleným typem zátěže",
      explanation:"Koncepčně možné při správné DC specifikaci. Ověř indukční DC zatížení, minimální zátěž, unikající proud ve stavu OFF, úbytek napětí, tepelné ztráty, jištění a chování při poruše."};
  }
  const SUPPRESS=Object.freeze({
    none:{label:"Bez potlačení",dc:true,ac:true,stress:"VYSOKÉ RIZIKO NAPĚŤOVÉ ŠPIČKY",release:"Bez řízeného omezení",explain:"Indukčnost se snaží udržet proud; po přerušení může vzniknout vysoké napětí, oblouk nebo poškození spínače. Konkrétní průběh závisí na obvodu."},
    diode:{label:"Volnoběžná dioda přes DC cívku",dc:true,ac:false,stress:"NÍZKÉ NAPĚŤOVÉ NAMÁHÁNÍ",release:"Obvykle pomalejší odpadnutí",explain:"Při vypnutí DC cívky pokračuje proud diodou. Katoda (proužek) patří k +24 V, anoda ke spínanému konci cívky. U vhodně dimenzované diody se energie rozptyluje postupně, takže cívka může odpadnout pomaleji."},
    tvs:{label:"Správně dimenzovaná TVS / Zenerova svorka",dc:true,ac:true,stress:"OMEZENÉ NA NAVRŽENÝ CLAMP",release:"Může umožnit rychlejší odpadnutí",explain:"Vyšší řízené svorkové napětí může umožnit rychlejší pokles proudu, ale znamená vyšší napěťový nárok na spínač. Pro AC musí být vybrán odpovídající obousměrný prvek a ověřeny parametry."},
    rc:{label:"Vhodný RC člen",dc:true,ac:true,stress:"ZÁVISÍ NA NÁVRHU RC",release:"Závisí na parametrech a zapojení",explain:"RC člen může omezit přechodové děje a rušení, ale proud při vypnutí, tepelná zátěž a vhodnost AC/DC se musejí ověřit pro konkrétní výrobní aplikaci. Není univerzální hodnotou."}
  });
  function suppression(kind,source="dc"){
    if(!Object.hasOwn(SUPPRESS,kind)||!["dc","ac"].includes(source))return null;
    const s=SUPPRESS[kind],ok=source==="dc"?s.dc:s.ac;
    return {kind,source,valid:ok,stress:ok?s.stress:"NEVHODNÉ PRO ZVOLENÉ NAPÁJENÍ",
      release:ok?s.release:"Nelze použít jako běžnou ochranu",
      explain:ok?s.explain:"Jednoduchou jednosměrnou volnoběžnou diodu nelze položit paralelně přes střídavou cívku: při opačné půlvlně by zkratovala část obvodu. Pro AC se použije jiný vhodný ochranný prvek."};
  }
  const FAULTS=Object.freeze({
    none:"Bez závady",noSupply:"Chybí napájení výkonové cesty",driverOpen:"Výkonový spínač nespíná",
    coilBroken:"Přerušená cívka",feedbackBroken:"Nefunguje snímač potvrzení",
    stuckOn:"Výkonový spínač trvale vede"
  });
  function diagnostic(command,fault){
    if(![0,1].includes(command)||!Object.hasOwn(FAULTS,fault))return null;
    const supply=fault!=="noSupply",driver=fault!=="driverOpen",coil=fault!=="coilBroken",
      feedbackOk=fault!=="feedbackBroken",stuck=fault==="stuckOn";
    const conduction=(command===1&&driver)||stuck;
    const energized=conduction&&supply&&coil,feedback=energized&&feedbackOk;
    return {command,supply:Number(supply),driverConduction:Number(conduction),coilContinuity:Number(coil),
      coilEnergized:Number(energized),feedback:Number(feedback),
      discrepancy:command!==Number(feedback),
      unwantedEnergization:command===0&&energized,
      why:stuck&&command===0?"VYDAT POVEL OFF NESTAČÍ: spínač zůstal vodivý, cívka může být pod napětím. Vyžaduje se nezávislé bezpečné odpojení energie a skutečný bezpečnostní návrh.":
      fault==="noSupply"?"PLC vydalo povel, ale chybí napájení výkonové větve. Povel není důkaz proudu cívkou.":
      fault==="driverOpen"?"Řídicí povel existuje, ale výkonový stupeň nevede. Změř pouze vhodným bezpečným diagnostickým postupem.":
      fault==="coilBroken"?"Výkonový stupeň vede, ale cívka má přerušenou proudovou cestu.":
      fault==="feedbackBroken"?"Cívka je v modelu napájena, ale potvrzovací čidlo nehlásí. V reálném stroji to také nemusí znamenat mechanický pohyb.":
      "V modelu je elektrický stav konzistentní. Ani proud cívkou nedokazuje skutečný pohyb ventilu."};
  }
  window.MER4Lesson04Model={MODES,PROJECT,SUPPRESS,FAULTS,coilValues,interfaceChoice,suppression,diagnostic};
  if(typeof document==="undefined")return;
  const $=(p,s)=>p.querySelector(s),txt=(p,s,v)=>{const a=$(p,s);if(a)a.textContent=String(v);};
  const fmt=(n,d=3)=>Number(n).toLocaleString("cs-CZ",{maximumFractionDigits:d});
  document.querySelectorAll("[data-interface-model]").forEach(panel=>{
    const choose=$(panel,"[data-switch-kind]");
    function show(){
      const r=interfaceChoice(choose.value);
      txt(panel,"[data-switch-type]",r.family);txt(panel,"[data-switch-control]",r.input);
      txt(panel,"[data-switch-power]",r.power);txt(panel,"[data-switch-status]",r.conditionallySuitable?"PODMÍNĚNĚ VHODNÁ KONCEPCE":"NEVHODNÉ PRO ZADANOU CÍVKU");
      txt(panel,"[data-switch-reason]",r.explanation);
    }
    choose.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-calc-model]").forEach(panel=>{
    const v=$(panel,"[data-calc-volts]"),w=$(panel,"[data-calc-watts]"),r=$(panel,"[data-calc-rds]");
    function show(){
      const a=coilValues(Number(v.value),Number(w.value),Number(r.value));
      txt(panel,"[data-calc-current]",fmt(a.current,4)+" A");
      txt(panel,"[data-calc-ohm]",fmt(a.equivResistance,2)+" Ω");
      txt(panel,"[data-calc-loss]",fmt(a.mosfetConductionLoss,5)+" W");
      txt(panel,"[data-calc-direct]",a.directCpuOverload?"PŘEKROČENÍ hypotetického limitu CPU 0,1 A":"Proud pod hypotetickým limitem CPU 0,1 A");
      txt(panel,"[data-calc-note]","Počítáme ustálený jmenovitý proud I=P/U, ideální ekvivalentní odpor R=U²/P a pouze vodivé ztráty MOSFETu I²·RDS(on). Neřešíme rozběh, skutečný VGS, ztráty při spínání, indukční špičky ani tepelné odpory.");
    }
    for(const a of [v,w,r])a.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-suppress-model]").forEach(panel=>{
    const kind=$(panel,"[data-protect-kind]"),source=$(panel,"[data-protect-source]");
    function show(){
      const a=suppression(kind.value,source.value);
      txt(panel,"[data-protect-status]",a.valid?"PRO TENTO DRUH NAPÁJENÍ POUŽITELNÝ PRINCIP":"NEVHODNÉ ZAPOJENÍ");
      txt(panel,"[data-protect-stress]",a.stress);txt(panel,"[data-protect-release]",a.release);
      txt(panel,"[data-protect-explain]",a.explain);
    }
    kind.addEventListener("change",show);source.addEventListener("change",show);show();
  });
  document.querySelectorAll("[data-diagnostic-model]").forEach(panel=>{
    const command=$(panel,"[data-diag-command]"),fault=$(panel,"[data-diag-fault]");
    function show(){
      const a=diagnostic(Number(command.value),fault.value);
      txt(panel,"[data-diag-command-out]",a.command);
      txt(panel,"[data-diag-power-out]",a.supply);
      txt(panel,"[data-diag-driver-out]",a.driverConduction);
      txt(panel,"[data-diag-coil-out]",a.coilEnergized);
      txt(panel,"[data-diag-feedback-out]",a.feedback);
      txt(panel,"[data-diag-alert]",a.unwantedEnergization?"NEBEZPEČNÁ NESHODA: cívka je napájená bez povelu OFF.":a.discrepancy?"NESHODA povelu a potvrzení":"Povel a potvrzení jsou v tomto zjednodušeném modelu ve shodě");
      txt(panel,"[data-diag-explain]",a.why);
    }
    command.addEventListener("change",show);fault.addEventListener("change",show);show();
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
