/* UCity Tech Hub: offline weighted symptom search, with forgiving synonyms and typo tolerance. */
(function(){'use strict';
 const normalized=s=>String(s??'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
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
  vocalist:['vocal','singer'], vocalists:['vocals','singers'], singers:['vocalists','vocals'], iem:['in','ears','monitor','personal'], me1:['me','monitor','personal'], keys:['keyboard','player'],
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
 function search(items,query){const phrase=normalized(query),q=tokens(query);if(!q.length)return {results:items.map(item=>({item,score:0,why:''})),suggestions:[],query};
 const expansion=[];aliases.forEach(a=>{if(a.match.test(phrase))expansion.push(...a.words)});q.forEach(t=>{if(related[t])expansion.push(...related[t])});const expanded=[...new Set(expansion.filter(t=>!q.includes(t)))];
 const results=[];for(const item of items){const fields=corpus(item);let score=0,hits=0,why='';for(const t of q){let max=0;for(const field of fields){if(field.text.split(' ').includes(t))max=Math.max(max,field.weight);else if(t.length>3&&field.text.includes(t))max=Math.max(max,field.weight*.67);else if(t.length>4&&field.weight>=5&&field.text.split(' ').some(w=>w.length>4&&lev(t,w)<=1))max=Math.max(max,field.weight*.40);}if(max){score+=max;hits++;if(!why)why='Matched '+t;}}
 let extra=0;for(const t of expanded){if(fields.some(f=>f.text.split(' ').includes(t))){extra+=1.3;}}
 if(hits===0&&extra<2.6)continue;
 score+=Math.min(extra,8);score+=(hits/q.length)*8; if(phrase.length>2&&fields[0].text.includes(phrase))score+=13;
 if(hits===0)score=Math.min(score,5);if(item.status==='confirmed'&&hits>0)score+=.5;
 results.push({item,score,why:why||'Related symptom'});
 }
 results.sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title));
 const terms=[...new Set(items.flatMap(item=>tokens(item.title)))];const suggestions=[];q.filter(t=>t.length>=4).forEach(t=>{if(terms.includes(t))return;let close=terms.map(w=>({word:w,d:lev(t,w)})).filter(x=>x.d<=1||(t.length>=7&&x.d<=2)).sort((a,b)=>a.d-b.d).slice(0,1);if(close.length){suggestions.push({from:t,to:close[0].word});}});
 return {results,suggestions,query};}
 window.UCITY_SMART_SEARCH={search,normalize:normalized,tokens};
})();
