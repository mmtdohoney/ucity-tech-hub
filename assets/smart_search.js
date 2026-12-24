/* UCity Tech Hub: offline weighted symptom search, with forgiving synonyms and typo tolerance. */
(function(){'use strict';
 const normalized=s=>String(s??'').toLowerCase().replace(/['’]/g,'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const stop=new Set('a an the i my our we have has had is are to of for from in on at it with that this how why what when and or do does can could would not no aint its there then if please someone help got thing'.split(' '));
 const aliases=[
  {match:/\b(in ears?|inear|iems?|me ?1|personal monitor|headphone mix|earpieces?|earbuds?)\b/,words:['iem','personal','monitor','me','earphone','ears']},
  {match:/\b(one ear|left ear|right ear|one side|earbuds?|earpieces?)\b/,words:['pan','earphones','balance','hearing']},

  {match:/\b(no sound|cant hear|cannot hear|silent|no audio|no vocals|mic not working|voice missing)\b/,words:['audio','microphone','vocal','mute','signal']},
  {match:/\b(lyrics? (not|wont|doesnt) (show|appear)|missing lyrics|no words|lower thirds|overlay)\b/,words:['lyrics','lower','thirds','key','propresenter','atem']},
  {match:/\b(black screen|no picture|black camera|no video|blank screen|no signal|check tx)\b/,words:['hdmi','camera','display','signal','video','projector']},
  {match:/\b(wrong date|wrong sunday|scheduled stream|old broadcast|youtube event)\b/,words:['youtube','obs','schedule','event','broadcast']},
  {match:/\b(hissy|harsh s|ess|sibilance|sibilant)\b/,words:['sibilance','deesser','vocals','eq']},
  {match:/\b(mic cuts out|wireless drops|dropout|drop outs|rf issues|bodypack)\b/,words:['wireless','rf','shure','microphone']},
  {match:/\b(playlist|service order|run of show|build sunday|build a day|make sunday|service plan)\b/,words:['playlist','template','service','propresenter','arrangement']},
  {match:/\b(multitracks|multi tracks|tracks song|search songs|find song|add worship song)\b/,words:['multitracks','song','library','search','propresenter','import']},
  {match:/\b(same chorus|bridge|verse|vamp|song sections)\b/,words:['group','arrangement','chorus','verse','propresenter']},
  {match:/\b(pixels|blurry|projector washed|too bright)\b/,words:['projector','screen','resolution','lighting']},
  {match:/\b(flicker|flashing lights|fixture not responding|dmx)\b/,words:['lighting','dmx','fixture','hedgehog']},
  {match:/\b(dropped frames|buffering|laggy stream|stream stutters)\b/,words:['obs','network','bitrate','dropped','frames','stream']},
  {match:/\b(duplicate audio|doubling|echo|reverb too much)\b/,words:['audio','echo','stream','monitoring','delay']},
 ];
 const related={
  vocalist:['vocal','singer'], vocalists:['vocals','singers'], singers:['vocalists','vocals'], iem:['in','ears','monitor','personal'], me1:['me','monitor','personal'], keys:['keyboard','keyboards'],
  mic:['microphone','vocal','shure','audio'], mics:['microphone','wireless'],
  slides:['propresenter','presentation'],slide:['propresenter','presentation'],
  tv:['monitor','video','display','hdmi'],tvs:['monitor','video','signal'],
  pro:['propresenter'], pp:['propresenter'], mac:['propresenter','display'],
  stage:['camera','lighting','video'], livestream:['stream','video','audio'],
  lyrics:['lower','thirds','propresenter'], mute:['silent','audio'],
  blinking:['flicker','lighting'], ring:['feedback','audio'],
  sermon:['playlist','service','slides'], songs:['song','library','multitracks'],
  image:['video','media'],sound:['audio'], projection:['projector','screen']
 };
 function lev(a,b){if(Math.abs(a.length-b.length)>2)return 3;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(prev[j]+1,next[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=next;}return prev[b.length]}
 function tokens(s){return normalized(s).split(' ').filter(x=>x.length>1&&!stop.has(x));}
 function corpus(item){return [{value:item.title||'',weight:10},{value:item.summary||'',weight:6},{value:(item.symptoms||[]).join(' '),weight:5},{value:item.diagnosis||'',weight:3},{value:(item.equipment||[]).join(' '),weight:3},{value:(item.steps||[]).join(' '),weight:2},{value:item.category||'',weight:2},{value:(item.tags||[]).join(' '),weight:4}].map(x=>({text:normalized(x.value),weight:x.weight}))}
 function lexicalSearch(items,query){const phrase=normalized(query),q=tokens(query);if(!q.length)return {results:items.map(item=>({item,score:0,why:''})),suggestions:[],query};
 const expansion=[];aliases.forEach(a=>{if(a.match.test(phrase))expansion.push(...a.words)});q.forEach(t=>{if(related[t])expansion.push(...related[t])});const expanded=[...new Set(expansion.filter(t=>!q.includes(t)))];
 const results=[];for(const item of items){const fields=corpus(item);let score=0,hits=0,why='';for(const t of q){let max=0;for(const field of fields){if(field.text.split(' ').includes(t))max=Math.max(max,field.weight);else if(t.length>3&&field.text.includes(t))max=Math.max(max,field.weight*.67);else if(t.length>4&&field.weight>=5&&field.text.split(' ').some(w=>w.length>4&&lev(t,w)<=1))max=Math.max(max,field.weight*.40);}if(max){score+=max;hits++;if(!why)why='Matched '+t;}}
 let extra=0;for(const t of expanded){if(fields.some(f=>f.text.split(' ').includes(t))){extra+=1.3;}}
 if(hits===0)continue;
 score+=Math.min(extra,8);score+=(hits/q.length)*8; if(phrase.length>2&&fields[0].text.includes(phrase))score+=13;
 if(hits===0)score=Math.min(score,5);if(item.status==='confirmed'&&hits>0)score+=.5;
 results.push({item,score,coverage:hits/q.length,why:why||'Related symptom'});
 }
 results.sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title));
 const terms=[...new Set(items.flatMap(item=>tokens(item.title)))];const suggestions=[];q.filter(t=>t.length>=4).forEach(t=>{if(terms.includes(t))return;let close=terms.map(w=>({word:w,d:lev(t,w)})).filter(x=>x.d<=1||(t.length>=7&&x.d<=2)).sort((a,b)=>a.d-b.d).slice(0,1);if(close.length){suggestions.push({from:t,to:close[0].word});}});
 return {results,suggestions,query};}

 // Separate the *affected* output from equipment and performer names. The corpus
 // includes contrasts and warnings ("heard in house but not in IEM"); those are
 // helpful to readers, but must never be mistaken for a match on the affected mix.
 const outputPatterns={
  house:/\b(?:front of house|foh|house(?: mix| speakers| pa)?|main(?:s| mix| speakers| pa)?|main l r|lr mix|sanctuary|congregation|audience|room speakers|in (?:the )?room|pa(?: system)?|out front)\b/,
  monitor:/\b(?:in ears?|inears?|iems?|me ?1|personal (?:monitor|mixer|mix)|stage monitors?|wedge|earphones?|earbuds?|earpieces?|headphones?|monitor mix|in (?:my|her|his|their) ears?|in the monitors?|in monitors?|foldback|aux (?:mix|send))\b/,
  stream:/\b(?:live ?stream|stream(?:ing)?|youtube|broadcast|online|recording|obs|atem audio|remote viewers)\b/,
  input:/\b(?:no (?:input |channel )(?:signal|meter|level)|no meter|no input level|no meter movement|meter (?:is |isnt |not )?(?:moving|dead|silent)|not reaching (?:the )?(?:console|desk|board)|no input|at the console|input patch|stage socket|no signal at (?:the )?(?:desk|board|console))\b/
 };
 const sourcePattern=/\b(?:keys|keyboards?|piano|synth|bass|guitars?|acoustic|drums?|kick|snare|toms?|cymbals?|vocal(?:ist)?s?|singers?|singing|voice|voices|mics?|microphones?|pastor|speaker|instrument|channels?|tracks?|someone|person)\b/;
 const vocalPattern=/\b(?:vocal(?:ist)?s?|singers?|singing|voices?|mics?|microphones?)\b/;
 const missingPattern=/\b(?:cant hear|cannot hear|couldnt hear|not hear(?:ing)?|hear nothing|no (?:sound|audio|vocals?|voice|signal|input|level|meter|keys|keyboards?|guitars?|bass|drums?|singers?|mics?|microphones?)|missing|inaudible|silent|not audible|not coming through|doesnt come through|wont come through|not getting (?:any )?(?:sound|audio|signal)|no longer hear|too quiet|not (?:in|through|on) (?:the |my |her |his |their )?|not (?:the )?(?:house|foh|mains?|lr mix|pa|stream|livestream|in ears?|iems?|monitors?)|(?:sound|audio|mic|microphone|keys|keyboard|vocals?|channel|instrument) (?:isnt|is not|doesnt|wont) (?:work(?:ing)?|play(?:ing)?|show(?:ing)?|coming through)|(?:sound|audio|mic|microphone|keys|keyboard|vocals?|channel|instrument) not working)\b/;
 const allPattern=/\b(?:nothing|everyone|everything|all (?:channels|sources|sound|audio|instruments)|entire (?:mix|pa|house|stream)|completely silent|no sound at all|dead|totally silent)\b/;
 const audioWords=/\b(?:hear|hearing|sound|audio|silent|inaudible|vocals?|mics?|microphones?|keys|keyboards?|guitars?|bass|drums?|instrument|signal|meter|iems?|me ?1|earbuds?|earphones?|in ears?)\b/;
 const scopeLabels={house:'House PA / FOH',monitor:'In-ear / stage monitor',stream:'Livestream audio',input:'Input / stage-to-console signal'};
 const routes={
  house:{single:['AUD-121','AUD-101','AUD-107'],all:['AUD-123','AUD-121','AUD-101']},
  monitor:{single:['AUD-108','AUD-006','AUD-117'],all:['AUD-117','AUD-108','AUD-120']},
  stream:{single:['AUD-122','AUD-001','AUD-110'],all:['AUD-122','AUD-001','AUD-110']},
  input:{single:['AUD-101','AUD-107','AUD-116'],all:['AUD-101','AUD-107']}
 };
 function detectIntent(query){
  const phrase=normalized(query);
  if(!missingPattern.test(phrase)&&!outputPatterns.input.test(phrase))return null;
  if(!audioWords.test(phrase)&&!sourcePattern.test(phrase))return null;
  if(/\b(?:tv|tvs|hdmi|tx|rx|monitor screen|camera|video|projector|display|screen|lighting|lights?|lyrics|slides?)\b/.test(phrase)&&!/\b(?:hear|hearing|sound|audio|vocal(?:ist)?s?|mics?|microphones?|keys|keyboards?|guitars?|bass|drums?|instrument|iems?|me ?1|earbuds?|in ears?)\b/.test(phrase))return null;
  const clauses=String(query).split(/\b(?:but|except|whereas|while|although|however|even though|though)\b|[,;]/i).map(normalized).filter(Boolean);
  const negative=clauses.filter(c=>missingPattern.test(c)||outputPatterns.input.test(c));
  const scoped=negative.length?negative:[phrase];
  const scopes=Object.keys(outputPatterns).filter(key=>scoped.some(c=>outputPatterns[key].test(c)));
  // "Keys can't hear vocals" names the listener; "can't hear keys" names a source.
  const listener=/\b(?:keyboard(?: player|ist)?|keys(?: player)?|singer|vocalist|drummer|bass player|bassist|guitarist|musician)\s+(?:cant|cannot|couldnt|can not|isnt able to|is not able to)\s+hear\b/.test(phrase);
  if(!scopes.length&&listener)scopes.push('monitor');
  // An explicitly dead input is the upstream problem, independent of output.
  if(scopes.includes('input'))return {scope:'input',all:false,phrase};
  if(scopes.length!==1)return {scope:null,all:false,phrase,clarify:true};
  const source=sourcePattern.test(phrase);
  const all=allPattern.test(phrase)||(!source&&/\b(?:no sound|no audio|hear nothing|silent)\b/.test(phrase));
  return {scope:scopes[0],all,phrase,listener};
 }
 function contextLookup(items,query,base,intent){
  if(intent.clarify){
   const ids=['AUD-121','AUD-108','AUD-122','AUD-101'];
   return {...base,results:ids.map(id=>items.find(x=>x.id===id)).filter(Boolean).map(item=>({item,score:0,why:'Choose the affected signal path'})),autoOpen:false,clarify:true};
  }
  const {scope,all,phrase,listener}=intent;
  let ids=[...routes[scope][all?'all':'single']];
  if(scope==='monitor'&&!all){
   if(/\b(?:one ear|left ear|right ear|one side|pan|balance)\b/.test(phrase))ids=['AUD-118',...ids];
   else if(/\b(?:clip(?:s|ping)?|distort(?:s|ion|ed)?|peak|too quiet)\b/.test(phrase))ids=['AUD-120',...ids];
   else if(vocalPattern.test(phrase)&&(/\b(?:keys|keyboard(?: player|ist)?|piano player)\b/.test(phrase)||/\b(?:two vocals?|two vocalists|two singers)\b/.test(phrase))&&listener)ids=['AUD-006',...ids];
  }
  if(scope==='stream'&&vocalPattern.test(phrase)&&!all)ids=['AUD-001',...ids];
  if(scope==='house'&&/\b(?:subwoofers?|subs)\b/.test(phrase))ids=['AUD-113',...ids];
  ids=[...new Set(ids)];
  const ranked=ids.map(id=>items.find(x=>x.id===id)).filter(Boolean).map((item,i)=>({item,score:100-i*10,coverage:1,why:scopeLabels[scope]}));
  return {...base,results:ranked,autoOpen:!!ranked.length,scope:scopeLabels[scope]};
 }
 // Diagnose the affected video path before choosing a black-screen or lyrics
 // guide. A black local display, failed ATEM input, and an offline stream
 // require different fixes even though they share most of their words.
 function visualLookup(items,query,base){
  const q=normalized(query),stream=/\b(?:live ?stream|youtube|stream|online|broadcast)\b/.test(q),
   projector=/\b(?:projector|sanctuary screen|house screen|room screen)\b/.test(q),
   camera=/\b(?:camera|atem|switcher|multiview)\b/.test(q),
   obs=/\bobs\b/.test(q),tv=/\b(?:tvs?|check tx|transmitter|receiver)\b/.test(q),
   black=/\b(?:black|blank|no (?:picture|video|signal)|nothing (?:on|showing)|not showing|not displaying|screen (?:off|dark))\b/.test(q),
   lyrics=/\b(?:lyrics|words|lower thirds|overlay)\b/.test(q),
   absent=/\b(?:missing|no|not|wont|isnt|arent|cant see|disappear(?:s|ed)?|black|blank)\b/.test(q);
  const choose=(ids,scope,autoOpen=true)=>{
   const results=ids.map(id=>items.find(x=>x.id===id)).filter(Boolean).map((item,i)=>({item,score:100-i*10,coverage:1,why:scope}));
   return {...base,results,scope,needsChoice:!autoOpen,autoOpen:results.length>0&&autoOpen};
  };
  // Stage/Confidence output is a different destination from both the
  // congregation projector and the camera/livestream lyrics overlay.
  const confidence=/\b(?:confidence(?: screen| monitor| display)?|stage (?:screen|monitor|display|layout|layouts|action)|musician(?:s)? screen|worship team screen)\b/.test(q);
  if(confidence){
   if(/\b(?:timer|countdown|clock)\b/.test(q))return choose(['SLD-216','SLD-213','SLD-110'],'Confidence screen timer');
   if(/\b(?:next (?:lyrics?|slide|line|verse)|current and next)\b/.test(q)&&!/\b(?:mirrors?|mirrored|mirroring|background|projector)\b/.test(q))return choose(['SLD-217','SLD-115','SLD-110'],'Current and next lyrics on stage');
   const hardware=/\b(?:no signal|disconnected|desktop|wallpaper|not detected|not connected|cable|hdmi|mac display|system settings|display settings|display arrangement|resolution)\b/.test(q);
   const layout=/\b(?:background|intro slide|media slide|mirr(?:or|ors|ored|oring)|projector|audience|layout|layouts|stage action|wrong content|wrong lyrics|lyrics|words|next lyric|next slide)\b/.test(q);
   if(hardware||black&&!layout)return choose(['SLD-110','SLD-115','SLD-113'],'Confidence / Stage display output');
   if(layout)return choose(['SLD-115','SLD-110','SLD-105'],'Confidence / Stage Layout action');
   return choose(['SLD-110','SLD-115'],'Confidence / Stage display — choose the symptom',false);
  }
  if(/\b(?:lights?|lighting|fixtures?|dmx|hedgehog|hog)\b/.test(q)){
   if(/\b(?:wash(?:es|ing)? out|too bright|spill|glare)\b/.test(q)&&projector)return choose(['LGT-002','LGT-108','LGT-107'],'Lighting affecting projection');
   if(/\b(?:flicker(?:s|ing)?|flash(?:es|ing)?|blink(?:s|ing)?)\b/.test(q)){
    if(/\b(?:back wall|pillar|house|sanctuary)\b/.test(q))return choose(['LGT-001','LGT-107','LGT-106'],'House lighting');
    return choose(['LGT-106','LGT-101','LGT-001'],'Stage lighting / DMX',/\b(?:stage|dmx|fixtures?)\b/.test(q));
   }
   return null;
  }
  if(lyrics&&absent&&(stream||camera||/\blower thirds\b/.test(q)))return choose(['VID-001','VID-103','SLD-103'],'Livestream lyrics / overlay');
  if(lyrics&&absent&&projector)return choose(['SLD-105','SLD-104','SLD-108'],'Sanctuary lyrics / projection',false);
  if(!black)return null;
  if(tv)return choose(['VID-004','VID-108','SLD-104'],'TV / HDMI distribution');
  if(camera&&/\b(?:pastor|pastors)\b/.test(q))return choose(['VID-002','VID-101','VID-108'],'Pastor camera / ATEM input');
  if(stream&&camera&&/\b(?:fine|works|working|good|normal)\b/.test(q))return choose(['VID-106','VID-202','VID-207'],'Stream output after the switcher');
  if(obs)return choose(['VID-202','VID-110','VID-106'],'OBS source / preview');
  if(camera)return choose(['VID-101','VID-002','VID-108'],'Camera / ATEM input');
  if(projector)return choose(['SLD-104','SLD-113','LGT-002'],'Sanctuary projector');
  if(stream)return choose(['VID-106','VID-202','VID-207'],'Livestream video',false);
  if(/\b(?:screen|display|picture|video|black|blank)\b/.test(q))return choose(['SLD-104','VID-004','VID-101','VID-202','VID-106'],'Which screen or output is affected?',false);
  return null;
 }
 // Curated cross-links explain alternate signal paths and familiar symptoms;
 // never derive "related" from recency or popularity.
 const relationSets=[
 ['AUD-121','AUD-101','AUD-107','AUD-123','AUD-108','AUD-122'],
 ['AUD-006','AUD-108','AUD-117','AUD-118','AUD-119','AUD-120'],
 ['AUD-122','AUD-001','VID-204','AUD-110','AUD-121'],
 ['AUD-003','AUD-115','AUD-116','AUD-101','AUD-002'],
 ['AUD-002','AUD-102','AUD-111','AUD-112','AUD-104','AUD-005','AUD-103'],
 ['VID-001','VID-103','SLD-103','SLD-104','SLD-105','VID-003'],
 ['VID-002','VID-101','VID-108','VID-004','VID-102'],
 ['VID-106','VID-202','VID-110','VID-207','VID-209','VID-111','VID-203','VID-208'],
 ['VID-201','VID-112','VID-207','VID-209'],
 ['AUD-004','AUD-110','VID-205','VID-105','VID-204','AUD-122'],
 ['LGT-001','LGT-106','LGT-101','LGT-107','LGT-002','LGT-108'],
 ['LGT-003','LGT-103','LGT-104','LGT-105','LGT-102'],
 ['SLD-201','SLD-205','SLD-208','SLD-211','SLD-212','SLD-213'],
 ['SLD-202','SLD-203','SLD-204','SLD-206','SLD-207','SLD-209'],
 ['SLD-001','SLD-107','SLD-206','SLD-207','SLD-210','SLD-112'],
 ['SLD-104','SLD-110','SLD-111','SLD-113','SLD-114','SLD-108','LGT-002'],
 ['SLD-101','SLD-102','SLD-105','SLD-106','SLD-109','SLD-213']
 ];
 const directRelations={
  'AUD-121':['AUD-101','AUD-107','AUD-123','AUD-108','AUD-122'],
  'AUD-108':['AUD-006','AUD-117','AUD-119','AUD-121','AUD-122'],
  'AUD-006':['AUD-108','AUD-119','AUD-118','AUD-121'],
  'AUD-122':['AUD-001','VID-204','AUD-121','AUD-108','AUD-110'],
  'AUD-123':['AUD-121','AUD-101','AUD-107'],
  'VID-001':['VID-103','SLD-103','SLD-104','VID-003'],
  'SLD-115':['SLD-110','SLD-105','SLD-103','SLD-104'],
  'SLD-110':['SLD-115','SLD-104','SLD-113','SLD-114']
 };
 function relatedGuides(items,id){
  const explicit=items.find(item=>item.id===id)?.related;
  const ids=explicit||directRelations[id]||relationSets.filter(group=>group.includes(id)).flat().filter(x=>x!==id);
  return [...new Set(ids)].map(key=>items.find(item=>item.id===key)).filter(Boolean).slice(0,5);
 }

 // Explicit console tasks should not be mistaken for a missing room/monitor mix.
 // Only match narrow, recognizable tasks; broad missing-audio queries still
 // use the existing affected-destination logic.
 function consoleLookup(items,query,base){
  if(!items.some(x=>x.id==='AUD-129'))return null;
  const q=normalized(query);
  const audio=/\b(?:dlive|s5000|mixrack|console|soundboard|sound board|audio|foh|gigaace)\b/.test(q);
  const choose=(ids,scope)=>({...base,results:ids.map(id=>items.find(x=>x.id===id)).filter(Boolean).map((item,i)=>({item,score:100-i*10,coverage:1,why:scope})),scope,autoOpen:true});
  const rules=[
   [/\b(?:pafl|pfl|afl|booth headphones?|engineer headphones?|operator headphones?)\b.*\b(?:listen|hear|sound|check|headphones?|clear|monitor|solo)\b|\b(?:listen|hear|check|solo)\b.*\b(?:pafl|pfl|afl|booth headphones?|engineer headphones?|operator headphones?)\b/,['AUD-131','AUD-130','AUD-101'],'Booth headphone listening'],
   [/\b(?:mute sel mix|sel mix pafl|pafl buttons?|channel strip buttons?|mute mix pafl)\b/,['AUD-130','AUD-131','AUD-124'],'dLive channel controls'],
   [/\b(?:gigaace|mixrack)\b.*\b(?:link|error|offline|not responding|connection|failed|disconnected|lost|sync)\b|\b(?:connection failed|link error)\b.*\b(?:dlive|mixrack|s5000)\b/,['AUD-143','AUD-129','AUD-123'],'Surface / MixRack connection'],
   [/\b(?:rf info|shure integration|shure battery on (?:the )?dlive|wireless status on (?:the )?dlive)\b/,['AUD-144','AUD-115','AUD-116'],'Wireless receiver status'],
   [/\b(?:dlive|s5000|mixrack)\b.*\b(?:firmware|upgrade|downgrade)\b|\b(?:firmware|upgrade|downgrade)\b.*\b(?:dlive|s5000|mixrack)\b/,['AUD-142','AUD-141','AUD-139'],'Firmware preparation'],
   [/\b(?:show backup|backup (?:a |the |my )?(?:user )?show|export (?:a |the |my )?show|save user show|usb backup)\b/,['AUD-141','AUD-139','AUD-142'],'dLive show backup'],
   [/\b(?:scene vs show|show vs scene|scene show library|scene versus show)\b/,['AUD-139','AUD-140','AUD-141'],'Scene / show / library'],
   [/\b(?:dlive|s5000|mixrack|console)\b.*\b(?:scene recall|auto store|scene safe|recall filter|undo recall)\b|\b(?:scene recall|auto store|scene safe|recall filter|undo recall)\b.*\b(?:dlive|s5000|mixrack|console)\b/,['AUD-140','AUD-139','AUD-141'],'Scene recall recovery'],
   [/\b(?:pre fader|post fader|pre post)\b.*\b(?:send|monitor|stream|mix|fader)\b|\b(?:monitor|stream|mix|send)\b.*\b(?:pre fader|post fader|pre post)\b|\b(?:monitor|stream)\b.*\b(?:follows|changes when)\b.*\b(?:house|main|foh)\b/,['AUD-134','AUD-127','AUD-125'],'Send follows house fader'],
   [/\b(?:strip rotary|rotary mode|knob above the fader|knob changing wrong)\b/,['AUD-133','AUD-130','AUD-125'],'Strip rotary controls'],
   [/\b(?:softkeys?|soft keys?)\b/,['AUD-138','AUD-130','AUD-129'],'Assignable console keys'],
   [/\b(?:layer peak|red peak light on (?:a |the )?layer|peak warning on (?:a |the )?layer)\b/,['AUD-136','AUD-102','AUD-126'],'Hidden-layer peak warning'],
   [/\b(?:multi surface|two dlive consoles|shared mixrack|surface roles|gain tracking)\b/,['AUD-145','AUD-127','AUD-143'],'Shared mix engine'],
   [/\b(?:midi over tcp|dlive midi|midi tcp)\b/,['AUD-146','AUD-145','AUD-143'],'Authorized remote control'],
  ];
  for(const [pattern,ids,scope] of rules)if(pattern.test(q))return choose(ids,scope);
  if(audio&&/\b(?:home button|return to normal|back to normal|lost on (?:the )?board)\b/.test(q))return choose(['AUD-132','AUD-125','AUD-126'],'Return to normal console view');
  if(audio&&/\b(?:dimensions|weight|measurements|how big|how heavy)\b/.test(q))return choose(['AUD-147','AUD-129','AUD-143'],'Physical equipment reference');
  if(audio&&/\b(?:usb port|usb ports|usb recording|usb playback)\b/.test(q))return choose(['AUD-148','AUD-141','AUD-129'],'Console USB functions');
  if(audio&&/\b(?:copy|paste|reset)\b/.test(q)&&/\b(?:channel|eq|settings|processing)\b/.test(q))return choose(['AUD-137','AUD-139','AUD-140'],'Copy or reset scope');
  if(audio&&/\b(?:beginner|learn|getting started|new to|overview|what is the)\b/.test(q)&&!missingPattern.test(q))return choose(['AUD-129','AUD-130','AUD-131'],'Learn the dLive');
  return null;
 }
 function search(items,query){
  const base=lexicalSearch(items,query);
  const phrase=normalized(query);
  const id=String(query).trim().toUpperCase();
  const exact=items.find(item=>item.id===id||normalized(item.title)===phrase);
  if(exact)return {...base,results:[{item:exact,score:100,why:'Exact guide'},...base.results.filter(r=>r.item.id!==exact.id)],autoOpen:true};
  // Only the case library uses audio-path routing; equipment/resource searches
  // retain lexical matching and never substitute a troubleshooting article.
  if(items.some(x=>x.id==='AUD-121')){
   const consoleTask=consoleLookup(items,query,base);
   if(consoleTask)return consoleTask;
   const intent=detectIntent(query);
   if(intent)return contextLookup(items,query,base,intent);
   const visual=visualLookup(items,query,base);
   if(visual)return visual;
  }
  const top=base.results[0],next=base.results[1];
  const terms=tokens(query);
  // A keyword hit or a near tie is not sufficient to choose a repair for someone.
  const autoOpen=!!top&&terms.length>=2&&top.coverage>=.67&&top.score>=19&&(!next||top.score-next.score>=4);
  return {...base,autoOpen};
 }
 window.UCITY_SMART_SEARCH={search,normalize:normalized,tokens,relatedGuides};
})();
