/* Training-only model inspired by the UCity keyboard monitor incident.
   No hardware connection, live signal, sound-pressure calibration or actual
   channel map. The sample channel names and faults are fictional. */
(function(){
'use strict';
const sources=['Unassigned','Bass','Drums','Vocal A','Vocal B','Vocal C','Keys','Guitar'];
const newKey=(source='Unassigned',level='Off',pan='Center',muted=false)=>({source,level,pan,muted});
const create=()=>({
 selected:0,master:'High',local:'Low',ears:'Right only',setup:false,compared:false,verified:false,
 keys:[newKey('Bass','Balanced'),newKey('Drums','Balanced'),newKey('Vocal A','Balanced'),
       newKey(),newKey('Vocal C','Balanced','Left',true),newKey('Keys','Balanced'),newKey('Guitar','Low'),
       ...Array.from({length:9},()=>newKey())]
});
function hearing(s,source){
 const key=s.keys.find(k=>k.source===source);
 if(!key||key.muted||key.level==='Off'||s.master==='Minimum')return {left:false,right:false};
 return {left:s.ears!=='Right only'&&key.pan!=='Right',right:s.ears!=='Left only'&&key.pan!=='Left'};
}
function balanced(s){
 return ['Vocal A','Vocal B','Vocal C'].every(source=>{
  const key=s.keys.find(k=>k.source===source),ears=hearing(s,source);
  return key&&key.level==='Balanced'&&!key.muted&&key.pan==='Center'&&ears.left&&ears.right;
 });
}
function evaluate(s){
 if(!s.compared)return ['warn','First ask whether another musician can hear the voices. That tells you whether the missing sound is limited to the Keys station.'];
 if(s.master==='High'||s.local==='High'||s.keys.some(k=>k.level==='High'))return ['danger','Turn down any High settings in this practice mix. The Local Mic is independent of Master Level. Turning up the overall mix cannot repair a missing source.'];
 if(s.setup)return ['warn','You are in the practice source assignment menu. Exit Setup when you finish assigning the correct source.'];
 if(!s.keys.some(k=>k.source==='Vocal B'))return ['warn','Vocal B is present in other monitors but is not assigned to a key here. Find an unassigned key and inspect its source.'];
 const b=s.keys.find(k=>k.source==='Vocal B'),c=s.keys.find(k=>k.source==='Vocal C');
 if(!c||c.muted)return ['warn','Vocal C is missing or muted in this personal mix. Select the key and check its mute status.'];
 if(b.muted)return ['warn','Vocal B is assigned but muted. Select its key and check Mute.'];
 if(s.ears!=='Both earpieces')return ['warn','The example player has one ear uncovered. Choose both earpieces for the safer practice approach; use low comfortable levels, not more volume.'];
 if(b.pan!=='Center'||c.pan!=='Center')return ['warn','Check the left/right position of both missing singers. For this example, center the voices so both ears receive them.'];
 if(s.master==='Minimum')return ['warn','The practice output is still at minimum. After leaving Setup, choose Low for the simulated listening check.'];
 if(!balanced(s))return ['warn','Check the individual source levels. In this visual model, Balanced represents an audible contribution, not a real-world volume setting.'];
 if(!s.verified)return ['warn','The three singers now reach both simulated ears. Ask the player to confirm the result, using Verify personal mix.'];
 return ['success','Practice complete: both missing voices are restored to the personal mix. The house mix is unchanged. These example levels and key assignments are not UCity’s real settings.'];
}
function update(s,act,v){
 const k=s.keys[s.selected];let note='';
 if(act==='select'){const index=Number(v);if(Number.isInteger(index)&&index>=0&&index<s.keys.length)s.selected=index;return ''}
 if(act==='compare'){s.compared=true;return 'Other musicians can hear all three singers. Stay at the Keys personal mixer; do not change the house mix.'}
 if(act==='verify'){
  s.verified=s.compared&&!s.setup&&s.master==='Low'&&s.local!=='High'&&s.ears==='Both earpieces'&&!s.keys.some(k=>k.level==='High')&&balanced(s);
  return s.verified?'Both missing voices are present in both simulated ears.':'The mix is not ready yet. Check the status and correct the remaining problem.';
 }
 if(act==='setup'){
  if(s.setup){s.setup=false;s.verified=false;return 'Returned to normal mix controls.'}
  if(s.master!=='Minimum'||s.local!=='Off')return 'Training safety check: lower Master to Minimum and Local Mic to Off before entering Setup.';
  s.setup=true;s.verified=false;return 'Setup opened. Choose a numbered key, then its source.';
 }
 if(act==='source'){
  if(!s.setup||s.master!=='Minimum'||s.local!=='Off'||!sources.includes(v))return 'Lower both volume controls and enter Setup before assigning a source in this exercise.';
  if(v!=='Unassigned'&&s.keys.some((other,i)=>i!==s.selected&&other.source===v))return 'That source already has a key in this simplified exercise. Select a different source.';
  k.source=v;k.level='Off';k.pan='Center';k.muted=false;note=v==='Unassigned'?'Key cleared.':'Assigned '+v+'. Exit Setup to adjust its level.';
 }else if(act==='master'&&['Minimum','Low','High'].includes(v)){
  s.master=v;if(s.setup&&v!=='Minimum')note='Keep the master down while changing assignments.';
 }else if(act==='local'&&['Off','Low','High'].includes(v))s.local=v;
 else if(act==='ears'&&['Both earpieces','Right only','Left only'].includes(v))s.ears=v;
 else if(!s.setup&&k.source!=='Unassigned'){
  if(act==='level'&&['Off','Low','Balanced','High'].includes(v))k.level=v;
  else if(act==='pan'&&['Left','Center','Right'].includes(v))k.pan=v;
  else if(act==='mute')k.muted=!k.muted;
  else return '';
 }else return 'Select an assigned key and leave Setup to adjust its mix.';
 s.verified=false;return note;
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function select(label,key,opts,current,disabled=false){
 return '<label class="me1-field"><span>'+esc(label)+'</span><select data-lchange="me1-'+key+'" '+(disabled?'disabled':'')+'>'+opts.map(o=>'<option'+(o===current?' selected':'')+'>'+esc(o)+'</option>').join('')+'</select></label>';
}
function btn(label,key,value='',extra=''){
 return '<button type="button" class="me1-btn '+extra+'" data-lact="me1-'+key+'" data-val="'+esc(value)+'">'+esc(label)+'</button>';
}
function render(s){
 const k=s.keys[s.selected];
 const keyGrid=s.keys.map((k,i)=>'<button type="button" class="me1-key'+(s.selected===i?' selected':'')+(k.muted?' muted':'')+'" data-lact="me1-select" data-val="'+i+'" aria-pressed="'+(s.selected===i)+'"><span class="me1-key-num">'+(i+1)+'</span><b>'+esc(k.source)+'</b><small>'+esc(k.muted?'Muted':k.source==='Unassigned'?'No source':k.level)+'</small></button>').join('');
 const readings=['Vocal A','Vocal B','Vocal C'].map(n=>{
  const e=hearing(s,n);
  return '<div class="me1-hearing-row"><b>'+n+'</b><span class="me1-ear '+(e.left?'present':'')+'">'+(e.left?'Present':'Missing')+'</span><span class="me1-ear '+(e.right?'present':'')+'">'+(e.right?'Present':'Missing')+'</span></div>';
 }).join('');
 const isEmpty=k.source==='Unassigned';
 const knob=(label,key,opts,current)=>'<div class="me1-knob-row">'+(window.UCITY_PHOTO_CONTROLS?window.UCITY_PHOTO_CONTROLS.rotary(label,key,opts,current):'<span class="me1-knob" aria-hidden="true" style="--knob-turn:'+(-130+Math.max(0,opts.indexOf(current))/(opts.length-1)*260)+'deg"></span>')+select(label,key,opts,current)+'</div>';
 const bars=k.source==='Unassigned'||k.muted?0:({Off:0,Low:3,Balanced:6,High:9}[k.level]||0);
 return '<div class="lab-brief"><b>The situation</b><p>The Keys player hears bass, drums and Vocal A but is missing two singers. This fictional practice setup uses a missing source and a muted, off-center source. The real UCity key numbers and settings were not recorded.</p></div>'+
 '<div class="me1-scope"><div><b>House mix</b><span>Working · leave unchanged</span></div><div><b>Other musician</b><span>'+ (s.compared?'All 3 singers present':'Not checked')+'</span></div>'+btn(s.compared?'Check again':'Check another musician','compare')+'</div>'+
 '<div class="me1-workspace"><section class="me1-device" aria-label="Sample personal mixer controls"><div class="me1-title"><div><b>Keys personal mixer</b><small>ME-1 practice model</small></div><span class="me1-mode">'+(s.setup?'SETUP':'MIX')+'</span></div>'+
 '<div class="me1-screen"><span>KEY '+(s.selected+1)+'</span><strong>'+esc(k.source)+'</strong><div><span>Level: '+esc(k.level)+'</span><span>Pan: '+esc(k.pan)+'</span><span>'+(k.muted?'MUTED':'')+'</span></div><div class="me1-meter-strip" aria-hidden="true">'+Array.from({length:9},(_,i)=>'<i class="'+(i<bars?'on':'')+'"></i>').join('')+'</div></div>'+
 '<div class="me1-keygrid" aria-label="Sixteen example Select keys">'+keyGrid+'</div>'+
 '<p class="me1-note">Swipe left or right across a volume knob to turn it, or use its menu.</p><div class="me1-main-controls">'+knob('Local Mic','local',['Off','Low','High'],s.local)+knob('Master Level','master',['Minimum','Low','High'],s.master)+'</div>'+
 '<div class="me1-selected-controls"><div class="me1-control-heading"><b>'+ (s.setup?'Key Setup → Source':'Selected source')+'</b>'+btn(s.setup?'Exit Setup (Group)':'Enter Setup (Shift + Group)','setup','','me1-setup')+'</div>'+
 (s.setup?'<p>Choose the input you want this numbered key to control.</p>'+select('Key source','source',sources,k.source):'<p>Tap a numbered key, then adjust that source only.</p><div class="me1-main-controls">'+select('Level','level',['Off','Low','Balanced','High'],k.level,isEmpty)+select('Pan (press + turn rotary)','pan',['Left','Center','Right'],k.pan,isEmpty)+'</div>'+(isEmpty?'<p>This key has no source assigned.</p>':btn(k.muted?'Unmute source':'Mute source','mute','',k.muted?'me1-muted':'') ))+
 '</div><p class="me1-note">Practice values are symbolic, not real dB levels. On the actual ME-1, turn the rotary for Level and press while turning for Pan. Lower both volume controls before altering assignments.</p></section>'+
 '<section class="me1-monitor" aria-label="Personal mix check"><h3>What the player can hear</h3>'+select('Earpieces worn','ears',['Right only','Left only','Both earpieces'],s.ears)+'<div class="me1-hearing"><div class="me1-hearing-row me1-table-head"><span>Source</span><span>Left ear</span><span>Right ear</span></div>'+readings+'</div><p class="me1-note">The indicators show the simplified signal path only; they do not measure hearing exposure or play audio.</p>'+btn('Verify personal mix','verify','','me1-primary')+
 '<p class="me1-note">Prefer both well-fitting earpieces at the lowest useful level. Do not turn up the entire mix to overcome missing voices.</p><a href="https://support.allen-heath.com/hc/en-gb/articles/40901208174481-ME-1-Getting-Started-Guide" target="_blank" rel="noopener noreferrer">Official ME-1 getting started guide ↗</a></section></div><details class="me1-photo"><summary>Compare with the real UCity Keys ME-1</summary><a href="assets/images/me1-keys.webp" target="_blank" rel="noopener"><img src="assets/images/me1-keys.webp" loading="lazy" alt="Actual Keys Allen and Heath ME-1 with sixteen numbered keys, yellow display and rotary controls"></a><p>Real photo: Local Mic and Master Level are physical knobs; numbered keys choose the source. Swipe left or right across either photographed volume knob to turn it, or use the dropdown. The values are symbolic; key assignments are examples.</p></details>';
}
window.UCITY_ME1_LAB={create,evaluate,update,render,hearing};
})();
