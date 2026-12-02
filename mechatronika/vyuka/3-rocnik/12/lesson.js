"use strict";
/* Téma 12 · didaktický mikropočítač.
   Symbolické instrukce NEJSOU skutečný strojový kód, fáze NEJSOU elektrické takty.
   Modely ukazují principy paměti, registrů a sběrnic, ne konkrétní ISA. */
(function(){
  const byte=v=>Number.isInteger(v)&&v>=0&&v<=255;
  const addr=v=>Number.isInteger(v)&&v>=0&&v<16;
  const bin=(v,width)=>Number.isInteger(v)&&v>=0&&Number.isInteger(width)&&width>0&&width<=16&&v<2**width?v.toString(2).padStart(width,"0"):null;
  const program=Object.freeze(["LOAD 12","ADD 13","STORE 14","HALT"]);
  const profiles={
    unified:{
      id:"unified",name:"Von Neumannovo (sdílené paměťové prostředí)",
      program:"Instrukce i data jsou ve společně adresované paměti.",
      route:"Jedna konceptuální cesta přístupu k programu a datům.",
      example:"Instrukce na adrese 0 a data na adrese 12 mohou ležet ve stejném adresním prostoru.",
      note:"Sdílení neznamená, že každý moderní čip má jen jednu fyzickou sběrnici nebo nemůže mít cache."},
    harvard:{
      id:"harvard",name:"Harvardské (oddělené paměti)",
      program:"Program a pracovní data mají oddělené paměťové prostory.",
      route:"Oddělená cesta k instrukcím a cesta k datům.",
      example:"Programová adresa 3 a datová adresa 3 mohou ukazovat na různá místa.",
      note:"Konkrétní MCU často používají modifikované varianty a další cesty pro čtení dat z programové Flash."}
  };
  const architecture=id=>Object.hasOwn(profiles,id)?{...profiles[id]}:null;
  function freshMemory(){
    const mem=Array.from({length:16},()=>0);
    mem[5]=42;mem[6]=99;mem[7]=19;mem[8]=77;
    return mem;
  }
  function busRead(memory,address){
    if(!Array.isArray(memory)||memory.length!==16||!memory.every(byte)||!addr(address))return null;
    return {memory:memory.slice(),address,value:memory[address],direction:"READ",
      addressBits:bin(address,4),dataBits:bin(memory[address],8)};
  }
  function busWrite(memory,address,value){
    if(!Array.isArray(memory)||memory.length!==16||!memory.every(byte)||!addr(address)||!byte(value))return null;
    const updated=memory.slice();updated[address]=value;
    return {memory:updated,address,value,direction:"WRITE",
      addressBits:bin(address,4),dataBits:bin(value,8)};
  }
  const scenarios={
    basic:{left:3,right:5,name:"3 + 5 = 8"},
    carry:{left:250,right:10,name:"250 + 10 = 4 a C=1"},
    zero:{left:255,right:1,name:"255 + 1 = 0, C=1, Z=1"}
  };
  function initialMachine(scenario="basic"){
    if(!Object.hasOwn(scenarios,scenario))return null;
    const mem=Array.from({length:16},()=>0);
    program.forEach((v,i)=>{mem[i]=v;});
    mem[12]=scenarios[scenario].left;mem[13]=scenarios[scenario].right;mem[14]=0;
    return {scenario,pc:0,ir:"—",acc:0,mar:null,mdr:"—",
      z:0,c:0,phase:"fetch",halted:false,steps:0,instructions:0,
      memory:mem,bus:{kind:"IDLE",address:null,value:"—"},last:"Program připraven; PC=0 ukazuje na LOAD 12."};
  }
  function machineStep(before){
    if(!before||!Array.isArray(before.memory)||before.memory.length!==16||
      !Number.isInteger(before.pc)||before.pc<0||before.pc>4||
      !byte(before.acc)||!["fetch","decode","execute","halted"].includes(before.phase)||
      !Number.isInteger(before.steps)||before.steps<0||
      !Number.isInteger(before.instructions)||before.instructions<0||
      ![0,1].includes(before.c)||![0,1].includes(before.z))return null;
    const s={...before,memory:before.memory.slice(),bus:{...before.bus},steps:before.steps+1};
    if(before.halted||before.phase==="halted"){s.steps=before.steps;return {before,after:s,event:"halted"};}
    if(before.phase==="fetch"){
      if(before.pc>=program.length)return null;
      const instruction=s.memory[s.pc];
      if(!program.includes(instruction)||typeof instruction!=="string")return null;
      const pc=s.pc;
      s.mar=pc;s.mdr=instruction;s.ir=instruction;s.pc=pc+1;s.phase="decode";
      s.bus={kind:"READ · INSTRUKCE",address:pc,value:instruction};
      s.last="FETCH: na adresovou cestu šla adresa "+pc+", paměť poskytla "+instruction+"; IR nyní drží instrukci a PC ukazuje na další.";
      return {before,after:s,event:"fetch"};
    }
    if(before.phase==="decode"){
      if(!program.includes(s.ir))return null;
      s.phase="execute";s.bus={kind:"IDLE",address:null,value:"—"};
      s.last="DECODE: řídicí jednotka rozpoznala "+s.ir+". V tomto kroku se ještě nemění obsah datové RAM ani ACC.";
      return {before,after:s,event:"decode"};
    }
    if(before.phase==="execute"){
      if(!program.includes(s.ir))return null;
      const match=/^(LOAD|ADD|STORE) (12|13|14)$/.exec(s.ir);
      const op=match?match[1]:"HALT",a=match?Number(match[2]):null;
      if(op==="LOAD"){
        if(!byte(s.memory[a]))return null;
        s.mar=a;s.mdr=s.memory[a];s.acc=s.mdr;
        s.bus={kind:"READ · DATA",address:a,value:s.mdr};
        s.last="EXECUTE LOAD: přečtena data z adresy "+a+", MDR="+s.mdr+" a ACC="+s.acc+". Příznaky se v tomto učebním modelu při LOAD nemění.";
      }else if(op==="ADD"){
        if(!byte(s.memory[a]))return null;
        s.mar=a;s.mdr=s.memory[a];
        const sum=s.acc+s.mdr;s.acc=sum%256;s.c=Number(sum>255);s.z=Number(s.acc===0);
        s.bus={kind:"READ · DATA",address:a,value:s.mdr};
        s.last="EXECUTE ADD: ACC + MDR = "+(sum-s.mdr)+" + "+s.mdr+" = "+sum+"; osmibitový ACC="+s.acc+", C="+s.c+", Z="+s.z+".";
      }else if(op==="STORE"){
        if(!byte(s.acc)||a!==14)return null;
        s.memory[a]=s.acc;s.mar=a;s.mdr=s.acc;s.bus={kind:"WRITE · DATA",address:a,value:s.acc};
        s.last="EXECUTE STORE: ACC="+s.acc+" byl zapsán do datové buňky na adrese "+a+".";
      }else{
        s.halted=true;s.bus={kind:"IDLE",address:null,value:"—"};s.last="EXECUTE HALT: program ukončen. Žádné další instrukce se neprovádějí.";
      }
      s.instructions++;s.phase=s.halted?"halted":"fetch";
      return {before,after:s,event:"execute"};
    }
    return null;
  }
  function alu(acc,operand,operation,carryBefore=0){
    if(!byte(acc)||!byte(operand)||!["ADD","AND"].includes(operation)||![0,1].includes(carryBefore))return null;
    const wide=operation==="ADD"?acc+operand:null;
    const result=operation==="ADD"?wide%256:(acc&operand);
    const carry=operation==="ADD"?Number(wide>255):carryBefore;
    return {acc,operand,operation,result,wide,carry,zero:Number(result===0),
      accBits:bin(acc,8),operandBits:bin(operand,8),resultBits:bin(result,8)};
  }
  function initialStack(){return {sp:4,slots:[null,null,null,null],last:null};}
  function push(state,value){
    if(!state||!Array.isArray(state.slots)||state.slots.length!==4||
      !Number.isInteger(state.sp)||state.sp<0||state.sp>4||!byte(value))return null;
    if(state.sp===0)return {error:"overflow",state:{...state,slots:state.slots.slice()}};
    const n={...state,sp:state.sp-1,slots:state.slots.slice(),last:value};
    n.slots[n.sp]=value;return {error:null,state:n};
  }
  function pop(state){
    if(!state||!Array.isArray(state.slots)||state.slots.length!==4||
      !Number.isInteger(state.sp)||state.sp<0||state.sp>4)return null;
    if(state.sp===4)return {error:"underflow",state:{...state,slots:state.slots.slice()}};
    const value=state.slots[state.sp],n={...state,sp:state.sp+1,slots:state.slots.slice(),last:value};
    n.slots[state.sp]=null;
    return {error:null,value,state:n};
  }
  function faultRead(memory,address,fault){
    if(!["ok","address-plus-one","data-bit-zero-flip"].includes(fault))return null;
    const expected=busRead(memory,address);if(!expected)return null;
    const actualAddress=fault==="address-plus-one"?Math.min(address+1,15):address;
    const actualRaw=memory[actualAddress],
      actual=fault==="data-bit-zero-flip"?(actualRaw^1):actualRaw;
    return {expectedAddress:address,expectedValue:expected.value,
      actualAddress,actualValue:actual,mismatch:actual!==expected.value,
      fault,actualBits:bin(actual,8),expectedBits:expected.dataBits};
  }
  window.MER3Lesson12Model={byte,addr,bin,architecture,freshMemory,busRead,busWrite,
    initialMachine,machineStep,alu,initialStack,push,pop,faultRead};
  const set=(panel,query,value)=>{const el=panel.querySelector(query);if(el)el.textContent=String(value);};
  const pressed=(btn,on)=>{if(btn){btn.setAttribute("aria-pressed",String(Boolean(on)));btn.dataset.on=String(Boolean(on));}};
  function table(panel,target,labels,rows,activeRow){
    const outlet=panel.querySelector(target);if(!outlet)return;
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
  document.querySelectorAll("[data-architecture-model]").forEach(panel=>{
    let kind="unified";
    function render(){
      const d=architecture(kind);
      panel.querySelectorAll("[data-arch-choice]").forEach(btn=>pressed(btn,btn.dataset.archChoice===kind));
      for(const field of ["name","program","route","example","note"])set(panel,"[data-arch-"+field+"]",d[field]);
      set(panel,"[data-arch-space]",kind==="unified"?"JEDEN ADRESNÍ PROSTOR":"DVA ODDĚLENÉ PROSTORY");
      set(panel,"[data-arch-program-cell]",kind==="unified"?"program na adrese 3 ve společné paměti":
        "programová adresa 3");
      set(panel,"[data-arch-data-cell]",kind==="unified"?"data na jiné adrese ve společné paměti":
        "datová adresa 3 je nezávislá na programové adrese 3");
      set(panel,"[data-arch-visual]",kind==="unified"?
        "CPU ⇄ SPOLEČNÝ PROSTOR (program + data)":
        "PROGRAMOVÁ PAMĚŤ ⇄ CPU ⇄ DATOVÁ PAMĚŤ");
    }
    panel.querySelectorAll("[data-arch-choice]").forEach(btn=>btn.addEventListener("click",()=>{kind=btn.dataset.archChoice;render();}));
    render();
  });
  document.querySelectorAll("[data-bus-model]").forEach(panel=>{
    let memory=freshMemory(),address=5,data=99,transaction=null;
    function render(message){
      panel.querySelectorAll("[data-bus-address-choice]").forEach(btn=>pressed(btn,Number(btn.dataset.busAddressChoice)===address));
      panel.querySelectorAll("[data-bus-value-choice]").forEach(btn=>pressed(btn,Number(btn.dataset.busValueChoice)===data));
      set(panel,"[data-bus-addr]",address+" ("+bin(address,4)+")");
      set(panel,"[data-bus-data]",transaction?transaction.value+" ("+transaction.dataBits+")":"—");
      set(panel,"[data-bus-direction]",transaction?transaction.direction:"IDLE");
      set(panel,"[data-bus-status]",message);
      table(panel,"[data-bus-memory]",["Adresa DEC","Adresa BIN","Obsah DEC","Obsah BIN"],
        [5,6,7,8].map(i=>[i,bin(i,4),memory[i],bin(memory[i],8)]),[5,6,7,8].indexOf(address));
    }
    panel.querySelectorAll("[data-bus-address-choice]").forEach(btn=>btn.addEventListener("click",()=>{
      address=Number(btn.dataset.busAddressChoice);transaction=null;render("Zvolena adresa. Teprve READ nebo WRITE provede přenos po datové cestě.");
    }));
    panel.querySelectorAll("[data-bus-value-choice]").forEach(btn=>btn.addEventListener("click",()=>{
      data=Number(btn.dataset.busValueChoice);render("Připravená hodnota "+data+". Obsah RAM se změní až po WRITE.");
    }));
    panel.querySelector("[data-bus-read]").addEventListener("click",()=>{
      transaction=busRead(memory,address);
      render("READ: adresová sběrnice vybírá "+address+", data z RAM="+transaction.value+" přicházejí na datovou sběrnici směrem do CPU.");
    });
    panel.querySelector("[data-bus-write]").addEventListener("click",()=>{
      transaction=busWrite(memory,address,data);memory=transaction.memory;
      render("WRITE: adresová sběrnice vybírá "+address+", CPU odesílá data "+data+" do zvolené buňky RAM.");
    });
    panel.querySelector("[data-bus-reset]").addEventListener("click",()=>{
      memory=freshMemory();address=5;data=99;transaction=null;render("RAM i přenosy obnoveny. Vyber adresu, pak READ nebo WRITE.");
    });
    render("Zvol adresu. Adresová cesta určuje KDE, datová cesta přenáší CO.");
  });
  document.querySelectorAll("[data-machine-model]").forEach(panel=>{
    let state=initialMachine(),history=[];
    function render(message){
      panel.querySelectorAll("[data-machine-scenario]").forEach(btn=>pressed(btn,btn.dataset.machineScenario===state.scenario));
      const fields=["pc","ir","acc","mar","mdr","z","c","phase","steps","instructions"];
      fields.forEach(key=>set(panel,"[data-machine-"+key+"]",state[key]===null?"—":state[key]));
      set(panel,"[data-machine-bus]",state.bus.kind+" · adresa "+(state.bus.address===null?"—":state.bus.address)+
        " · data "+state.bus.value);
      set(panel,"[data-machine-status]",message);
      set(panel,"[data-machine-memory14]",state.memory[14]);
      const rows=state.memory.map((v,i)=>[i,bin(i,4),v,typeof v==="string"?"program":(i>=12?"data":"nepoužito")]);
      table(panel,"[data-machine-memory]",["Adresa","BIN","Obsah","Využití"],rows,
        state.mar!==null?state.mar:state.pc);
      table(panel,"[data-machine-history]",["Krok","Fáze","PC","IR","ACC","MAR","MDR","Z","C"],
        history.slice(-9));
    }
    function advance(n){
      let message="";for(let i=0;i<n&&!state.halted;i++){
        const s=machineStep(state);if(!s){message="Neplatný přechod modelu.";break;}
        state=s.after;message=state.last;
        history.push([state.steps,s.event,state.pc,state.ir,state.acc,
          state.mar===null?"—":state.mar,state.mdr,state.z,state.c]);
      }
      render(message||"Program už skončil. Restartuj nebo vyber jiný příklad.");
    }
    panel.querySelector("[data-machine-step]").addEventListener("click",()=>advance(1));
    panel.querySelector("[data-machine-instruction]").addEventListener("click",()=>advance(state.phase==="fetch"?3:state.phase==="decode"?2:1));
    panel.querySelector("[data-machine-reset]").addEventListener("click",()=>{
      state=initialMachine(state.scenario);history=[];render("Restart: PC=0, ACC=0, data vstupů obnovena.");
    });
    panel.querySelectorAll("[data-machine-scenario]").forEach(btn=>btn.addEventListener("click",()=>{
      state=initialMachine(btn.dataset.machineScenario);history=[];
      render("Nová úloha: "+btn.textContent+". Začni fází FETCH.");
    }));
    render("Zvol Mikrokrok pro FETCH, DECODE a EXECUTE. PC začíná adresou 0.");
  });
  document.querySelectorAll("[data-alu-model]").forEach(panel=>{
    let left=3,right=5,op="ADD",carryBefore=0;
    function render(){
      const r=alu(left,right,op,carryBefore);
      panel.querySelectorAll("[data-alu-left]").forEach(btn=>pressed(btn,Number(btn.dataset.aluLeft)===left));
      panel.querySelectorAll("[data-alu-right]").forEach(btn=>pressed(btn,Number(btn.dataset.aluRight)===right));
      panel.querySelectorAll("[data-alu-op]").forEach(btn=>pressed(btn,btn.dataset.aluOp===op));
      set(panel,"[data-alu-result]",r.result+" ("+r.resultBits+")");
      set(panel,"[data-alu-carry]",r.carry);set(panel,"[data-alu-zero]",r.zero);
      set(panel,"[data-alu-expression]",left+" "+(op==="ADD"?"+":"AND")+" "+right+
        " → "+r.result+(op==="ADD"&&r.wide>255?" (součet "+r.wide+", modulo 256)":""));
      set(panel,"[data-alu-status]",op==="ADD"?
        "Při sčítání C=1, pokud vznikne přenos nad osm bitů; Z=1, pokud je osmibitový výsledek nula.":
        "Pro AND se počítá bitové AND; Z se aktualizuje, C v tomto modelu zůstává na hodnotě "+carryBefore+".");
    }
    panel.querySelectorAll("[data-alu-left]").forEach(btn=>btn.addEventListener("click",()=>{left=Number(btn.dataset.aluLeft);render();}));
    panel.querySelectorAll("[data-alu-right]").forEach(btn=>btn.addEventListener("click",()=>{right=Number(btn.dataset.aluRight);render();}));
    panel.querySelectorAll("[data-alu-op]").forEach(btn=>btn.addEventListener("click",()=>{op=btn.dataset.aluOp;render();}));
    panel.querySelector("[data-alu-reset]").addEventListener("click",()=>{left=3;right=5;op="ADD";carryBefore=0;render();});
    render();
  });
  document.querySelectorAll("[data-stack-model]").forEach(panel=>{
    let state=initialStack(),value=12;
    function render(message){
      panel.querySelectorAll("[data-stack-value]").forEach(btn=>pressed(btn,Number(btn.dataset.stackValue)===value));
      set(panel,"[data-stack-sp]",state.sp);set(panel,"[data-stack-count]",4-state.sp);
      set(panel,"[data-stack-status]",message);
      table(panel,"[data-stack-memory]",["Index","Hodnota"],[0,1,2,3].map(i=>[i,state.slots[i]===null?"—":state.slots[i]]),state.sp<4?state.sp:-1);
    }
    panel.querySelectorAll("[data-stack-value]").forEach(btn=>btn.addEventListener("click",()=>{value=Number(btn.dataset.stackValue);render("Připravená hodnota "+value+". Zatím nic nebylo uloženo.");}));
    panel.querySelector("[data-stack-push]").addEventListener("click",()=>{
      const r=push(state,value);state=r.state;
      render(r.error?"PŘETEČENÍ ZÁSOBNÍKU: všechny čtyři buňky jsou obsazené. Nic se nezapsalo.":
        "PUSH uložil "+value+" na index "+state.sp+" a posunul SP dolů.");
    });
    panel.querySelector("[data-stack-pop]").addEventListener("click",()=>{
      const r=pop(state);state=r.state;
      render(r.error?"PODTEČENÍ ZÁSOBNÍKU: zásobník je prázdný. Nelze POP.":
        "POP vybral poslední uloženou hodnotu "+r.value+"; SP se vrátil na "+state.sp+".");
    });
    panel.querySelector("[data-stack-reset]").addEventListener("click",()=>{
      state=initialStack();value=12;render("Zásobník vymazán, SP=4. PUSH ukládá shora směrem k nižším indexům.");
    });
    render("Začni PUSH 12 a PUSH 99. Potom POP a ověř pořadí LIFO.");
  });
  document.querySelectorAll("[data-fault-model]").forEach(panel=>{
    const memory=freshMemory();let address=5,fault="ok";
    function render(){
      const result=faultRead(memory,address,fault);
      panel.querySelectorAll("[data-fault-address]").forEach(btn=>pressed(btn,Number(btn.dataset.faultAddress)===address));
      panel.querySelectorAll("[data-fault-mode]").forEach(btn=>pressed(btn,btn.dataset.faultMode===fault));
      set(panel,"[data-fault-requested]",result.expectedAddress);
      set(panel,"[data-fault-realaddress]",result.actualAddress);
      set(panel,"[data-fault-expected]",result.expectedValue+" ("+result.expectedBits+")");
      set(panel,"[data-fault-observed]",result.actualValue+" ("+result.actualBits+")");
      set(panel,"[data-fault-status]",result.mismatch?
        "NESOULAD: načtená hodnota se liší od očekávané. Zkontroluj, zda se změnila adresa nebo bit dat.":
        "Shoda pro tuto hodnotu. Neznamená, že obecná chyba nikdy nenastane u jiných dat.");
    }
    panel.querySelectorAll("[data-fault-address]").forEach(btn=>btn.addEventListener("click",()=>{address=Number(btn.dataset.faultAddress);render();}));
    panel.querySelectorAll("[data-fault-mode]").forEach(btn=>btn.addEventListener("click",()=>{fault=btn.dataset.faultMode;render();}));
    render();
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const input=panel.querySelector("[data-prediction-input]"),submit=panel.querySelector("[data-prediction-evaluate]"),
      output=panel.querySelector("[data-prediction-output]");
    if(!input||!submit||!output)return;
    submit.addEventListener("click",()=>{
      const answer=input.value.trim().replace(/\s+/g,"");
      if(!/^\d{1,3}$/.test(answer)){output.textContent="Zadej nezáporné desetinné číslo (maximálně tři číslice).";return;}
      output.textContent=answer===panel.dataset.expected?(panel.dataset.success||"Správně, zkus model."):
        "Zatím nesouhlasí. Zapiš mezikroky a oprav výpočet. Řešení zatím neodkrýváme.";
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const fields=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      fields.forEach((field,i)=>{
        const selection=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info)return;
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(selection&&selection.value===field.dataset.answer);
        if(ok)correct++;
        info.hidden=false;info.textContent=(i+1)+". "+(!selection?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+fields.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      fields.forEach(field=>{const info=field.querySelector("[data-feedback]");if(info)info.hidden=true;});
    });
  });
})();
