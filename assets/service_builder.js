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
let feedback='';const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
function stats(){const missing=state.items.filter(x=>!x.ready).length;return {missing,total:state.items.length,done:state.items.length-missing};}
function available(){const q=state.query.trim().toLowerCase();return originals.filter(x=>(state.tab!=='MultiTracks'||x.kind==='Song')&&(!q||x.title.toLowerCase().includes(q)));}
function render(){const s=stats(),selected=state.items[state.selected];root.innerHTML=`
<div class="eyebrow">Training sandbox · ProPresenter service preparation</div>
<h1 class="section-title">Build a Sunday service</h1>
<p class="lede">Practice the order you see in ProPresenter's left-hand playlist. Search an <b>illustrative</b> existing song library first; import a new song from MultiTracks only if needed. Nothing here changes the real Mac, lyrics, or UCity library.</p>
<div class="builder-banner"><b>SIMULATED PLAYLIST</b><span>Not connected to ProPresenter, MultiTracks, OBS, or UCity equipment</span></div>
<div class="builder-guide"><details><summary>Actual Mac: the easiest way to build the day</summary><ol>
<li>Open ProPresenter. In the left Playlist pane, choose last week's <b>UCity Sunday Template</b> or create a Playlist from your church's saved template. Never overwrite a live service accidentally.</li>
<li>Retain reusable items: Announcement Loop, Intro Countdown, Live Announcements, Community Break, Sermon Slides, Prayer/Benediction and the closing loop, as needed.</li>
<li>For songs, first press <kbd>⌘ F</kbd> (Quick Search), choose <b>ProPresenter Libraries</b>, type the title and select the existing presentation. Drag it into the desired place in the playlist; <kbd>⌘ Return</kbd> can add a library result to the selected playlist.</li>
<li>If the song is absent from the local ProPresenter library, change Quick Search to <b>MultiTracks</b>, search by song title and use the account's available import action. Choose the desired lyric layout, then insert the imported presentation into the playlist. MultiTracks import permissions depend on your connected subscription.</li>
<li>For each song, inspect <b>Master Groups</b> (Verse, Chorus, Bridge, Vamp) and choose the correct <b>Arrangement</b> for that service. Repeated choruses are references, not independent copies.</li>
<li>Use <b>Reflow</b> to adjust slide/line breaks and <b>Edit</b> or a <b>Theme</b> for typography. Return to <b>Show</b> when finished. Verify both Projector and Lower Thirds Looks before rehearsal.</li>
<li>Walk the whole playlist in order, checking missing-media warnings, sermon slides, announcements, timers, cues, and a blank/clear moment before the message. Make a rehearsal-safe backup.</li>
</ol><p><a href="https://support.renewedvision.com/hc/en-us/articles/9808905773715-How-to-Use-Quick-Search-within-ProPresenter" target="_blank" rel="noopener noreferrer">Official Quick Search guide ↗</a> · <a href="https://support.renewedvision.com/hc/en-us/articles/360041344234-Building-your-Playlist-in-ProPresenter" target="_blank" rel="noopener noreferrer">Official playlist guide ↗</a> · <a href="https://support.renewedvision.com/hc/en-us/articles/4412207810323-MultiTracks-Integration" target="_blank" rel="noopener noreferrer">Official MultiTracks integration ↗</a></p></details></div>
<div class="builder-layout"><section class="builder-panel" aria-label="Service running order">
<div class="builder-header"><h2>Left playlist — running order</h2><span>${s.done}/${s.total} assigned</span></div>
<label for="builder-name" class="builder-label">Rehearsal playlist name</label><input id="builder-name" class="builder-input" value="${esc(state.name)}" maxlength="100">
<p class="builder-muted">Tap a placeholder to fill it. Use ↑ / ↓ to reorder. This is training, not a real playlist.</p>
<div class="builder-sequence">${state.items.map((x,i)=>`<div class="builder-item ${i===state.selected?'selected':''} ${x.ready?'ready':'pending'}" data-choose="${i}"><div class="builder-num">${i+1}</div><div class="builder-item-copy"><b>${esc(x.title)}</b><small>${esc(x.type)} · ${esc(x.source)} · ${x.ready?'Linked':'Needs content'}</small></div><div class="builder-buttons"><button type="button" data-move="${i}" data-dir="-1" title="Move up" aria-label="Move ${esc(x.title)} up" ${i===0?'disabled':''}>↑</button><button type="button" data-move="${i}" data-dir="1" title="Move down" aria-label="Move ${esc(x.title)} down" ${i===state.items.length-1?'disabled':''}>↓</button><button type="button" data-remove="${i}" title="Remove from practice playlist" aria-label="Remove ${esc(x.title)}">×</button></div></div>`).join('')}</div>
<div class="builder-actions"><button type="button" data-add="Song">+ Song</button><button type="button" data-add="Presentation">+ Presentation</button><button type="button" data-add="Media">+ Media</button><button type="button" data-add="Header">+ Header</button></div>
<div class="builder-status">${s.missing?`<strong>${s.missing} item${s.missing===1?'':'s'} need content.</strong> Fill the song placeholders to finish the rehearsal.`:'<strong>All items linked in this practice playlist.</strong> Now rehearse the outputs and arrangements on the real Mac.'}</div>
<div class="builder-actions"><button type="button" data-action="copy" class="builder-primary">Copy service order</button><button type="button" data-action="reset">Reset example</button></div>
</section><section class="builder-panel" aria-label="Find and add songs"><div class="builder-header"><h2>Find content for the selected item</h2><span>Search first</span></div>
<p class="builder-muted">Selected: <b>${esc(selected?selected.title:'(new item)')}</b></p><div class="builder-tabs"><button type="button" data-tab="Library" class="${state.tab==='Library'?'active':''}">Existing Library</button><button type="button" data-tab="MultiTracks" class="${state.tab==='MultiTracks'?'active':''}">MultiTracks fallback</button></div>
<label for="builder-search" class="builder-label">${state.tab==='Library'?'Search presentations already built at UCity':'Search MultiTracks songs (sample)'}</label>
<input id="builder-search" class="builder-input" type="search" placeholder="Type a song or presentation title…" value="${esc(state.query)}">
<p class="builder-muted">${state.tab==='Library'?'Sample names drawn from past UCity screenshots; not your live library. Real ProPresenter: ⌘ F → Libraries → search → drag into playlist.':'This tab is a mock search, not a MultiTracks connection. On the real Mac: ⌘ F → MultiTracks → find song → import available lyrics → add to playlist.'}</p>
<div class="builder-library">${available().length?available().map(x=>`<div class="builder-result"><div><b>${esc(x.title)}</b><small>${esc(x.kind)} · ${state.tab==='Library'?'existing presentation example':'catalog example'}</small></div><button type="button" data-pick="${esc(x.title)}">${state.tab==='Library'?'Use':'Import sample'}</button></div>`).join(''):`<p class="builder-muted">No sample match. ${state.tab==='Library'?'Try another title or use MultiTracks fallback.':'A real MultiTracks account may have more songs than this demo.'}</p>`}</div>
<div class="builder-custom"><label for="builder-custom-title" class="builder-label">Can't find it? Add a practice title</label><input id="builder-custom-title" class="builder-input" placeholder="Song title or custom item"><button type="button" class="builder-primary" data-action="custom">Use custom title</button></div>
${selected?`<div class="builder-slot"><label><input id="builder-ready" type="checkbox" ${selected.ready?'checked':''}> Mark selected item as linked / checked</label><small>Useful for rehearsing a manual announcement or a non-song item.</small></div>`:''}
</section></div>
${feedback?`<div class="builder-feedback" role="status">${esc(feedback)}</div>`:''}
<div class="builder-help"><h2>Before Sunday, verify these</h2><ul><li>Correct scheduled date and service order; no leftover slides from last week.</li><li>Songs use existing prepared UCity presentations wherever possible.</li><li>Song arrangements match worship leader's plan; each repeat uses the right verse/chorus order.</li><li>Announcements, Community Break, Sermon, Closing Worship and Benediction are present.</li><li>No missing media, wrong timers, accidental audio tracks or unnecessary transitions.</li><li>Projector, confidence screen and Lower Thirds each show their intended Looks.</li><li>OBS/YouTube planned event date is independently confirmed.</li></ul></div>`;
root.querySelector('#builder-name').addEventListener('change',e=>{state.name=e.target.value;save();render()});
root.querySelector('#builder-search').addEventListener('input',e=>{state.query=e.target.value;save(); // keep keyboard focus and cursor while refreshing the result list
const section=root.querySelector('.builder-library');const rows=available();section.innerHTML=rows.length?rows.map(x=>`<div class="builder-result"><div><b>${esc(x.title)}</b><small>${esc(x.kind)} · ${state.tab==='Library'?'existing presentation example':'catalog example'}</small></div><button type="button" data-pick="${esc(x.title)}">${state.tab==='Library'?'Use':'Import sample'}</button></div>`).join(''):'<p class="builder-muted">No sample match; try a different title or the other tab.</p>';});
}
root.addEventListener('click',async e=>{const el=e.target.closest('button,[data-choose]');if(!el)return;
if(el.dataset.move!==undefined){const i=Number(el.dataset.move),j=i+Number(el.dataset.dir);if(j<0||j>=state.items.length)return;[state.items[i],state.items[j]]=[state.items[j],state.items[i]];if(state.selected===i)state.selected=j;else if(state.selected===j)state.selected=i;feedback='Service items reordered.';save();render();return}
if(el.dataset.remove!==undefined){const i=Number(el.dataset.remove);state.items.splice(i,1);state.selected=Math.max(0,Math.min(state.selected,state.items.length-1));feedback='Removed from the simulated playlist only.';save();render();return}
if(el.dataset.choose!==undefined){state.selected=Number(el.dataset.choose);feedback='';save();render();return}
if(el.dataset.tab){state.tab=el.dataset.tab;feedback='';save();render();return}
if(el.dataset.add){state.counter=(state.counter||50)+1;let item={id:'s-'+state.counter,type:el.dataset.add,title:'New '+el.dataset.add,source:'Placeholder',ready:false};state.items.push(item);state.selected=state.items.length-1;state.query='';feedback='Added a new practice item.';save();render();return}
if(el.dataset.pick!==undefined){const sample=originals.find(x=>x.title===el.dataset.pick);if(!sample)return;if(!state.items.length){state.items=defaults();state.selected=2;}state.items[state.selected]={...state.items[state.selected],title:sample.title,type:sample.kind,source:state.tab==='Library'?'Example Library':'Example MultiTracks Import',ready:true};feedback=state.tab==='Library'?`Used ${sample.title} from the simulated existing library.`:`Simulated importing ${sample.title}. In real ProPresenter, confirm subscription and choose import options.`;save();render();return}
if(el.dataset.action==='custom'){let value=root.querySelector('#builder-custom-title').value.trim();if(!value)return;value=value.slice(0,120);if(!state.items.length){state.items=defaults();state.selected=2;}state.items[state.selected]={...state.items[state.selected],title:value,type:'Song',source:'Custom sample',ready:true};feedback='Practice title added. This does not create a real ProPresenter song.';save();render();return}
if(el.dataset.action==='reset'){if(!confirm('Reset only this simulated Sunday playlist?'))return;state={name:'Sunday service — practice',items:defaults(),selected:2,tab:'Library',query:'',counter:50};feedback='Practice playlist reset. No real files changed.';save();render();return}
if(el.dataset.action==='copy'){const text='# '+state.name+'\n\n'+state.items.map((x,i)=>`${i+1}. ${x.title} [${x.type}]${x.ready?'':' (needs content)'}`).join('\n')+'\n\nTraining example only — verify actual ProPresenter items before service.';try{await navigator.clipboard.writeText(text);feedback='Practice service order copied.'}catch{feedback='Clipboard unavailable; use browser copy options.'}render();return}
});
root.addEventListener('change',e=>{if(e.target.id==='builder-ready'&&state.items[state.selected]){state.items[state.selected].ready=e.target.checked;feedback='Simulated item readiness updated.';save();render();}});
window.UCITY_OPEN_BUILDER=()=>{const nav=document.querySelector('[data-page="builder"]');if(nav)nav.click();};
render();
})();