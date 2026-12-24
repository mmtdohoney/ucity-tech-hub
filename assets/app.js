
(()=>{'use strict';const data=window.UCITY_CASES||[];const $=x=>document.querySelector(x),storage=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};let currentCategory='All',currentPath='',visibleCount=12;const paths=window.UCITY_GUIDE_PATHS||[];const pages=['home','library','training','builder','equipment','resources','checklist','report','guide'];const statuses={confirmed:'Confirmed',workaround:'Workaround',open:'Open',reference:'Reference'};const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const saved=()=>storage('ucity:saved')||[];const notes=()=>storage('ucity:notes')||{};const imageLabels={disconnected:'Disconnected display assignment',desktop:'Mac desktop on ATEM input 4',preview:'Internal Lower Thirds preview',flow:'Signal-flow diagram',audio:'dLive compressor settings',hog:'HedgeHog 4 lighting controls',atem:'ATEM video switching','me1-keys':'UCity Keys station: Allen & Heath ME-1 personal monitor mixer','confidence-add-action':'1. UCity ProPresenter: right-click the intro/background slide, then Add Action → Stage (or Edit Action: Stage if already present).','confidence-lyrics-layout':'2. In Stage Layouts set the Confidence dropdown to Lyrics; Projector and No Change are other options.'};const imageFile=i=>'assets/images/'+i+(['me1-keys','confidence-add-action','confidence-lyrics-layout'].includes(i)?'.webp':'.jpg');let openId=null,currentPage='home';
function notify(msg){const n=$('#toast');n.textContent=msg;n.classList.remove('hidden');setTimeout(()=>n.classList.add('hidden'),2300)}
// Routes are ordinary pages, not modal overlays. Store only navigation state
// (never personal notes) so Back/Forward return to the correct guide or results.
function browseState(){return {query:$('#search').value,status:$('#status-filter').value,category:currentCategory,path:currentPath,count:visibleCount}}
function restoreBrowse(state){
 if(!state)return;
 $('#search').value=state.query||'';$('#home-search').value=$('#search').value;$('#status-filter').value=state.status||'all';
 currentCategory=cats.includes(state.category)?state.category:'All';
 currentPath=paths.some(p=>p.id===state.path&&p.category===currentCategory)?state.path:'';
 visibleCount=Math.max(12,Number(state.count)||12);
 document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat===currentCategory));
 renderCases();
}
function rememberBrowse(){
 if(history.state?.ucity&&(currentPage==='library'||currentPage==='guide')){
  history.replaceState({...history.state,browse:browseState()},'');
 }
}
function showPage(page,{mode='push',id=null}={}){
 if(!pages.includes(page)||page==='guide'&&!id)page='home';
 if(mode==='push')rememberBrowse();
 pages.forEach(p=>$('#'+p+'-page').classList.toggle('hidden',p!==page));
 const previousPage=currentPage;
 if(page==='home'&&mode==='push')$('#home-search').value='';
 currentPage=page;openId=page==='guide'?id:null;
 const navPage=page==='guide'?'library':page;
 document.querySelectorAll('[data-page]').forEach(b=>{
  const active=b.dataset.page===navPage;
  b.classList.toggle('active',active);
  if(b.closest('.nav')){if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 });
 $('#home-search-results').hidden=true;
 if(document.activeElement===$('#home-search'))document.activeElement.blur();
 $('.side').classList.remove('mobile-menu-open');
 $('#mobile-menu-button').setAttribute('aria-expanded','false');
 const state={ucity:true,page,id:openId,browse:browseState(),from:mode==='replace'?history.state?.from:previousPage};
 const url=location.pathname+location.search+(page==='home'?'':page==='guide'?'#guide/'+encodeURIComponent(id):'#'+page);
 if(mode==='replace')history.replaceState(state,'',url);
 else if(mode==='push'&&(history.state?.page!==page||history.state?.id!==openId))history.pushState(state,'',url);
 scrollTo({top:0,behavior:'instant'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$('#copy-report-top').addEventListener('click',()=>showPage('report'));
const cats=['All','Video','Audio','Lighting','ProPresenter'];$('#filters').innerHTML=cats.map(c=>'<button data-cat="'+c+'" class="'+(c==='All'?'on':'')+'">'+c+'</button>').join('');$('#filters').addEventListener('click',e=>{const b=e.target.closest('button[data-cat]');if(!b)return;currentCategory=b.dataset.cat;currentPath='';document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('on',x===b));resetBrowse()});$('#search').addEventListener('input',()=>{currentPath='';resetBrowse()});$('#status-filter').addEventListener('change',resetBrowse);
const quick=$('#quick-searches');
if (quick) quick.addEventListener('click',e=>{
 const b=e.target.closest('button[data-query]');if(!b)return;
 if(typeof window.UCITY_OPEN_FIRST_SEARCH==='function'){window.UCITY_OPEN_FIRST_SEARCH(b.dataset.query,true);return;}
 $('#search').value=b.dataset.query;$('#status-filter').value='all';currentCategory='All';resetBrowse();
});
function renderStats(){$('#stats').innerHTML=[['Total guides',data.length],['Local fixes',data.filter(x=>x.status==='confirmed'||x.status==='workaround').length],['UCity open',data.filter(x=>x.status==='open').length],['General references',data.filter(x=>x.status==='reference').length]].map(([n,v])=>'<div class="stat"><b>'+v+'</b><span>'+n+'</span></div>').join('')}
function highlightText(text,q){
 const terms=(window.UCITY_SMART_SEARCH?.tokens(q)||[]).filter(t=>t.length>2).sort((a,b)=>b.length-a.length);
 if(!terms.length)return escape(text);
 const expression=new RegExp('('+terms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','ig');
 return String(text||'').split(expression).map((part,i)=>i%2?'<mark>'+escape(part)+'</mark>':escape(part)).join('');
}
function resetBrowse(){visibleCount=12;renderCases()}
$('#browse-more').addEventListener('click',()=>{visibleCount+=12;renderCases()});
const plainGuide=x=>window.UCITY_PLAIN_GUIDES?.[x.id]||x;
function selectPath(id){
 const path=paths.find(p=>p.id===id);if(!path)return;
 if(currentPage!=='library')showPage('library');
 currentCategory=path.category;currentPath=id;$('#search').value='';$('#home-search').value='';$('#status-filter').value='all';
 document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat===currentCategory));
 resetBrowse();rememberBrowse();
}
$('#library-paths')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(!b)return;if(b.dataset.path===currentPath){currentPath='';resetBrowse();rememberBrowse()}else selectPath(b.dataset.path)});
$('#library-reset')?.addEventListener('click',()=>{$('#search').value='';$('#home-search').value='';$('#status-filter').value='all';currentPath='';currentCategory='All';document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('on',b.dataset.cat==='All'));resetBrowse();rememberBrowse()});
function renderCases(){
 const q=$('#search').value.trim(),stat=$('#status-filter').value;
 const path=paths.find(p=>p.id===currentPath),pathPanel=$('#library-paths'),reset=$('#library-reset');
 if(pathPanel){pathPanel.hidden=!!q||stat!=='all'||currentCategory==='All';pathPanel.innerHTML=pathPanel.hidden?'':'<h2>Browse by task</h2><div class="library-path-grid">'+paths.filter(p=>p.category===currentCategory).map(p=>'<button type="button" data-path="'+escape(p.id)+'" aria-pressed="'+(p.id===currentPath)+'">'+escape(p.label)+' <span>'+p.ids.length+'</span></button>').join('')+'</div>'}
 if(reset)reset.hidden=!q&&stat==='all'&&currentCategory==='All';
 const queryResult=q&&window.UCITY_SMART_SEARCH
  ? window.UCITY_SMART_SEARCH.search(data,q)
  : {results:data.map(item=>({item,score:0})),suggestions:[]};
 const rows=queryResult.results.map(x=>x.item).filter(x=>
   (currentCategory==='All'||x.category===currentCategory)&&(!path||q||stat!=='all'||path.ids.includes(x.id))&&
   (stat==='all'||(stat==='saved'?saved().includes(x.id):x.status===stat)));
 if(path&&!q&&stat==='all')rows.sort((a,b)=>path.ids.indexOf(a.id)-path.ids.indexOf(b.id));
 const shown=rows.slice(0,visibleCount);
 const more=$('#browse-more');more.hidden=rows.length<=visibleCount;more.textContent='Show more guides ('+Math.min(12,rows.length-visibleCount)+' of '+(rows.length-visibleCount)+' remaining) ↓';
 const correction=queryResult.suggestions.length?queryResult.suggestions.map(s=>
 '<button type="button" data-correct-from="'+escape(s.from)+'" data-correct-to="'+escape(s.to)+'">'+escape(s.from)+' → '+escape(s.to)+'</button>').join(''):'';
 const note=q?(queryResult.clarify?'Where is the audio missing? Choose the guide for the affected signal path.':queryResult.scope?'Context: '+escape(queryResult.scope):!queryResult.autoOpen?'Choose the guide that best matches your symptom.':'Best matching guides')+' · '+rows.length+' result'+(rows.length===1?'':'s')+' for “'+escape(q)+'”':(path&&stat==='all'?escape(path.label)+' · ':stat==='saved'?'Saved guides · ':currentCategory==='All'?'All guides · ':escape(currentCategory)+' · ')+rows.length+' guide'+(rows.length===1?'':'s');
 $('#search-insights').innerHTML='<span>'+note+'</span>'+(correction?'<span>Try spelling: '+correction+'</span>':'');
 $('#case-grid').innerHTML=rows.length?shown.map(x=>'<article class="case case-row"><button type="button" class="case-open-row" data-open="'+escape(x.id)+'"><span class="case-row-copy"><span class="case-row-meta">'+escape(x.category)+(x.status==='reference'?'':' · '+statuses[x.status])+'</span><strong>'+highlightText(plainGuide(x).title,q)+'</strong><span class="case-row-summary">'+highlightText(plainGuide(x).summary,q)+'</span></span><span class="case-row-arrow" aria-hidden="true">›</span></button></article>').join('')
 : '<div class="empty">No matches found with these filters. Try describing a symptom such as “TV says check TX”, “no lyrics over camera”, or “OBS wrong Sunday”.'+(correction?'<p>Maybe try a suggested spelling above.</p>':'')+'</div>';
}
$('#search-insights').addEventListener('click',e=>{const b=e.target.closest('[data-correct-from]');if(!b)return;const field=$('#search');const rx=new RegExp('\\b'+b.dataset.correctFrom+'\\b','ig');field.value=field.value.replace(rx,b.dataset.correctTo);resetBrowse();const globalField=$('#home-search');if(globalField){globalField.value=field.value;globalField.focus()}});
$('#case-grid').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openCase(b.dataset.open)});
function guideTutorials(x){
 const id=x.id;
 if(['AUD-006','AUD-108','AUD-117','AUD-118','AUD-119','AUD-120'].includes(id))return [{label:'Allen & Heath: ME-1 basic operation (video)',url:'https://www.youtube.com/watch?v=3j3o4GLi374'},{label:'Allen & Heath: ME-1 source assignment and setup (video)',url:'https://www.youtube.com/watch?v=jR0TPSv1nAA'}];
 if(x.category==='Audio'&&x.equipment.some(e=>/dlive/i.test(e)))return [{label:'Allen & Heath: dLive routing screen (official illustrated guide)',url:'https://support.allen-heath.com/hc/en-gb/articles/39795277687441-Routing'}];
 if(x.category==='ProPresenter')return [{label:'Renewed Vision: ProPresenter training videos',url:'https://www.renewedvision.com/propresenter/tutorials'}];
 if(x.category==='Lighting')return [{label:'ETC: Hog Family training',url:'https://www.etcconnect.com/hog4training/'}];
 if(x.equipment.some(e=>/ATEM/i.test(e)))return [{label:'Blackmagic Design: ATEM Mini getting started',url:'https://www.blackmagicdesign.com/products/atemmini/gettingstarted'}];
 if(x.equipment.some(e=>/OBS/i.test(e)))return [{label:'OBS Studio quick start',url:'https://obsproject.com/kb/Quick-Start-Guide'}];
 return [];
}
$('#detail-content').addEventListener('click',e=>{
 const task=e.target.closest('[data-guide-path]');if(task&&task.dataset.guidePath){e.preventDefault();selectPath(task.dataset.guidePath);return;}
 const link=e.target.closest('[data-related-guide]');
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();openCase(link.dataset.relatedGuide);
});
window.UCITY_OPEN_CASE=(id)=>openCase(id);function openCase(id,mode='push'){const x=data.find(y=>y.id===id);if(!x)return;if(mode==='push'&&(currentPage!=='guide'||openId!==id)){window.UCITY_POPULAR_GUIDES?.record(id);window.UCITY_REFRESH_SUGGESTIONS?.()}const labMatches={'AUD-006':'me1-vocals','AUD-108':'me1-vocals','AUD-118':'me1-vocals','AUD-119':'me1-vocals','VID-001':'lower-thirds','VID-002':'pastor-camera','VID-003':'lower-thirds','VID-004':'tv-transmitter','LGT-001':'lighting','LGT-002':'lighting','LGT-003':'lighting','SLD-001':'propresenter','AUD-001':'stream-audio','AUD-002':'vocal-dynamics','AUD-003':'headset-crackle','AUD-004':'stream-echo','AUD-005':'vocal-dynamics','SLD-103':'screen-looks','SLD-107':'propresenter','SLD-108':'propresenter','VID-101':'pastor-camera','VID-103':'lower-thirds','VID-105':'stream-echo','VID-112':'youtube-event','AUD-110':'stream-echo','AUD-111':'vocal-dynamics','AUD-112':'vocal-dynamics','LGT-105':'lighting','LGT-107':'lighting','LGT-108':'lighting'};const labId=labMatches[id];const builderMatch=['SLD-201','SLD-202','SLD-203','SLD-204','SLD-205','SLD-208','SLD-211','SLD-212'].includes(id);const sources=(x.sources||[]).filter(y=>/^https:\/\//.test(y.url)).map(y=>'<li><a href="'+escape(y.url)+'" target="_blank" rel="noopener noreferrer">'+escape(y.label)+' ↗</a></li>').join('');const img=(x.images||[]).map(i=>'<figure><a href="'+imageFile(i)+'" target="_blank" rel="noopener"><img loading="lazy" src="'+imageFile(i)+'" alt="'+escape(imageLabels[i]||i)+'"></a><figcaption>'+escape(imageLabels[i]||i)+'</figcaption></figure>').join('');const lines=a=>(a||[]).map(y=>'<li>'+escape(y)+'</li>').join('');const adjacent=paths.filter(p=>p.ids.includes(id));const relatedIds=[...(x.related||[]),...(window.UCITY_SMART_SEARCH?.relatedGuides?.(data,id)||[]).map(y=>y.id),...adjacent.flatMap(p=>p.ids)].filter(v=>v!==id);const related=[...new Set(relatedIds)].map(v=>data.find(y=>y.id===v)).filter(Boolean).slice(0,3).map(y=>'<li><a href="#guide/'+encodeURIComponent(y.id)+'" data-related-guide="'+escape(y.id)+'">'+escape(plainGuide(y).title)+'</a></li>').join('');const tutorialLinks=guideTutorials(x).map(y=>'<li><a href="'+escape(y.url)+'" target="_blank" rel="noopener noreferrer">'+escape(y.label)+' ↗</a></li>').join('');const easy=plainGuide(x),quick=easy!==x;
const disclosure=(title,body)=>'<details class="guide-disclosure"><summary>'+escape(title)+'</summary><div class="guide-disclosure-body">'+body+'</div></details>';
$('#detail-content').innerHTML='<div class="detail-pad"><div class="detail-h"><span class="code">'+x.id+' • '+x.category+' • '+x.date+'</span></div>'+
 '<h2 id="detail-title" tabindex="-1">'+escape(easy.title)+'</h2><div class="statusline"><span class="status '+x.status+'">'+statuses[x.status]+'</span><button id="save-toggle" class="outline-btn">'+(saved().includes(id)?'★ Saved':'☆ Save')+'</button></div>'+
 '<p class="guide-summary">'+escape(easy.summary)+'</p>'+
 '<div class="callout guide-caution"><b>Before you start:</b> '+escape(x.safety)+'</div>'+
 '<h4 class="guide-step-title">'+(quick?'Start here':'What to do')+'</h4><ol class="guide-steps">'+lines(quick?easy.steps:x.steps)+'</ol>'+
 (quick?disclosure('Full step-by-step instructions','<ol class="guide-steps">'+lines(x.steps)+'</ol>'):'')+
 (img?'<h4>Photos from our troubleshooting</h4><div class="photos">'+img+'</div>':'')+
 (related?'<h4>Related guides</h4><ul class="case-sources guide-related">'+related+'</ul>':'')+
 (adjacent.length?'<div class="guide-path-links">'+adjacent.slice(0,2).map(p=>'<button type="button" data-guide-path="'+escape(p.id)+'">More: '+escape(p.label)+' ›</button>').join('')+'</div>':'')+
 (tutorialLinks?disclosure('Videos & illustrated guides','<ul class="case-sources">'+tutorialLinks+'</ul>'):'')+
 disclosure('What causes this? More technical details',(quick?'<p>'+escape(x.summary)+'</p>':'')+'<div class="pillset">'+x.equipment.map(v=>'<span class="pill">'+escape(v)+'</span>').join('')+'</div><h4>Common signs</h4><ul>'+lines(x.symptoms)+'</ul><h4>What we know</h4><p>'+escape(x.diagnosis)+'</p>')+
 (sources?disclosure('Official manuals and extra help','<ul class="case-sources">'+sources+'</ul>'):'')+
 disclosure('Your notes (this device only)','<textarea aria-label="Your notes" class="notes" id="case-notes" placeholder="What worked? What still needs checking?">'+escape(notes()[id]||'')+'</textarea>')+'<div class="detail-actions">'+
 (builderMatch?'<button class="primary-btn" id="practice-builder">Practice Sunday builder ↗</button>':'')+(labId?'<button class="primary-btn" id="practice-this">Try safe simulator ↗</button>':'')+
 '<button class="outline-btn" id="copy-case">Copy full guide</button><button class="outline-btn" id="close-bottom">← Back to help guides</button><button class="outline-btn" id="guide-home-bottom">⌂ Home</button></div></div>';
if(window.UCITY_GLOSSARY){
 const panel=$('#detail-content'), glossary=window.UCITY_GLOSSARY;
 const count=glossary.decorate(panel,x.category);
 if(count){const pad=panel.querySelector('.detail-pad');glossary.addHint(pad,pad.querySelector('.guide-summary'))}
}
showPage('guide',{mode,id});$('#detail-title').focus({preventScroll:true});$('#close-bottom').onclick=closeCase;$('#guide-home-bottom').onclick=()=>showPage('home');$('#save-toggle').onclick=()=>{let ss=saved();ss=ss.includes(id)?ss.filter(y=>y!==id):[...ss,id];storage('ucity:saved',ss);$('#save-toggle').textContent=ss.includes(id)?'★ Saved':'☆ Save';renderCases()};$('#case-notes').addEventListener('input',e=>{const ns=notes();ns[id]=e.target.value;storage('ucity:notes',ns)});if(builderMatch)$('#practice-builder').onclick=()=>showPage('builder');if(labId)$('#practice-this').onclick=()=>{if(typeof window.UCITY_START_LAB==='function')window.UCITY_START_LAB(labId)};$('#copy-case').onclick=()=>copyText('# '+x.title+'\n\nStatus: '+statuses[x.status]+'\n\nSymptom: '+x.summary+'\n\nWhat we know: '+x.diagnosis+'\n\nSteps:\n'+x.steps.map((s,i)=>(i+1)+'. '+s).join('\n')+'\n\nCaution: '+x.safety+(x.sources?.length?'\n\nReferences:\n'+x.sources.map(v=>v.label+': '+v.url).join('\n'):'' )).then(()=>notify('Guide copied'))}
function closeCase(){if(history.state?.from==='library'){history.back();return;}showPage('library');$('#library-page h1').setAttribute('tabindex','-1');$('#library-page h1').focus({preventScroll:true})}
$('#close-detail').addEventListener('click',closeCase);
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&openId&&!$('.side').classList.contains('mobile-menu-open')&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)&&!e.target?.isContentEditable)closeCase();
});
function restoreRoute(mode){
 const state=history.state;
 if(state?.ucity)restoreBrowse(state.browse);
 const route=location.hash.slice(1);
 if(route.startsWith('guide/')){
  let id;try{id=decodeURIComponent(route.slice(6))}catch{}
  if(data.some(item=>item.id===id)){openCase(id,mode);return;}
 }
 const page=pages.includes(route)&&route!=='guide'?route:'home';
 showPage(page,{mode});
}
addEventListener('popstate',()=>restoreRoute('none'));
const equip=[["Lighting", "AXION Controls touchscreen", "Room and architectural lighting presets. Do not confuse it with stage cues.", "axion"], ["Lighting", "High End Systems HedgeHog 4", "Stage fixture groups, Programmer, cues and playbacks.", "hedgehog"], ["Audio", "Allen & Heath dLive S5000", "FOH audio, PEQ, dynamics, routing and sends.", "dlive"], ["Audio", "Allen & Heath ME-1", "Keys station: personal stereo monitor mixer with 16 assignable keys, source level/pan, local ambience and limiter.", "me1-keys"], ["Audio", "Shure ULXD4Q receiver", "Four-channel digital wireless receiver in the equipment rack.", "wireless-rack"], ["Video", "Blackmagic ATEM Mini Extreme ISO", "Switches camera and lyric inputs and combines streams.", "atem-switcher"], ["Video", "Sony NXCAM camcorder", "Sanctuary video; exact model and normal input assignment to be confirmed.", "sony-cam"], ["ProPresenter", "Apple Mac Studio", "Production computer for ProPresenter and display outputs.", "mac-studio"], ["Projection", "Panasonic ceiling projector", "Sanctuary projection; exact model not yet documented.", "panasonic"], ["Audio", "Solid State Logic SSL 2", "Original-generation two-channel USB audio interface.", "ssl2"], ["Audio", "Allen & Heath GLD-AR84 AudioRack", "Remote input/output rack; actual patch is not verified.", "wireless-rack"], ["Rack", "Two Furman PL-PLUS C", "Power conditioning; do not cycle during active service.", "wireless-rack"], ["Storage", "Samsung Portable SSD T7", "External portable storage; actual workflow and ownership to confirm.", "t7-drive"], ["Display", "HP and Dell monitors", "Local booth video and computer displays; check input selection and power.", "monitor-hp"]];
$('#equip-grid').innerHTML=equip.map(([category,device,body,img])=>'<article class="equip"><img loading="lazy" src="'+imageFile(img)+'" alt="UCity photo: '+escape(device)+'"><div><span class="eyebrow">'+escape(category)+'</span><b>'+escape(device)+'</b><p>'+escape(body)+'</p><button class="outline-btn equip-guides" data-equip="'+escape(device)+'">Browse references</button>'+(device.includes('dLive S5000')?'<button class="outline-btn equip-guides" data-guide-path="audio-dlive">Learn the console</button>':'')+'</div></article>').join('');
$('#equip-grid').addEventListener('click',e=>{const b=e.target.closest('[data-equip]');if(!b)return;showPage('resources');$('#resource-search').value=b.dataset.equip.includes('ME-1')?'ME-1':b.dataset.equip.includes('HedgeHog')?'HedgeHog':b.dataset.equip.includes('dLive')?'dLive':b.dataset.equip.includes('ULXD')?'ULXD4Q':b.dataset.equip.includes('ATEM')?'ATEM':b.dataset.equip.includes('SSL 2')?'SSL 2':b.dataset.equip.includes('AR84')?'AR84':b.dataset.equip.includes('Furman')?'Furman':b.dataset.equip.includes('ProPresenter')?'ProPresenter':'';resourceVisible=12;drawResources()});
const allResources=window.UCITY_RESOURCES||[];let resourceVisible=12;
function drawResources(){const q=$('#resource-search').value.trim(),category=$('#resource-filter').value;const candidates=q&&window.UCITY_SMART_SEARCH?window.UCITY_SMART_SEARCH.search(allResources.map(x=>({...x,summary:x.purpose,diagnosis:x.equipment,steps:[],symptoms:[x.kind]})),q).results.map(x=>x.item):allResources.filter(x=>!q||[x.equipment,x.title,x.purpose,x.kind].join(' ').toLowerCase().includes(q.toLowerCase()));const rows=candidates.filter(x=>category==='All topics'||x.category===category);const more=$('#resource-more');if(more){more.hidden=rows.length<=resourceVisible;more.textContent='Show more references ('+Math.min(12,rows.length-resourceVisible)+' of '+(rows.length-resourceVisible)+' remaining) ↓'}$('#resource-count').textContent=rows.length+' reference'+(rows.length===1?'':'s')+' · official documentation and training';$('#resource-grid').innerHTML=rows.slice(0,resourceVisible).map(x=>'<article class="resource"><div class="resource-header"><span class="eyebrow">'+escape(x.equipment)+'</span><span class="refkind">'+escape(x.kind)+'</span></div><h3><a href="'+escape(x.url)+'" target="_blank" rel="noopener noreferrer">'+escape(x.title)+' ↗</a></h3><p>'+escape(x.purpose)+'</p></article>').join('')||'<p class="empty">No references found. Try another device or keyword.</p>'}
$('#resource-search').addEventListener('input',()=>{resourceVisible=12;drawResources()});$('#resource-filter').addEventListener('change',()=>{resourceVisible=12;drawResources()});$('#resource-more')?.addEventListener('click',()=>{resourceVisible+=12;drawResources()});drawResources();
const checklist=['Power/status checks: ProPresenter computer, ATEM, monitors, dLive, and lighting console.','Sanctuary projector: correct lyrics and media; no unwanted spill.','Confidence monitor: trigger each new intro/background slide and first lyric during rehearsal; confirm Confidence is set to Lyrics, not Projector. See SLD-115.','Lower Thirds: green lyric screen visible on ATEM input 4, not desktop or mirrored slides.','Camera check: Full Stage and Pastor inputs show a live picture; check Preview before changing Program.','KEY 1: overlay lyrics on a camera when wanted; confirm it is off when not wanted.','Sound check: singers balanced in room and on the actual livestream feed.','Microphone check: no movement crackling, RF dropout, or input clipping.','Lighting: correct opening look; flickering back-wall zone remains controlled.','Final check: actual TV/stream output matches intended video and audio.','Personal monitors: verify each player hears all needed sources at comfortable levels in both ears. Check ME-1 key assignments, panning and presets without changing shared routing.'];let checks=storage('ucity:checks')||{};const checkContainer=$('#checklist');function drawChecks(){checkContainer.innerHTML=checklist.map((x,i)=>'<div class="check"><input id="check'+i+'" type="checkbox" '+(checks[i]?'checked':'')+' data-check="'+i+'"><label for="check'+i+'">'+escape(x)+'</label></div>').join('')}drawChecks();checkContainer.addEventListener('change',e=>{if(e.target.dataset.check!==undefined){checks[e.target.dataset.check]=e.target.checked;storage('ucity:checks',checks)}});$('#reset-checklist').onclick=()=>{checks={};storage('ucity:checks',checks);drawChecks();notify('Checklist reset')};
async function copyText(str){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(str);return}const t=document.createElement('textarea');t.value=str;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.focus();t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw new Error('Copy not supported')}$('#issue-form').addEventListener('submit',async e=>{e.preventDefault();const title=$('#report-title').value,cat=$('#report-area').value,sy=$('#report-symptoms').value,tests=$('#report-tests').value;const report='# '+title+'\n\nCategory: '+cat+'\nStatus: OPEN\nDate: '+new Date().toISOString().slice(0,10)+'\n\n## Symptoms\n'+sy+'\n\n## Tests and results\n'+(tests||'(Not yet recorded)')+'\n\n## Confirmed fix\n(Not yet verified)\n\n## Photos\n(Add images or links)\n';try{await copyText(report);notify('Issue report copied')}catch{notify('Clipboard unavailable; select and copy manually')}});
renderStats();renderCases();restoreRoute('replace');
})();

