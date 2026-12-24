'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({window:{}});
for(const script of ['data','common_cases','advanced_cases','guide_paths','smart_search'])vm.runInContext(fs.readFileSync('assets/'+script+'.js','utf8'),ctx);
const w=ctx.window,items=w.UCITY_CASES, paths=w.UCITY_GUIDE_PATHS, engine=w.UCITY_SMART_SEARCH;
assert.equal(items.length,130);
assert.equal(paths.length,19);
const allIds=new Set(items.map(x=>x.id));
assert.equal(new Set(paths.map(p=>p.id)).size,paths.length);
for(const p of paths){assert(p.ids.length>2);assert.equal(new Set(p.ids).size,p.ids.length);for(const id of p.ids){assert(allIds.has(id),id);assert.equal(items.find(x=>x.id===id).category,p.category)}}
for(const x of items)assert(paths.some(p=>p.ids.includes(x.id)),'Missing from collections: '+x.id);
for(const x of items.slice(-35)){assert.equal(x.status,'reference');assert(x.sources.length);assert(x.related.length>=3);for(const id of x.related)assert(allIds.has(id),id);assert.equal(engine.relatedGuides(items,x.id)[0].id,x.related[0])}
for(const [q,id] of [['muted light on mute button off','AUD-124'],['faders change wrong mix','AUD-125'],["can’t find microphone on faders",'AUD-126'],['current next lyrics confidence screen','SLD-217'],['confidence screen timer missing','SLD-216'],['grand master blackout','LGT-109'],["ATEM recording won't start",'VID-212'],['Bible verse during sermon','SLD-215'],['lyrics stage but not audience','SLD-214']]){
 assert.equal(engine.search(items,q).results[0]?.item.id,id,q);
}
for(const [q,id] of [['what is the dLive S5000 beginner console','AUD-129'],['pafl booth headphones no sound','AUD-131'],['dLive home button','AUD-132'],['strip rotary mode','AUD-133'],['stream follows house fader','AUD-134'],['red peak light on a layer','AUD-136'],['dLive copy channel settings','AUD-137'],['SoftKeys','AUD-138'],['scene vs show','AUD-139'],['dLive scene recall changed settings','AUD-140'],['export show backup','AUD-141'],['dLive firmware update','AUD-142'],['MixRack connection failed','AUD-143'],['Shure RF Info','AUD-144'],['two dLive consoles','AUD-145'],['MIDI over TCP','AUD-146'],['S5000 dimensions','AUD-147'],['dLive USB ports','AUD-148']]){
 assert.equal(engine.search(items,q).results[0]?.item.id,id,q);
}
console.log('PASS: all 130 guides organized into 19 department task collections; source links, curated related guides and symptom routing.');
