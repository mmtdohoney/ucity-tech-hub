// Regression tests for plain guides and the native pointer-event playlist.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const dataCtx=vm.createContext({window:{}});
for(const name of ['data','common_cases','advanced_cases','plain_guides'])vm.runInContext(read('assets/'+name+'.js'),dataCtx);
const {UCITY_CASES:cases,UCITY_PLAIN_GUIDES:plain}=dataCtx.window;
assert.equal(Object.keys(plain).length,26);
for(const [id,guide] of Object.entries(plain)){
 const original=cases.find(x=>x.id===id);
 assert(original&&original.steps.length&&original.safety&&original.diagnosis,id);
 assert(guide.title&&guide.summary&&guide.steps.length>=3,id);
}
const app=read('assets/app.js'),html=read('index.html');
assert(app.indexOf('guide-caution')<app.indexOf('guide-step-title'));
assert(app.includes("disclosure('Full step-by-step instructions','<ol class=\"guide-steps\">'+lines(x.steps)"));
assert(app.includes('lines(x.symptoms)')&&app.includes('escape(x.diagnosis)'));
assert(app.includes('guide-home-bottom'));
for(const [,id] of html.matchAll(/data-home-article="([^"]+)"/g))assert(cases.some(x=>x.id===id),id);
assert(html.indexOf('assets/plain_guides.js')<html.indexOf('assets/app.js'));
console.log('PASS: 26 plain guides, full original procedures, visible safety, valid triage links');

const handlers={},docHandlers={},store={},timers={};let timerCounter=0;
class Fake {
 constructor(dataset={}){this.dataset=dataset;this.classes=new Set();this.classList={add:(...a)=>a.forEach(x=>this.classes.add(x)),remove:(...a)=>a.forEach(x=>this.classes.delete(x)),toggle:(a,on)=>on?this.classes.add(a):this.classes.delete(a)};this.style={};}
 addEventListener(){}
 getBoundingClientRect(){return this.rect||{left:0,right:400,top:0,bottom:600,height:600}}
 setPointerCapture(){this.captured=true}
 hasPointerCapture(){return this.captured}
 releasePointerCapture(){this.captured=false}
 remove(){this.removed=true}
}
const fields=new Fake(),rows=Array.from({length:11},(_,i)=>{const r=new Fake();r.rect={left:0,right:400,top:i*50,bottom:i*50+50,height:50};return r;});
const ui={innerHTML:'',querySelector(sel){if(sel==='.builder-sequence')return new Fake();return fields;},querySelectorAll(sel){return sel.includes('builder-item')?rows:rows.filter(x=>x.classes.has('builder-drop-before')||x.classes.has('builder-drop-after'));},addEventListener(n,fn){(handlers[n]??=[]).push(fn)}};
const doc={getElementById:()=>ui,createElement:()=>new Fake(),body:{append(){}},addEventListener(n,fn){docHandlers[n]=fn}};
const ctx=vm.createContext({document:doc,window:{innerWidth:390,innerHeight:844,scrollBy(){}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},setTimeout:fn=>{timers[++timerCounter]=fn;return timerCounter},clearTimeout:id=>delete timers[id],requestAnimationFrame:()=>100,cancelAnimationFrame(){},console});
vm.runInContext(read('assets/service_builder.js'),ctx);
const key='ucity:service-builder:v2';
const snap=()=>JSON.parse(store[key]);
function fire(name,e){for(const fn of handlers[name]||[])fn(e)}
function click(dataset){fire('click',{target:{closest:()=>({dataset})}})}
click({choose:'2'});const original=snap().items.map(x=>x.id);const chosen=snap().items[2].id;
function pointer(grip,x,y,type='mouse'){return {target:{closest:()=>grip},pointerId:4,isPrimary:true,button:0,pointerType:type,clientX:x,clientY:y,preventDefault(){}}}
function down(i,type){const g=new Fake({dragIndex:String(i)});g.closest=()=>rows[i];fire('pointerdown',pointer(g,20,i*50+25,type));return g}
let grip=down(0,'mouse');fire('pointermove',pointer(grip,120,125));assert(rows[2].classes.has('builder-drop-after'));fire('pointerup',pointer(grip,120,125));
assert.equal(snap().items[2].id,original[0]);assert.equal(snap().items[snap().selected].id,chosen);
grip=down(2,'touch');assert.equal(rows[2].classes.has('builder-dragging'),false);Object.values(timers).forEach(fn=>fn());
assert(rows[2].classes.has('builder-dragging'));fire('pointermove',pointer(grip,120,25,'touch'));assert(rows[0].classes.has('builder-drop-before'));fire('pointerup',pointer(grip,120,25,'touch'));
assert.equal(snap().items[0].id,original[0]);assert.equal(snap().items[snap().selected].id,chosen);
grip=down(0,'touch');fire('pointermove',pointer(grip,20,75,'touch'));assert(!rows[0].classes.has('builder-dragging'));fire('pointerup',pointer(grip,20,75,'touch'));assert.equal(snap().items[0].id,original[0]);
click({move:'0',dir:'1'});assert.equal(snap().items[1].id,original[0]);
click({choose:'2'});click({preview:'1'});assert(ui.innerHTML.includes('data-preview="1" aria-pressed="true"'));
console.log('PASS: desktop pointer drag, delayed touch drag, early-move cancel, selection preservation, arrows and preview controls (simulated DOM)');
