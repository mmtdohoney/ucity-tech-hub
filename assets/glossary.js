/* UCity's inline technical glossary. Definitions explain concepts, not
   instructions to change a live system. Location hints name the ordinary
   control area, not an unverified UCity patch, port, or routing assignment. */
(function(){
'use strict';
const terms=[
 // [spellings separated by |, meaning, where to look, category (optional)]
 ["MixRack","The central audio engine that mixes and processes signals. The large soundboard controls it.","Look for the dLive MixRack in the equipment rack; its exact UCity location is not yet documented.","Audio"],
 ["gigaACE","The dedicated dLive link that carries digital audio and control between the Surface and MixRack.","Look for the labeled gigaACE ports and link indicators. Do not unplug a live link.","Audio"],
 ["control surface|Surface","The physical console used to control the mixing engine.","Our S5000 is the control surface; it is not the same as the MixRack.","Audio"],
 ["strip rotary|rotary mode","The knob above a fader, whose job changes depending on the selected mode.","Look for the strip rotary mode keys and channel display.","Audio"],
 ["SoftKeys|SoftKey|Soft Keys|Soft Key","User-assigned console buttons; their purpose depends on the installed setup.","Inspect Surface / Control / SoftKeys with the lead; avoid pressing unknown keys.","Audio"],
 ["User Show|Show file|Show Manager","A saved set of broad console settings, including scenes, layouts and libraries.","Look in Show Manager; do not recall one without the lead’s approval.","Audio"],
 ["scene recall|scene safes|scene safe|recall filter|recall filters","Scene recall loads saved settings; safes and filters protect selected settings from recall.","Look in the dLive Scenes menu. Verify what a recall would change.","Audio"],
 ["Auto Store","A feature that can automatically save the current scene when another scene is recalled.","Inspect the Auto Store indicator near the scene navigation controls.","Audio"],
 ["RF Info","An optional display of wireless receiver status, including battery, RF and receiver audio.","Select the wireless channel and inspect its Preamp page if integration is enabled.","Audio"],
 ["gain tracking","A feature for managing shared preamp gain changes across surfaces.","Ask the lead to explain the installed multi-surface configuration, if any.","Audio"],
 ["Surface Roles|Surface Role","Settings that help separate control responsibilities when surfaces share a MixRack.","Technician setup only; see the Multi-Surface manual.","Audio"],
 ["firmware","The internal software that runs equipment hardware.","Check installed version and official instructions; updates are maintenance tasks.","Audio"],
 ["MIDI over TCP|TCP MIDI","An optional way for approved external controllers to send mixing commands over a network.","Technician reference only; the training site never connects to the console.","Audio"],
 ['FOH|front of house','Front of house: the sound for people sitting in the room, or the sound booth that controls it.','On the dLive, look for the Main/LR house mix. The booth is at the rear of the sanctuary.'],
 ['Main/LR|Main LR|Main L/R|Main mix|LR mix','The main left and right audio mix feeding the house sound system. It is different from a musician’s monitor or stream mix.','Look for the main mix and its output meters on the dLive. Verify the actual routing.'],
 ['IEMs|IEM|in-ear monitors|in-ear monitor|in-ears','In-ear monitors: earphones musicians use to hear their own mix on stage.','Find the musician’s earphones and personal monitor mixer, such as the ME-1.'],
 ['ME-1|ME1','Allen & Heath’s personal monitor mixer. Each musician can adjust their own mix without changing the house mix.','Look at the small numbered mixer at the musician’s station.'],
 ['PAFL','Pre/After Fade Listen: a way to listen to a selected channel or mix in the sound operator’s headphones.','Look for the PAFL buttons on the dLive channel strips.'],
 ['PFL','Pre-fade listen: hear a selected channel in headphones before its fader affects the level.','Look for the console’s listen or solo controls.'],
 ['AFL','After-fade listen: hear the selected mix or channel after its fader.','Look for the console’s listen controls.'],
 ['dLive S5000|dLive','The Allen & Heath digital sound system and S5000 control surface we use at UCity.','It is the large sound console in the booth.'],
 ['PA system|main PA|PA speakers|PA','Public address: the speakers and audio system that send sound into the room.','Look at the sanctuary speakers and the main output of the sound console.'],
 ['auxiliary mix|Aux mix|Auxes|Aux','An extra audio mix separate from the main house mix, often used for monitors or a livestream feed.','Look for the Aux mix select controls on the dLive. Confirm the selected mix before changing levels.'],
 ['DCA groups|DCA group|DCAs|DCA','Digitally controlled amplifier: a control that adjusts the levels of several assigned channels together without carrying their audio itself.','Look for DCA faders or assignments on the console.'],
 ['mute group|mute groups','A control that mutes or unmutes multiple assigned channels at once.','Look for mute-group controls and channel assignments.'],
 ['audio group|audio groups','A mix bus that combines several channels and carries their audio as a group.','Look for group mixes or group assignments on the console.'],
 ['matrix mix|Matrix','An output mix assembled from other mixes. It may feed an additional destination.','Look for Matrix mixes on the dLive; verify where the selected one goes.','Audio'],
 ['mix bus|audio bus|buses|bus','A shared path that combines audio channels and carries the mix to its destination.','Look at the console’s mix and routing controls.','Audio'],
 ['channel strip|channel strips','The controls for one input or mix, such as its fader, mute, select and listen buttons.','Look at the labelled rows of controls on the dLive surface.'],
 ['input meter|level meter|signal meter|audio meters|audio meter','A moving display showing whether audio is present and how strong it is.','Look beside a channel, in the console processing screen, or in the software audio mixer.'],
 ['preamp gain|input gain|preamp|preamps','The first level control that brings incoming mic or instrument audio up to a usable signal level.','Look at the input or preamp section of the selected channel, not its fader.'],
 ['gain structure','How levels are set from the input through processing to the output so audio is usable without unwanted noise or distortion.','Trace the input meter, channel processing, mix meter and final output in order.','Audio'],
 ['gain','The amount a sound signal is amplified or reduced at a particular stage. Input gain is not the same as the channel fader.','Check the label on the selected channel or processor; verify which gain control you are using.','Audio'],
 ['monitor mix|monitor mixes','An audio mix for a musician or speaker rather than for the audience.','Find the specific musician’s Aux or personal monitor; leave other mixes alone.','Audio'],
 ['stage monitors|stage monitor','Speakers or earphones that allow performers to hear themselves and the band.','Look at the musician’s stage monitor or in-ear system, not the main audience speakers.','Audio'],
 ['mute','Turns an audio path off. A muted channel may still show input signal on its meter.','Look for the Mute button on the selected channel, group or personal mixer.','Audio'],
 ['solo','Lets you isolate or listen to selected sound in a particular mixer or monitor system, depending on its Solo mode.','Look for Solo on the ME-1 or PAFL/listen controls on the dLive. Check the mode before using it.','Audio'],
 ['direct out|direct outs|direct output','An output taken from one individual input channel. Its exact pickoff point and destination depend on routing.','Look in the selected channel’s routing or direct output settings.','Audio'],
 ['pre-fader|post-fader|pre/post','A signal taken before or after the channel fader. A post-fader path follows that fader; a pre-fader path does not.','Look for the send or output pickoff settings.','Audio'],
 ['stereo pair','Two linked audio paths for the left and right sides of a source.','Look for the source’s L and R channels or a stereo channel.','Audio'],
 ['preset|presets','A saved combination of settings that can be recalled later. Scope depends on the device and preset type.','Look in the equipment’s preset or recall area. Check what will change before recalling.'],
 ['signal path|signal chain','The route a sound or picture takes through the different pieces of equipment to its final destination.','Follow the source, input, processing, output and destination in order.'],
 ['channel assignment|channel assignments','Choosing which input source or mix destination a particular channel uses.','Look at the channel routing controls or the ME-1 Key Setup / Source screen as appropriate.','Audio'],
 ['channel fader|fader level|faders|fader','The slider used to adjust a channel or mix level. It does not fix a missing input signal.','Look for the labelled slider on the console or software mixer.'],
 ['send level|aux send|FX send|monitor send|sends|send','The amount of a source sent to a separate mix or effect.','Select the intended mix and look at that source’s send level.','Audio'],
 ['FX return|effects return|reverb return|returns','The channel that brings processed effect audio, such as reverb, back into the mix.','Look for FX return channels or the effect return level.','Audio'],
 ['input patch|output patch|ME patch|ME output patch|patching','Assigning a physical or digital connection to a particular channel or output in the system.','Look in the console’s I/O and routing area. Ask a lead tech before changing shared assignments.'],
 ['routing|signal routing','The path sound or video follows from a source to its destination.','Look at the device’s input, output and assignment menus.'],
 ['stage rack|stagebox|stage box','A box on or near the stage where microphones and instruments plug into the sound system.','Look for the labelled input sockets in the stage equipment.'],
 ['DI box|DI','Direct injection box: connects an instrument’s audio to a suitable mixer input.','Look near the instrument, between the instrument cable and the stage audio input.'],
 ['XLR','A common three-pin balanced audio connector, often used for microphones.','Look at the round, locking connectors on microphones and stage inputs.'],
 ['TRS','Tip-ring-sleeve: a plug with three electrical contacts, often used for stereo headphones or balanced audio.','Look for a plug with two insulating rings; check the particular socket’s purpose.'],
 ['phantom power|48V','A DC power supply carried on a microphone connection for equipment designed to use it.','Look in the input preamp section; do not switch it on or off casually.'],
 ['EQ|PEQ|equalizer|equalization','Equalization: adjusting different parts of a sound, such as bass, middle or treble. PEQ is parametric EQ.','Select the channel and look for its EQ processing screen.'],
 ['high-pass filter|HPF','A filter that removes frequencies below its chosen cutoff.','Look in the channel’s EQ or filter section.'],
 ['low-pass filter|LPF','A filter that removes frequencies above its chosen cutoff.','Look in the channel’s EQ or filter section.'],
 ['RTA','Real-time analyzer: a display that shows which sound frequencies are present.','Look for RTA or spectrum analysis in the console metering tools.'],
 ['compressor|compression','A processor that reduces loud parts of audio so the level is more consistent.','Look in the selected channel’s dynamics or compressor section.'],
 ['gain reduction','How much a dynamics processor is currently lowering the signal level.','Look for the gain-reduction meter beside the compressor.'],
 ['makeup gain|make-up gain','Level added after compression to compensate for the reduction.','Look in the compressor controls.'],
 ['compressor threshold|threshold','The signal level at which a dynamics processor starts reacting; the exact action depends on the processor.','Look in the compressor or gate section.','Audio'],
 ['compression ratio|ratio','How strongly a compressor reduces level above its threshold.','Look in the compressor controls.','Audio'],
 ['attack time|release time','How quickly a dynamics processor begins reacting or stops reacting.','Look in the compressor or gate controls.'],
 ['noise gate|gate','A processor that reduces quiet signals below a set level; it may cut off intended words if set too aggressively.','Look in the channel’s gate or dynamics section.','Audio'],
 ['de-esser|de-essing','A processor that reduces excessive “s” and “sh” sounds.','Look in vocal processing or the applicable insert effect.'],
 ['sibilance|sibilant','Sharp or excessive “s,” “sh,” or “t” sounds in a voice.','Listen to the affected vocal channel and check its processing.'],
 ['clipping|clipped|clip indicator','The signal is exceeding the level a device can handle cleanly, which can cause distortion.','Look for overload or peak indications on the affected meter.'],
 ['feedback','A loud ring or squeal caused when a microphone picks up sound from a speaker and that sound is amplified again.','Check the affected mic, nearby speakers and its audio mix.','Audio'],
 ['reverb|reverberation','The lingering sound that makes audio feel like it is in a larger space; it can be natural or added as an effect.','Look at the vocal FX sends and returns if the sound is artificial.'],
 ['FX|effects processor','Effects processing: additional sound treatment such as reverb or delay.','Look for the FX section and its send/return channels.'],
 ['RF signal|RF meter|RF','Radio frequency: the wireless radio connection between a microphone transmitter and receiver.','Look for RF status or meters on the wireless receiver.'],
 ['bodypack|beltpack','A small wearable wireless transmitter or receiver, depending on its purpose.','Look at the performer’s belt or clothing and check its label.'],
 ['wireless transmitter|mic transmitter|transmitter','The device that sends a signal to another device without a direct audio or video cable, or sends it into an extender link.','For wireless mics, look at the handheld mic or bodypack; for TV extenders, look for TX.'],
 ['wireless receiver|receiver','A device that receives a signal sent by a transmitter.','For wireless mics, look at the receiver; for TV extenders, look for RX.'],
 ['limiter','A processor intended to restrict audio peaks. It is not a guarantee of safe earphone volume.','Look in the output or personal mixer’s master processing controls.'],
 ['Master Level|master fader|master volume','The overall level of the selected mix or device, rather than the level of one individual source.','On the ME-1 it is the Master Level knob; on a console, look for the selected mix’s master.'],
 ['Local Mic','The ME-1’s built-in room microphone, which can blend local stage sound into a personal mix.','Look for the Local Mic knob on the ME-1.'],
 ['Level/Pan|pan control|panning|pan','Positioning a source between the left and right ears or speakers. Level controls how loud it is.','On the ME-1 look for Level/Pan; on the dLive select the channel and look for pan.','Audio'],
 ['mono','Single-channel audio, rather than separate left and right signals.','Check the source or output’s channel format.'],
 ['stereo','Two audio channels, usually left and right.','Look for L and R labels, a stereo channel, or a stereo headphone connection.'],
 ['ATEM Mini Extreme ISO|ATEM Mini|ATEM','The Blackmagic video switcher used to select cameras and combine video with graphics.','Look for the ATEM switcher near the booth video equipment.'],
 ['HDMI extender|HDMI extenders','Devices that carry an HDMI picture over a longer link using a sending and receiving device.','Trace the TX and RX boxes connected between the video source and display.'],
 ['HDMI','A cable connection that carries digital picture and often sound between devices.','Look for HDMI-labelled ports on cameras, computers, the ATEM or displays.'],
 ['BMD HDMI','The display name used for the Blackmagic video connection on our Mac, as seen in UCity’s setup.','Look in macOS Displays and ProPresenter’s screen configuration; verify the current assignment.'],
 ['TX','Transmitter: the sending end of a link. A TV’s TX warning points to the sending device or its input, not necessarily a bad cable.','Look for the extender box labelled TX near the sending source.'],
 ['RX','Receiver: the receiving end of a link.','Look for the extender box labelled RX near the destination display.'],
 ['CAT5e|CAT5|CAT6|CAT cable','Network-style twisted-pair cable. Some video extenders also use it to carry a point-to-point picture.','Look for the modular plug and cable markings; do not assume an extender uses ordinary Ethernet.'],
 ['SDI','Serial digital interface: a professional video connection, commonly using a locking coaxial connector.','Look for SDI-labelled video inputs and outputs.'],
 ['Program output|Program feed|Program','The video currently being sent live by a switcher.','Look for PROGRAM on the ATEM multiview or in OBS Studio Mode.','Video'],
 ['Preview output|Preview feed|Preview','A picture prepared for inspection before it is sent to Program.','Look for PREVIEW on the ATEM multiview or in OBS Studio Mode.','Video'],
 ['multiview|multi-view','A monitor view showing several video inputs plus preview and program at the same time.','Look at the video booth’s multiview monitor.'],
 ['KEY 1|upstream keyer|downstream keyer|keyer|keyers','A video compositing control that places graphics or another picture over a background. KEY 1 is one specific keyer.','Look for the labelled key controls on the ATEM.'],
 ['chroma key|green key|green screen','Using a selected color, often green, as the area that becomes transparent when combining pictures.','Look at the ATEM key settings and the ProPresenter graphics output.'],
 ['lower-third graphics|lower thirds|lower third','Text or graphics placed across the bottom of the live video, such as song lyrics.','Look for the Lower Thirds screen in ProPresenter and the graphic key on the ATEM.'],
 ['AFV|audio follows video','A switcher audio mode that changes audio when its associated video input is switched.','Look for AFV in the ATEM audio controls.'],
 ['OBS Studio|OBS','Open Broadcaster Software: the program used to prepare, record or stream video.','Look for OBS on the streaming computer.'],
 ['scene collection|scene collections','A group of saved OBS scenes and their sources.','Look for the Scene Collection menu in OBS.'],
 ['OBS scene|scene|scenes','A saved combination of video and audio sources in OBS.','Look at the Scenes panel in OBS.','Video'],
 ['capture source|video capture|capture device','A device or software source that brings an external video signal into the computer.','Look in the OBS Sources panel and the connected capture hardware.'],
 ['encoder|encoding','The process or device that turns audio and video into a digital stream for transmission.','Look at OBS or the stream encoder settings and status.'],
 ['bitrate','The amount of data sent per second in audio or video.','Look in the OBS output settings and streaming status.'],
 ['dropped frames','Video frames that fail to reach the intended output or be transmitted on time.','Look at OBS Stats to distinguish network, rendering and encoding problems.'],
 ['stream key','A private credential used to connect streaming software to an event or platform.','Look only in the authorized streaming settings; never share it in notes or screenshots.'],
 ['YouTube Studio','YouTube’s management area for videos and broadcasts.','Look for the scheduled service in its Live Control Room.'],
 ['ProPresenter','The software used to display church lyrics, media and slides on different screens.','Look for ProPresenter on the slides Mac.'],
 ['Confidence screen|Confidence monitor|Stage screen|Stage display','The screen musicians or speakers see on stage. It can show lyrics or notes independently of the audience projector.','In ProPresenter, look at the Stage/Confidence screen and its assigned layout.'],
 ['Stage Layouts|Stage Layout','A ProPresenter arrangement of what is shown on a stage screen, such as current lyrics or a clock.','Look under Stage actions or the stage layout controls.'],
 ['Stage action|Stage actions','A slide action that can change the layout used by a stage screen.','Right-click the relevant slide in Show view and look for Add Action → Stage or Edit Action: Stage.'],
 ['Audience Looks|Audience Look|Edit Looks|Looks','Settings that choose which layers and themes a particular audience output shows.','Look in ProPresenter’s Screens → Edit Looks area.'],
 ['Slide Destination','A ProPresenter setting that controls where slide content is sent. It is not the same as a Stage Layout.','Look in the slide’s action or destination controls.'],
 ['Media layer|Slide layer|Props layer|Message layer','A separately controlled type of output content, such as background media, slide text, props or messages.','Look at ProPresenter’s output layer controls and the affected screen’s Look.'],
 ['theme|themes','Saved formatting for slides, including text style and size. Different outputs can use different themes.','Look in ProPresenter’s Themes and screen Look settings.','ProPresenter'],
 ['Reflow','ProPresenter’s editor for rearranging lyric text and slide breaks.','Look for Reflow in ProPresenter’s editor controls.'],
 ['Arrangement|Arrangements','The ordered sequence of song sections, such as verse, chorus, bridge and repeats.','Look at a song’s arrangement and groups in ProPresenter.','ProPresenter'],
 ['Master Groups|song groups|slide groups','Named groups of slides representing parts of a song, such as a verse or chorus.','Look at the song’s slide groups in the presentation editor.'],
 ['vamp','A short section of a song that can be repeated while the band continues playing.','Look at the labelled song sections or arrangement in ProPresenter.'],
 ['Quick Search','ProPresenter’s search for existing presentations and supported content sources.','On the Mac, use the Quick Search control (Command + F).'],
 ['Media Bin','The collection of imported background pictures, audio and video available in ProPresenter.','Look for the media area or Media Bin in ProPresenter.'],
 ['MultiTracks','A service that can provide worship song resources, arrangements and media. Available imports depend on the account.','Look in ProPresenter Quick Search’s available sources or the connected service.'],
 ['Planning Center','A service-planning tool that can organize service items and songs.','Look in the linked service plan or ProPresenter’s connected playlist, if configured.'],
 ['extended display|extended desktop','A separate computer display that can show different content from the main monitor.','Look in macOS System Settings → Displays.'],
 ['mirrored display|display mirroring|mirroring','Showing the same image on two displays instead of separate content.','Look at the Mac display settings if the hardware is physically mirroring.'],
 ['resolution','The number of pixels used to create a picture, for example 1920 × 1080.','Look in display or video output configuration.'],
 ['aspect ratio','The shape of the picture, such as 16:9 widescreen.','Look in screen or video output settings.'],
 ['HedgeHog 4|Hedgehog|Hog 4','The lighting control console used for stage lighting at UCity.','Look for the lighting console in the booth.'],
 ['DMX512|DMX','A communication system used to send control values to stage lights and other lighting equipment.','Look at the lighting console, fixture patch and DMX connections.'],
 ['DMX universe|universe','A numbered set of DMX channels used to address lighting equipment.','Look in the lighting console’s patch and output settings.','Lighting'],
 ['DMX address|fixture address','The starting control-channel number assigned to a lighting fixture.','Look in the fixture’s setup menu and the console patch.'],
 ['lighting fixture|fixtures|fixture','One controllable stage light or lighting device.','Look at the labelled light on stage and its corresponding console entry.','Lighting'],
 ['moving heads|moving head','Motorized lights that can change position, often color and brightness as well.','Look at the movable lights on or above the stage.'],
 ['wash lights|wash light|LED washes','Lights that spread color or brightness across a wider area.','Look at the affected fixtures and their groups in the lighting console.'],
 ['cuelist|cue list|cuelists','An ordered series of saved lighting states that can be recalled during a service.','Look in the Hog playback or cuelist area.'],
 ['lighting cue|cues|cue','A saved lighting state or change, such as the look for worship or the sermon.','Look at the lighting console’s cuelist or playback.','Lighting'],
 ['playback page|playback pages|playbacks|playback','A console control or page used to recall saved lighting looks and cue lists.','Look for the playback masters and pages on the Hog.','Lighting'],
 ['programmer','The temporary area for selected fixtures and live editing of lighting values before recording a cue.','Look at the Hog Programmer controls; do not clear it without understanding what is active.','Lighting'],
 ['intensity','How bright a stage light is.','Look for intensity in the selected fixture’s lighting controls.','Lighting'],
 ['blackout','A state or control that turns lighting output dark.','Look in the lighting controls; preserve safe walkway and house lighting.','Lighting'],
 ['AXION touchscreen|AXION','The room lighting control touchscreen at UCity. Its programming is site-specific.','Look at the dedicated room-lighting panel, not the moving-light console.']
];
const definitions=terms.map(([aliases,meaning,where,category])=>({aliases:aliases.split('|'),meaning,where,category}));
const cache=new Map();
let serial=0;
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function matcher(category){
 const key=category||'';
 if(cache.has(key))return cache.get(key);
 const aliases=new Map();
 for(const def of definitions)if(!def.category||def.category===category)for(const alias of def.aliases)aliases.set(alias.toLowerCase(),def);
 // Longest phrase wins. Alphanumeric boundaries prevent "PA" matching
 // "PAFL", "DI" matching "Display", or similar accidental fragments.
 const pattern=[...aliases.keys()].sort((a,b)=>b.length-a.length).map(regexEscape).join('|');
 const result={aliases,regex:new RegExp('(^|[^A-Za-z0-9_])('+pattern+')(?=$|[^A-Za-z0-9_])','gi')};cache.set(key,result);return result;
}
function segments(text,category){
 const {regex,aliases}=matcher(category);regex.lastIndex=0;
 const result=[];let start=0,m;
 while((m=regex.exec(text))){
  const offset=m.index+m[1].length;
  if(offset>start)result.push({text:text.slice(start,offset)});
  result.push({text:m[2],definition:aliases.get(m[2].toLowerCase())});
  start=offset+m[2].length;
 }
 if(start<text.length)result.push({text:text.slice(start)});
 return result;
}
function makeTerm(part,doc){
 const wrap=doc.createElement('span');wrap.className='glossary-unit';
 const button=doc.createElement('button');button.type='button';button.className='glossary-term';button.textContent=part.text;
 const id='ucity-term-'+(++serial);button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',id);
 const detail=doc.createElement('span');detail.className='glossary-definition';detail.id=id;detail.hidden=true;
 const label=doc.createElement('strong');label.textContent=part.text+': ';
 detail.append(label,doc.createTextNode(part.definition.meaning+' '));
 const where=doc.createElement('span');where.className='glossary-location';where.textContent='Where: '+part.definition.where;detail.append(where);
 function toggle(open){detail.hidden=!open;button.setAttribute('aria-expanded',String(open))}
 button.addEventListener('click',e=>{e.stopPropagation();toggle(detail.hidden)});
 button.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!detail.hidden){e.preventDefault();e.stopPropagation();toggle(false)}
 });
 wrap.append(button,detail);return wrap;
}
function decorate(root,category){
 if(!root||typeof document.createTreeWalker!=='function')return 0;
 const doc=root.ownerDocument||document;
 const walker=doc.createTreeWalker(root,4);const nodes=[];let node;
 while((node=walker.nextNode())){
  if(!node.parentElement||node.parentElement.closest('button,a,summary,label,select,textarea,input,code,kbd,script,style,[aria-hidden="true"],.glossary-unit,.glossary-hint'))continue;
  nodes.push(node);
 }
 let count=0;
 for(const node of nodes){
  const parts=segments(node.nodeValue||'',category);
  if(!parts.some(p=>p.definition))continue;
  const fragment=doc.createDocumentFragment();
  for(const part of parts){
   if(part.definition){fragment.append(makeTerm(part,doc));count++}
   else fragment.append(doc.createTextNode(part.text));
  }
  node.replaceWith(fragment);
 }
 return count;
}
function addHint(parent,before=null){
 if(!parent||parent.querySelector?.('.glossary-hint'))return;
 const doc=parent.ownerDocument||document;
 const hint=doc.createElement('p');hint.className='glossary-hint';
 hint.textContent='Tap or click underlined terms to see what they mean. Tap again to close.';
 if(before)parent.insertBefore(hint,before);else parent.append(hint);
}
// Search the glossary itself while keeping the main symptom search unchanged.
function lookup(query){
 const q=String(query||'').trim().toLowerCase();
 if(!q)return ['FOH','Aux','DCA','PAFL','ME-1','HDMI','Confidence screen','DMX'].map(alias=>definitions.find(d=>d.aliases.some(a=>a.toLowerCase()===alias.toLowerCase()))).filter(Boolean);
 const words=q.split(/\s+/).filter(Boolean);
 return definitions.map(d=>{
  const aliases=d.aliases.map(a=>a.toLowerCase()),hay=[...aliases,d.meaning.toLowerCase(),d.where.toLowerCase(),(d.category||'').toLowerCase()].join(' ');
  if(!words.every(w=>hay.includes(w)))return {d,score:0};
  return {d,score:aliases.includes(q)?100:aliases.some(a=>a.startsWith(q))?75:aliases.some(a=>a.includes(q))?50:words.every(w=>aliases.some(a=>a.includes(w)))?35:10};
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.d.aliases[0].localeCompare(b.d.aliases[0])).map(x=>x.d);
}
window.UCITY_GLOSSARY={definitions,segments,decorate,makeTerm,addHint,lookup};
})();
