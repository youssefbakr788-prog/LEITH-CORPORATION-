/* LEITH isolated navigation fix; does not touch saved data or passwords. */
(()=>{'use strict';
const views=()=>Array.from(document.querySelectorAll('main > section[data-view]'));
const allowed=()=>new Set(views().map(s=>s.id));
function show(){
 let id='ceo';
 try{const candidate=decodeURIComponent(location.hash.slice(1));if(allowed().has(candidate))id=candidate}catch(e){}
 for(const s of views()){
  const active=s.id===id;
  s.classList.toggle('is-current',active);
  s.setAttribute('aria-hidden',String(!active));
  if('inert' in s)s.inert=!active;
 }
 document.querySelectorAll('.tabs a[data-route]').forEach(a=>{
  const selected=a.dataset.route===id;
  a.classList.toggle('active',selected);
  if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 const chosen=document.querySelector('.tabs a.active span:last-child');
 document.title=(chosen?.textContent?.trim()||'LEITH')+' · LEITH CORPORATION';
 if(!window.matchMedia('print').matches)window.scrollTo({top:0,behavior:'instant'});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show,{once:true});else show();
window.addEventListener('hashchange',show);window.addEventListener('pageshow',show);
})();
