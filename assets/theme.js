/* UCity Tech Hub: persistent accessible light/dark appearance and fast search. */
(()=>{
  'use strict';
  const key='ucity:appearance';
  let mode='light';
  try {const saved=localStorage.getItem(key);if(saved==='dark'||saved==='light')mode=saved;}catch(_e){}
  document.documentElement.setAttribute('data-theme',mode);
  function onReady(){
    const toggle=document.getElementById('theme-toggle');
    const find=document.getElementById('global-find');
    if(!toggle)return;
    const refresh=()=>{
      const dark=document.documentElement.getAttribute('data-theme')==='dark';
      toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
      toggle.setAttribute('title',dark?'Switch to light mode':'Switch to dark mode');
      const icon=toggle.querySelector('.mode-icon'),text=toggle.querySelector('.mode-label');
      if(icon)icon.textContent=dark?'☀':'☾';
      if(text)text.textContent=dark?'Light mode':'Dark mode';
    };
    refresh();
    toggle.addEventListener('click',()=>{
      const next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      try{localStorage.setItem(key,next)}catch(_e){}
      refresh();
    });
    const focusFind=()=>{
      document.querySelector('.nav [data-page="home"]')?.click();
      const input=document.getElementById('home-search');
      if(input){input.focus({preventScroll:true});input.scrollIntoView({block:'center',behavior:'smooth'});}
    };
    find?.addEventListener('click',focusFind);
    document.addEventListener('keydown',e=>{
      const tag=e.target?.tagName||'';
      const editing=['INPUT','TEXTAREA','SELECT'].includes(tag)||e.target?.isContentEditable;
      if((e.key==='/'&&!editing)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
        e.preventDefault();focusFind();
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',onReady);
  else onReady();
})();