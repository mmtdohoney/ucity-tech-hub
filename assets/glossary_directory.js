// Searchable glossary in Guides & videos, using the same definitions as the
// inline terms. Nothing is transmitted; search runs in this browser.
(function(){
'use strict';
const $=id=>document.getElementById(id);
const input=$('glossary-search'),results=$('glossary-results'),more=$('glossary-more'),count=$('glossary-result-count'),directory=$('glossary-directory');
const glossary=window.UCITY_GLOSSARY;
if(!input||!results||!more||!count||!directory||!glossary)return;
let limit=12;
function render(){
 const q=input.value.trim(),matches=glossary.lookup(q);
 count.textContent=q?matches.length+' matching term'+(matches.length===1?'':'s'):'Common terms — search all '+glossary.definitions.length+' definitions.';
 results.replaceChildren();
 for(const d of matches.slice(0,limit)){
  const item=document.createElement('details');item.className='glossary-directory-item';
  const summary=document.createElement('summary');summary.textContent=d.aliases[0];item.append(summary);
  const meaning=document.createElement('p');meaning.textContent=d.meaning;
  const where=document.createElement('p');const label=document.createElement('b');label.textContent='Where: ';where.append(label,document.createTextNode(d.where));
  item.append(meaning,where);results.append(item);
 }
 if(!matches.length){const p=document.createElement('p');p.textContent='No glossary matches. Try a shorter term, such as “gain,” “screen,” or “DMX.”';results.append(p)}
 more.hidden=matches.length<=limit;
}
input.addEventListener('input',()=>{limit=12;render()});
more.addEventListener('click',()=>{limit+=12;render()});
directory.addEventListener('toggle',()=>{if(directory.open&&!results.childElementCount)render()});
})();
