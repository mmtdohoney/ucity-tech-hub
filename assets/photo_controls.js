/* Photo-based training controls.
 * CSS isolates the physical fader from the supplied close-up and the knob
 * from the existing UCity ME-1 photo.
 * All values are symbolic exercises, not actual fader dB, ear level or routing. */
(function(){
'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const limit=v=>Number.isFinite(Number(v))?Math.max(0,Math.min(100,Math.round(Number(v)))):0;
function createMixer(){return {mix:'Main LR',foh1:72,foh2:72,stream1:75,stream2:0,looked:false,mute1:false,mute2:false,dcaMuted:false,selected:1,pafl:0}}
const groupMuted=(s,n)=>Boolean(s.dcaMuted&&[1,2].includes(n));
const muted=(s,n)=>Boolean(s['mute'+n]||groupMuted(s,n));
const output=(s,n,mix)=>muted(s,n)?0:limit(s[(mix==='Stream Aux'?'stream':'foh')+n]);
const sourceMix=s=>/^input:[12]$/.test(s.mix)?Number(s.mix.slice(-1)):0;
function selectMix(s,mix){
 if(!['Main LR','Stream Aux','input:1','input:2'].includes(mix))return false;
 s.mix=s.mix===mix?'Main LR':mix;
 if(s.mix==='Stream Aux'||sourceMix(s))s.looked=true;
 return true;
}
function keyAction(s,key,n){
 n=Number(n);
 if(key==='dca'){s.dcaMuted=!s.dcaMuted;return s.dcaMuted?'Vocal DCA muted: both assigned channels show the Muted light.':'Vocal DCA unmuted. Individually muted channels stay muted.'}
 if(![1,2].includes(n))return '';
 if(key==='mute'){s['mute'+n]=!s['mute'+n];return 'Vocal '+n+(s['mute'+n]?' muted in all mixes.':' direct mute cleared.');}
 if(key==='sel'){s.selected=n;return 'Selected Vocal '+n+' for channel processing.'}
 if(key==='pafl'){s.pafl=s.pafl===n?0:n;return s.pafl?'Vocal '+n+' sent to the engineer’s headphones (visual only).':'Headphone solo cleared.'}
 if(key==='mix'){selectMix(s,'input:'+n);return sourceMix(s)?'Input Mix: use the Stream Aux send below; channel faders still control the room.':'Returned to Main LR.'}
 return '';
}
function key(label,action,n,on,title){
 return '<button type="button" class="dlive-key dlive-key-'+esc(action)+'" data-lact="dlive-'+esc(action)+'" data-val="'+n+'" aria-pressed="'+Boolean(on)+'" aria-label="'+esc(title)+'"><span>'+esc(label)+'</span></button>';
}
function fader(name,label,value,s){
 const n=limit(value),channel=/^vocal[12]$/.test(name)?Number(name.slice(-1)):0;
 const signal=s&&channel?75:n;
 const buttons=s&&channel?'<div class="dlive-key-bank">'+
 key('Mute','mute',channel,s['mute'+channel],label+' direct mute')+
 '<div class="dlive-group-indicator" role="status"><i class="'+(groupMuted(s,channel)?'on':'')+'" aria-hidden="true"></i><span>Muted'+(groupMuted(s,channel)?' · ON':' · off')+'</span></div>'+
 key('Sel','sel',channel,s.selected===channel,label+' select processing')+
 key('Mix','mix',channel,sourceMix(s)===channel,label+' input Mix')+
 key('PAFL','pafl',channel,s.pafl===channel,label+' headphone PAFL')+'</div>':'';
 return '<div class="dlive-strip" data-photo-strip="'+esc(name)+'"><div class="dlive-scribble">'+esc(label)+(s&&channel?'<small>DCA · Vocals</small>':'')+'</div>'+buttons+
 '<div class="dlive-strip-body"><div class="dlive-leds" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<i class="'+(i<Math.ceil(signal/100*12)?'lit':'')+'"></i>').reverse().join('')+'</div>'+
 '<div class="dlive-fader-bed"><div class="dlive-tick-scale" aria-hidden="true"></div><div class="dlive-fader-slot" aria-hidden="true"></div>'+
 '<input class="dlive-photo-fader" type="range" min="0" max="100" step="1" data-lchange="'+esc(name)+'" value="'+n+'" aria-label="'+esc(label)+' practice fader" aria-valuetext="'+n+' percent practice position"></div></div>'+
 '<span class="dlive-level">'+n+'%</span>'+(s&&channel?'<div class="dlive-mini-output"><span>Room <b data-strip-out="'+channel+'-house">'+output(s,channel,'Main LR')+'%</b></span><span>Stream <b data-strip-out="'+channel+'-stream">'+output(s,channel,'Stream Aux')+'%</b></span></div>':'')+'</div>';
}
function setMix(s,name,value){
 if(name==='source-send'&&sourceMix(s)){s['stream'+sourceMix(s)]=limit(value);return true}
 if(!['vocal1','vocal2'].includes(name))return false;
 s[(s.mix==='Stream Aux'?'stream':'foh')+name.slice(-1)]=limit(value);return true;
}
function stats(s){return {house:Math.round((output(s,1,'Main LR')+output(s,2,'Main LR'))/2),stream:Math.round((output(s,1,'Stream Aux')+output(s,2,'Stream Aux'))/2)}}
function refreshStrip(input,s){
 const n=limit(input.value),strip=input.closest('[data-photo-strip]');if(!strip)return;
 input.setAttribute('aria-valuetext',n+' percent practice position');
 const value=strip.querySelector('.dlive-level');if(value)value.textContent=n+'%';
 const signal=s.selected&&input.dataset?.lchange?.startsWith('vocal')?75:n;
 const leds=[...strip.querySelectorAll('.dlive-leds i')];leds.forEach((el,i)=>el.classList.toggle('lit',i>=leds.length-Math.ceil(signal/100*leds.length)));
 const panel=strip.closest('.lab-dual');if(!panel)return;
 const levels=stats(s);
 for(const [k,v] of Object.entries(levels)){
  const row=panel.querySelector('[data-photo-output="'+k+'"]');
  if(row){row.querySelector('i').style.width=v+'%';row.querySelector('b').textContent=v+'%'}
 }
 for(const n of [1,2]){
  const el=panel.querySelector('[data-photo-voice="'+n+'"]');if(!el)continue;
  const v=output(s,n,'Stream Aux'),good=v>40;
  for(const [k,m] of [['house','Main LR'],['stream','Stream Aux']]){const mini=panel.querySelector('[data-strip-out="'+n+'-'+k+'"]');if(mini)mini.textContent=output(s,n,m)+'%'}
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
window.UCITY_PHOTO_CONTROLS={createMixer,groupMuted,muted,output,sourceMix,selectMix,keyAction,fader,setMix,stats,refreshStrip,rotary,rotaryOptions,rotaryValue,refreshRotary};
})();
