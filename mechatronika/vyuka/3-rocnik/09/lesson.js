"use strict";
/* Téma 09: kombinační logika. Výukové simulace bez reálného napájení či sítě. */
(function(){
  const bit=x=>x===0||x===false?0:x===1||x===true?1:null;
  const bits=(...items)=>items.every(x=>bit(x)!==null);
  function sorter(P,Q,R){
    if(!bits(P,Q,R))return null;
    const product=bit(P),quality=bit(Q),fault=bit(R);
    return {P:product,Q:quality,R:fault,notFault:1-fault,pq:product&quality,
      y:product&quality&(1-fault)};
  }
  function halfAdder(A,B){
    if(!bits(A,B))return null;
    const a=bit(A),b=bit(B);
    return {a,b,sum:a^b,carry:a&b,total:a+b};
  }
  function fullAdder(A,B,Cin){
    if(!bits(A,B,Cin))return null;
    const a=bit(A),b=bit(B),cin=bit(Cin),
      s1=a^b,c1=a&b,sum=s1^cin,c2=s1&cin,carry=c1|c2;
    return {a,b,cin,s1,c1,sum,c2,carry,total:a+b+cin};
  }
  function decoder(enable,A,B){
    if(!bits(enable,A,B))return null;
    const e=bit(enable),a=bit(A),b=bit(B),index=2*a+b;
    return {e,a,b,index,outputs:Array.from({length:4},(_,i)=>Number(Boolean(e&&index===i)))};
  }
  function comparator(A1,A0,B1,B0){
    if(!bits(A1,A0,B1,B0))return null;
    const a=2*bit(A1)+bit(A0),b=2*bit(B1)+bit(B0);
    return {a,b,greater:Number(a>b),equal:Number(a===b),less:Number(a<b)};
  }
  function faultyDecoder(enable,A,B,faultType){
    if(!bits(enable,A,B)||!["ok","a-stuck-1","b-stuck-0"].includes(faultType))return null;
    const readA=faultType==="a-stuck-1"?1:bit(A);
    const readB=faultType==="b-stuck-0"?0:bit(B);
    const expected=decoder(enable,A,B),actual=decoder(enable,readA,readB);
    return {readA,readB,expected,actual,mismatch:expected.outputs.join("")!==actual.outputs.join("")};
  }
  const truthSorter=()=>Array.from({length:8},(_,i)=>{const p=(i>>2)&1,q=(i>>1)&1,r=i&1;return sorter(p,q,r);});
  const truthHalf=()=>Array.from({length:4},(_,i)=>halfAdder((i>>1)&1,i&1));
  const truthFull=()=>Array.from({length:8},(_,i)=>fullAdder((i>>2)&1,(i>>1)&1,i&1));
  window.MER3Lesson09Model={bit,sorter,halfAdder,fullAdder,decoder,comparator,faultyDecoder,truthSorter,truthHalf,truthFull};

  const set=(root,selector,value)=>{const el=root.querySelector(selector);if(el)el.textContent=String(value);};
  const paint=(button,label,val)=>{
    button.setAttribute("aria-pressed",String(val===1));
    button.dataset.on=String(val===1);
    button.textContent=label+": "+val+(val?" · aktivní":" · neaktivní");
  };
  function makeTable(root,target,labels,rows,active){
    const outlet=root.querySelector(target);
    if(!outlet)return;
    const table=document.createElement("table");
    table.className="resource-table mer-truth-table";
    const head=document.createElement("thead"),hrow=document.createElement("tr");
    labels.forEach(label=>{const cell=document.createElement("th");cell.textContent=label;cell.scope="col";hrow.appendChild(cell);});
    head.appendChild(hrow);table.appendChild(head);
    const body=document.createElement("tbody");
    rows.forEach((row,i)=>{
      const tr=document.createElement("tr");
      if(i===active){tr.className="is-current";tr.setAttribute("aria-current","true");}
      row.forEach(value=>{const td=document.createElement("td");td.textContent=String(value);tr.appendChild(td);});
      body.appendChild(tr);
    });
    table.appendChild(body);outlet.replaceChildren(table);
  }
  document.querySelectorAll("[data-sorter-model]").forEach(panel=>{
    let P=1,Q=1,R=0;
    const buttons=[["p","P · díl přítomen"],["q","Q · kvalita OK"],["r","R · porucha"]];
    function render(){
      const d=sorter(P,Q,R);
      buttons.forEach(([key,label])=>paint(panel.querySelector("[data-sorter-"+key+"]"),label,key==="p"?P:key==="q"?Q:R));
      set(panel,"[data-sorter-nr]",d.notFault);
      set(panel,"[data-sorter-pq]",d.pq);
      set(panel,"[data-sorter-result]",d.y);
      set(panel,"[data-sorter-word]",d.y?"PŘEDAT DÍL":"NEPŘEDÁVAT");
      set(panel,"[data-sorter-explain]",d.y?
        "Díl existuje, vyhovuje a není hlášena porucha. Logický povel je 1.":
        "Alespoň jedna nutná podmínka chybí. Logický povel je 0.");
      makeTable(panel,"[data-sorter-table]",["P","Q","R","Y"],truthSorter().map(x=>[x.P,x.Q,x.R,x.y]),4*P+2*Q+R);
    }
    buttons.forEach(([key])=>panel.querySelector("[data-sorter-"+key+"]").addEventListener("click",()=>{
      if(key==="p")P=1-P;if(key==="q")Q=1-Q;if(key==="r")R=1-R;render();
    }));
    panel.querySelector("[data-sorter-reset]").addEventListener("click",()=>{P=1;Q=1;R=0;render();});
    render();
  });
  document.querySelectorAll("[data-half-model]").forEach(panel=>{
    let A=1,B=1;
    function render(){
      const d=halfAdder(A,B);
      paint(panel.querySelector("[data-half-a]"),"Bit A",A);
      paint(panel.querySelector("[data-half-b]"),"Bit B",B);
      set(panel,"[data-half-sum]",d.sum);set(panel,"[data-half-carry]",d.carry);
      set(panel,"[data-half-eq]",A+" + "+B+" = "+String(d.carry)+String(d.sum)+"₂ ("+d.total+"₁₀)");
      makeTable(panel,"[data-half-table]",["A","B","S","C"],truthHalf().map(x=>[x.a,x.b,x.sum,x.carry]),2*A+B);
    }
    panel.querySelector("[data-half-a]").addEventListener("click",()=>{A=1-A;render();});
    panel.querySelector("[data-half-b]").addEventListener("click",()=>{B=1-B;render();});
    panel.querySelector("[data-half-reset]").addEventListener("click",()=>{A=1;B=1;render();});
    render();
  });
  document.querySelectorAll("[data-full-model]").forEach(panel=>{
    let A=1,B=1,Cin=1;
    function render(){
      const d=fullAdder(A,B,Cin);
      paint(panel.querySelector("[data-full-a]"),"Bit A",A);
      paint(panel.querySelector("[data-full-b]"),"Bit B",B);
      paint(panel.querySelector("[data-full-cin]"),"Přenos Cin",Cin);
      set(panel,"[data-full-s1]",d.s1);set(panel,"[data-full-c1]",d.c1);
      set(panel,"[data-full-c2]",d.c2);set(panel,"[data-full-sum]",d.sum);
      set(panel,"[data-full-cout]",d.carry);
      set(panel,"[data-full-eq]",A+" + "+B+" + "+Cin+" = "+d.carry+d.sum+"₂ ("+d.total+"₁₀)");
      makeTable(panel,"[data-full-table]",["A","B","Cin","S","Cout"],truthFull().map(x=>[x.a,x.b,x.cin,x.sum,x.carry]),4*A+2*B+Cin);
    }
    panel.querySelector("[data-full-a]").addEventListener("click",()=>{A=1-A;render();});
    panel.querySelector("[data-full-b]").addEventListener("click",()=>{B=1-B;render();});
    panel.querySelector("[data-full-cin]").addEventListener("click",()=>{Cin=1-Cin;render();});
    panel.querySelector("[data-full-reset]").addEventListener("click",()=>{A=1;B=1;Cin=1;render();});
    render();
  });
  document.querySelectorAll("[data-decoder-model]").forEach(panel=>{
    let E=1,A=0,B=1;
    const names=["D0","D1","D2","D3"];
    function render(){
      const d=decoder(E,A,B);
      paint(panel.querySelector("[data-dec-e]"),"Povolení E",E);
      paint(panel.querySelector("[data-dec-a]"),"Adresní bit A",A);
      paint(panel.querySelector("[data-dec-b]"),"Adresní bit B",B);
      names.forEach((name,i)=>{
        const el=panel.querySelector("[data-dec-out-"+i+"]");
        if(el){el.textContent=name+" = "+d.outputs[i];el.dataset.on=String(d.outputs[i]===1);}
      });
      set(panel,"[data-dec-word]",d.e?"Vybraná cesta: "+d.index:"Žádná cesta, E=0");
      set(panel,"[data-dec-explain]",d.e?
        "Právě jeden ze čtyř výstupů je aktivní. Který, určuje dvojková adresa A B.":
        "Žádný výstup není aktivní, i když je adresa nastavena. Všechna D0–D3 jsou nula.");
      const rows=[];
      for(let e=0;e<=1;e++)for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)rows.push([e,a,b,...decoder(e,a,b).outputs]);
      makeTable(panel,"[data-dec-table]",["E","A","B","D0","D1","D2","D3"],rows,4*E+2*A+B);
    }
    panel.querySelector("[data-dec-e]").addEventListener("click",()=>{E=1-E;render();});
    panel.querySelector("[data-dec-a]").addEventListener("click",()=>{A=1-A;render();});
    panel.querySelector("[data-dec-b]").addEventListener("click",()=>{B=1-B;render();});
    panel.querySelector("[data-dec-reset]").addEventListener("click",()=>{E=1;A=0;B=1;render();});
    render();
  });
  document.querySelectorAll("[data-compare-model]").forEach(panel=>{
    let A1=1,A0=0,B1=0,B0=1;
    const buttons=[["a1","A1"],["a0","A0"],["b1","B1"],["b0","B0"]];
    function render(){
      buttons.forEach(([name,label])=>paint(panel.querySelector("[data-compare-"+name+"]"),label,
        name==="a1"?A1:name==="a0"?A0:name==="b1"?B1:B0));
      const d=comparator(A1,A0,B1,B0);
      set(panel,"[data-compare-values]","A = "+A1+A0+"₂ = "+d.a+"; B = "+B1+B0+"₂ = "+d.b);
      set(panel,"[data-compare-gt]",d.greater);set(panel,"[data-compare-eq]",d.equal);set(panel,"[data-compare-lt]",d.less);
      set(panel,"[data-compare-why]",d.greater?"A je větší než B.":d.less?"A je menší než B.":"Obě dvoubitová čísla jsou stejná.");
    }
    buttons.forEach(([name])=>panel.querySelector("[data-compare-"+name+"]").addEventListener("click",()=>{
      if(name==="a1")A1=1-A1;if(name==="a0")A0=1-A0;if(name==="b1")B1=1-B1;if(name==="b0")B0=1-B0;render();
    }));
    panel.querySelector("[data-compare-reset]").addEventListener("click",()=>{A1=1;A0=0;B1=0;B0=1;render();});
    render();
  });
  document.querySelectorAll("[data-fault-model]").forEach(panel=>{
    let E=1,A=0,B=1,type="ok";
    function render(){
      paint(panel.querySelector("[data-fault-e]"),"Povolení E",E);
      paint(panel.querySelector("[data-fault-a]"),"Skutečný A",A);
      paint(panel.querySelector("[data-fault-b]"),"Skutečný B",B);
      const d=faultyDecoder(E,A,B,type);
      panel.querySelectorAll("[data-fault-type]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.faultType===type)));
      set(panel,"[data-fault-read]",d.readA+""+d.readB);
      set(panel,"[data-fault-expected]",d.expected.outputs.join(""));
      set(panel,"[data-fault-actual]",d.actual.outputs.join(""));
      set(panel,"[data-fault-diff]",d.mismatch?
        "NESOULAD: vybraná cesta neodpovídá skutečným adresním bitům.":
        "Výstupy se v tomto stavu shodují. Skrytá závada se přesto může projevit při jiné adrese.");
      set(panel,"[data-fault-why]",type==="ok"?"Bez zavedené poruchy.":
        type==="a-stuck-1"?"Vstup A čtený dekodérem zůstává v 1 bez ohledu na fyzický A.":
        "Vstup B čtený dekodérem zůstává v 0 bez ohledu na fyzický B.");
    }
    panel.querySelector("[data-fault-e]").addEventListener("click",()=>{E=1-E;render();});
    panel.querySelector("[data-fault-a]").addEventListener("click",()=>{A=1-A;render();});
    panel.querySelector("[data-fault-b]").addEventListener("click",()=>{B=1-B;render();});
    panel.querySelectorAll("[data-fault-type]").forEach(btn=>btn.addEventListener("click",()=>{type=btn.dataset.faultType;render();}));
    panel.querySelector("[data-fault-reset]").addEventListener("click",()=>{E=1;A=0;B=1;type="ok";render();});
    render();
  });
  document.querySelectorAll("[data-prediction-check]").forEach(panel=>{
    const input=panel.querySelector("[data-prediction-input]"),submit=panel.querySelector("[data-prediction-evaluate]"),
      status=panel.querySelector("[data-prediction-output]");
    if(!input||!submit||!status)return;
    submit.addEventListener("click",()=>{
      const answer=input.value.trim().replace(/\s+/g,"");
      if(!/^[01]{1,4}$/.test(answer)){status.textContent="Zadej 1–4 binární číslice, pouze 0 nebo 1.";return;}
      if(answer===panel.dataset.expected){status.textContent=panel.dataset.success||"Správně, zkontroluj postup v simulaci.";}
      else {status.textContent="Nesouhlasí. Zapiš mezivýsledky a zkus opravu, model zatím neodhalujeme.";}
    });
  });
  document.querySelectorAll("[data-quiz]").forEach(form=>{
    const fields=[...form.querySelectorAll("[data-answer]")],score=form.querySelector("[data-score]");
    form.addEventListener("submit",event=>{
      event.preventDefault();let correct=0;
      fields.forEach((field,index)=>{
        const selected=field.querySelector("input:checked"),info=field.querySelector("[data-feedback]");
        if(!info.dataset.explanation)info.dataset.explanation=info.textContent;
        const ok=Boolean(selected&&selected.value===field.dataset.answer);
        if(ok)correct++;
        info.hidden=false;
        info.textContent=(index+1)+". "+(!selected?"Bez odpovědi. ":ok?"Správně. ":"Chybně. ")+info.dataset.explanation;
      });
      if(score)score.textContent="Výsledek: "+correct+" z "+fields.length+".";
    });
    form.addEventListener("reset",()=>{
      if(score)score.textContent="";
      fields.forEach(field=>{const info=field.querySelector("[data-feedback]");if(info)info.hidden=true;});
    });
  });
})();
