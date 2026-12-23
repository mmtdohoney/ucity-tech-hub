// Validate automatic term recognition, preservation, and independent toggles.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx=vm.createContext({window:{}});
for(const name of ['data','common_cases','advanced_cases','plain_guides','glossary'])vm.runInContext(read('assets/'+name+'.js'),ctx);
const {UCITY_GLOSSARY:g,UCITY_CASES:cases,UCITY_PLAIN_GUIDES:plain}=ctx.window;
assert(g.definitions.length>=100);
function hits(text,category){return Array.from(g.segments(text,category).filter(x=>x.definition).map(x=>x.text))}
assert.deepEqual(hits("FOH / PAFL, DCA; Main/LR and ME-1. DI box, not Display.",'Audio'),['FOH','PAFL','DCA','Main/LR','ME-1','DI box']);
assert.deepEqual(hits("Lower Thirds, BMD HDMI, HDMI, Program, Preview.",'Video'),['Lower Thirds','BMD HDMI','HDMI','Program','Preview']);
assert.deepEqual(hits("Stage Layouts, Stage action, Confidence screen, Quick Search.",'ProPresenter'),['Stage Layouts','Stage action','Confidence screen','Quick Search']);
assert.deepEqual(hits("DMX universe, fixtures and cue list.",'Lighting'),['DMX universe','fixtures','cue list']);
assert.deepEqual(hits("program, preview, gate, ratio, cue, fixture, scene, theme, matrix.",'ProPresenter'),['theme']);
assert.deepEqual(hits("PAFL, PA, paint, padding, FOH, FOH, DCA.",'Audio'),['PAFL','PA','FOH','FOH','DCA']);
assert.deepEqual(hits("BMD HDMI/HDMI and ME-1/IEM; TX's and RX.",'Video'),['BMD HDMI','HDMI','ME-1','IEM','TX','RX']);
let guidesWithTerms=0,count=0;
for(const x of cases){
 const texts=[x.title,x.summary,x.diagnosis,x.safety,...x.steps,...x.symptoms,...x.equipment,...(plain[x.id]?.steps||[])];
 let total=0;
 for(const text of texts){
  const parts=g.segments(text,x.category);
  assert.equal(parts.map(x=>x.text).join(''),text,'Term processing must not remove or alter the original text: '+x.id);
  total+=parts.filter(p=>p.definition).length;
 }
 if(total)guidesWithTerms++;
 count+=total;
}
assert.equal(guidesWithTerms,cases.length);
class Fake{
 constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.handlers={};}
 addEventListener(n,fn){this.handlers[n]=fn}
 setAttribute(n,v){this.attrs[n]=v}
 append(...c){this.children.push(...c)}
}
const doc={createElement:tag=>new Fake(tag),createTextNode:text=>({text})};
const term=g.segments('FOH','Audio')[0];
const [btn,note]=g.makeTerm(term,doc).children,[btn2,note2]=g.makeTerm(term,doc).children;
assert.equal(btn.type,'button');assert.equal(btn.attrs['aria-expanded'],'false');assert.equal(btn.attrs['aria-controls'],note.id);assert.equal(note.hidden,true);assert.notEqual(note.id,note2.id);
const click={stopPropagation(){}};
btn.handlers.click(click);assert.equal(note.hidden,false);assert.equal(btn.attrs['aria-expanded'],'true');assert.equal(note2.hidden,true);
btn.handlers.click(click);assert.equal(note.hidden,true);assert.equal(btn.attrs['aria-expanded'],'false');
btn.handlers.click(click);btn.handlers.keydown({key:'Escape',preventDefault(){},stopPropagation(){}});assert.equal(note.hidden,true);
assert(note.children[1].text.includes('Front of house'));assert(note.children[2].textContent.includes('Where:'));
const html=read('index.html');assert(html.indexOf('assets/glossary.js')<html.indexOf('assets/app.js'));
for(const name of ['app','labs','service_builder'])assert(read('assets/'+name+'.js').includes('UCITY_GLOSSARY'),name);
console.log('PASS: '+g.definitions.length+' glossary entries, longest match and whole-word matching, context, exact text preservation, '+guidesWithTerms+' guides ('+count+' term occurrences), independent open/close, Escape, location hints and script integration.');
