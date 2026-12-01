"use strict";
(function(){
  const detectorPresets={
    "inductive-steel-4":{sensor:"inductive",material:"steel",distance:4},
    "inductive-plastic-4":{sensor:"inductive",material:"plastic",distance:4},
    "capacitive-plastic-6":{sensor:"capacitive",material:"plastic",distance:6},
    "optical-plastic-30":{sensor:"optical",material:"plastic",distance:30},
    "mechanical-steel-0":{sensor:"mechanical",material:"steel",distance:0}
  };
  document.querySelectorAll("[data-preset-detector]").forEach(button=>button.addEventListener("click",()=>{
    const preset=detectorPresets[button.dataset.presetDetector];if(!preset)return;
    const sensor=document.querySelector('[data-sensor="'+preset.sensor+'"]');
    const material=document.getElementById("detector-material");
    const distance=document.getElementById("detector-distance");
    if(sensor)sensor.click();
    if(material){material.value=preset.material;material.dispatchEvent(new Event("change",{bubbles:true}));}
    if(distance){distance.value=String(preset.distance);distance.dispatchEvent(new Event("input",{bubbles:true}));}
  }));
  const rpmPresets={
    "135-1-1":{rpm:135,ppr:1,time:1},
    "135-20-1":{rpm:135,ppr:20,time:1},
    "135-1-5":{rpm:135,ppr:1,time:5},
    "600-6-0.2":{rpm:600,ppr:6,time:0.2}
  };
  document.querySelectorAll("[data-preset-rpm]").forEach(button=>button.addEventListener("click",()=>{
    const preset=rpmPresets[button.dataset.presetRpm];if(!preset)return;
    const rpm=document.getElementById("rpm-actual");
    const ppr=document.getElementById("rpm-ppr");
    const time=document.getElementById("rpm-window");
    if(rpm){rpm.value=String(preset.rpm);rpm.dispatchEvent(new Event("input",{bubbles:true}));}
    if(ppr){ppr.value=String(preset.ppr);ppr.dispatchEvent(new Event("change",{bubbles:true}));}
    if(time){time.value=String(preset.time);time.dispatchEvent(new Event("change",{bubbles:true}));}
  }));
})();