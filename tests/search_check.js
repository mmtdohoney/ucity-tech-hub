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
 ['missing vocals in in-ears','AUD-006'],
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
