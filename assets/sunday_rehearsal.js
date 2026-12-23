/* An original, offline teaching model of slide cues and their persistent stage actions.
   Example slide text and routing only; not a copy of ProPresenter or a real connection. */
(function(){
'use strict';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const layouts=['No Change','Lyrics','Projector'];
function slides(item){
 if(!item)return [];
 if(item.type==='Song')return [
 {label:'Intro',line:'',media:true},
 {label:'Verse 1',line:'Example verse text',media:false},
 {label:'Chorus',line:'Example chorus text',media:false},
 {label:'Verse 2',line:'Example second verse',media:false},
 {label:'Chorus',line:'Example chorus text',media:false},
 {label:'Bridge',line:'Example bridge text',media:false}
 ];
 if(item.type==='Media')return [{label:'Media cue',line:item.title,media:true}];
 if(item.type==='Header')return [{label:'Section marker',line:'',media:false,header:true}];
 return ['Opening slide','Main slide','Closing slide'].map(label=>({label,line:item.title,media:false}));
}
function actionFor(item,index){
 const v=item?.stageActions?.[index];
 if(layouts.includes(v))return v;
 // One intentional, fictional fault, even if the initial placeholder is replaced.
 return item?.id==='s-2'&&item.type==='Song'&&index===0?'Projector':'No Change';
}
function setAction(item,index,value){
 if(!item||!Number.isInteger(index)||index<0||index>=slides(item).length||!layouts.includes(value))return false;
 item.stageActions={...item.stageActions,[index]:value};return true;
}
function create(){return {layout:'Lyrics',live:null,applied:null,verified:false,seenMirror:false,seenLyrics:false};}
function trigger(run,item,index){
 const slide=slides(item)[index];
 if(!item?.ready||!slide||slide.header)return false;
 const action=actionFor(item,index);
 if(action!=='No Change'){run.layout=action;run.applied={id:item.id,index,action};}
 run.live={id:item.id,title:item.title,index,label:slide.label,line:slide.line,media:slide.media,song:item.type==='Song'};
 // No action on later lyric slides means the previous layout persists.
 if(run.live.song&&run.live.line&&run.layout==='Projector')run.seenMirror=true;
 if(run.live.song&&run.live.line&&run.layout==='Lyrics')run.seenLyrics=true;
 run.verified=false;
 return true;
}
function clear(run){run.live=null;run.verified=false;}
function verify(run,item){
 run.verified=Boolean(item&&run.applied&&run.live?.song&&run.live.index>0&&run.live.line&&run.layout==='Lyrics'&&run.applied?.id===item?.id&&run.applied.index===0&&run.applied.action==='Lyrics'&&actionFor(item,0)==='Lyrics'&&run.live.id===item.id);
 return run.verified;
}
function output(label,content,style){return '<div class="rehearsal-monitor"><div class="rehearsal-monitor-label">'+label+'</div><div class="rehearsal-screen '+style+'">'+content+'</div></div>';}
function render(item,index,run){
 const list=slides(item);const selected=list[index];const live=run.live;
 const picture=live?(live.media?'<span class="rehearsal-media-title">'+esc(live.title)+'</span>':esc(live.line)||''):'';
 const audience=output('Projector · audience',picture||'<small>Blank</small>',live?.media?'has-media':'');
 const confidence=output('Confidence · stage',run.layout==='Projector'?(picture||'<small>Blank</small>'):(live?.song&&live.line?'<strong>'+esc(live.line)+'</strong><small>Next: '+esc(slides({type:'Song'})[live.index+1]?.label||'Next presentation')+'</small>':'<small>No current lyric text</small>'),run.layout==='Projector'?(live?.media?'has-media mirrored':'mirrored'):'lyrics');
 const stream=output('Lower Thirds · video feed',live?.song&&live.line?'<span class="rehearsal-lower">'+esc(live.line)+'</span>':'<small>No lyric overlay</small>','green');
 return '<section class="builder-panel rehearsal-panel" aria-label="Slides and output rehearsal" id="builder-rehearsal-panel">'+
 '<div class="builder-header"><h2>Slides &amp; outputs</h2><span>Practice screens</span></div>'+
 '<div class="builder-actions rehearsal-nav"><button type="button" data-action="playlist">← Playlist</button><button type="button" data-action="find">Find content</button></div><p class="builder-muted">Select a slide to prepare it. Use <b>Show selected slide</b> to send it to the sample screens. Actions stay in effect until changed.</p>'+
 '<div class="rehearsal-title"><b>'+esc(item?.title||'Select a playlist item')+'</b><span>'+esc(item?.type||'')+'</span></div>'+
 (!item?.ready?'<p class="rehearsal-warning">Choose content for this playlist item first.</p>':'')+
 '<div class="rehearsal-slides">'+list.map((slide,i)=>'<button type="button" class="rehearsal-tile '+(i===index?'selected':'')+(live?.id===item.id&&live.index===i?' showing':'')+'" data-preview="'+i+'" aria-pressed="'+(i===index)+'"><span class="rehearsal-tile-screen '+(slide.media?'has-media':'')+'">'+esc(slide.line|| (slide.media?'Background':'Section marker'))+'</span><span class="rehearsal-tile-label">'+(i+1)+' · '+esc(slide.label)+'</span>'+(actionFor(item,i)!=='No Change'?'<span class="rehearsal-action-tag">Stage: '+esc(actionFor(item,i))+'</span>':'')+'</button>').join('')+'</div>'+
 '<div class="rehearsal-action-editor"><div><b>Slide action</b><small>On the Mac: right-click the slide → Add Action → Stage → Stage Layouts → Confidence.</small></div>'+
 '<label for="builder-stage-action">Confidence layout for this slide</label><select id="builder-stage-action" class="builder-input" '+(!selected||!item?.ready||selected.header?'disabled':'')+'>'+layouts.map(v=>'<option '+(actionFor(item,index)===v?'selected':'')+'>'+v+'</option>').join('')+'</select>'+
 '<p class="builder-muted">No Change keeps the previous layout. Lyrics uses the stage lyric view. Projector mirrors the audience picture in this example.</p></div>'+
 '<div class="builder-actions rehearsal-transport"><button type="button" data-action="show-slide" class="builder-primary" '+(!item?.ready||!selected||selected.header?'disabled':'')+'>▶ Show selected slide</button><button type="button" data-action="next-slide" '+(!item?.ready||index>=list.length-1?'disabled':'')+'>Next slide →</button><button type="button" data-action="clear-screens">Clear sample screens</button></div>'+
 '<div class="rehearsal-live"><span>'+ (live?'Showing: '+esc(live.title)+' · '+esc(live.label):'No slide showing')+'</span><span class="'+(run.layout==='Projector'?'rehearsal-danger':'rehearsal-good')+'">Confidence: '+esc(run.layout)+'</span></div>'+
 '<div class="rehearsal-monitors">'+audience+confidence+stream+'</div>'+
 '<div class="rehearsal-mission"><b>Try the confidence screen fix</b><ol><li>Fill the first opening song, then select and show its Intro and Verse 1. The fictional Intro sets Confidence to Projector.</li><li>Select the Intro again, change its Confidence layout to Lyrics, then show Intro and Verse 1 again.</li><li>Check that the stage has lyrics, the audience still has its slide, and Lower Thirds stays separate.</li></ol><button type="button" data-action="verify-screens" class="outline-btn">Check confidence fix</button><p role="status">'+(run.verified&&run.live?.id===item?.id?'✓ Correct! The Intro action restores Lyrics for the later slide.':'The example screen states are not measurements or actual feeds.')+'</p></div>'+
 '<details class="rehearsal-reference"><summary>See the actual UCity Mac controls</summary><div class="rehearsal-photo-grid"><figure><a href="assets/images/confidence-add-action.webp" target="_blank" rel="noopener"><img src="assets/images/confidence-add-action.webp" loading="lazy" alt="UCity ProPresenter photo showing Add Action and the Stage option"></a><figcaption>Right-click → Add Action → Stage.</figcaption></figure><figure><a href="assets/images/confidence-lyrics-layout.webp" target="_blank" rel="noopener"><img src="assets/images/confidence-lyrics-layout.webp" loading="lazy" alt="UCity ProPresenter photo showing Confidence layout with Lyrics selected"></a><figcaption>Under Confidence, choose Lyrics.</figcaption></figure></div><a href="https://support.renewedvision.com/hc/en-us/articles/360041407794-Using-a-Stage-Screen-to-its-Full-Potential" target="_blank" rel="noopener noreferrer">Official Stage Screen guide ↗</a></details>'+
 '</section>';
}
window.UCITY_SUNDAY_REHEARSAL={create,slides,actionFor,setAction,trigger,clear,verify,render};
})();
