"use strict";
(function(){
  const amps={
    "20-100":{input:20,gain:100},
    "25-100":{input:25,gain:100},
    "80-100":{input:80,gain:100},
    "100-200":{input:100,gain:200}
  };
  document.querySelectorAll("[data-preset-amp]").forEach(button=>button.addEventListener("click",()=>{
    const preset=amps[button.dataset.presetAmp];if(!preset)return;
    const input=document.getElementById("amp-input"),gain=document.getElementById("amp-gain");
    if(input){input.value=String(preset.input);input.dispatchEvent(new Event("input",{bubbles:true}));}
    if(gain){gain.value=String(preset.gain);gain.dispatchEvent(new Event("input",{bubbles:true}));}
  }));
  document.querySelectorAll("[data-preset-pressure]").forEach(button=>button.addEventListener("click",()=>{
    const pressure=document.getElementById("loop-pressure");
    if(!pressure)return;
    pressure.value=button.dataset.presetPressure;
    pressure.dispatchEvent(new Event("input",{bubbles:true}));
  }));

  // Pokročilý deterministický model. Šum je interval, nikoli náhodná hodnota.
  function measurement(inputMv,gain,offsetMv,noiseMv,maxOutputV=10){
    const args=[inputMv,gain,offsetMv,noiseMv,maxOutputV];
    if(args.some(x=>!Number.isFinite(x))||inputMv<0||gain<=0||offsetMv<0||noiseMv<0||maxOutputV<=0)return null;
    const clamp=v=>Math.max(0,Math.min(maxOutputV,v));
    const idealV=inputMv*gain/1000;
    const rawV=(inputMv+offsetMv)*gain/1000;
    const noisePeakV=noiseMv*gain/1000;
    const outputV=clamp(rawV);
    return {
      idealV,rawV,outputV,zeroV:clamp(offsetMv*gain/1000),
      errorV:outputV-idealV,noisePeakV,
      lowerV:clamp(rawV-noisePeakV),upperV:clamp(rawV+noisePeakV),
      saturated:rawV>maxOutputV,noiseMayClip:rawV+noisePeakV>maxOutputV
    };
  }
  window.MER3Lesson05AdvancedModel={measurement};
  const get=id=>document.getElementById(id);
  const fields={input:get("error-input"),gain:get("error-gain"),offset:get("error-offset"),noise:get("error-noise")};
  const cs=n=>new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
  function renderError(){
    if(!fields.input||!get("error-output"))return;
    const input=Number(fields.input.value),gain=Number(fields.gain.value),offset=Number(fields.offset.value),noise=Number(fields.noise.value);
    const x=measurement(input,gain,offset,noise);
    if(!x)return;
    get("error-input-label").textContent=cs(input)+" mV";
    get("error-gain-label").textContent=gain+"×";
    get("error-offset-label").textContent=cs(offset)+" mV";
    get("error-noise-label").textContent=cs(noise)+" mV";
    get("error-output").textContent=cs(x.outputV)+" V";
    get("error-ideal").textContent=cs(x.idealV)+" V";
    get("error-zero").textContent=cs(x.zeroV)+" V";
    get("error-delta").textContent=(x.errorV>=0?"+":"")+cs(x.errorV)+" V";
    get("error-noise-output").textContent="±"+cs(x.noisePeakV)+" V";
    get("error-range").textContent=cs(x.lowerV)+"–"+cs(x.upperV)+" V";
    get("error-state").textContent=x.saturated
      ?"SATURACE: ideální součet signálu a offsetu přesáhl 10 V. Vyšší vstupy nerozlišíme."
      :x.noiseMayClip?"Pozor: horní hranice rušení může narazit na 10 V."
      :"Nominální výstup je v modelovém rozsahu. U reálného zesilovače zkontroluj napájení a chyby.";
  }
  Object.values(fields).filter(Boolean).forEach(field=>field.addEventListener("input",renderError));
  const scenarios={
    ideal:[5,1000,0,0],
    offset:[5,1000,0.10,0],
    noise:[5,1000,0,0.05],
    saturation:[10,1500,0,0]
  };
  document.querySelectorAll("[data-error-preset]").forEach(button=>button.addEventListener("click",()=>{
    const values=scenarios[button.dataset.errorPreset];if(!values)return;
    for(const [key,value] of Object.entries({input:values[0],gain:values[1],offset:values[2],noise:values[3]})){
      if(fields[key])fields[key].value=String(value);
    }
    renderError();
  }));
  renderError();
})();