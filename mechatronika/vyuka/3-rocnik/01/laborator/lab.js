"use strict";
/* Laboratoř používá stejné interaktivní modely a vykreslování jako výklad.
   Tlačítka pouze nastavují vstupy existujících komponent; model není duplikován. */
(function(){
  function click(selector){
    const button=document.querySelector(selector);
    if(button)button.click();
  }
  function changeCheckbox(id,checked){
    const input=document.getElementById(id);
    if(!input)return;
    input.checked=checked;
    input.dispatchEvent(new Event("change",{bubbles:true}));
  }
  function changeSlider(value){
    const input=document.getElementById("room-temperature");
    if(!input)return;
    input.value=String(value);
    input.dispatchEvent(new Event("input",{bubbles:true}));
  }
  const sortPresets={
    "metal-ok":["metal",true],
    "metal-fault":["metal",false],
    "other-fault":["other",false],
    "reset":["metal",true]
  };
  document.querySelectorAll("[data-sort-preset]").forEach(button=>{
    button.addEventListener("click",()=>{
      const values=sortPresets[button.dataset.sortPreset];
      if(!values)return;
      click('[data-material="'+values[0]+'"]');
      changeCheckbox("sensor-working",values[1]);
    });
  });
  const heatPresets={
    "timer-hot":["timer",26],
    "thermo-cold":["thermostat",18],
    "thermo-hot":["thermostat",26],
    "reset":["timer",18]
  };
  document.querySelectorAll("[data-heat-preset]").forEach(button=>{
    button.addEventListener("click",()=>{
      const values=heatPresets[button.dataset.heatPreset];
      if(!values)return;
      click('[data-mode="'+values[0]+'"]');
      changeSlider(values[1]);
    });
  });
})();
