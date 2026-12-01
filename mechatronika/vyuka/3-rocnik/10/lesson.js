"use strict";
/* Téma 10: sekvenční logika. Čisté přechodové funkce + ovládání výukových modelů.
   Ideální 0/1, vzorkování na simulovanou náběžnou hranu, žádné skutečné elektrické časování. */
(function(){
  const bit=x=>x===1||x===true?1:x===0||x===false?0:null;
  const bits=(...items)=>items.every(x=>bit(x)!==null);
  function rsNext(previous,s,r){
    if(previous!==null&&bit(previous)===null||!bits(s,r))return null;
    const S=bit(s),R=bit(r),prev=previous===null?null:bit(previous);
    if(S&&R)return {q:null,mode:"forbidden",invalid:true,unknown:true};
    if(S)return {q:1,mode:"set",invalid:false,unknown:false};
    if(R)return {q:0,mode:"reset",invalid:false,unknown:false};
    return {q:prev,mode:"hold",invalid:false,unknown:prev===null};
  }
  function stopFirst(previous,start,stop){
    if(!bits(previous,start,stop))return null;
    if(bit(stop)===1)return 0;
    if(bit(start)===1)return 1;
    return bit(previous);
  }
  // Srovnání dvou provozních stavových funkcí. Nejde o bezpečnostní řízení.
  function permitNext(previous,start,stop,permit,clearOnLoss){
    if(!bits(previous,start,stop,permit)||typeof clearOnLoss!=="boolean")return null;
    if(bit(permit)===0&&clearOnLoss)return 0;
    return stopFirst(previous,start,stop);
  }
  function dNext(previous,d,edge){
    if(!bits(previous,d)||typeof edge!=="boolean")return null;
    return edge?bit(d):bit(previous);
  }
  function jkNext(previous,j,k,edge){
    if(!bits(previous,j,k)||typeof edge!=="boolean")return null;
    const Q=bit(previous),J=bit(j),K=bit(k);
    if(!edge)return Q;
    if(J===0&&K===0)return Q;
    if(J===0&&K===1)return 0;
    if(J===1&&K===0)return 1;
    return 1-Q;
  }
  function registerNext(previous,input,edge){
    if(typeof previous!=="string"||!/^([01]{4})$/.test(previous)
      ||typeof input!=="string"||!/^([01]{4})$/.test(input)
      ||typeof edge!=="boolean")return null;
    return edge?input:previous;
  }
  function counterNext(previous,{pulse=false,enable=1,reset=false,width=3}={}){
    if(!Number.isInteger(width)||width<1||width>12||!Number.isInteger(previous)
      ||previous<0||previous>=2**width||bit(enable)===null
      ||typeof pulse!=="boolean"||typeof reset!=="boolean")return null;
    if(reset)return 0; // výukový RESET s okamžitou prioritou, bez hrany hodin
    return pulse&&bit(enable)===1?(previous+1)%(2**width):previous;
  }
  const format=(value,width)=>Number.isInteger(value)&&Number.isInteger(width)&&width>0
    &&width<=12&&value>=0&&value<2**width?value.toString(2).padStart(width,"0"):null;
  window.MER3Lesson10Model={bit,rsNext,stopFirst,permitNext,dNext,jkNext,registerNext,counterNext,format};

  const set=(root,selector,value)=>{const el=root.querySelector(selector);if(el)el.textContent=String(value);};
  const paint=(button,label,val)=>{
    if(!button)return;
    button.setAttribute("aria-pressed",String(val===1));
    button.dataset.on=String(val===1);
    button.textContent=label+": "+val+(val?" · aktivní":" · neaktivní");
  };
  const makeTable=(root,target,head,rows)=>{
    const outlet=root.querySelector(target);if(!outlet)return;
    const table=document.createElement("table");table.className="resource-table mer-state-table";
    const thead=document.createElement("thead"),tr=document.createElement("tr");
    head.forEach(label=>{const th=document.createElement("th");th.textContent=label;th.scope="col";tr.appendChild(th);});
    thead.appendChild(tr);table.appendChild(thead);
    const tbody=document.createElement("tbody");
    rows.forEach(row=>{const line=document.createElement("tr");
      row.forEach(value=>{const td=document.createElement("td");td.textContent=String(value);line.appendChild(td);});
      tbody.appendChild(line);
    });table.appendChild(tbody);outlet.replaceChildren(table);
  };
  document.querySelectorAll("[data-rs-model]").forEach(panel=>{
    let q=0,s=0,r=0;
    function evaluate(){
      const result=rsNext(q,s,r);
      q=result.q;
      paint(panel.querySelector("[data-rs-s]"),"S · nastav",s);
      paint(panel.querySelector("[data-rs-r]"),"R · vymaž",r);
      set(panel,"[data-rs-q]",q===null?"?":q);
      set(panel,"[data-rs-qbar]",q===null?"?":1-q);
      set(panel,"[data-rs-state]",result.invalid?"ZAKÁZANÁ KOMBINACE S=R=1":
        result.unknown?"NEURČITÝ STAV, POUŽIJ SAMOSTATNÉ S NEBO R":
        result.mode==="set"?"NASTAVENO: Q=1":result.mode==="reset"?"VYMAZÁNO: Q=0":"UCHOVÁN PŘEDCHOZÍ STAV");
      set(panel,"[data-rs-explain]",result.invalid?
        "U základního RS klopného obvodu s aktivně vysokými vstupy (dvojice NOR) není S=R=1 přípustný provozní stav. Po uvolnění obou vstupů nelze výsledek spolehlivě předpovědět.":
        result.unknown?"Po zakázané kombinaci byl stav pro model neznámý. Nastav S=1,R=0 nebo S=0,R=1, abys stav jednoznačně určil.":
        result.mode==="hold"?"Při S=R=0 se zachová dřívější Q. Právě zde je vidět paměť.":"Aktivní vstup určil stav Q; po návratu S=R=0 si jej obvod podrží.");
      const lamp=panel.querySelector("[data-rs-lamp]");if(lamp)lamp.dataset.on=q===null?"unknown":String(q===1);
    }
    panel.querySelector("[data-rs-s]").addEventListener("click",()=>{s=1-s;evaluate();});
    panel.querySelector("[data-rs-r]").addEventListener("click",()=>{r=1-r;evaluate();});
    panel.querySelector("[data-rs-reset]").addEventListener("click",()=>{q=0;s=0;r=0;evaluate();});
    evaluate();
  });
  document.querySelectorAll("[data-d-model]").forEach(panel=>{
    let q=0,d=0,edges=0;const history=[];
    function render(message){
      paint(panel.querySelector("[data-d-input]"),"Datový vstup D",d);
      set(panel,"[data-d-q]",q);set(panel,"[data-d-edges]",edges);
      set(panel,"[data-d-status]",message);
      makeTable(panel,"[data-d-history]",["Hrana CLK","D na hraně","Q po hraně"],history.slice(-6));
    }
    panel.querySelector("[data-d-input]").addEventListener("click",()=>{
      d=1-d;q=dNext(q,d,false);
      render("Změnil se D, ale nepřišla náběžná hrana hodin. Q zůstává stejné: "+q+".");
    });
    panel.querySelector("[data-d-clock]").addEventListener("click",()=>{
      q=dNext(q,d,true);edges++;history.push([edges,d,q]);
      render("Náběžná hrana: obvod vzorkoval D="+d+" a uložil Q="+q+".");
    });
    panel.querySelector("[data-d-reset]").addEventListener("click",()=>{
      q=0;d=0;edges=0;history.length=0;render("Restart virtuální simulace: Q=0, D=0 a historie je prázdná.");
    });
    render("Změň vstup D. Bez stisku CLK se výstup Q nezmění.");
  });
  document.querySelectorAll("[data-register-model]").forEach(panel=>{
    let input="1010",q="0000",clocks=0;
    const buttons=[...panel.querySelectorAll("[data-reg-bit]")];
    function render(message){
      buttons.forEach(btn=>{const index=Number(btn.dataset.regBit);
        paint(btn,"D"+(3-index),Number(input[index]));
      });
      set(panel,"[data-reg-input]",input);set(panel,"[data-reg-output]",q);
      set(panel,"[data-reg-clocks]",clocks);set(panel,"[data-reg-decimal]",parseInt(q,2));
      set(panel,"[data-reg-status]",message);
    }
    buttons.forEach(btn=>btn.addEventListener("click",()=>{
      const index=Number(btn.dataset.regBit);
      input=input.slice(0,index)+(input[index]==="1"?"0":"1")+input.slice(index+1);
      q=registerNext(q,input,false);
      render("Změnil se vstup D3…D0 na "+input+", uložený obsah Q zůstává "+q+".");
    }));
    panel.querySelector("[data-reg-clock]").addEventListener("click",()=>{
      q=registerNext(q,input,true);clocks++;
      render("Náběžná hrana č. "+clocks+": všechny čtyři bity "+q+" byly zapsány současně.");
    });
    panel.querySelector("[data-reg-reset]").addEventListener("click",()=>{
      q="0000";input="1010";clocks=0;render("Restart virtuální simulace: výstup 0000, vstup 1010.");
    });
    render("Vstupy ukazují 1010, ale registr Q zatím obsahuje 0000. Potřebuješ hodiny.");
  });
  document.querySelectorAll("[data-counter-model]").forEach(panel=>{
    let q=0,enable=1,pulses=0;const history=[];
    function render(message){
      paint(panel.querySelector("[data-counter-enable]"),"Povolení E",enable);
      set(panel,"[data-counter-bits]",format(q,3));set(panel,"[data-counter-value]",q);
      set(panel,"[data-counter-pulses]",pulses);set(panel,"[data-counter-status]",message);
      makeTable(panel,"[data-counter-history]",["Impulz","E","Q po kroku"],history.slice(-10));
    }
    panel.querySelector("[data-counter-enable]").addEventListener("click",()=>{
      enable=1-enable;render(enable?"E=1: další impuls může zvýšit čítač.":"E=0: další impuls zachová stav čítače.");
    });
    panel.querySelector("[data-counter-pulse]").addEventListener("click",()=>{
      const old=q;q=counterNext(q,{pulse:true,enable});pulses++;
      history.push([pulses,enable,format(q,3)]);
      render(enable?(old===7?"Přetečení modulo 8: 111₂ → 000₂.":"Příchod aktivní hrany CLK: Q "+format(old,3)+" → "+format(q,3)+"."):
        "Impuls při E=0 se nezapočítal. Uložený stav Q je "+format(q,3)+".");
    });
    panel.querySelector("[data-counter-reset]").addEventListener("click",()=>{
      q=counterNext(q,{pulse:false,enable,reset:true});
      history.push(["RESET",enable,format(q,3)]);
      render("RESET modelu vynutil Q=000 bez ohledu na E. V tomto zjednodušeném modelu je reset okamžitý.");
    });
    panel.querySelector("[data-counter-restart]").addEventListener("click",()=>{
      q=0;enable=1;pulses=0;history.length=0;
      render("Restart simulace: Q=000, E=1, čítač čeká na první impuls.");
    });
    render("Klikni na Impuls CLK a sleduj binární stavy 000 až 111.");
  });
  document.querySelectorAll("[data-jk-model]").forEach(panel=>{
    let q=0,j=0,k=0,edges=0;
    function render(message){
      paint(panel.querySelector("[data-jk-j]"),"J · nastav",j);
      paint(panel.querySelector("[data-jk-k]"),"K · vymaž",k);
      set(panel,"[data-jk-q]",q);set(panel,"[data-jk-edges]",edges);set(panel,"[data-jk-status]",message);
    }
    panel.querySelector("[data-jk-j]").addEventListener("click",()=>{j=1-j;render("Změnilo se J, ale Q se bez hrany hodin nemění.");});
    panel.querySelector("[data-jk-k]").addEventListener("click",()=>{k=1-k;render("Změnilo se K, ale Q se bez hrany hodin nemění.");});
    panel.querySelector("[data-jk-clock]").addEventListener("click",()=>{
      const old=q;q=jkNext(q,j,k,true);edges++;
      const kind=j===0&&k===0?"držení":j===0&&k===1?"reset":j===1&&k===0?"nastavení":"překlopení";
      render("Hrana CLK "+edges+": J="+j+", K="+k+", "+kind+"; Q "+old+" → "+q+".");
    });
    panel.querySelector("[data-jk-reset]").addEventListener("click",()=>{q=0;j=0;k=0;edges=0;render("Restart simulace, Q=0.");});
    render("Nastav J,K, potom stiskni Hrana CLK. Při J=K=1 se Q překlopí.");
  });
  document.querySelectorAll("[data-startstop-model]").forEach(panel=>{
    let q=0,permit=1,events=0,clearOnLoss=false;
    function render(message){
      paint(panel.querySelector("[data-startstop-permit]"),"Provozní povolení E",permit);
      const modeButton=panel.querySelector("[data-startstop-clear]");
      if(modeButton){
        modeButton.setAttribute("aria-pressed",String(clearOnLoss));
        modeButton.textContent=clearOnLoss?"Varianta B: při ztrátě E vymazat Q":"Varianta A: při ztrátě E jen vypnout Y";
      }
      set(panel,"[data-startstop-q]",q);
      set(panel,"[data-startstop-y]",q&&permit?1:0);
      set(panel,"[data-startstop-word]",q&&permit?"POVOLEN PROVOZNÍ POVEL":"PROVOZNÍ POVEL VYPNUT");
      set(panel,"[data-startstop-status]",message);
      set(panel,"[data-startstop-events]",events);
    }
    panel.querySelector("[data-startstop-start]").addEventListener("click",()=>{
      const old=q;q=permitNext(q,1,0,permit,clearOnLoss);events++;
      render("START: stavová paměť "+old+" → "+q+". Po uvolnění tlačítka se Q udrží.");
    });
    panel.querySelector("[data-startstop-stop]").addEventListener("click",()=>{
      const old=q;q=permitNext(q,0,1,permit,clearOnLoss);events++;
      render("STOP má prioritu: stavová paměť "+old+" → 0.");
    });
    panel.querySelector("[data-startstop-both]").addEventListener("click",()=>{
      q=permitNext(q,1,1,permit,clearOnLoss);events++;
      render("Současný START a STOP: model záměrně používá prioritu STOP, takže Q=0.");
    });
    panel.querySelector("[data-startstop-permit]").addEventListener("click",()=>{
      permit=1-permit;
      q=permitNext(q,0,0,permit,clearOnLoss);
      render(permit?
        clearOnLoss?"E obnoveno: uložený požadavek Q je 0, dokud nepřijde nový START.":
          "E obnoveno: Q zůstalo uložené; pokud je Q=1, Y znovu naběhne.":
        clearOnLoss?"E odebráno: varianta B vymazala uložený požadavek Q.":
          "E odebráno: varianta A maskuje jen Y, Q může zůstat 1.");
    });
    const modeButton=panel.querySelector("[data-startstop-clear]");
    if(modeButton)modeButton.addEventListener("click",()=>{
      clearOnLoss=!clearOnLoss;
      if(clearOnLoss&&permit===0)q=0;
      render(clearOnLoss?
        "Varianta B: při E=0 se Q vynuluje, návrat E vyžaduje nový START.":
        "Varianta A: E maskuje pouze Y, Q zůstává uloženo. Pozor na návrat povelu.");
    });
    panel.querySelector("[data-startstop-reset]").addEventListener("click",()=>{
      q=0;permit=1;events=0;clearOnLoss=false;render("Restart simulace: Q=0, E=1, varianta A.");
    });
    render("Stiskni START, potom STOP. Sleduj rozdíl mezi uloženým Q a povoleným výstupem Y.");
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const input=panel.querySelector("[data-prediction-input]"),button=panel.querySelector("[data-prediction-evaluate]"),
      status=panel.querySelector("[data-prediction-output]");
    if(!input||!button||!status)return;
    button.addEventListener("click",()=>{
      const value=input.value.trim().replace(/\s+/g,"");
      const expected=panel.dataset.expected;
      if(!/^[01?]{1,4}$/.test(value)){status.textContent="Použij 1–4 znaky 0, 1 nebo ? podle zadání.";return;}
      status.textContent=value===expected?(panel.dataset.success||"Správně, ověř v simulaci."):
        "Zatím nesouhlasí. Napiš starý stav Q a všechny vstupy, znovu urč přechod; řešení ještě nezobrazujeme.";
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
        const ok=Boolean(selection&&selection.value===field.dataset.answer);
        if(ok)right++;
        info.hidden=false;info.textContent=(i+1)+". "+
          (!selection?"Nezodpovězeno. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+right+" z "+items.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      items.forEach(item=>{const info=item.querySelector("[data-feedback]");if(info)info.hidden=true;});
    });
  });
})();
