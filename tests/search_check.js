'use strict';
const assert=require('node:assert/strict');
global.window={};require('../assets/smart_search.js');
const search=window.UCITY_SMART_SEARCH.search;
const data=[
{id:'VID-001',title:'Lower Thirds missing from camera feed',summary:'ProPresenter no lyrics on stream',symptoms:['Words not showing over band'],diagnosis:'Display mirrored',steps:['Check HDMI']},
{id:'SLD-202',title:'Find existing UCity songs without retyping lyrics',summary:'Quick Search in existing library',symptoms:['Song is already prepared'],diagnosis:'Library'},
{id:'SLD-203',title:'Search MultiTracks and add prepared songs',summary:'Worship catalog import',symptoms:['Cant find song'],diagnosis:'MultiTracks'},
{id:'VID-201',title:'Start OBS on the correct scheduled YouTube service',summary:'Wrong Sunday date scheduled stream',symptoms:['Incorrect event'],diagnosis:'Broadcast'},
{id:'AUD-111',title:'Vocal compressor is pumping',summary:'Gain reduction meter',symptoms:['Harsh compressor'],diagnosis:'Audio'}];
for(const [q,id] of [['no words over camera','VID-001'],['already built songs','SLD-202'],['multitracks song','SLD-203'],['wrong sunday youtube','VID-201'],['compreessor','AUD-111']]){
 const result=search(data,q);assert.equal(result.results[0]?.item.id,id,`Search mismatch for ${q}`);
}
console.log('PASS: UCity search synonym/typo/ranking scenarios');

// Search the full real library, not just a synthetic fixture, for the live ME-1 incident.
for(const file of ['data','common_cases','advanced_cases'])require('../assets/'+file+'.js');
for(const [q,expected] of [
 ['missing vocals in in-ears','AUD-108'],
 ['keyboard player cant hear singers in ears','AUD-006'],
 ['ME-1 no sound at all','AUD-117'],
 ['one ear right ear loud','AUD-118'],
 ['ME-1 save preset','AUD-119'],
 ['ME-1 clips distorts','AUD-120']
]){
 const found=search(window.UCITY_CASES,q).results[0]?.item.id;
 assert.equal(found,expected,'Misranked ME-1 search: '+q+' -> '+found);
}
console.log('PASS: real ME-1 incident and related troubleshooting searches');

// Real user feedback: the affected output takes precedence over a coincidental
// word in a diagnosis, monitoring contrast, recent case, or popular suggestion.
for(const [q,id,scope] of [
 ["Can't hear keys in house",'AUD-121','House PA / FOH'],
 ["Can’t hear guitar in the house mix",'AUD-121','House PA / FOH'],
 ['vocalist not coming through FOH','AUD-121','House PA / FOH'],
 ['cannot hear the pastor in the sanctuary','AUD-121','House PA / FOH'],
 ['keys in in-ears but not in the house','AUD-121','House PA / FOH'],
 ['can hear keys in the house but not in ears','AUD-108','In-ear / stage monitor'],
 ['keys player cannot hear singers in ears','AUD-006','In-ear / stage monitor'],
 ['no sound in house','AUD-123','House PA / FOH'],
 ['no keys in the house','AUD-121','House PA / FOH'],
 ['can hear keys in ears but not house','AUD-121','House PA / FOH'],
 ['no signal from keys in house','AUD-121','House PA / FOH'],
 ['no sound at all on ME-1','AUD-117','In-ear / stage monitor'],
 ['keys missing on livestream','AUD-122','Livestream audio'],
 ['cant hear vocals on livestream','AUD-001','Livestream audio'],
 ['microphone no input meter','AUD-101','Input / stage-to-console signal'],
]){
 const found=search(window.UCITY_CASES,q);
 assert.equal(found.results[0]?.item.id,id,q);
 assert.equal(found.scope,scope,q);
 assert.equal(found.autoOpen,true,q);
 if(scope==='House PA / FOH')assert.ok(!found.results.some(r=>['AUD-006','AUD-108','AUD-117'].includes(r.item.id)),q);
}
for(const q of ["can't hear keys",'missing microphone','no audio','cant hear keys in house or in ears']){
 const found=search(window.UCITY_CASES,q);
 assert.equal(found.clarify,true,q);assert.equal(found.autoOpen,false,q);
 assert.ok(found.results.some(r=>r.item.id==='AUD-121'));
 assert.ok(found.results.some(r=>r.item.id==='AUD-108'));
}
const tv=search(window.UCITY_CASES,'TV no signal');
assert.equal(tv.scope,'TV / HDMI distribution');
assert.notEqual(tv.results[0]?.item.category,'Audio');
assert.equal(search(window.UCITY_CASES,'unicorn trampoline').autoOpen,false);
assert.equal(search(window.UCITY_CASES,'AUD-006').results[0].item.id,'AUD-006');
console.log('PASS: destination-aware FOH, IEM, stream and input routing, contrasting clauses and ambiguity handling');
for(const [q,id] of [
 ['TV no signal','VID-004'],
 ['projector black screen','SLD-104'],
 ['OBS black screen','VID-202'],
 ['pastor camera black on ATEM','VID-002'],
 ['ATEM program fine but YouTube black','VID-106'],
 ['no lyrics on livestream','VID-001'],
 ['lights flickering on back wall','LGT-001'],
 ['house lighting washes out projector','LGT-002']
]){
 const found=search(window.UCITY_CASES,q);
 assert.equal(found.results[0]?.item.id,id,q);
 assert.equal(found.autoOpen,true,q);
}
assert.equal(search(window.UCITY_CASES,'black screen').autoOpen,false);
const related=window.UCITY_SMART_SEARCH.relatedGuides(window.UCITY_CASES,'AUD-121');
assert.deepEqual(related.map(x=>x.id),['AUD-101','AUD-107','AUD-123','AUD-108','AUD-122']);
console.log('PASS: video output and lighting context, ambiguous screen and related guides');

for(const q of [
 'confidence screen mirroring background instead of lyrics',
 'confidence screen mirrors projector',
 'lyrics not showing on confidence monitor',
 'stage display shows projector when background added',
 'confidence screen background slide lyrics',
 'confidence stage layout lyrics'
]){
 const found=search(window.UCITY_CASES,q);
 assert.equal(found.results[0]?.item.id,'SLD-115',q);
 assert.equal(found.autoOpen,true,q);
}
for(const q of ['confidence screen no signal','confidence monitor black screen','confidence display showing mac desktop']){
 const found=search(window.UCITY_CASES,q);
 assert.equal(found.results[0]?.item.id,'SLD-110',q);
 assert.equal(found.autoOpen,true,q);
}
assert.equal(search(window.UCITY_CASES,'confidence monitor').autoOpen,false);
assert.ok(window.UCITY_SMART_SEARCH.relatedGuides(window.UCITY_CASES,'SLD-110').some(x=>x.id==='SLD-115'));
console.log('PASS: confidence-screen layout versus physical output search and related guides');
