"use strict";
/* Téma 11 · Modely jsou didaktické. Pseudoinstrukce nejsou skutečná ISA,
   výstupy nejsou elektrické řízení ani bezpečnostní funkce. */
(function(){
  const bit=x=>x===0||x===false?0:x===1||x===true?1:null;
  const hasBits=(...xs)=>xs.every(x=>bit(x)!==null);
  const platformData={
    uno:{id:"uno",name:"Arduino Uno Rev3",kind:"Deska s mikrořadičem",chip:"ATmega328P · 8bit AVR",speed:"16 MHz",
      ram:2048,ramLabel:"2 KB SRAM",flash:"32 KB Flash v ATmega328P (část bootloader)",
      io:"14 digitálních I/O, 6 analogových vstupů; 6 PWM-capable digitálních výstupů",
      logic:"5 V logika",system:"Bez běžného plnohodnotného OS",
      why:"Dobrá pro jednoduchý školní regulátor a výuku 8bitových mikrokontrolérů. Omezená SRAM a 5V logika.",
      link:"https://store.arduino.cc/products/arduino-uno-rev3"},
    pico:{id:"pico",name:"Raspberry Pi Pico (RP2040)",kind:"Deska s mikrořadičem",chip:"RP2040 · 2× Arm Cortex-M0+",speed:"Až 133 MHz",
      ram:270336,ramLabel:"264 KB SRAM na čipu",flash:"2 MB externí Flash na desce Pico (není uvnitř čipu RP2040)",
      io:"26 vyvedených multifunkčních 3,3V GPIO; ADC, PWM a PIO",
      logic:"3,3 V GPIO (nikoli 5V tolerantní)",system:"Bez běžného plnohodnotného OS",
      why:"Vhodná pro větší počet dat a pokročilé časování/PIO; vyžaduje správné 3,3V přizpůsobení vstupů.",
      link:"https://www.raspberrypi.com/documentation/microcontrollers/pico-series.html"},
    pi:{id:"pi",name:"Raspberry Pi 4 Model B",kind:"Jednodeskový mikropočítač (SBC)",chip:"Aplikační procesorový SoC (Arm)",speed:"Neřešíme zde přesné taktování",
      ram:null,ramLabel:"RAM závisí na variantě desky",flash:"Typicky systém na microSD / externím úložišti",
      io:"GPIO pro obecné digitální signály; síť, USB, grafické a systémové periferie",
      logic:"3,3 V GPIO (nepřipojovat přímo 5 V)",system:"Běžně běží Linux",
      why:"Vhodná pro obrazové zpracování, síťové a uživatelské aplikace. Linux není náhradou deterministického mikrokontroléru pro přesné řízení.",
      link:"https://www.raspberrypi.com/products/raspberry-pi-4-model-b/"}
  };
  function getPlatform(id){if(!Object.hasOwn(platformData,id))return null;return {...platformData[id]};}
  function choosePlatform(caseId){
    const choices={
      light:{id:"uno",reason:"Jednoduchý školní regulátor s 5V senzory: Uno Rev3 je srozumitelný kandidát, pokud rozpočet paměti vyhoví."},
      capture:{id:"pico",reason:"Pro rozsáhlejší buffery a programovatelné periferní časování se hodí RP2040/Pico. Přizpůsob 5V signály na 3,3 V."},
      vision:{id:"pi",reason:"Pro zpracování obrazu a systémové služby zvol SBC s operačním systémem; časově kritické fyzické řízení může potřebovat samostatný MCU."}
    };
    return Object.hasOwn(choices,caseId)?{...choices[caseId]}:null;
  }
  const opcodes=["READ","TEST","WRITE","JUMP"];
  function initialCpu(){return {pc:0,acc:0,flag:0,out:0,steps:0};}
  function cpuStep(state,sensor){
    if(!state||!Number.isInteger(state.pc)||state.pc<0||state.pc>3
      ||!hasBits(state.acc,state.flag,state.out,sensor)||!Number.isInteger(state.steps)||state.steps<0)return null;
    const before={...state},opcode=opcodes[before.pc];
    const next={...before,pc:(before.pc+1)%4,steps:before.steps+1};
    let explanation="";
    if(opcode==="READ"){next.acc=bit(sensor);explanation="Vstupní periferie poskytla bit senzoru "+sensor+"; ACC se změnil na "+next.acc+".";}
    if(opcode==="TEST"){next.flag=Number(before.acc===1);explanation="Instrukce TEST vyhodnotila uložené ACC="+before.acc+"; příznak FLAG="+next.flag+".";}
    if(opcode==="WRITE"){next.out=before.flag;explanation="WRITE přenesla FLAG="+before.flag+" do logického výstupu OUT.";}
    if(opcode==="JUMP"){next.pc=0;explanation="JUMP přesměrovala PC zpět na adresu 0; začne další cyklus.";}
    return {before,after:next,opcode,explanation};
  }
  function adcControl(raw,threshold=600){
    if(!Number.isInteger(raw)||raw<0||raw>1023||!Number.isInteger(threshold)||threshold<0||threshold>1023)return null;
    const active=raw>=threshold,duty=active?75:0;
    return {raw,threshold,volts:5*raw/1023,active,duty,pwm:Array.from({length:20},(_,i)=>Number(i<duty/5))};
  }
  function capturePulse(tick){
    if(!Number.isInteger(tick)||tick<0||tick>8)return null;
    const polls=[0,3,6],samples=Array.from({length:9},(_,i)=>({t:i,pulse:Number(i===tick),poll:polls.includes(i)}));
    return {tick,samples,polls,pollCaptured:polls.includes(tick),interruptCaptured:true};
  }
  function memoryBudget(platformId,samples,bytesPerSample=2){
    const p=getPlatform(platformId);
    if(!p||p.ram===null||!Number.isInteger(samples)||samples<0||samples>1000000||!Number.isInteger(bytesPerSample)||bytesPerSample<1||bytesPerSample>16)return null;
    const used=samples*bytesPerSample;
    return {platform:p.id,capacity:p.ram,used,remaining:p.ram-used,rawFits:used<=p.ram,samples,bytesPerSample};
  }
  function diagnose(raw,fault){
    if(!Number.isInteger(raw)||raw<0||raw>1023||!["ok","stuck-high","stuck-low","driver-open"].includes(fault))return null;
    const observedRaw=fault==="stuck-high"?900:fault==="stuck-low"?100:raw,
      wanted=adcControl(raw),command=adcControl(observedRaw),
      actuatorRunning=Boolean(command.active&&fault!=="driver-open");
    return {raw,observedRaw,wanted:wanted.active,command:command.active,duty:command.duty,
      actuatorRunning,decisionMismatch:wanted.active!==command.active,physicalMismatch:command.active!==actuatorRunning,fault};
  }
  window.MER3Lesson11Model={getPlatform,choosePlatform,initialCpu,cpuStep,adcControl,capturePulse,memoryBudget,diagnose};
  const set=(root,selector,value)=>{const el=root.querySelector(selector);if(el)el.textContent=String(value);};
  const pressed=(btn,selected)=>{if(btn){btn.setAttribute("aria-pressed",String(Boolean(selected)));btn.dataset.on=String(Boolean(selected));}};
  function table(root,target,labels,rows,activeRow){
    const outlet=root.querySelector(target);if(!outlet)return;
    const el=document.createElement("table");el.className="resource-table mer-state-table";
    const thead=document.createElement("thead"),tr=document.createElement("tr");
    labels.forEach(label=>{const th=document.createElement("th");th.textContent=label;th.scope="col";tr.appendChild(th);});
    thead.appendChild(tr);el.appendChild(thead);
    const tbody=document.createElement("tbody");
    rows.forEach((row,i)=>{const tr=document.createElement("tr");
      if(i===activeRow){tr.className="is-current";tr.setAttribute("aria-current","true");}
      row.forEach(value=>{const td=document.createElement("td");td.textContent=String(value);tr.appendChild(td);});
      tbody.appendChild(tr);
    });el.appendChild(tbody);outlet.replaceChildren(el);
  }
  document.querySelectorAll("[data-cpu-model]").forEach(panel=>{
    let cpu=initialCpu(),sensor=0;const history=[];
    function render(message){
      pressed(panel.querySelector("[data-cpu-sensor]"),sensor);
      set(panel,"[data-cpu-sensor]", "Snímač: "+sensor+(sensor?" · díl přítomen":" · díl chybí"));
      ["pc","acc","flag","out","steps"].forEach(x=>set(panel,"[data-cpu-"+x+"]",cpu[x]));
      set(panel,"[data-cpu-next]",opcodes[cpu.pc]);
      set(panel,"[data-cpu-status]",message);
      table(panel,"[data-cpu-program]",["PC","Instrukce","Účinek"],[
        [0,"READ","ACC ← vstupní senzor"],[1,"TEST","FLAG ← (ACC = 1)"],
        [2,"WRITE","OUT ← FLAG"],[3,"JUMP 0","PC ← 0"]],cpu.pc);
      table(panel,"[data-cpu-history]",["Krok","Instrukce","ACC","FLAG","OUT","PC potom"],
        history.slice(-8));
    }
    panel.querySelector("[data-cpu-sensor]").addEventListener("click",()=>{sensor=1-sensor;render("Snímač se změnil. ACC ani OUT se nezměnily, dokud procesor nedojde k příslušným instrukcím.");});
    panel.querySelector("[data-cpu-step]").addEventListener("click",()=>{
      const result=cpuStep(cpu,sensor);cpu=result.after;
      history.push([cpu.steps,result.opcode,cpu.acc,cpu.flag,cpu.out,cpu.pc]);
      render(result.explanation);
    });
    panel.querySelector("[data-cpu-reset]").addEventListener("click",()=>{
      cpu=initialCpu();sensor=0;history.length=0;render("Restart výukového procesoru: PC=0, ACC=0, FLAG=0, OUT=0.");
    });
    render("Změň senzor a vykonávej instrukce. Změna vstupu není okamžitou změnou výstupu.");
  });
  document.querySelectorAll("[data-platform-model]").forEach(panel=>{
    let selected="uno";
    function render(){
      const p=getPlatform(selected);
      panel.querySelectorAll("[data-platform-choice]").forEach(btn=>pressed(btn,btn.dataset.platformChoice===selected));
      ["name","kind","chip","speed","ramLabel","flash","io","logic","system","why"].forEach(key=>set(panel,"[data-platform-"+key+"]",p[key]));
      const a=panel.querySelector("[data-platform-source]");if(a)a.href=p.link;
      set(panel,"[data-platform-io-warning]",selected==="pico"?
        "Pico má 3,3V GPIO: 5V signál z Uno nebo 5V senzoru sem nepřipojuj přímo.":
        selected==="uno"?"Uno Rev3 používá 5V logiku; při spojení s 3,3V zařízením je nutné ověřit kompatibilitu.":
        "Raspberry Pi 4 je jednodeskový počítač s GPIO 3,3 V, nikoli náhrada mikrořadiče pro přesné časování.");
    }
    panel.querySelectorAll("[data-platform-choice]").forEach(btn=>btn.addEventListener("click",()=>{selected=btn.dataset.platformChoice;render();}));
    render();
  });
  document.querySelectorAll("[data-adc-model]").forEach(panel=>{
    const slider=panel.querySelector("[data-adc-slider]");
    function render(){
      const d=adcControl(Number(slider.value));
      set(panel,"[data-adc-raw]",d.raw);
      set(panel,"[data-adc-volts]",d.volts.toFixed(2)+" V");
      set(panel,"[data-adc-threshold]",d.threshold);
      set(panel,"[data-adc-decision]",d.active?"ČIDLO PŘEKROČILO PRÁH":"ČIDLO POD PRAHEM");
      set(panel,"[data-adc-duty]",d.duty+" %");
      set(panel,"[data-adc-pwm]",d.pwm.map(v=>v?"▉":"▁").join(" "));
      set(panel,"[data-adc-status]",d.active?
        "CPU by mohl při zadaném pravidle nastavit PWM s pracovním cyklem 75 %. Průběh zůstává digitální, není to analogová úroveň.":"Logický povel je vypnut a PWM má 0 %.");
    }
    slider.addEventListener("input",render);
    panel.querySelector("[data-adc-low]").addEventListener("click",()=>{slider.value=400;render();});
    panel.querySelector("[data-adc-high]").addEventListener("click",()=>{slider.value=700;render();});
    panel.querySelector("[data-adc-reset]").addEventListener("click",()=>{slider.value=512;render();});
    render();
  });
  document.querySelectorAll("[data-capture-model]").forEach(panel=>{
    let tick=2;
    function render(){
      const d=capturePulse(tick);
      panel.querySelectorAll("[data-event-choice]").forEach(btn=>pressed(btn,Number(btn.dataset.eventChoice)===tick));
      table(panel,"[data-capture-table]",["Čas t","Krátký impuls","CPU čte (poll)","Načetl při poll?"],d.samples.map(x=>[
        x.t,x.pulse,x.poll?"ANO":"NE",x.poll&&x.pulse?"ANO":"—"]),tick);
      set(panel,"[data-capture-poll]",d.pollCaptured?"ZACHYCENO":"NEZACHYCENO");
      set(panel,"[data-capture-irq]",d.interruptCaptured?"ZACHYCENO (ideální IRQ)":"NEZACHYCENO");
      set(panel,"[data-capture-status]",d.pollCaptured?
        "Impuls zasáhl čas pravidelného čtení t=0,3,6. Polling jej zachytil.":
        "Jednotikový impuls proběhl mezi čteními t=0,3,6. Polling jej minul, ideální přerušení ho zaznamenalo.");
    }
    panel.querySelectorAll("[data-event-choice]").forEach(btn=>btn.addEventListener("click",()=>{tick=Number(btn.dataset.eventChoice);render();}));
    render();
  });
  document.querySelectorAll("[data-memory-model]").forEach(panel=>{
    let platform="uno",samples=600;
    function render(){
      const r=memoryBudget(platform,samples);
      panel.querySelectorAll("[data-memory-platform]").forEach(btn=>pressed(btn,btn.dataset.memoryPlatform===platform));
      panel.querySelectorAll("[data-memory-samples]").forEach(btn=>pressed(btn,Number(btn.dataset.memorySamples)===samples));
      set(panel,"[data-memory-used]",r.used+" B");
      set(panel,"[data-memory-capacity]",r.capacity.toLocaleString("cs-CZ")+" B");
      set(panel,"[data-memory-free]",r.remaining.toLocaleString("cs-CZ")+" B");
      set(panel,"[data-memory-fits]",r.rawFits?"POUZE BUFF ER SE VEJDE":"BUFF ER SE NEVEJDE");
      set(panel,"[data-memory-warning]",r.rawFits?
        "Jde pouze o hrubé porovnání velikosti bufferu se SRAM. Program potřebuje také další proměnné a zásobník.":"Buffer přesahuje celkovou SRAM této desky. Je nutné menší pole, jiné ukládání dat nebo vhodnější platforma.");
    }
    panel.querySelectorAll("[data-memory-platform]").forEach(btn=>btn.addEventListener("click",()=>{platform=btn.dataset.memoryPlatform;render();}));
    panel.querySelectorAll("[data-memory-samples]").forEach(btn=>btn.addEventListener("click",()=>{samples=Number(btn.dataset.memorySamples);render();}));
    render();
  });
  document.querySelectorAll("[data-fault-model]").forEach(panel=>{
    let raw=700,fault="ok";
    function render(){
      const r=diagnose(raw,fault);
      panel.querySelectorAll("[data-fault-select]").forEach(btn=>pressed(btn,btn.dataset.faultSelect===fault));
      panel.querySelectorAll("[data-fault-raw]").forEach(btn=>pressed(btn,Number(btn.dataset.faultRaw)===raw));
      set(panel,"[data-fault-true]",raw);
      set(panel,"[data-fault-read]",r.observedRaw);
      set(panel,"[data-fault-wanted]",Number(r.wanted));
      set(panel,"[data-fault-command]",Number(r.command));
      set(panel,"[data-fault-motion]",Number(r.actuatorRunning));
      set(panel,"[data-fault-status]",r.physicalMismatch?
        "LOGICKÝ POVEL EXISTUJE, ale v našem modelu je výstupní driver přerušen. Zatím nelze tvrdit, že mechanismus skutečně pracuje.":
        r.decisionMismatch?"NESOULAD: řadič vyhodnocuje chybnou hodnotu snímače, takže logika může rozhodnout podle jiných vstupů než skutečnost.":
        "Výstupy se v této kombinaci shodují. Skrytá porucha by přesto mohla vyžadovat jinou testovací hodnotu.");
    }
    panel.querySelectorAll("[data-fault-select]").forEach(btn=>btn.addEventListener("click",()=>{fault=btn.dataset.faultSelect;render();}));
    panel.querySelectorAll("[data-fault-raw]").forEach(btn=>btn.addEventListener("click",()=>{raw=Number(btn.dataset.faultRaw);render();}));
    render();
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const input=panel.querySelector("[data-prediction-input]"),submit=panel.querySelector("[data-prediction-evaluate]"),
      output=panel.querySelector("[data-prediction-output]");
    if(!input||!submit||!output)return;
    submit.addEventListener("click",()=>{
      const answer=input.value.trim().replace(/\s+/g,"");
      if(!/^[01]{1,6}$/.test(answer)){output.textContent="Zadej 1–6 binárních číslic podle zadání.";return;}
      output.textContent=answer===panel.dataset.expected?(panel.dataset.success||"Správně, zkus model."):
        "Zatím nesouhlasí. Zapiš mezikroky a zkus opravu, řešení zatím neodkrýváme.";
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const questions=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      questions.forEach((field,i)=>{
        const answer=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(answer&&answer.value===field.dataset.answer);
        if(ok)correct++;
        info.hidden=false;info.textContent=(i+1)+". "+(!answer?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+questions.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      questions.forEach(field=>{const i=field.querySelector("[data-feedback]");if(i)i.hidden=true;});
    });
  });
})();
