/* Regression test: sticky search opens high-confidence matches and curated prompts, not uncertain guesses. */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

class Fake {
  constructor(dataset = {}) {
    this.dataset = dataset;
    this.handlers = {};
    this.value = '';
    this.hidden = false;
    this.clicks = 0;
    this.events = [];
  }
  addEventListener(type, fn) { (this.handlers[type] ||= []).push(fn); }
  click() { this.clicks++; for (const fn of this.handlers.click || []) fn({target: this}); }
  dispatchEvent(event) {
    this.events.push(event.type);
    for (const fn of this.handlers[event.type] || []) fn(event);
  }
  focus() { this.focused = true; }
  blur() {}
  scrollIntoView() {}
  setAttribute() {}
  replaceChildren() { this.children = []; }
  append(...children) { (this.children ||= []).push(...children); }
}

const input = new Fake();
const form = new Fake();
const results = new Fake();
const libraryField = new Fake();
const statusFilter = new Fake();
const libraryNav = new Fake({page: 'library'});
const allFilter = new Fake({cat: 'All'});
const commonPrompt = new Fake({homeQuery: 'mic cutting out'});
const visited = [];
const searchCalls = [];
const target = {
  '#home-search': input,
  '#home-search-form': form,
  '#home-search-results': results,
  '#mobile-menu-button': null,
  '.side': null,
  '#search': libraryField,
  '#status-filter': statusFilter,
  '.nav [data-page="library"]': libraryNav,
  '#filters [data-cat="All"]': allFilter,
};
const document = {
  querySelector: selector => target[selector] || null,
  querySelectorAll: selector => selector === '[data-home-query]' ? [commonPrompt] : [],
  createElement: () => new Fake(),
  addEventListener() {},
};
const window = {
  UCITY_CASES: [{id: 'A'}, {id: 'B'}],
  UCITY_SMART_SEARCH: {
    search: (_, query) => {
      searchCalls.push(query);
      return {results: query === 'no such issue' ? [] : [{item:{id:'A'}}, {item:{id:'B'}}], autoOpen: query !== 'ambiguous issue', clarify:query === 'cannot hear keys'};
    },
  },
  UCITY_OPEN_CASE: id => visited.push(id),
};
const context = {
  window, document, console,
  Event: class Event { constructor(type) { this.type = type; } },
};
vm.runInNewContext(fs.readFileSync('assets/home.js','utf8'), context, {filename:'assets/home.js'});
const submit = () => form.handlers.submit[0]({preventDefault() {}});

// Search from any page goes straight to the first result, not a list.
input.value = 'lower thirds missing';
submit();
assert.deepEqual(visited, ['A']);
assert.equal(libraryField.value, 'lower thirds missing');
assert.equal(statusFilter.value, 'all');
assert.ok(libraryNav.clicks > 0);
assert.ok(libraryField.events.includes('input'));
assert.equal(results.hidden, true);

// Existing prompt chips use precisely the same first-match route.
commonPrompt.click();
assert.equal(visited.at(-1), 'A');
assert.equal(input.value, 'mic cutting out');

// No matches must fall back to the list, without opening an unrelated guide.
const visitsBefore = visited.length;
input.value = 'no such issue';
submit();
assert.equal(visited.length, visitsBefore);
assert.equal(libraryField.value, 'no such issue');
assert.equal(typeof window.UCITY_OPEN_FIRST_SEARCH, 'function');
for(const query of ['ambiguous issue','cannot hear keys']){
 input.value=query;submit();
 assert.equal(visited.length, visitsBefore,'uncertain queries must not open the first guide');
 assert.equal(libraryField.value,query);
}
assert.ok(searchCalls.length >= 5);
console.log('PASS: search submit, prompt selection, first-ranked article and no-match fallback');


