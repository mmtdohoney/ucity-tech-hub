'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx=vm.createContext({window:{}});
for(const script of ['data','common_cases','advanced_cases','guide_paths','smart_search'])vm.runInContext(fs.readFileSync('assets/'+script+'.js','utf8'),ctx);
const w=ctx.window,items=w.UCITY_CASES, paths=w.UCITY_GUIDE_PATHS, engine=w.UCITY_SMART_SEARCH;
assert.equal(items.length,110);
assert.equal(paths.length,16);
const allIds=new Set(items.map(x=>x.id));
assert.equal(new Set(paths.map(p=>p.id)).size,paths.length);
for(const p of paths){assert(p.ids.length>2);assert.equal(new Set(p.ids).size,p.ids.length);for(const id of p.ids){assert(allIds.has(id),id);assert.equal(items.find(x=>x.id===id).category,p.category)}}
for(const x of items)assert(paths.some(p=>p.ids.includes(x.id)),'Missing from collections: '+x.id);
for(const x of items.slice(-15)){assert.equal(x.status,'reference');assert(x.sources.length);assert(x.related.length>=3);for(const id of x.related)assert(allIds.has(id),id);assert.equal(engine.relatedGuides(items,x.id)[0].id,x.related[0])}
for(const [q,id] of [['muted light on mute button off','AUD-124'],['faders change wrong mix','AUD-125'],["can’t find microphone on faders",'AUD-126'],['current next lyrics confidence screen','SLD-217'],['confidence screen timer missing','SLD-216'],['grand master blackout','LGT-109'],["ATEM recording won't start",'VID-212'],['Bible verse during sermon','SLD-215'],['lyrics stage but not audience','SLD-214']]){
 assert.equal(engine.search(items,q).results[0]?.item.id,id,q);
}
console.log('PASS: all 110 guides organized into 16 department task collections; source links, curated related guides and symptom routing.');
