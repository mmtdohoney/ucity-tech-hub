/* UCity Tech Hub | Browser-only training simulators
   These controls are simulated state, never calls to production gear. */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const checked=x=>x?'checked':'';const sel=(a,b)=>a===b?'selected':'';
const img=name=>'assets/images/'+name+(name==='me1-keys'?'.webp':'.jpg');
const labs=[
 {id:'lower-thirds',cat:'VIDEO + PROPRESENTER',duration:'7 min',title:'Bring back Lower Thirds',desc:'Repair mirrored displays, choose the correct screen output, and key lyrics over a camera.',pic:'disconnected',caseId:'VID-001',difficulty:'Beginner',hints:[
 'First inspect the Mac display mode. In our actual incident, BMD HDMI was mirroring another display.',
 'An extended display shows the Mac desktop until ProPresenter is assigned to it. Set Lower Thirds output to BMD HDMI.',
 'Keep the camera on Program (input 1), and use KEY 1 ON for the lyrics. Never put the green input 4 directly on Program.' ]},
 {id:'pastor-camera',cat:'VIDEO',duration:'5 min',title:'Find the missing Pastor camera',desc:'Test a black input without losing the working Full Stage camera.',pic:'atem',caseId:'VID-002',difficulty:'Beginner',hints:[
 'The camera has a picture on its own LCD. That narrows the problem to its output path or switcher input.',
 'Test an alternate known-working input: the actual temporary workaround at UCity was HDMI 5.',
 'Use Preview to confirm camera 5 before you touch Program. Do not declare HDMI 2 dead without a separate test.' ]},
 {id:'propresenter',cat:'PROPRESENTER',duration:'9 min',title:'Edit a worship song safely',desc:'Practice Groups, arrangements, copying, font size, and how to leave Edit mode on a pretend Mac.',pic:'preview',caseId:'SLD-001',difficulty:'Beginner',hints:[
 'Select slide 3 and mark it Chorus; select slide 5 and mark it Bridge. Group labels are section boundaries, not formatting.',
 'Switch to Edit, select any slide, and change its font size. Copy that slide and paste a duplicate to preserve the style.',
 'Return to Show mode to finish. No production song is being changed.' ]},
 {id:'screen-looks',cat:'PROPRESENTER + VIDEO',duration:'8 min',title:'Give livestream lyrics their own Look',desc:'Configure sanctuary and Lower Thirds outputs independently without changing the original song slides.',pic:'preview',caseId:'VID-001',difficulty:'Intermediate',hints:[
 'First select the Lower Thirds output in the simulated Screen Looks panel. The Projector is already correct; do not change it.',
 'Choose the Lower Thirds Theme, leave the Slide layer on, and disable the unwanted Media layer on Lower Thirds only.',
 'Confirm the Lower Thirds screen goes to BMD HDMI with a green background, then inspect both output previews before completing the lab.' ]},
 {id:'me1-vocals',cat:'AUDIO + IN-EARS',duration:'6 min',title:'Fix missing vocals in the Keys in-ears',desc:'Trace missing voices, choose the correct ME-1 source, and check mute, level and pan without touching the house mix.',pic:'me1-keys',caseId:'AUD-006',difficulty:'Beginner',hints:[
 'First use Check another musician. If the other mixes work, leave the main console alone.',
 'Turn the practice Master Level to Minimum and Local Mic to Off. Select the first unassigned key, enter Setup (Shift + Group) and assign Vocal B.',
 'Exit Setup. Select Vocal B and set its example Level to Balanced, then select Vocal C, unmute it and center its Pan.',
 'Choose both earpieces and Low master output for this model. Check both ear indicators and Verify personal mix. Real hearing safety depends on actual ear-level sound, not these labels.' ]},
 {id:'stream-audio',cat:'AUDIO',duration:'6 min',title:'Hear every singer on the stream',desc:'Compare the room mix with a simulated independent Aux used for broadcast.',pic:'dlive',caseId:'AUD-001',difficulty:'Beginner',hints:[
 'Both singers are present in the room, so avoid raising the house faders to fix a stream-only issue.',
 'In this specific exercise the stream is an AUX. Select the Stream Aux mix to reveal its send faders.',
 'Raise Vocal 2’s Stream Aux send while leaving its house fader unchanged. UCity’s actual stream routing still requires verification.' ]},
 {id:'vocal-dynamics',cat:'AUDIO',duration:'7 min',title:'Watch a vocal compressor work',desc:'See gain reduction, makeup gain, and gate behavior before touching the dLive.',pic:'audio',caseId:'AUD-002',difficulty:'Intermediate',hints:[
 'Test both Soft singing and Belt. Watch the changing gain-reduction number instead of the input level alone.',
 'Your simulation starts with the high makeup gain we saw on a different singer. Test a lower makeup gain and see how it affects output.',
 'Keep the gate bypassed during this example. Find a setup where a loud phrase remains below the simulated 0 dBFS ceiling; this is a concept demonstration, not a real vocal preset.' ]},
 {id:'lighting',cat:'LIGHTING',duration:'9 min',title:'Build a safe service lighting sequence',desc:'Separate AXION room lights from HedgeHog stage fixtures; record four pretend cues.',pic:'hedgehog',caseId:'LGT-003',difficulty:'Intermediate',hints:[
 'House lights (AXION) and moving stage lights (HedgeHog) are separate. Start by lowering room lighting so the screen is not washed out.',
 'Choose a fixture GROUP in HedgeHog before recording anything. Selecting an empty fader by itself does not select fixtures.',
 'Record cues named Worship, Community Break, Sermon, Closing Worship in that order. Disable the simulated flickering back wall.' ]},
 {id:'youtube-event',cat:'LIVESTREAM',duration:'5 min',title:'Choose the correct YouTube service',desc:'Avoid streaming to last Sunday’s scheduled event from OBS.',pic:'atem-switcher',caseId:null,difficulty:'Beginner',hints:[
 'Open the pretend YouTube Studio card first to check which service is upcoming.',
 'Inside the pretend OBS Manage Broadcast menu, select the matching upcoming event—not the previous one.',
 'Verify the names and dates match, then Start simulated streaming. If an old event goes live, stop the simulation and correct the selection.' ]},
 {id:'tv-transmitter',cat:'VIDEO + SIGNAL PATH',duration:'6 min',title:'TV says “Check TX input signal”',desc:'Trace a source-to-transmitter-to-TV video path and recover an example loose HDMI fault safely.',pic:'monitor-hp',caseId:'VID-004',difficulty:'Beginner',hints:[
 'First check whether the computer is actually producing a video output. The TV warning mentions TX, but does not prove the CAT cable is bad.',
 'Inspect the transmitter and receiver power/status before moving cables. In this *fictional exercise*, the HDMI source-to-TX connection is loose.',
 'Use a known-good HDMI source-to-TX connection, then verify an actual picture at the TV. UCity’s intermittent real-world cause remains open.' ]},
 {id:'headset-crackle',cat:'AUDIO + WIRELESS',duration:'6 min',title:'Pastor headset crackles when moving',desc:'Separate an RF issue from a damaged headset lead using a staged movement test and receiver meters.',pic:'wireless-rack',caseId:'AUD-003',difficulty:'Beginner',hints:[
 'A stable RF receiver meter suggests the wireless link is present. Check it while the singer moves and hear whether audio crackles.',
 'This hypothetical scene uses a bad headset lead at the bodypack. Try a known-good headset cable, one variable at a time.',
 'After changing one part, re-test with gentle movement. Never assume the real pastor mic fault was proven; UCity’s repair remains open.' ]},
 {id:'stream-echo',cat:'AUDIO + LIVESTREAM',duration:'6 min',title:'Why do stream vocals echo?',desc:'Find a duplicated audio path on a virtual ATEM and compare it with genuine reverb.',pic:'ssl2',caseId:'AUD-004',difficulty:'Beginner',hints:[
 'You need to listen to the streaming output itself, not just the room speakers.',
 'This simulation deliberately has BOTH dLive audio and camera HDMI audio on. Their timing differs, which can create audible echo.',
 'Keep the intended dLive audio source on, switch off the unintended camera audio, and confirm the stream sounds clean. Actual UCity cause is unconfirmed.' ]}
];
const defaults={
 'me1-vocals':()=>window.UCITY_ME1_LAB.create(),
 'lower-thirds':()=>({extended:false,output:'Disconnected: Display 3',program:'1',key:false,media:false}),
 'pastor-camera':()=>({cable:'2',preview:'1',program:'1',lcd:false,checkedOriginal:false}),
 'propresenter':()=>({mode:'Show',selected:0,labels:['Verse 1','','','','','',''],font:'Avenir',fontSize:36,slides:[{text:'You are the light / that leads us home',f:'Avenir',size:36},{text:'In the quiet we will sing',f:'Avenir',size:36},{text:'Your mercy meets us / in the morning',f:'Avenir',size:36},{text:'We lift our hearts / to the coming King',f:'Avenir',size:36},{text:'Hope will rise / beyond the shadow',f:'Avenir',size:36},{text:'Every voice will join the song',f:'Avenir',size:36},{text:'The light is shining still',f:'Avenir',size:36}],clip:null,edited:false,pasted:false,expanded:false,arrangement:['Verse 1']}),
 'screen-looks':()=>({target:'Lower Thirds',projectorTheme:'Full Slide',projectorMedia:true,projectorSlide:true,lowerTheme:'Full Slide',lowerMedia:true,lowerSlide:true,output:'Disconnected',verified:false,inspected:false}),
 'stream-audio':()=>window.UCITY_PHOTO_CONTROLS.createMixer(),
 'vocal-dynamics':()=>({phrase:'Soft',seenSoft:false,seenBelt:false,threshold:-11,ratio:3.7,makeup:11.2,gate:false}),
 'lighting':()=>({room:'All on',group:'None',color:'Blue',intensity:70,backwall:true,master:'Empty 1',cues:[],running:-1}),
 'youtube-event':()=>({studio:false,obs:'Previous service · Dec 20',confirmed:false,live:false,attempts:0}),
 'tv-transmitter':()=>({sourceTested:false,txInspected:false,hdmi:'Loose HDMI connector',txPowered:true,rxPowered:true,tvChecked:false,simulatedImage:false}),
 'headset-crackle':()=>({rfChecked:false,movementTest:false,headset:'Original headset cable',cleanCheck:false,retuned:false}),
 'stream-echo':()=>({monitored:false,dLive:true,camera:true,fx:'Normal',verified:false})
};
const successes={};let current=null,run=null;
const read=()=>{try{return JSON.parse(localStorage.getItem('ucity:lab-progress')||'{}')}catch{return {}}};
const save=()=>{try{localStorage.setItem('ucity:lab-progress',JSON.stringify(successes))}catch{}};
Object.assign(successes,read());
const B=(label,act,val='',cls='')=>`<button type="button" class="lab-btn ${cls}" data-lact="${act}" data-val="${esc(val)}">${label}</button>`;
const O=(name,vals,selected)=>`<select aria-label="${esc(name)}" data-lchange="${esc(name)}">${vals.map(v=>`<option ${sel(selected,v)} value="${esc(v)}">${esc(v)}</option>`).join('')}</select>`;
const slider=(name,value,min,max,unit='')=>`<label class="lab-slider"><span>${esc(name)} <strong>${esc(value)}${unit}</strong></span><input type="range" min="${min}" max="${max}" step="${name==='ratio'?0.1:1}" data-lchange="${esc(name)}" value="${value}" aria-label="${esc(name)}"></label>`;
const pill=(label,good)=>`<span class="lab-indicator ${good?'good':'bad'}">${good?'●':'○'} ${label}</span>`;
const screen=(content,cls='')=>`<div class="sim-screen ${cls}">${content}</div>`;
const signalScene=(which)=>`<div class="sim-scene"><div class="sim-screen-wall">UCITY<br><small>WORSHIP</small></div><div class="sim-stage-people"><i></i><i></i><i></i></div><div class="sim-stage-floor"></div>${which||''}</div>`;
const feedback=(status,text)=>`<div class="lab-feedback ${status}" role="status">${status==='success'?'✓':status==='danger'?'!':'i'} &nbsp;${text}</div>`;
const stepBox=(title,desc)=>`<div class="lab-brief"><b>${esc(title)}</b><p>${desc}</p></div>`;
const control=(label,content)=>`<div class="lab-control"><label>${label}</label>${content}</div>`;
function evaluate(){const s=run, id=current;
 if(id==='me1-vocals')return window.UCITY_ME1_LAB.evaluate(s);
 if(id==='lower-thirds'){
  if(!s.extended)return ['danger','Input 4 is getting a mirrored copy of the full-screen slides. Extend the BMD HDMI display first.'];
  if(s.output!=='BMD HDMI')return ['warn','The Mac wallpaper is visible on HDMI 4, but ProPresenter has not been assigned to that screen.'];
  if(s.media)return ['warn','The Lower Thirds Look is sending ordinary media. Switch its Media layer off for this example.'];
  if(s.program==='4')return ['danger','HDMI 4 is on Program. That is the graphics feed, not your camera background.'];
  if(!s.key)return ['warn','HDMI 4 now shows green with white lyrics. A camera is live, but KEY 1 is still off.'];
  return ['success','Solved: the camera stays on Program, and KEY 1 overlays the lyrics from correctly routed HDMI 4.'];
 }
 if(id==='pastor-camera'){
  if(s.program!=='1')return ['danger','You have taken the working Full Stage camera off Program. Put camera 1 back while you troubleshoot.'];
  if(s.cable==='2')return ['warn',s.lcd?'The camera LCD works, but ATEM HDMI 2 remains black in this scenario. Test another input.':'Start by checking the camera LCD. You need to know if the camera is generating a picture.'];
  if(s.cable==='1')return ['danger','You took over the only working Full Stage input. Use an available input instead.'];
  if(s.preview!=='5')return ['warn','The Pastor picture is available on input 5. Select input 5 in PREVIEW to verify it before any cut.'];
  return ['success','Solved safely: Pastor is visible in Preview 5, while Full Stage stays on Program. The cause of HDMI 2 remains unproven.'];
 }
 if(id==='propresenter'){
  if(s.labels[2]!=='Chorus'||s.labels[4]!=='Bridge')return ['warn','Practice marking slide 3 as Chorus and slide 5 as Bridge; this establishes section boundaries.'];
  if(!s.edited)return ['warn','Good grouping. Switch to Edit, select a slide, and change its font size or font.'];
  if(!s.pasted)return ['warn','Now copy a slide and use Paste slide. The new slide should retain its own text formatting.'];
  if(s.mode!=='Show')return ['warn','Looks good. Finish by clicking Show to leave the editor.'];
  return ['success','Solved: you labeled song sections, edited typography, duplicated a formatted slide, and returned to Show.'];
 }
 if(id==='screen-looks'){
  if(s.projectorTheme!=='Full Slide'||!s.projectorSlide||!s.projectorMedia)return ['danger','Your projector output was changed too. Restore its Full Slide Theme, Slide layer and Media layer without touching Lower Thirds.'];
  if(s.lowerTheme!=='Lower Third')return ['warn','The Lower Thirds output is still using the full-screen Theme. Choose the Lower Third Theme for that output only.'];
  if(s.lowerMedia)return ['warn','The Lower Thirds Look is still sending the animated full-screen Media layer. Turn off Media for Lower Thirds.'];
  if(!s.lowerSlide)return ['danger','The Lower Thirds slide text layer is disabled. Enable Slide for Lower Thirds.'];
  if(s.output!=='BMD HDMI')return ['warn','The preview looks correct, but the Lower Thirds screen is not routed to BMD HDMI. Assign the correct output.'];
  if(!s.inspected||!s.verified)return ['warn','Check both screen previews, then click Verify both outputs to complete.'];
  return ['success','Done: sanctuary lyrics retain their full-screen appearance while HDMI 4 carries green-keyed Lower Thirds text. Nothing touched real ProPresenter or the ATEM.'];
 }
 if(id==='stream-audio'){
  if(!s.looked)return ['warn','Choose Stream Aux to inspect individual sends. This scenario uses a simulated Aux; UCity’s actual routing is not confirmed.'];
  if(s.foh1!==72||s.foh2!==72)return ['danger','You changed a room fader. Restore both room faders to 72 in this exercise; the symptom was on the independent livestream mix.'];
  if(s.dcaMuted)return ['danger','The Vocal DCA is muted. Both channels show the separate Muted light; clear the DCA mute before checking sends.'];
  if(s.mute1||s.mute2)return ['danger','A vocal channel is directly muted. Clear the red Mute button before checking sends.'];
  if(s.stream1<50)return ['warn','Vocal 1’s stream send is now too low. Restore that send without changing the room mix.'];
  if(s.stream2<50)return ['warn','Vocal 2’s stream send is too low in this simulated Aux mix. Raise that send without altering the room mix.'];
  return ['success','Solved: both singers now reach the simulated livestream Aux while the sanctuary mix is unchanged.'];
 }
 if(id==='vocal-dynamics'){
  const out=dynamicResult(s);
  if(!s.seenSoft||!s.seenBelt)return ['warn','Compare Soft and Belt first. The right-side gain-reduction meter should change as the phrase level changes.'];
  if(s.phrase!=='Belt')return ['warn','Switch back to Belt and observe the simulated peak before deciding on makeup gain.'];
  if(out.output>=0)return ['danger','The model shows the output reaching or exceeding 0 dBFS. Try reducing makeup gain while preserving reasonable dynamics.'];
  if(s.gate)return ['warn','The gate is engaged; bypass it during this diagnostic so you can hear/see the soft passages without gating.'];
  return ['success','Practice completed: you compared gain reduction and got the simulated loud phrase below the ceiling. No real channel settings were changed.'];
 }
 if(id==='lighting'){
  if(s.backwall)return ['warn','The simulated back-wall fixture is flickering. Disable that group before saving a service look.'];
  if(s.room==='All on')return ['warn','House lights are washing out the screen. Use AXION to lower the room lights while preserving access lighting.'];
  if(s.cues.length<4)return ['warn',`You have ${s.cues.length}/4 sample service cues saved. Select a Hog fixture group and record each stage of the service in order.`];
  return ['success','Practice sequence recorded: Worship → Community Break → Sermon → Closing Worship. The mock back-wall fault is isolated.'];
 }
 if(id==='tv-transmitter'){
  if(!s.sourceTested)return ['warn','First test whether the computer/source is generating a usable picture. A TX warning does not identify the failed component.'];
  if(!s.txInspected)return ['warn','Good source. Next inspect TX and RX power/status so you know whether this is a connection or power problem.'];
  if(!s.txPowered||!s.rxPowered)return ['danger','A powered-down transmitter or receiver interrupts the video path. Restore power in this practice scenario.'];
  if(s.hdmi!=='Known-good HDMI connected')return ['warn','The source is good and the extenders have power, but the simulated source-to-TX HDMI is intermittent. Test a known-good connection.'];
  if(!s.tvChecked)return ['warn','HDMI is stable now. Verify the actual TV picture instead of assuming the symptom is fixed.'];
  return ['success','Practice complete: the video source, HDMI-to-TX path, powered TX/RX, network link, and TV image were checked in order. This is not a confirmed diagnosis at UCity.'];
 }
 if(id==='headset-crackle'){
  if(s.retuned)return ['danger','Retuning an active wireless channel mid-service risks dropping its connection. Restore the practice frequency and use a spare mic if necessary.'];
  if(!s.rfChecked)return ['warn','Check the Shure receiver RF indicators and battery status first. The exercise RF signal is stable.'];
  if(!s.movementTest)return ['warn','Now perform a gentle movement test to reproduce the crackle without yanking or damaging a headset cable.'];
  if(s.headset==='Original headset cable')return ['warn','RF is stable but the example audio crackles as the mic lead moves. Try swapping ONE piece of the audio chain.'];
  if(!s.cleanCheck)return ['warn','The known-good headset lead is connected. Repeat the movement test and verify the audio stays clean.'];
  return ['success','Practice complete: stable RF + movement-specific audio crackle pointed to a simulated headset cable. UCity’s actual cause remains unverified.'];
 }
 if(id==='stream-echo'){
  if(!s.monitored)return ['warn','Listen to the actual stream monitor first. Room audio can sound fine while the streaming feed is doubled.'];
  if(!s.dLive)return ['danger','The intended dLive source is off. This would remove or change the main audio feed rather than fix the duplication.'];
  if(s.fx==='Excessive')return ['warn','The virtual vocal FX return is too strong. That is reverb rather than duplicated camera audio; return it to Normal for this case.'];
  if(s.camera)return ['warn','The camera HDMI mic and the intended dLive input are both enabled. Turn off the unwanted camera audio in this hypothetical setup.'];
  if(!s.verified)return ['warn','The duplicate camera path is off. Listen again to the virtual stream and confirm it sounds clean.'];
  return ['success','Practice complete: one intended dLive feed, no unintended camera audio, verified clean stream. UCity’s original echo report remains unresolved.'];
 }
 if(id==='youtube-event'){
  if(!s.studio)return ['warn','Check the upcoming broadcast in YouTube Studio before starting OBS.'];
  if(!s.confirmed)return ['warn','Use Verify event to compare the date in OBS with the date scheduled in Studio.'];
  if(s.obs!=='Upcoming service · Dec 27')return ['danger','OBS is still pointing at the older December 20 event. Choose the December 27 upcoming service.'];
  if(!s.live)return ['warn','Correct event selected. Start the simulated encoder and confirm the same event is receiving the feed.'];
  return ['success','Solved: OBS and YouTube Studio agree on the intended scheduled service. No real stream was started.'];
 }
 return ['warn','Explore the controls.'];
}
function dynamicResult(s){const input=s.phrase==='Soft'?-29:2;const reduction=Math.max(0,(input-s.threshold)*(1-1/Math.max(1.1,s.ratio)));const output=input-reduction+s.makeup-(s.gate&&input<-22?20:0);return {input,gr:reduction,output};}
function renderLower(){const s=run;const feed=!s.extended?'mirror':s.output!=='BMD HDMI'?'desktop':s.media?'media':'green';let in4=feed==='mirror'?`<div class="sim-lyrics-big">YOU ARE THE LIGHT<br>THAT LEADS US HOME</div>`:feed==='desktop'?`<div class="sim-wallpaper">macOS Desktop<br><small>ProPresenter not attached</small></div>`:feed==='media'?`<div class="sim-lyrics-big">YOU ARE THE LIGHT<br><small>Animated slide background</small></div>`:`<div class="sim-key-green"><span>YOU ARE THE LIGHT<br>THAT LEADS US HOME</span></div>`;
let pg=s.program==='4'?in4:signalScene(s.key&&feed==='green'?'<div class="sim-overlay-lyrics">YOU ARE THE LIGHT<br>THAT LEADS US HOME</div>':s.key&&feed!=='green'?'<div class="sim-overlay-error">KEY SOURCE INCORRECT</div>':'');
return stepBox('The problem','ProPresenter looks correct, but no lyrics appear on the camera feed. Restore the real UCity signal path: Mac → ProPresenter → ATEM → Program.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>1 · Mac + ProPresenter</h3>${control('BMD HDMI display mode',O('display',['Mirror','Extended'],s.extended?'Extended':'Mirror'))}${control('Lower Thirds hardware output',O('output',['Disconnected: Display 3','BMD HDMI'],s.output))}<label class="lab-switch"><input type="checkbox" data-lchange="media" ${checked(s.media)}> Send ordinary media to Lower Thirds (wrong Look)</label><p class="lab-help">Actual repair: BMD HDMI was mirrored, then extended, then assigned to the Lower Thirds screen.</p></div><div class="lab-cpanel"><h3>2 · ATEM switches</h3>${control('Program source',O('program',['1 · Full Stage camera','4 · Lower Thirds graphics'],s.program==='1'?'1 · Full Stage camera':'4 · Lower Thirds graphics'))}${control('Upstream KEY 1',B(s.key?'KEY 1 ON':'KEY 1 OFF','key','',s.key?'lab-key-on':''))}<p class="lab-help">A video source on Program is not the same as a chroma-key overlay.</p></div></div>
<div class="lab-monitors"><div><div class="sim-monitor-label">ATEM INPUT 4 · LOWER THIRDS</div>${screen(in4,'sim-aspect')}</div><div><div class="sim-monitor-label">ATEM PROGRAM · LIVE OUTPUT</div>${screen(pg,'sim-aspect')}</div></div>`;
}
function renderCamera(){const s=run;let source=s.cable==='5'?'pastor':s.cable==='1'?'pastor':'black';const imgStage=()=>signalScene('<span class="sim-scene-title">Full Stage camera</span>');const imgPastor=()=>signalScene('<div class="sim-pastor-head"></div><span class="sim-scene-title">Pastor · closer framing</span>');const view=(input)=>input==='1'?(s.cable==='1'?imgPastor():imgStage()):input==='2'?' <div class="sim-blackfeed">NO SIGNAL<br><small>HDMI 2</small></div>':source==='pastor'?imgPastor():'<div class="sim-blackfeed">NO SIGNAL</div>';return stepBox('The problem','Pastor camera LCD works, but ATEM input 2 is black. A working Full Stage shot is on Program. Prove a safe workaround without risking Program.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>1 · Check the camera</h3>${B(s.lcd?'✓ Camera LCD shows picture':'Check Sony camera LCD','lcd','',s.lcd?'lab-ok':'')}<p class="lab-help">An image on the camera itself is not proof of a good HDMI path.</p>${control('Pastor camera HDMI cable is plugged into',O('cable',['HDMI 2','HDMI 5 (spare)','HDMI 1 (Full Stage!)'],s.cable==='2'?'HDMI 2':s.cable==='5'?'HDMI 5 (spare)':'HDMI 1 (Full Stage!)'))}</div><div class="lab-cpanel"><h3>2 · Test in Preview</h3>${control('ATEM Preview',O('preview',['1 · Full Stage','2 · Pastor (original)','5 · Alternate input'],s.preview==='1'?'1 · Full Stage':s.preview==='2'?'2 · Pastor (original)':'5 · Alternate input'))}${control('ATEM Program',O('programcam',['1 · Full Stage','2 · Old pastor','5 · Alternate'],s.program==='1'?'1 · Full Stage':s.program==='2'?'2 · Old pastor':'5 · Alternate'))}<p class="lab-help">Switching Program here is allowed only in the simulator. Real services: verify Preview before cutting.</p></div></div>
<div class="lab-monitors"><div><div class="sim-monitor-label">PREVIEW INPUT ${s.preview}</div>${screen(view(s.preview),'sim-aspect')}</div><div><div class="sim-monitor-label">PROGRAM INPUT ${s.program}</div>${screen(view(s.program),'sim-aspect')}</div></div><div class="lab-note-line">Observed at UCity: input 5 restored the pastor image. The original HDMI 2 fault was never proven, so the simulation deliberately calls this a workaround.</div>`}
function labelsThrough(s){let active='Unlabeled';return s.slides.map((x,i)=>{if(s.labels[i])active=s.labels[i];return active})}
function renderProPresenter(){const s=run;let labels=labelsThrough(s),cur=s.slides[s.selected];const groupOptions=['None','Verse 1','Verse 2','Chorus','Bridge','Vamp','Intro','Outro'];let groupChoose=groupOptions.map(x=>`<option ${sel(s.labels[s.selected]||'None',x)}>${x}</option>`).join('');return stepBox('The practice song','You are working on a safe copy of a fictional worship song. Label the chorus and bridge, change a font, copy a slide without losing its formatting, and return to Show.')+
`<div class="prop-window"><div class="prop-top"><div class="mac-dots"><i></i><i></i><i></i></div><span>ProPresenter · UCity Training Song</span><div class="prop-modes">${['Show','Edit','Reflow'].map(m=>B(m,'mode',m,s.mode===m?'on':'')).join('')}</div><div class="prop-body"><div class="prop-slides">${s.slides.map((slide,i)=>`<button type="button" data-lact="slide" data-val="${i}" class="prop-tile ${i===s.selected?'active':''}"><span class="prop-group-tag">${esc(s.labels[i]||'')}</span><span class="prop-lyric" style="font-size:${Math.min(15,Math.max(9,slide.size/3))}px;font-family:${slide.f==='Georgia'?'Georgia,serif':'system-ui,sans-serif'}">${esc(slide.text).replaceAll(' / ','<br>')}</span><small>${i+1} · ${esc(labels[i])}</small></button>`).join('')}</div><div class="prop-inspector"><div class="eyebrow">${esc(s.mode)} Mode · Slide ${s.selected+1}</div>${s.mode==='Show'?`<h3>Song structure</h3>${control('Label selected section (starts here)',`<select data-lchange="group" aria-label="Group this slide">${groupChoose}</select>`)}<p class="lab-help">A Group starts on this slide and extends to the next Group marker. Repeated Groups in an Arrangement reference the original slides.</p><div class="lab-prop-row">${B('Copy slide','copy')}${B('Paste slide','paste','',!s.clip?'disabled-look':'')}${B('Ungroup','ungroup')}</div>${control('Arrangement',B('Add current Group to order','arr-add'))}<div class="lab-arrangement">${s.arrangement.map(x=>`<span>${esc(x)}</span>`).join('')} ${B('Clear','arr-clear')}</div>`:s.mode==='Edit'?`<h3>Text formatting</h3>${control('Font family',O('font',['Avenir','Arial','Georgia'],cur.f))}${slider('fontSize',cur.size,20,72,' px')}<p class="lab-help">These are individual slide text properties. A separate Lower Thirds Look can override output formatting.</p>${B('Copy slide','copy')}${B('Paste slide','paste','',!s.clip?'disabled-look':'')}`:`<h3>Reflow lyrics</h3><p class="lab-help">A simplified version of Reflow. Split the selected text into two slides to learn the concept of slide breaks.</p><div class="prop-reflow-preview">${esc(cur.text.replaceAll(' / ','\n'))}</div>${B('Split this slide in two','split')}<p class="lab-help">Real ProPresenter Reflow uses Option + Return to create a slide break.</p>`}</div></div><div class="prop-bottom"><span>⌘ C / ⌘ V = copy / paste · Control+S = Show · Use a rehearsal duplicate</span>${B('Undo practice change','undo')}</div></div>`}
function renderScreenLooks(){const s=run;
 const lowerGood=s.lowerTheme==='Lower Third'&&!s.lowerMedia&&s.lowerSlide;
 const selected=s.target==='Lower Thirds';
 const project=screen(`<div class="looks-full-lyrics" style="font-family:Georgia,serif">YOU ARE THE LIGHT<br>THAT LEADS US HOME</div>${s.projectorMedia?'<div class="looks-sparks">✦ ✧ ✦ ✧</div>':''}`,'looks-projector');
 const lowerContent=!s.lowerSlide?'':s.lowerTheme==='Lower Third'?'<div class="looks-lower-lyrics">YOU ARE THE LIGHT<br>THAT LEADS US HOME</div>':'<div class="looks-full-lyrics">YOU ARE THE LIGHT<br>THAT LEADS US HOME</div>';
 const lower=screen(s.output==='Disconnected'?'<div class="looks-disconnected">SCREEN DISCONNECTED<br><small>Assign BMD HDMI to send video</small></div>':`<div class="looks-key-background ${s.lowerMedia?'looks-media-on':''}">${s.lowerMedia?'<div class="looks-sparks">✦ Full screen media ✦</div>':''}${lowerContent}</div>`,'looks-lower');
 return stepBox('The situation','The sanctuary lyrics look correct, but the livestream graphics have the wrong theme and an unwanted animated background. Fix Lower Thirds without changing the projector. This practice models ProPresenter Looks, not live software.')+
 `<div class="looks-ui"><div class="looks-head"><div class="mac-dots"><i></i><i></i><i></i></div><strong>ProPresenter · Screens → Edit Looks</strong><span>MAIN LOOK</span></div><div class="looks-tabs">${B('Projector','looks-target','Projector',s.target==='Projector'?'on':'')}${B('Lower Thirds','looks-target','Lower Thirds',selected?'on':'')}</div><div class="looks-control-grid"><div>${control('Theme for '+esc(s.target),O('looks-theme',['Full Slide','Lower Third'],selected?s.lowerTheme:s.projectorTheme))}${control('Slide layer',`<label class="looks-check"><input type="checkbox" data-lchange="looks-slide" ${checked(selected?s.lowerSlide:s.projectorSlide)}> Enable slide text</label>`)}${control('Media layer',`<label class="looks-check"><input type="checkbox" data-lchange="looks-media" ${checked(selected?s.lowerMedia:s.projectorMedia)}> Enable backgrounds / media</label>`)}${selected?control('Physical Lower Thirds screen',O('looks-output',['Disconnected','BMD HDMI'],s.output)):'<p class="lab-help">The projector currently uses the full-screen sanctuary look. Keep it unchanged.</p>'}</div><div class="looks-preview-grid"><div><b>Projector</b>${project}<small>Sanctuary • full-screen lyrics</small></div><div><b>HDMI 4 • Lower Thirds</b>${lower}<small>${s.output==='Disconnected'?'Not yet assigned':lowerGood?'Green background + lower text':'Inspect theme and media layers'}</small></div></div></div><div class="looks-toolbar">${B('Inspect previews','looks-inspect')}${B('Verify both outputs','looks-verify','',!s.inspected?'disabled-look':'')}</div><p class="lab-help">Note: at UCity, the Lower Thirds screen uses a chroma-green background that the ATEM keys over camera video. The green image by itself is not the final livestream output. A different church may use alpha keying instead.</p></div>`;
}
function renderStreamAudio(){
const s=run,controls=window.UCITY_PHOTO_CONTROLS,aux=s.mix==='Stream Aux',source=controls.sourceMix(s),strip=controls.fader;
const f1=aux?s.stream1:s.foh1,f2=aux?s.stream2:s.foh2,levels=controls.stats(s);
const voice=n=>{const v=controls.output(s,n,'Stream Aux');return `<span data-photo-voice="${n}" class="lab-indicator ${v>40?'good':'bad'}">${v>40?'●':'○'} Vocal ${n}: ${v}%</span>`};
const meter=(k,label)=>`<div class="lab-meter-row" data-photo-output="${k}"><span>${label}</span><div><i style="width:${levels[k]}%"></i></div><b>${levels[k]}%</b></div>`;
return stepBox('The problem','The room hears both singers. The online stream hears only one. Fix the stream without changing the room.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>dLive · Practice mixer</h3>
<div class="dlive-master-keys"><button type="button" data-lact="mix" data-val="Main LR" aria-pressed="${s.mix==='Main LR'}" class="dlive-master">Main LR <b>Mix</b></button><button type="button" data-lact="mix" data-val="Stream Aux" aria-pressed="${aux}" class="dlive-master">Stream Aux <b>Mix</b></button><button type="button" data-lact="dlive-dca" class="dlive-master dca-master" aria-pressed="${s.dcaMuted}">Vocal DCA <b>Mute</b></button></div>
<div class="dlive-mode" role="status"><strong>${aux?'Stream Aux sends':source?'Vocal '+source+' → Mix sends':'Main LR · room mix'}</strong><small>${aux?'Faders adjust the stream, not the room.':source?'Channel faders still adjust the room. Use the Aux send below.':'Faders adjust the room, not the stream.'}</small></div>
<p class="dlive-instruction">Press and drag the silver fader cap. Tap the buttons to see their effects.</p>
<div class="dlive-training-bank">${strip('vocal1','Vocal 1 · lead',f1,s)}${strip('vocal2','Vocal 2',f2,s)}</div>
${source?`<div class="dlive-send-panel"><strong>Vocal ${source} → Stream Aux</strong><div class="dlive-aux-strip">${strip('source-send','Aux master send',s['stream'+source])}</div></div>`:''}
<div class="dlive-monitor-readout"><strong>Selected: Vocal ${s.selected}</strong><span>${controls.muted(s,s.selected)?'Muted':'Not muted'} · channel processing selection</span><strong>PAFL: ${s.pafl?'Vocal '+s.pafl:'Off'}</strong><span>${s.pafl?'Headphone solo only — no change to room or stream.':'No channel soloed.'}</span></div>
<details class="dlive-quick-help"><summary>What do these buttons do?</summary><dl><dt>Mute</dt><dd>Silences this channel in all mixes.</dd><dt>Muted light</dt><dd>Shows a DCA or mute group has muted the channel. Both practice vocals belong to Vocal DCA.</dd><dt>Sel</dt><dd>Selects the channel to edit its processing.</dd><dt>Mix</dt><dd>On an Aux master, changes input faders to that Aux’s sends. On an input, shows sends from that input on the mix master. Tap the active Mix again to return to Main LR.</dd><dt>PAFL</dt><dd>Listen to a channel in the engineer’s headphones, not through the house. This practice shows the state without playing audio.</dd></dl></details>
<p class="dlive-training-photo"><a href="assets/images/dlive-strip-reference.webp" target="_blank" rel="noopener">See the actual fader close-up ↗</a><br><a href="assets/images/dlive.jpg" target="_blank" rel="noopener">See UCity’s full console ↗</a><br><a href="https://www.allen-heath.com/hardware/dlive-series/s5000/resources/" target="_blank" rel="noopener noreferrer">Official S5000 manuals ↗</a></p>
<p class="dlive-photo-credit">Fader cap from the supplied close-up. Buttons and lights model the physical controls. Example routing only; UCity’s actual stream routing must be checked.</p></div>
<div class="lab-cpanel"><h3>What listeners hear</h3>${meter('house','Sanctuary')}${meter('stream','Livestream')}<div class="lab-audio-channels"><span>${voice(1)}</span><span>${voice(2)}</span></div><p class="lab-help">Meters show example positions, not actual loudness or dB. Input signal lights may still be active even when a channel is muted.</p></div></div>`
}
function renderDynamics(){const s=run,r=dynamicResult(s);const gr=Math.round(r.gr*10)/10;let out=Math.round(r.output*10)/10;return stepBox('The problem','One singer’s compressor showed heavy gain reduction plus about +11.2 dB makeup gain. Learn how those values affect a simplified signal, without copying an actual singer’s settings.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>Input test</h3><div class="lab-segment">${B('Soft phrase','phrase','Soft',s.phrase==='Soft'?'on':'')}${B('Belt / loud phrase','phrase','Belt',s.phrase==='Belt'?'on':'')}</div>${slider('threshold',s.threshold,-35,0,' dB')}${slider('ratio',s.ratio,2,8,':1')}${slider('makeup',s.makeup,0,15,' dB')}<label class="lab-switch"><input type="checkbox" data-lchange="gate" ${checked(s.gate)}> Gate engaged (extra 20 dB loss on soft signals)</label><p class="lab-help">Numbers are a conceptual model. Real compressors also have attack, release, knee, detector and channel gain stages.</p></div><div class="lab-cpanel"><h3>Simulated compressor response</h3><div class="dynamics-meters"><div><strong>${r.input.toFixed(1)} dBFS</strong><div class="lab-vertical"><i style="height:${Math.max(4,(r.input+60)/60*100)}%"></i></div><small>Input</small></div><div><strong>${gr.toFixed(1)} dB</strong><div class="lab-vertical yellow"><i style="height:${Math.min(100,gr/15*100)}%"></i></div><small>Gain reduction</small></div><div><strong style="color:${out>=0?'#ff9b94':'#aee6c8'}">${out.toFixed(1)} dBFS</strong><div class="lab-vertical ${out>=0?'red':'mint'}"><i style="height:${Math.max(4,Math.min(100,(out+60)/60*100))}%"></i></div><small>Output</small></div></div>${out>=0?feedback('danger','Output reaches the simulated digital ceiling. Make room by reducing makeup gain or adjusting processing.'):feedback('info','Signal below the simulated ceiling. Listen before changing anything in real life.')}</div></div>`}
function renderLighting(){const s=run;const names=['Worship','Community Break','Sermon','Closing Worship'];const expected=names[s.cues.length]||'Complete';const accents={Blue:'#346dff',Purple:'#965ff4',Amber:'#e9a44e',White:'#e5f3ff'};
return stepBox('The challenge','Build an imaginary four-part service sequence while protecting the projector and isolating a noisy back-wall light. These are not Hog command-by-command instructions.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>AXION · Room lighting</h3><div class="lab-segment">${['All on','Lowered','Access only'].map(v=>B(v,'room',v,s.room===v?'on':'')).join('')}</div><p class="lab-help">AXION controls architectural lighting. Keeping access lighting on is safer than plunging an occupied room into darkness.</p><label class="lab-switch"><input type="checkbox" data-lchange="backwall" ${checked(s.backwall)}> Simulated back-wall flicker present</label></div><div class="lab-cpanel"><h3>HedgeHog 4 · Programmer</h3>${control('Fixture GROUP (not a fader)',O('group',['None','Front Wash','Stage Angled','Back Wall'],s.group))}${control('Color',O('color',['Blue','Purple','Amber','White'],s.color))}${slider('intensity',s.intensity,0,100,'%')}<div class="lab-segment">${B('Choose Empty Master 1','master','Empty 1',s.master==='Empty 1'?'on':'')}${B('Record next cue','record')}</div><p class="lab-help">Next cue: <strong>${expected}</strong>. Recording requires fixture selection AND programmer values; the real Hog console has tracking/record options not modeled here.</p></div></div>
<div class="lab-stage"><div class="lab-stage-screen ${s.room==='All on'?'washed':''}">PROJECTOR <small>${s.room==='All on'?'Washed out':'Readable'}</small></div><div class="lab-stage-beams">${[0,1,2,3].map((_,i)=>`<i style="background:linear-gradient(${i%2?'155':'205'}deg,${accents[s.color]}aa,transparent 80%);opacity:${s.intensity/100}"></i>`).join('')}</div><div class="lab-backwall ${s.backwall?'flickering':''}">${s.backwall?'⚠ Flickering back-wall fixture':'Back wall isolated'}</div><div class="lab-stage-people"><span></span><span></span><span></span></div></div><div class="lab-queue"><div><b>Recorded service cuelist</b><small>Practice only · expected Worship → Community Break → Sermon → Closing Worship</small></div><div class="lab-queue-items">${s.cues.length?s.cues.map((c,i)=>`<span class="lab-queue-cue ${s.running===i?'playing':''}">${i+1}. ${esc(c.name)} <small>${esc(c.color)} · ${c.intensity}%</small></span>`).join(''):'<span class="lab-queue-empty">No cues recorded yet</span>'}</div><div class="lab-segment">${B('▶ GO','go')}${B('Remove last cue','remove')}</div></div>`}
function renderYoutube(){const s=run;const events=['Previous service · Dec 20','Upcoming service · Dec 27'];return stepBox('The problem','OBS started a stream on the wrong-dated YouTube event. Compare the scheduled event before starting, and simulate the consequence of choosing the old one.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>YouTube Studio · Manage</h3>${B(s.studio?'✓ Upcoming broadcast inspected':'Inspect scheduled broadcasts','studio','',s.studio?'lab-ok':'')}<div class="lab-event"><b>Previous service</b><span>Sun Dec 20, 2026 · completed</span></div><div class="lab-event future"><b>Upcoming service</b><span>Sun Dec 27, 2026 · scheduled</span></div><p class="lab-help">Sample dates for the exercise, not a read of UCity's live YouTube account.</p></div><div class="lab-cpanel"><h3>OBS · Manage Broadcast</h3>${control('Select Existing Broadcast',O('obs',events,s.obs))}${B('Compare event with Studio','verify')}${B(s.live?'● Simulated stream LIVE':'Start simulated streaming','start','',s.live?'lab-key-on':'')} ${B('Stop simulation','stop')}<p class="lab-help">OBS may use signed-in YouTube integration or a manual stream key. This exercise models the integration-style event choice.</p></div></div><div class="lab-broadcast">${pill('YouTube: Dec 27',true)} ${pill('OBS: '+(s.obs.includes('Dec 27')?'Dec 27':'Dec 20'),s.obs.includes('Dec 27'))}<div class="lab-broadcast-screen"><span class="lab-broadcast-led ${s.live?'live':''}">${s.live?'LIVE':'OFFLINE'}</span><h3>${s.live?'Streaming to: '+esc(s.obs):'Waiting for OBS encoder'}</h3>${s.attempts>0&&s.obs.includes('Dec 20')?'<p class="lab-bad-text">Old event selected. Stop and choose the upcoming broadcast.</p>':''}</div></div>`}
function renderTV(){const s=run;const stable=s.sourceTested&&s.txInspected&&s.hdmi==='Known-good HDMI connected'&&s.txPowered&&s.rxPowered;
return stepBox('The real report','TVs displayed “Check TX’s input signal.” Reconnecting HDMI by the computer temporarily restored the signal, then the fault returned. The following loose-connector cause is invented for training; UCity’s fault is still OPEN.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>Inspect the signal chain</h3><div class="lab-segment">${B(s.sourceTested?'✓ Source output tested':'1. Test computer video output','tv-source','',s.sourceTested?'lab-ok':'')}${B(s.txInspected?'✓ TX / RX checked':'2. Inspect TX and RX status','tv-inspect','',s.txInspected?'lab-ok':'')}</div>${control('Computer HDMI → transmitter',O('tvhdmi',['Loose HDMI connector','Known-good HDMI connected'],s.hdmi))}<label class="lab-switch"><input type="checkbox" data-lchange="tvpower" ${checked(s.txPowered)}> TX power present</label><label class="lab-switch"><input type="checkbox" data-lchange="rxpower" ${checked(s.rxPowered)}> RX power present</label>${B(s.tvChecked?'✓ TV picture verified':'3. Verify the TV picture','tv-verify')}</div><div class="lab-cpanel"><h3>What the TV receives</h3><div class="lab-tv"><div class="lab-tv-content ${stable?'tv-working':''}">${stable?'<strong>UCITY LIVE VIDEO</strong><small>Source → HDMI → TX → CAT cable → RX → TV</small>':'<strong>CHECK TX INPUT SIGNAL</strong><small>No valid source reaching the TV</small>'}</div></div><p class="lab-help">Changing a CAT cable without checking the source and TX can miss a loose HDMI connector. This simulates just one possible fault.</p></div></div><div class="lab-signal-map">${[['Source',s.sourceTested],['HDMI',s.hdmi.startsWith('Known-good')],['TX',s.txPowered],['CAT link',true],['RX',s.rxPowered],['TV',stable]].map(([t,ok],i)=>`<span class="${ok?'ok':'fault'}">${i?'<b>→</b> ':''}${t}</span>`).join('')}</div>`}
function renderHeadset(){const s=run;const clean=s.headset==='Known-good headset cable'&&!s.retuned;
return stepBox('The real report','Pastor headset sounded like a crackling record, especially while moving. We suspected the headset/pack connection, but never confirmed a permanent fix. This scenario plants a faulty headset lead for training only.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>Shure receiver + pastor bodypack</h3><div class="lab-segment">${B(s.rfChecked?'✓ RF checked':'1. Inspect RF + battery','mic-rf','',s.rfChecked?'lab-ok':'')}${B(s.movementTest?'✓ Movement test done':'2. Gentle movement test','mic-move','',s.movementTest?'lab-ok':'')}${B(s.retuned?'Restore radio channel':'Retune live — wrong choice','mic-retune','',s.retuned?'lab-key-on':'')}</div>${control('Headset cable connected to bodypack',O('headset',['Original headset cable','Known-good headset cable'],s.headset))}${B(s.cleanCheck?'✓ Clear audio verified':'3. Confirm clean audio','mic-verify')}<p class="lab-help">A stable RF meter with bad audio can indicate a capsule, connector, bodypack input or audio cable problem. It does not prove which one without isolation.</p></div><div class="lab-cpanel"><h3>Simulated signal indicators</h3><div class="lab-meter-row"><span>RF level</span><div><i style="width:${s.retuned?'2':'83'}%"></i></div><b>${s.retuned?'LOST':'GOOD'}</b></div><div class="lab-meter-row"><span>Audio</span><div><i style="width:${!s.movementTest?'40':clean?'77':'17'}%;background:${s.movementTest&&!clean?'#e4a258':'linear-gradient(90deg,#60c4a3,#bce589)'}"></i></div><b>${!s.movementTest?'idle':clean?'clean':'crackle'}</b></div><div class="lab-status-card ${s.movementTest&&!clean?'warn':'good'}"><b>${s.retuned?'RF LOST':s.movementTest?(clean?'Clean audio during movement':'Crackle as cable moves'):'Waiting for movement test'}</b><span>${s.retuned?'A retune can disrupt the performer.':s.movementTest&&!clean?'Audio-chain fault in this example; verify connectors, headset and bodypack one at a time.':'Do not change console EQ to fix hardware crackle.'}</span></div></div></div>`}
function renderEcho(){const s=run;const duplicated=s.dLive&&s.camera;const clean=s.dLive&&!s.camera&&s.fx==='Normal';return stepBox('The real report','Livestream vocals sounded echoey. The exact UCity cause was never isolated. This simulated failure has two slightly delayed audio feeds in the ATEM: a dLive feed plus a camera microphone.')+
`<div class="lab-dual"><div class="lab-cpanel"><h3>ATEM · Virtual Audio Mixer</h3>${B(s.monitored?'✓ Stream monitored':'1. Listen to stream output','echo-monitor','',s.monitored?'lab-ok':'')}<label class="lab-switch"><input type="checkbox" data-lchange="echo-dlive" ${checked(s.dLive)}> dLive audio feed (intended)</label><label class="lab-switch"><input type="checkbox" data-lchange="echo-camera" ${checked(s.camera)}> Camera HDMI audio (extra source)</label>${control('Simulated vocal FX return',O('echo-fx',['Normal','Excessive'],s.fx))}${B(s.verified?'✓ Result verified':'2. Listen again and verify','echo-verify')}<p class="lab-help">Real systems can also echo because of acoustic bleed, excessive reverb returns, duplicated OBS inputs or other timing issues. The diagnosis must follow the actual UCity signal chain.</p></div><div class="lab-cpanel"><h3>Stream monitor</h3><div class="lab-waveform" aria-label="Simulated waveform"><div class="lab-wave ${s.dLive?'active':''}">dLive <span>▁▃▆█▆▃▂▅▇▅▃▁</span></div><div class="lab-wave delayed ${s.camera?'active':''}">Camera <span>▁▁▁▃▆█▆▃▂▅▇▅▃▁</span></div></div><div class="lab-status-card ${duplicated||!s.dLive||s.fx==='Excessive'?'warn':'good'}"><b>${!s.dLive?'Intended feed missing':s.fx==='Excessive'?'Reverb tail dominates':duplicated?'Two copies of audio: delayed echo':clean?'One audio path: clear in this exercise':'Monitor still needs checking'}</b><span>${duplicated?'Hearing two slightly offset sources can sound like slapback, doubling or echo.':clean?'The simulated camera mic is off while dLive remains on.':'Choose the audio source you actually intend to send.'}</span></div></div></div>`}
const renderers={'me1-vocals':()=>window.UCITY_ME1_LAB.render(run),'lower-thirds':renderLower,'pastor-camera':renderCamera,'propresenter':renderProPresenter,'screen-looks':renderScreenLooks,'stream-audio':renderStreamAudio,'vocal-dynamics':renderDynamics,'lighting':renderLighting,'youtube-event':renderYoutube,'tv-transmitter':renderTV,'headset-crackle':renderHeadset,'stream-echo':renderEcho};
function showList(){const completed=Object.keys(successes).filter(k=>successes[k]).length;
 $('#lab-list').classList.remove('hidden');$('#lab-workspace').classList.add('hidden');current=null;run=null;
 $('#lab-list').innerHTML=`<div class="lab-countline"><strong>${completed} of ${labs.length} labs completed</strong><span>Progress saved on this browser only.</span></div><div class="lab-cards">${labs.map((l,i)=>`<article class="lab-card"><div class="lab-card-img" style="background-image:linear-gradient(0deg,#101722dd,transparent 60%),url('${img(l.pic)}')"><span class="lab-module-number">LAB ${String(i+1).padStart(2,'0')}</span></div><div class="lab-card-body"><div class="lab-tags"><span>${l.cat}</span><span>${l.duration} · ${l.difficulty}</span></div><h2>${esc(l.title)}</h2><p>${esc(l.desc)}</p><div class="lab-card-footer">${successes[l.id]?'<span class="lab-done">✓ Completed</span>':'<span class="lab-notdone">○ Not completed</span>'}${B(successes[l.id]?'Practice again →':'Start lab →','startLab',l.id,'lab-primary')}</div></div></article>`).join('')}</div>`;
}
function startLab(id){if(!defaults[id])return;current=id;run=defaults[id]();run._undo=[];run._hint=0;run._feedback='';$('#lab-list').classList.add('hidden');$('#lab-workspace').classList.remove('hidden');draw();$('#training-page').scrollIntoView({behavior:'smooth',block:'start'});}
function draw(){if(!run||!current)return;const lab=labs.find(x=>x.id===current);const [status,msg]=evaluate();if(status==='success'&&!successes[current]){successes[current]=true;save()};const hints=lab.hints.slice(0,run._hint||0);const dliveHelpOpen=Boolean($('#lab-workspace .dlive-quick-help')?.open);$('#lab-workspace').innerHTML=`<div class="lab-toolbar">${B('← All labs','back')}<div class="lab-toolbar-right"><span>LAB ${labs.indexOf(lab)+1} / ${labs.length} · ${lab.duration}</span>${B('Reset this lab ↺','reset')}</div></div><div class="lab-heading"><div><div class="eyebrow">${lab.cat} · ${lab.difficulty}</div><h2>${esc(lab.title)}</h2><p>${esc(lab.desc)}</p></div>${successes[current]?'<span class="lab-finished">✓ COMPLETED</span>':''}</div><div class="lab-running">${renderers[current]()}</div>${current==='me1-vocals'?'':`<details class="lab-equipment-reference"><summary>See the equipment reference photo</summary><a href="${img(lab.pic)}" target="_blank" rel="noopener"><img src="${img(lab.pic)}" alt="Reference for ${esc(lab.title)}" loading="lazy"></a><p>Compare the physical controls or screen with the practice model. Exact routing and software versions can differ.</p></details>`}${feedback(status,msg)}${run._feedback?`<div class="lab-inline-note">${esc(run._feedback)}</div>`:''}<div class="lab-footer"><div>${B('Give me a hint','hint')}${B('Reset ↺','reset')}</div><div>${lab.caseId?B('Read real UCity incident →','case',lab.caseId):'<span class="lab-help">Review OBS and YouTube references in Guides & videos.</span>'}</div></div>${hints.length?`<div class="lab-hints"><b>Hints revealed</b><ol>${hints.map(h=>`<li>${esc(h)}</li>`).join('')}</ol></div>`:''}<p class="lab-disclaimer">This is a deliberately simplified learning model. No external requests, no production control, no real mixer audio, and no automatic sharing of your results.</p>`;
 if(dliveHelpOpen&&current==='stream-audio')$('#lab-workspace .dlive-quick-help').open=true;
 if(window.UCITY_GLOSSARY){
  const root=$('#lab-workspace'),glossary=window.UCITY_GLOSSARY;
  const category=lab.cat.includes('AUDIO')?'Audio':lab.cat.includes('VIDEO')?'Video':lab.cat.includes('LIGHT')?'Lighting':'ProPresenter';
  let count=0;for(const part of root.querySelectorAll('.lab-heading p,.lab-brief p,.lab-feedback,.lab-inline-note,.lab-hints li'))count+=glossary.decorate(part,category);
  if(count)glossary.addHint(root.querySelector('.lab-heading > div'));
 }
}
function snapshot(){if(run&&current==='propresenter'){const j=JSON.stringify({...run,_undo:[]});run._undo.push(j);if(run._undo.length>15)run._undo.shift()}}
function action(act,v){if(!run)return;const s=run;const a=t=>s._feedback=t;
 if(current==='me1-vocals'&&act.startsWith('me1-')){a(window.UCITY_ME1_LAB.update(s,act.slice(4),v));draw();return;}
 switch(act){
 case 'back':showList();return;
 case 'startLab':startLab(v);return;
 case 'reset':run=defaults[current]();run._undo=[];run._hint=0;draw();return;
 case 'hint':s._hint=Math.min((s._hint||0)+1,labs.find(x=>x.id===current).hints.length);break;
 case 'case':if(typeof window.UCITY_OPEN_CASE==='function')window.UCITY_OPEN_CASE(v);return;
 case 'key':s.key=!s.key;break;
 case 'lcd':s.lcd=true;break;
 case 'mode':s.mode=v;break;
 case 'slide':s.selected=Number(v);break;
 case 'copy':s.clip={...s.slides[s.selected]};a('Slide copied, including its text style and size.');break;
 case 'paste':if(s.clip){snapshot();s.slides.splice(s.selected+1,0,{...s.clip});s.labels.splice(s.selected+1,0,'');s.selected++;s.pasted=true;a('Formatted slide inserted after the selected slide.');}else a('Select and copy a slide first.');break;
 case 'ungroup':snapshot();s.labels[s.selected]='';a('Group boundary removed. The section may merge into the preceding Group.');break;
 case 'arr-add':{const name=labelsThrough(s)[s.selected];if(name==='Unlabeled'){a('Label the Group in Show mode before adding it to the Arrangement.');break;}s.arrangement.push(name);a(`Added ${name} to the practice Arrangement. It references the Group rather than duplicating slides.`);break;}
 case 'arr-clear':s.arrangement=[];break;
 case 'split':{snapshot();const old=s.slides[s.selected],words=old.text.replace(' / ',' ').split(' '),half=Math.ceil(words.length/2);if(words.length<4){a('Not enough words to split.');break;}s.slides.splice(s.selected,1,{...old,text:words.slice(0,half).join(' ')},{...old,text:words.slice(half).join(' ')});s.labels.splice(s.selected+1,0,'');a('Practice slide split. Real ProPresenter: Option+Return in Reflow.');break;}
 case 'undo':{const raw=s._undo.pop();if(raw){const history=s._undo;run=JSON.parse(raw);run._undo=history;a('Restored the previous editing state.')}else a('Nothing left to undo in this practice.');break;}
 case 'looks-target':s.target=v;s.verified=false;break;
 case 'looks-inspect':s.inspected=true;a('Compared the projector and HDMI 4 previews. Change only the screen that needs repair.');break;
 case 'looks-verify':s.inspected=true;s.verified=true;a('Verified the simulated projector and Lower Thirds output previews.');break;
 case 'mix':window.UCITY_PHOTO_CONTROLS.selectMix(s,v);break;
 case 'dlive-mute':case 'dlive-sel':case 'dlive-mix':case 'dlive-pafl':case 'dlive-dca':a(window.UCITY_PHOTO_CONTROLS.keyAction(s,act.slice(6),v));break;
 case 'phrase':s.phrase=v;if(v==='Soft')s.seenSoft=true;else s.seenBelt=true;break;
 case 'room':s.room=v;break;
 case 'master':s.master=v;a('The master has been selected. Now select a fixture Group and record a cue.');break;
 case 'record':{const expected=['Worship','Community Break','Sermon','Closing Worship'];if(s.group==='None'){a('Nothing recorded: choosing an empty playback master does NOT select fixtures. Choose a fixture Group first.');break;}if(s.cues.length>=4){a('All four sample service cues are saved.');break;}const name=expected[s.cues.length];s.cues.push({name,group:s.group,color:s.color,intensity:s.intensity,room:s.room,backwall:s.backwall});a(`Recorded training cue ${s.cues.length}: ${name}. This did not send commands to any Hog console.`);break;}
 case 'go':if(!s.cues.length){a('No cue recorded yet.');break;}s.running=(s.running+1)%s.cues.length;const cue=s.cues[s.running];s.color=cue.color;s.intensity=cue.intensity;s.room=cue.room;a(`Simulated GO → Cue ${s.running+1}: ${cue.name}`);break;
 case 'remove':if(s.cues.length){s.cues.pop();s.running=-1;a('Removed the last practice cue.');}break;
 case 'studio':s.studio=true;a('YouTube Studio shows the upcoming December 27 example service.');break;
 case 'verify':s.confirmed=s.studio;a(s.studio?(s.obs.includes('Dec 27')?'Dates match.':'Mismatch: OBS selected Dec 20 but Studio scheduled Dec 27.'):'Inspect Studio first.');break;
 case 'start':s.attempts++;if(!s.studio){a('You have not inspected the YouTube event. Check it first.');s.live=false;}else if(!s.confirmed){a('Verify the event identity before starting.');s.live=false;}else{s.live=true;a(s.obs.includes('Dec 27')?'Simulated stream now points at the upcoming event.':'Oops: the old event is streaming in this simulation. Stop and correct OBS.');}break;
 case 'stop':s.live=false;a('Simulated encoder stopped. No real livestream exists.');break;
 case 'tv-source':s.sourceTested=true;a('Computer picture verified in this scenario; continue downstream.');break;
 case 'tv-inspect':s.txInspected=true;a('Both extender power indicators were inspected. Continue to the HDMI connector.');break;
 case 'tv-verify':s.tvChecked=!!(s.sourceTested&&s.txInspected&&s.hdmi==='Known-good HDMI connected'&&s.txPowered&&s.rxPowered);a(s.tvChecked?'The simulated TV picture is stable.':'Still no picture—trace the signal path, then verify again.');break;
 case 'mic-rf':s.rfChecked=true;a('Shure receiver reports stable RF and healthy transmitter battery in this fictional scene.');break;
 case 'mic-move':s.movementTest=true;s.cleanCheck=false;a(s.headset==='Original headset cable'?'Crackle reproduced with gentle cable movement.':'No crackle in this scenario. Retest after any swap.');break;
 case 'mic-retune':s.retuned=!s.retuned;a(s.retuned?'Retuning an active wireless link would risk dropping service audio. Undo that step.':'Original radio settings restored in this simulated scenario.');break;
 case 'mic-verify':s.cleanCheck=s.rfChecked&&s.movementTest&&s.headset==='Known-good headset cable'&&!s.retuned;a(s.cleanCheck?'Repeated movement test: clean microphone audio.':'Still not verified. Check RF, perform a movement test and isolate the headset cable.');break;
 case 'echo-monitor':s.monitored=true;a('You hear two slightly delayed audio feeds in the practice streaming monitor.');break;
 case 'echo-verify':s.verified=s.monitored&&s.dLive&&!s.camera&&s.fx==='Normal';a(s.verified?'Monitor check: one intended audio feed, no duplicated echo.':'Monitor still reveals missing or doubled audio / excess effects.');break;
 }
 draw();
 if(current==='stream-audio'&&(act==='mix'||act.startsWith('dlive-'))){
  const target=[...$('#lab-workspace').querySelectorAll('[data-lact]')].find(b=>b.dataset.lact===act&&(b.dataset.val||'')===v);
  target?.focus({preventScroll:true});
 }
}
function change(name,v,kind){if(!run)return;const s=run;if(current==='me1-vocals'&&name.startsWith('me1-')){s._feedback=window.UCITY_ME1_LAB.update(s,name.slice(4),v);draw();return;}switch(name){
 case 'display':s.extended=v==='Extended';break;
 case 'output':s.output=v;break;
 case 'program':s.program=v.startsWith('4')?'4':'1';break;
 case 'media':s.media=kind;break;
 case 'cable':s.cable=v.startsWith('HDMI 5')?'5':v.startsWith('HDMI 1')?'1':'2';break;
 case 'preview':s.preview=v.charAt(0);break;
 case 'programcam':s.program=v.charAt(0);break;
 case 'group':snapshot();s.labels[s.selected]=v==='None'?'':v;break;
 case 'font':snapshot();s.slides[s.selected].f=v;s.edited=true;break;
 case 'fontSize':snapshot();s.slides[s.selected].size=Number(v);s.edited=true;break;
 case 'looks-theme':if(s.target==='Lower Thirds')s.lowerTheme=v;else s.projectorTheme=v;s.verified=false;break;
 case 'looks-slide':if(s.target==='Lower Thirds')s.lowerSlide=kind;else s.projectorSlide=kind;s.verified=false;break;
 case 'looks-media':if(s.target==='Lower Thirds')s.lowerMedia=kind;else s.projectorMedia=kind;s.verified=false;break;
 case 'looks-output':s.output=v;s.verified=false;break;
 case 'vocal1':case 'vocal2':case 'source-send':window.UCITY_PHOTO_CONTROLS.setMix(s,name,v);break;
 case 'threshold':s.threshold=Number(v);break;
 case 'ratio':s.ratio=Number(v);break;
 case 'makeup':s.makeup=Number(v);break;
 case 'gate':s.gate=kind;break;
 case 'backwall':s.backwall=kind;break;
 
 case 'color':s.color=v;break;
 case 'intensity':s.intensity=Number(v);break;
 case 'obs':s.obs=v;s.confirmed=false;s.live=false;break;
 case 'tvhdmi':s.hdmi=v;s.tvChecked=false;break;
 case 'tvpower':s.txPowered=kind;s.tvChecked=false;break;
 case 'rxpower':s.rxPowered=kind;s.tvChecked=false;break;
 case 'headset':s.headset=v;s.cleanCheck=false;break;
 case 'echo-dlive':s.dLive=kind;s.verified=false;break;
 case 'echo-camera':s.camera=kind;s.verified=false;break;
 case 'echo-fx':s.fx=v;s.verified=false;break;
 }draw()}
// Distinguish the ProPresenter Group selector from the HedgeHog fixture-group selector.
const labRoot=$('#training-page');if(!labRoot)return;
labRoot.addEventListener('click',e=>{const btn=e.target.closest('[data-lact]');if(!btn)return;const act=btn.dataset.lact,v=btn.dataset.val||'';if(act==='startLab'){startLab(v);return;}action(act,v)});
labRoot.addEventListener('input',e=>{
 const input=e.target,controls=window.UCITY_PHOTO_CONTROLS;
 if(!run||!controls)return;
 if(current==='stream-audio'&&input.matches('.dlive-photo-fader')&&controls.setMix(run,input.dataset.lchange,input.value))controls.refreshStrip(input,run);
 if(current==='me1-vocals'&&input.dataset.me1Rotary)controls.refreshRotary(input);
});
labRoot.addEventListener('change',e=>{
 const controls=window.UCITY_PHOTO_CONTROLS,source=e.target;
 if(current==='me1-vocals'&&source.dataset.me1Rotary){
  const key=source.dataset.me1Rotary,value=controls.rotaryValue(key,source.value);
  if(value!==null){change('me1-'+key,value,false);labRoot.querySelector('[data-me1-rotary="'+key+'"]')?.focus({preventScroll:true});}
  return;
 }
 if(current==='stream-audio'&&source.matches('.dlive-photo-fader')){
  const key=source.dataset.lchange;change(key,source.value,false);
  labRoot.querySelector('.dlive-photo-fader[data-lchange="'+key+'"]')?.focus({preventScroll:true});return;
 }
 const el=e.target.closest('[data-lchange]');if(!el)return;const key=el.dataset.lchange;const val=el.type==='checkbox'?el.checked:el.value;if(key==='group'){if(current==='propresenter'){snapshot();run.labels[run.selected]=val==='None'?'':val;draw()}else{run.group=val;draw()}return;}change(key,val,el.type==='checkbox'?el.checked:false)});
window.UCITY_START_LAB=(id)=>{const btn=document.querySelector('[data-page="training"]');if(btn)btn.click();startLab(id);};
showList();
})();

