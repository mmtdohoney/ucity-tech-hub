/* UCity — a local-only, interactive ProPresenter Sunday playlist training room. */
(function(){'use strict';
const root=document.getElementById('builder-page');if(!root)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const originals=[
 {title:'We Praise You',kind:'Song',origin:'Library'},
 {title:'Come Thou Long Expected Jesus',kind:'Song',origin:'Library'},
 {title:'Noel',kind:'Song',origin:'Library'},
 {title:'Holy Forever',kind:'Song',origin:'Library'},
 {title:'O Come All Ye Faithful',kind:'Song',origin:'Library'},
 {title:'O Holy Night',kind:'Song',origin:'Library'},
 {title:'Announcement Loop',kind:'Media',origin:'Library'},
 {title:'Intro Countdown',kind:'Media',origin:'Library'},
 {title:'Live Announcements',kind:'Presentation',origin:'Library'},
 {title:'Community Break',kind:'Presentation',origin:'Library'},
 {title:'Prayer and Benediction',kind:'Presentation',origin:'Library'},
 {title:'Sermon Slides',kind:'Presentation',origin:'Library'}
];
// Sample titles are based on past booth screenshots; this is NOT a sync with ProPresenter or MultiTracks.
const defaults=()=>[
 {title:'Announcement Loop',type:'Media',source:'Example Library',ready:true},
 {title:'Intro Countdown',type:'Media',source:'Example Library',ready:true},
 {title:'Opening Worship — Song 1',type:'Song',source:'Placeholder',ready:false},
 {title:'Opening Worship — Song 2',type:'Song',source:'Placeholder',ready:false},
 {title:'Opening Worship — Song 3',type:'Song',source:'Placeholder',ready:false},
 {title:'Live Announcements',type:'Presentation',source:'Example Library',ready:true},
 {title:'Community Break',type:'Presentation',source:'Example Library',ready:true},
 {title:'Sermon Slides',type:'Presentation',source:'Example Library',ready:true},
 {title:'Closing Worship — Song',type:'Song',source:'Placeholder',ready:false},
 {title:'Prayer and Benediction',type:'Presentation',source:'Example Library',ready:true},
 {title:'Announcement Loop',type:'Media',source:'Example Library',ready:true}
].map((x,i)=>({...x,id:'s-'+i}));
const key='ucity:service-builder:v2';let state;
try{let s=JSON.parse(localStorage.getItem(key)||'null');state=s&&Array.isArray(s.items)&&s.items.length<80?s:{name:'Sunday service — practice',items:defaults(),selected:2,tab:'Library',query:'',counter:50};}catch{state={name:'Sunday service — practice',items:defaults(),selected:2,tab:'Library',query:'',counter:50};}
const rehearsal=window.UCITY_SUNDAY_REHEARSAL;let feedback='', previewIndex=0, mobilePane='playlist', run=rehearsal?.create();const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
function stats(){const missing=state.items.filter(x=>!x.ready).length;return {missing,total:state.items.length,done:state.items.length-missing};}
function available(){const q=state.query.trim().toLowerCase();return originals.filter(x=>(state.tab!=='MultiTracks'||x.kind==='Song')&&(!q||x.title.toLowerCase().includes(q)));}
function moveItem(from,to){
 if(from===to||from<0||to<0||from>=state.items.length||to>=state.items.length)return false;
 const selectedId=state.items[state.selected]?.id;
 const [item]=state.items.splice(from,1);state.items.splice(to,0,item);
 state.selected=Math.max(0,state.items.findIndex(x=>x.id===selectedId));
 feedback='Moved '+item.title+' to position '+(to+1)+'.';save();render();return true;
}
function samplePreview(item){
 if(!item)return '<p class="builder-muted">Select an item in the playlist.</p>';
 const slides=item.type==='Song'?['Verse 1','Chorus','Verse 2','Chorus','Bridge']:item.type==='Media'?['Media cue']:item.type==='Header'?['Section marker']:['Opening slide','Main slide','Closing slide'];
 previewIndex=Math.min(previewIndex,slides.length-1);
 return '<div class="builder-preview"><div class="builder-preview-heading"><b>Presentation preview</b><small>Example slides only</small></div><div class="builder-preview-screen"><span>'+esc(item.ready?item.title:'Choose content for this item')+'</span><small>'+esc(slides[previewIndex])+'</small></div><div class="builder-thumbnails">'+slides.map((label,i)=>'<button type="button" class="builder-thumb" data-preview="'+i+'" aria-pressed="'+(i===previewIndex)+'"><span class="builder-thumb-screen">'+esc(label)+'</span><small>'+(i+1)+' · '+esc(label)+'</small></button>').join('')+'</div></div>';
}
function render(){const s=stats(),selected=state.items[state.selected];if(rehearsal)previewIndex=Math.max(0,Math.min(previewIndex,rehearsal.slides(selected).length-1));root.innerHTML=`

<h1 class="section-title">Build a Sunday service</h1>
<p class="lede">Practice building a service: find songs, fill the playlist and check the order. Nothing here changes real equipment or songs.</p>
<div class="builder-banner"><b>Practice only</b><span>No live accounts or equipment are connected.</span></div>
<div class="builder-guide"><details><summary>Actual Mac: the easiest way to build the day</summary><ol>
<li>Open ProPresenter. In the left Playlist pane, choose last week's <b>UCity Sunday Template</b> or create a Playlist from your church's saved template. Never overwrite a live service accidentally.</li>
<li>Retain reusable items: Announcement Loop, Intro Countdown, Live Announcements, Community Break, Sermon Slides, Prayer/Benediction and the closing loop, as needed.</li>
<li>For songs, first press <kbd>⌘ F</kbd> (Quick Search), choose <b>ProPresenter Libraries</b>, type the title and select the existing presentation. Drag it into the desired place in the playlist; <kbd>⌘ Return</kbd> can add a library result to the selected playlist.</li>
<li>If the song is absent from the local ProPresenter library, change Quick Search to <b>MultiTracks</b>, search by song title and use the account's available import action. Choose the desired lyric layout, then insert the imported presentation into the playlist. MultiTracks import permissions depend on your connected subscription.</li>
<li>For each song, inspect <b>Master Groups</b> (Verse, Chorus, Bridge, Vamp) and choose the correct <b>Arrangement</b> for that service. Repeated choruses are references, not independent copies.</li>
<li>Use <b>Reflow</b> to adjust slide/line breaks and <b>Edit</b> or a <b>Theme</b> for typography. Return to <b>Show</b> when finished. Verify both Projector and Lower Thirds Looks before rehearsal.</li>
<li>Walk the whole playlist in order, checking missing-media warnings, sermon slides, announcements, timers, cues, and a blank/clear moment before the message. Make a rehearsal-safe backup.</li>
</ol><p><a href="https://support.renewedvision.com/hc/en-us/articles/9808905773715-How-to-Use-Quick-Search-within-ProPresenter" target="_blank" rel="noopener noreferrer">Official Quick Search guide ↗</a> · <a href="https://support.renewedvision.com/hc/en-us/articles/360041344234-Building-your-Playlist-in-ProPresenter" target="_blank" rel="noopener noreferrer">Official playlist guide ↗</a> · <a href="https://support.renewedvision.com/hc/en-us/articles/4412207810323-MultiTracks-Integration" target="_blank" rel="noopener noreferrer">Official MultiTracks integration ↗</a></p></details></div>
<div class="builder-workspace-bar"><span>▤ Service workspace</span><span>${s.done} of ${s.total} items ready</span></div>
<div class="builder-pane-tabs" aria-label="Workshop areas">${[['playlist','1. Playlist'],['library','2. Find content'],['slides','3. Slides & outputs']].map(([tab,label])=>'<button type="button" data-pane="'+tab+'" aria-pressed="'+(tab===mobilePane)+'">'+label+'</button>').join('')}</div>
${feedback?'<div class="builder-feedback builder-workspace-feedback" role="status">'+esc(feedback)+'</div>':''}<div class="builder-layout" data-pane="${mobilePane}"><section class="builder-panel builder-playlist-panel" aria-label="Service running order">
<div class="builder-header"><h2>Service playlist</h2><span>${s.done}/${s.total} assigned</span></div>
<label for="builder-name" class="builder-label">Rehearsal playlist name</label><input id="builder-name" class="builder-input" value="${esc(state.name)}" maxlength="100">
<p class="builder-muted">Tap a row to select it. Hold the grip ⠿ and drag to move it, or use ↑ / ↓.</p>
<div class="builder-mobile-jump"><button type="button" class="outline-btn" data-action="find">Find content for selected item ↓</button></div><div class="builder-sequence">${state.items.map((x,i)=>`<div class="builder-item ${i===state.selected?'selected':''} ${x.ready?'ready':'pending'}" data-choose="${i}"><button type="button" class="builder-grip" data-drag-index="${i}" aria-label="Hold and drag ${esc(x.title)}; use arrow buttons to move with keyboard" title="Hold and drag to move"><span aria-hidden="true">⠿</span><small>${i+1}</small></button><button type="button" class="builder-item-copy" data-choose="${i}" aria-pressed="${i===state.selected}"><b>${esc(x.title)}</b><small>${esc(x.type)} · ${x.ready?'Linked':'Needs content'}</small></button><div class="builder-buttons"><button type="button" data-move="${i}" data-dir="-1" title="Move up" aria-label="Move ${esc(x.title)} up" ${i===0?'disabled':''}>↑</button><button type="button" data-move="${i}" data-dir="1" title="Move down" aria-label="Move ${esc(x.title)} down" ${i===state.items.length-1?'disabled':''}>↓</button><button type="button" data-remove="${i}" title="Remove from practice playlist" aria-label="Remove ${esc(x.title)}">×</button></div></div>`).join('')}</div>
<div class="builder-mobile-jump"><button type="button" class="outline-btn" data-action="find">Find content for selected item ↓</button></div><div class="builder-actions"><button type="button" data-add="Song">+ Song</button><button type="button" data-add="Presentation">+ Presentation</button><button type="button" data-add="Media">+ Media</button><button type="button" data-add="Header">+ Header</button></div>
<div class="builder-status">${s.missing?`<strong>${s.missing} item${s.missing===1?'':'s'} need content.</strong> Fill the song placeholders to finish the rehearsal.`:'<strong>All items linked in this practice playlist.</strong> Now rehearse the outputs and arrangements on the real Mac.'}</div>
<div class="builder-actions"><button type="button" data-action="copy" class="builder-primary">Copy service order</button><button type="button" data-action="reset">Reset example</button></div>
</section><section class="builder-panel" id="builder-content-panel" aria-label="Find and add songs"><div class="builder-header"><h2>Library &amp; search</h2><span>Choose content</span></div>
<p class="builder-muted">Selected: <b>${esc(selected?selected.title:'(new item)')}</b></p><div class="builder-tabs"><button type="button" data-tab="Library" class="${state.tab==='Library'?'active':''}">Existing library</button><button type="button" data-tab="MultiTracks" class="${state.tab==='MultiTracks'?'active':''}">MultiTracks</button></div>
<label for="builder-search" class="builder-label">${state.tab==='Library'?'Search existing presentations (sample)':'Search MultiTracks songs (sample)'}</label>
<input id="builder-search" class="builder-input" type="search" placeholder="Type a song or presentation title…" value="${esc(state.query)}">
<p class="builder-muted">${state.tab==='Library'?'Sample library, not live data. On the Mac: ⌘ F → Libraries → search → drag into playlist.':'Sample search only. On the Mac: ⌘ F → MultiTracks → search → import → add to playlist.'}</p>
<div class="builder-library">${available().length?available().map(x=>`<div class="builder-result"><div><b>${esc(x.title)}</b><small>${esc(x.kind)} · ${state.tab==='Library'?'existing presentation example':'catalog example'}</small></div><button type="button" data-pick="${esc(x.title)}">${state.tab==='Library'?'Use':'Import sample'}</button></div>`).join(''):`<p class="builder-muted">No sample match. ${state.tab==='Library'?'Try another title or use MultiTracks.':'A real MultiTracks account may have more songs than this demo.'}</p>`}</div>
<div class="builder-custom"><label for="builder-custom-title" class="builder-label">Can't find it? Add a practice title</label><input id="builder-custom-title" class="builder-input" placeholder="Song title or custom item"><button type="button" class="builder-primary" data-action="custom">Use custom title</button></div>
${selected?`<div class="builder-slot"><label><input id="builder-ready" type="checkbox" ${selected.ready?'checked':''}> Mark selected item as linked / checked</label><small>Useful for rehearsing a manual announcement or a non-song item.</small></div>`:''}
${rehearsal?'<button type="button" class="outline-btn builder-open-slides" data-action="slides">Practice slides &amp; outputs →</button>':samplePreview(selected)}<button type="button" class="builder-find-mobile outline-btn" data-action="playlist">↑ Back to playlist</button></section>${rehearsal?rehearsal.render(selected,previewIndex,run):''}</div>
<div class="builder-help"><h2>Before Sunday, verify these</h2><ul><li>Correct scheduled date and service order; no leftover slides from last week.</li><li>Songs use existing prepared UCity presentations wherever possible.</li><li>Song arrangements match worship leader's plan; each repeat uses the right verse/chorus order.</li><li>Announcements, Community Break, Sermon, Closing Worship and Benediction are present.</li><li>No missing media, wrong timers, accidental audio tracks or unnecessary transitions.</li><li>Projector, confidence screen and Lower Thirds each show their intended Looks.</li><li>OBS/YouTube planned event date is independently confirmed.</li></ul></div>`;
if(window.UCITY_GLOSSARY){
 const glossary=window.UCITY_GLOSSARY;
 for(const selector of ['.builder-guide','.builder-help','.rehearsal-mission']){
  const panel=root.querySelector(selector);if(!panel)continue;
  let count=0;for(const item of panel.querySelectorAll('li'))count+=glossary.decorate(item,'ProPresenter');
  if(count){const target=panel.querySelector('details')||panel;glossary.addHint(target,target.querySelector('ol,ul'))}
 }
}
root.querySelector('#builder-name').addEventListener('change',e=>{state.name=e.target.value;save();render()});
root.querySelector('#builder-search').addEventListener('input',e=>{state.query=e.target.value;save(); // keep keyboard focus and cursor while refreshing the result list
const section=root.querySelector('.builder-library');const rows=available();section.innerHTML=rows.length?rows.map(x=>`<div class="builder-result"><div><b>${esc(x.title)}</b><small>${esc(x.kind)} · ${state.tab==='Library'?'existing presentation example':'catalog example'}</small></div><button type="button" data-pick="${esc(x.title)}">${state.tab==='Library'?'Use':'Import sample'}</button></div>`).join(''):'<p class="builder-muted">No sample match; try a different title or the other tab.</p>';});
}
root.addEventListener('click',async e=>{const el=e.target.closest('button,[data-choose]');if(!el)return;
if(el.dataset.pane){mobilePane=el.dataset.pane;render();return}
if(el.dataset.move!==undefined){const i=Number(el.dataset.move);moveItem(i,i+Number(el.dataset.dir));return}
if(el.dataset.dragIndex!==undefined)return;
if(el.dataset.action==='find'){mobilePane='library';render();root.querySelector('#builder-content-panel').scrollIntoView({block:'start',behavior:'smooth'});return}
if(el.dataset.action==='playlist'||el.dataset.action==='slides'){mobilePane=el.dataset.action;render();root.querySelector(el.dataset.action==='slides'?'#builder-rehearsal-panel':'.builder-workspace-bar').scrollIntoView({block:'start',behavior:'smooth'});return}
if(rehearsal&&['show-slide','next-slide','clear-screens','verify-screens'].includes(el.dataset.action)){
 const item=state.items[state.selected],act=el.dataset.action;
 if(act==='clear-screens'){rehearsal.clear(run);feedback='Sample screens cleared. The active layout is unchanged.'}
 else if(act==='verify-screens'){feedback=rehearsal.verify(run,item)?'Confidence screen fix verified for this example.':'Show a lyric slide after applying Lyrics to its Intro action.'}
 else {if(act==='next-slide')previewIndex=Math.min(previewIndex+1,rehearsal.slides(item).length-1);feedback=rehearsal.trigger(run,item,previewIndex)?'Slide sent to the three simulated screens.':'Choose a linked presentation slide first.'}
 render();return;
}
if(el.dataset.remove!==undefined){const i=Number(el.dataset.remove);const selectedId=state.items[state.selected]?.id;state.items.splice(i,1);const preserved=state.items.findIndex(x=>x.id===selectedId);state.selected=preserved>=0?preserved:Math.max(0,Math.min(i,state.items.length-1));previewIndex=0;feedback='Removed from the simulated playlist only.';save();render();return}
if(el.dataset.preview!==undefined){previewIndex=Number(el.dataset.preview);render();return}
if(el.dataset.choose!==undefined){previewIndex=0;state.selected=Number(el.dataset.choose);feedback='';save();render();return}
if(el.dataset.tab){state.tab=el.dataset.tab;feedback='';save();render();return}
if(el.dataset.add){state.counter=(state.counter||50)+1;let item={id:'s-'+state.counter,type:el.dataset.add,title:'New '+el.dataset.add,source:'Placeholder',ready:false};state.items.push(item);state.selected=state.items.length-1;state.query='';feedback='Added a new practice item.';save();render();return}
if(el.dataset.pick!==undefined){previewIndex=0;const sample=originals.find(x=>x.title===el.dataset.pick);if(!sample)return;if(!state.items.length){state.counter=(state.counter||50)+1;state.items.push({id:'s-'+state.counter,type:'Song',title:'New Song',ready:false,source:'Placeholder'});state.selected=0;}state.items[state.selected]={...state.items[state.selected],title:sample.title,type:sample.kind,stageActions:state.items[state.selected].title===sample.title?state.items[state.selected].stageActions:{},source:state.tab==='Library'?'Example Library':'Example MultiTracks Import',ready:true};feedback=state.tab==='Library'?`Used ${sample.title} from the simulated existing library.`:`Simulated importing ${sample.title}. In real ProPresenter, confirm subscription and choose import options.`;save();render();return}
if(el.dataset.action==='custom'){let value=root.querySelector('#builder-custom-title').value.trim();if(!value)return;value=value.slice(0,120);if(!state.items.length){state.counter=(state.counter||50)+1;state.items.push({id:'s-'+state.counter,type:'Song',title:'New Song',ready:false,source:'Placeholder'});state.selected=0;}state.items[state.selected]={...state.items[state.selected],title:value,type:'Song',stageActions:{},source:'Custom sample',ready:true};feedback='Practice title added. This does not create a real ProPresenter song.';save();render();return}
if(el.dataset.action==='reset'){if(!confirm('Reset only this simulated Sunday playlist?'))return;state={name:'Sunday service — practice',items:defaults(),selected:2,tab:'Library',query:'',counter:50};feedback='Practice playlist reset. No real files changed.';previewIndex=0;mobilePane='playlist';run=rehearsal?.create();save();render();return}
if(el.dataset.action==='copy'){const text='# '+state.name+'\n\n'+state.items.map((x,i)=>`${i+1}. ${x.title} [${x.type}]${x.ready?'':' (needs content)'}`).join('\n')+'\n\nTraining example only — verify actual ProPresenter items before service.';try{await navigator.clipboard.writeText(text);feedback='Practice service order copied.'}catch{feedback='Clipboard unavailable; use browser copy options.'}render();return}
});
// A dedicated grip allows normal page scrolling outside the drag target.
let drag=null;
function markDrop(){
 if(!drag?.active)return;
 const rows=[...root.querySelectorAll('.builder-sequence .builder-item')];
 let target=-1;
 const sequence=root.querySelector('.builder-sequence')?.getBoundingClientRect();
 if(sequence&&drag.x>=sequence.left-20&&drag.x<=sequence.right+20&&drag.y>=sequence.top-32&&drag.y<=sequence.bottom+32){
  let distance=Infinity;
  rows.forEach((row,i)=>{const r=row.getBoundingClientRect(),d=Math.abs(drag.y-(r.top+r.height/2));if(d<distance){distance=d;target=i}});
 }
 drag.target=target;
 rows.forEach((row,i)=>{
  row.classList.toggle('builder-drop-before',i===target&&target<drag.from);
  row.classList.toggle('builder-drop-after',i===target&&target>drag.from);
 });
 if(drag.ghost){drag.ghost.style.left=Math.max(6,Math.min(window.innerWidth-206,drag.x+14))+'px';drag.ghost.style.top=Math.max(8,Math.min(window.innerHeight-60,drag.y+14))+'px'}
}
function autoScroll(){
 if(!drag?.active)return;
 const edge=90, y=drag.y, h=window.innerHeight;
 if(y<edge)window.scrollBy(0,-Math.min(18,(edge-y)/4));
 else if(y>h-edge)window.scrollBy(0,Math.min(18,(y-(h-edge))/4));
 markDrop();drag.frame=requestAnimationFrame(autoScroll);
}
function activateDrag(){
 if(!drag||drag.active)return;
 drag.active=true;drag.row.classList.add('builder-dragging');drag.grip.classList.add('builder-grip-active');
 const ghost=document.createElement('div');ghost.className='builder-drag-ghost';ghost.textContent='Moving: '+state.items[drag.from].title;document.body.append(ghost);drag.ghost=ghost;
 markDrop();drag.frame=requestAnimationFrame(autoScroll);
}
function endDrag(commit=false){
 if(!drag)return;
 const d=drag;drag=null;clearTimeout(d.timer);if(d.frame)cancelAnimationFrame(d.frame);
 d.ghost?.remove();d.row.classList.remove('builder-dragging');d.grip.classList.remove('builder-grip-active');
 root.querySelectorAll('.builder-drop-before,.builder-drop-after').forEach(el=>el.classList.remove('builder-drop-before','builder-drop-after'));
 if(d.grip.hasPointerCapture?.(d.pointer))d.grip.releasePointerCapture(d.pointer);
 if(commit&&d.active&&d.target>=0)moveItem(d.from,d.target);
}
root.addEventListener('pointerdown',e=>{
 const grip=e.target.closest('[data-drag-index]');if(!grip||drag||!e.isPrimary||e.button!==0)return;
 const from=Number(grip.dataset.dragIndex),row=grip.closest('.builder-item');if(!row||!state.items[from])return;
 drag={pointer:e.pointerId,grip,row,from,target:from,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,active:false,touch:e.pointerType!=='mouse'};
 grip.setPointerCapture(e.pointerId);
 if(drag.touch)drag.timer=setTimeout(activateDrag,300);
});
root.addEventListener('pointermove',e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 drag.x=e.clientX;drag.y=e.clientY;
 if(!drag.active){
  const moved=Math.hypot(drag.x-drag.startX,drag.y-drag.startY);
  if(drag.touch&&moved>12){endDrag();return}
  if(!drag.touch&&moved>4)activateDrag();
 }
 if(drag?.active){e.preventDefault();markDrop()}
});
root.addEventListener('pointerup',e=>{if(drag?.pointer===e.pointerId){drag.x=e.clientX;drag.y=e.clientY;markDrop();endDrag(true)}});
root.addEventListener('pointercancel',e=>{if(drag?.pointer===e.pointerId)endDrag()});
root.addEventListener('lostpointercapture',e=>{if(drag?.pointer===e.pointerId)endDrag()});
root.addEventListener('contextmenu',e=>{
 if(e.target.closest('[data-drag-index]'))e.preventDefault();
 const tile=e.target.closest('.rehearsal-tile');
 if(tile&&rehearsal){e.preventDefault();previewIndex=Number(tile.dataset.preview);render();const control=root.querySelector('#builder-stage-action');control?.focus();control?.scrollIntoView({block:'nearest'});}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drag)endDrag()});
root.addEventListener('change',e=>{if(e.target.id==='builder-stage-action'&&rehearsal){if(rehearsal.setAction(state.items[state.selected],previewIndex,e.target.value)){run.verified=false;feedback='Action saved to this practice slide. Show it to apply the layout.';save();render()}return}if(e.target.id==='builder-ready'&&state.items[state.selected]){state.items[state.selected].ready=e.target.checked;feedback='Simulated item readiness updated.';save();render();}});
window.UCITY_OPEN_BUILDER=()=>{const nav=document.querySelector('[data-page="builder"]');if(nav)nav.click();};
render();
})();
