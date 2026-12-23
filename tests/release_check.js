'use strict';
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const release=JSON.parse(fs.readFileSync(path.join(root,'assets/release.json'),'utf8')).version;
assert.match(release,/^\d+(?:\.\d+)+$/);
assert.equal(html.match(/id="release-status"[^>]*data-release="([^"]+)"/)?.[1],release);
const assets=[...html.matchAll(/(?:src|href)="assets\/([^"?]+\.(?:js|css))(?:\?([^"]+))?"/g)];
assert.ok(assets.length>=15);
for(const [,file,query] of assets){
 assert.equal(query,'v='+release,'Unversioned/mismatched asset: '+file);
 assert.ok(fs.existsSync(path.join(root,'assets',file)),file);
}
assert.ok(html.includes('src="assets/release.js?v='+release+'"'));
const source=fs.readFileSync(path.join(root,'assets/release.js'),'utf8');
function setup(start='1.13',href='https://mmtdohoney.github.io/ucity-tech-hub/?other=keep#guide/AUD-121'){
 const elements={}, events={}, calls=[], replacements=[];
 for(const id of ['release-status','release-message','release-check','release-reload']){
  elements['#'+id]={dataset:{release:start},hidden:false,disabled:false,handlers:{},
   addEventListener(type,fn){this.handlers[type]=fn;}};
 }
 let nextResponse=start, now=100000;
 const doc={querySelector:id=>elements[id],baseURI:href,hidden:false,addEventListener:(name,fn)=>events[name]=fn};
 const win={addEventListener:(name,fn)=>events[name]=fn};
 const location={href,protocol:new URL(href).protocol,replace:next=>replacements.push(next)};
 vm.runInNewContext(source,{
  document:doc,window:win,location,URL,AbortController,
  Date:class extends Date{static now(){return now++;}},
  setTimeout:()=>1,clearTimeout(){},setInterval:fn=>events.interval=fn,
  fetch:async(url,options)=>{calls.push({url,options});if(nextResponse instanceof Error)throw nextResponse;return {ok:true,json:async()=>({version:nextResponse})};}
 });
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 return {elements,events,calls,replacements,doc,flush,setResponse:x=>{nextResponse=x},check:()=>elements['#release-check'].handlers.click(),reload:()=>elements['#release-reload'].handlers.click(),advance:ms=>{now+=ms}};
}
(async()=>{
 const ctx=setup();await ctx.flush();
 assert.match(ctx.elements['#release-message'].textContent,/Latest published version verified/);
 assert.equal(ctx.calls[0].options.cache,'no-store');
 assert.equal(new URL(ctx.calls[0].url).pathname,'/ucity-tech-hub/assets/release.json');
 assert.equal(ctx.elements['#release-reload'].hidden,true);
 assert.equal(ctx.replacements.length,0);
 ctx.setResponse('1.14');await ctx.check();
 assert.match(ctx.elements['#release-message'].textContent,/v1.14 available/);
 assert.equal(ctx.elements['#release-reload'].hidden,false);
 assert.equal(ctx.replacements.length,0,'must not reload while troubleshooting');
 assert.notEqual(ctx.calls[0].url,ctx.calls[1].url,'use a unique manifest request');
 ctx.setResponse('1.12');await ctx.check();
 assert.match(ctx.elements['#release-message'].textContent,/v1.14 available/,'stale response must not erase known update');
 ctx.setResponse(new Error('offline'));await ctx.check();
 assert.match(ctx.elements['#release-message'].textContent,/v1.14 available/);
 ctx.reload();const target=new URL(ctx.replacements[0]);
 assert.equal(target.origin,'https://mmtdohoney.github.io');
 assert.equal(target.hash,'#guide/AUD-121');assert.equal(target.searchParams.get('other'),'keep');
 assert.equal(target.searchParams.get('v'),'1.14');assert.ok(target.searchParams.get('refresh'));
 const older=setup();older.setResponse('1.9');await older.flush();await older.check();
 assert.match(older.elements['#release-message'].textContent,/older version/);
 const offline=setup();await offline.flush();offline.setResponse(new Error('offline'));await offline.check();
 assert.match(offline.elements['#release-message'].textContent,/Could not verify/);
 assert.equal(offline.elements['#release-reload'].hidden,true);
 offline.setResponse('1.15');offline.advance(60000);offline.events.visibilitychange();await offline.flush();
 assert.match(offline.elements['#release-message'].textContent,/v1.15 available/);
 const hidden=setup();await hidden.flush();hidden.doc.hidden=true;hidden.advance(60000);hidden.events.interval();await hidden.flush();
 assert.equal(hidden.calls.length,1,'hidden tab should not periodically check');
 console.log('PASS: synchronized release/asset versions, no-cache manifest, numeric version comparison, update notifications, offline/older responses, route-preserving reload and tab visibility');
})().catch(error=>{console.error(error);process.exitCode=1});