// Exercise the real app router and guide rendering, not just the search helpers.
{
 const pages=['home','library','training','builder','equipment','resources','checklist','report','guide'];
 const elements=new Map(), listeners={}, store=new Map();
 const get=(selector)=>{
  if(!elements.has(selector)){
   const el=new Fake(), classes=new Set();
   el.classList={
    add:c=>classes.add(c), remove:c=>classes.delete(c), contains:c=>classes.has(c),
    toggle:(c,on)=>{const next=on===undefined?!classes.has(c):on;next?classes.add(c):classes.delete(c);return next}
   };
   el.style={};el.closest=()=>null;el.removeAttribute=()=>{};
   el.click=()=>{for(const fn of el.handlers.click||[])fn({target:el});el.onclick?.()};
   elements.set(selector,el);
  }
  return elements.get(selector);
 };
 const nav=pages.filter(p=>p!=='guide').map(page=>{
  const el=get('[data-page="'+page+'"]');el.dataset.page=page;return el;
 });
 const cats=['All','Video','Audio','Lighting','ProPresenter'].map(cat=>{
  const el=get('[data-cat="'+cat+'"]');el.dataset.cat=cat;return el;
 });
 get('#status-filter').value='all';
 get('#resource-filter').value='All topics';
 const location={pathname:'/ucity-tech-hub/',search:'',hash:''};
 const entries=[];let position=-1;
 const update=(state,url,replace)=>{
  if(url!==undefined&&url!=='')location.hash=url.includes('#')?'#'+url.split('#')[1]:'';
  const entry={state,hash:location.hash};
  if(replace&&position>=0)entries[position]=entry;
  else {entries.splice(position+1);entries.push(entry);position++;}
 };
 const move=delta=>{position+=delta;location.hash=entries[position].hash;listeners.popstate()};
 const history={
  get state(){return entries[position]?.state||null},
  pushState:(s,_,url)=>update(s,url,false),replaceState:(s,_,url)=>update(s,url,true),
  back:()=>move(-1),forward:()=>move(1)
 };
 const cases=[{id:'AUD-003',title:'Wireless headset crackle',category:'Audio',date:'2026-12-22',status:'confirmed',summary:'Mic cutting out',equipment:['Shure'],symptoms:['Crackle'],diagnosis:'Cable',steps:['Check cable'],safety:'Verify first'},
 {id:'VID-001',title:'Lower thirds missing',category:'Video',date:'2026-12-22',status:'reference',summary:'No lyrics',equipment:[],symptoms:[],diagnosis:'Check overlay',steps:['Check key'],safety:'Verify first'}];
 const counted=[];
 const win={UCITY_POPULAR_GUIDES:{record:id=>counted.push(id)},UCITY_CASES:cases,UCITY_RESOURCES:[],UCITY_SMART_SEARCH:{tokens:()=>[],relatedGuides:(data,id)=>data.filter(x=>x.id!==id),search:(data,q)=>({results:data.filter(x=>x.summary.toLowerCase().includes(q.toLowerCase())).map(item=>({item})),suggestions:[]})}};
 const document={
  querySelector:get,
  querySelectorAll:s=>s==='[data-page]'?nav:s==='[data-cat]'?cats:[],
  body:{style:{}},activeElement:null
 };
 vm.runInNewContext(fs.readFileSync('assets/app.js','utf8'),{
  document,window:win,history,location,console,scrollTo(){},setTimeout(){},
  addEventListener:(type,fn)=>{listeners[type]=fn},
  localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}
 },{filename:'assets/app.js'});
 const shown=page=>!get('#'+page+'-page').classList.contains('hidden');
 const assertPage=page=>{assert.ok(shown(page),page);assert.equal(pages.filter(shown).length,1);assert.notEqual(document.body.style.overflow,'hidden')};
 assertPage('home');
 get('[data-page="library"]').click();
 get('#search').value='Mic cutting out';
 get('#search').dispatchEvent({type:'input'});
 win.UCITY_OPEN_CASE('AUD-003');
 assertPage('guide');
 assert.equal(location.hash,'#guide/AUD-003');
 assert.match(get('#detail-content').innerHTML,/Wireless headset crackle/);
 assert.match(get('#detail-content').innerHTML,/data-related-guide="VID-001"/);
 get('#save-toggle').click();
 assert.match(store.get('ucity:saved'),/AUD-003/);
 get('#case-notes').dispatchEvent({type:'input',target:{value:'Verified cable'}});
 assert.match(store.get('ucity:notes'),/Verified cable/);
 get('#close-detail').click();
 assertPage('library');
 assert.equal(get('#search').value,'Mic cutting out');
 history.forward();
 assertPage('guide');
 assert.match(get('#detail-content').innerHTML,/Verified cable/);
 get('[data-page="home"]').click();
 assertPage('home');
 history.back();
 assertPage('guide');
 get('[data-page="equipment"]').click();
 assertPage('equipment');
 win.UCITY_OPEN_CASE('VID-001');
 assertPage('guide');
 assert.match(get('#detail-content').innerHTML,/Lower thirds missing/);
 get('#close-bottom').click();
 assertPage('library');
 win.UCITY_OPEN_CASE('AUD-003');
 listeners.keydown({key:'Escape',target:{tagName:'TEXTAREA'}});
 assertPage('guide');
 listeners.keydown({key:'Escape',target:{tagName:'BUTTON'}});
 assertPage('library');
 win.UCITY_OPEN_CASE('missing-id');
 assertPage('library');
 assert.deepEqual(counted,['AUD-003','VID-001','AUD-003']);
 assert.match(get('#equip-grid').innerHTML,/assets\/images\/me1-keys\.webp/);
 win.UCITY_OPEN_CASE('AUD-003');
 get('#detail-content').dispatchEvent({type:'click',target:{closest:()=>({dataset:{relatedGuide:'VID-001'}})},preventDefault(){}});
 assertPage('guide');assert.equal(location.hash,'#guide/VID-001');
 console.log('PASS: real guide routes, persistent navigation, Back/Forward, notes, bookmarks, and Escape');
}


// Popularity is local, counts real opens, prefers higher frequency, expires old
// events, keeps curated defaults at low use, and tolerates unavailable storage.
{
 const local = new Map();
 const win = {};
 const ctx={window:win,localStorage:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)},Date};
 vm.runInNewContext(fs.readFileSync('assets/suggestions.js','utf8'),ctx);
 const {record,rank}=win.UCITY_POPULAR_GUIDES;
 const day=86400000, now=day*20000, items=[
  {id:'AUD-006',title:'Missing in-ear vocals'},
  {id:'AUD-117',title:'No in-ear sound'},
  {id:'VID-001',title:'Missing lyrics'}
 ];
 assert.equal(rank(items,now).length,0);
 record('AUD-006',now);
 assert.equal(rank(items,now).length,0);
 record('AUD-006',now+1);
 record('AUD-117',now+2);
 record('AUD-117',now+3);
 assert.equal(rank(items,now+3)[0].item.id,'AUD-117','recent opens break frequency ties');
 record('AUD-006',now+4);
 assert.equal(rank(items,now+4)[0].item.id,'AUD-006','more frequent guide wins');
 assert.equal(rank(items,now+4)[0].count,3);
 record('personal raw search text',now+5);
 assert.ok(![...local.values()].join('').includes('personal raw search text'));
 assert.equal(rank(items,now+day*30).length,0,'old activity expires');
 local.set('ucity:guidePopularity:v1','invalid JSON');
 assert.equal(rank(items,now).length,0);
 console.log('PASS: private per-device popularity, repeat threshold, ranking, expiration and invalid storage');
}
