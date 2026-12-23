/* Photo-based training controls.
 * Images are the UCity photos already distributed with the project. CSS isolates
 * the physical cap/knob in the image; neither image is a manufacturer stock copy.
 * All values are symbolic exercises, not actual fader dB, ear level or routing. */
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const limit=v=>Number.isFinite(Number(v))?Math.max(0,Math.min(100,Math.round(Number(v)))):0;
function fader(name,label,value){
 const n=limit(value);
 return '<div class="dlive-strip" data-photo-strip="'+esc(name)+'"><div class="dlive-scribble">'+esc(label)+'</div>'+
 '<div class="dlive-strip-body"><div class="dlive-leds" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<i class="'+(i<Math.ceil(n/100*12)?'lit':'')+'"></i>').reverse().join('')+'</div>'+
 '<div class="dlive-fader-bed"><div class="dlive-tick-scale" aria-hidden="true"></div><div class="dlive-fader-slot" aria-hidden="true"></div>'+
 '<input class="dlive-photo-fader" type="range" min="0" max="100" step="1" data-lchange="'+esc(name)+'" value="'+n+'" aria-label="'+esc(label)+' practice fader" aria-valuetext="'+n+' percent practice position"></div></div>'+
 '<span class="dlive-level">'+n+'%</span></div>';
}
function setMix(s,name,value){
 if(!['vocal1','vocal2'].includes(name))return false;
 s[(s.mix==='Stream Aux'?'stream':'foh')+name.slice(-1)]=limit(value);return true;
}
function stats(s){return {house:Math.round((s.foh1+s.foh2)/2),stream:Math.round((s.stream1+s.stream2)/2)}}
function refreshStrip(input,s){
 const n=limit(input.value),strip=input.closest('[data-photo-strip]');if(!strip)return;
 input.setAttribute('aria-valuetext',n+' percent practice position');
 const value=strip.querySelector('.dlive-level');if(value)value.textContent=n+'%';
 const leds=[...strip.querySelectorAll('.dlive-leds i')];leds.forEach((el,i)=>el.classList.toggle('lit',i>=leds.length-Math.ceil(n/100*leds.length)));
 const panel=strip.closest('.lab-dual');if(!panel)return;
 const levels=stats(s);
 for(const [k,v] of Object.entries(levels)){
  const row=panel.querySelector('[data-photo-output="'+k+'"]');
  if(row){row.querySelector('i').style.width=v+'%';row.querySelector('b').textContent=v+'%'}
 }
 for(const n of [1,2]){
  const el=panel.querySelector('[data-photo-voice="'+n+'"]');if(!el)continue;
  const v=s['stream'+n],good=v>40;
  el.classList.toggle('good',good);el.classList.toggle('bad',!good);el.textContent=(good?'●':'○')+' Vocal '+n+': '+v+'%';
 }
}
function rotary(label,key,options,current){
 const index=Math.max(0,options.indexOf(current)), max=options.length-1, angle=-130+(max?index/max:0)*260;
 return '<div class="me1-photo-rotary" style="--knob-angle:'+angle+'deg"><span class="me1-photo-knob" aria-hidden="true"></span>'+
 '<input type="range" min="0" max="'+max+'" step="1" value="'+index+'" data-me1-rotary="'+esc(key)+'" aria-label="'+esc(label)+' practice rotary control (swipe left or right)" aria-valuetext="'+esc(current)+'"></div>';
}
function rotaryOptions(key){return key==='master'?['Minimum','Low','High']:key==='local'?['Off','Low','High']:key==='level'?['Off','Low','Balanced','High']:key==='pan'?['Left','Center','Right']:[];}
function rotaryValue(key,value){const opts=rotaryOptions(key);return opts[Math.round(Number(value))]??null;}
function refreshRotary(input){
 const key=input.dataset.me1Rotary,opts=rotaryOptions(key),selected=rotaryValue(key,input.value);
 if(selected===null||opts.length<2)return false;
 const wrap=input.closest('.me1-photo-rotary');wrap?.style.setProperty('--knob-angle',(-130+Number(input.value)/(opts.length-1)*260)+'deg');
 input.setAttribute('aria-valuetext',selected);
 const row=input.closest('.me1-knob-row'),select=row?.querySelector('select');if(select)select.value=selected;
 return true;
}
window.UCITY_PHOTO_CONTROLS={fader,setMix,stats,refreshStrip,rotary,rotaryOptions,rotaryValue,refreshRotary};
})();
