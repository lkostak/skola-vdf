"use strict";
(function(){
  document.querySelectorAll("[data-preset-media]").forEach(button=>button.addEventListener("click",()=>{
    const [media,command]=button.dataset.presetMedia.split("-");
    const medium=document.querySelector('[data-media="'+media+'"]');
    const signal=document.querySelector('[data-command="'+command+'"]');
    if(medium)medium.click();
    if(signal)signal.click();
  }));
  const cases={
    "pneumatic-32":{medium:"pneumatic",diameter:"32"},
    "pneumatic-64":{medium:"pneumatic",diameter:"64"},
    "hydraulic-32":{medium:"hydraulic",diameter:"32"}
  };
  document.querySelectorAll("[data-preset-force]").forEach(button=>button.addEventListener("click",()=>{
    const setting=cases[button.dataset.presetForce];if(!setting)return;
    const medium=document.querySelector('[data-force-media="'+setting.medium+'"]');
    const diameter=document.getElementById("force-diameter");
    if(medium)medium.click();
    if(diameter){diameter.value=setting.diameter;diameter.dispatchEvent(new Event("input",{bubbles:true}));}
  }));
})();