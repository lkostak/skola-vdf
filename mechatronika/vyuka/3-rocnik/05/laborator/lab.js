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
})();