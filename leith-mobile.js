/* LEITH V9 mobile navigation. Additive only: never mutates app data. */
(()=>{'use strict';
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function init(){
 if(document.getElementById('leithMobileDock'))return;
 const desktop=document.querySelector('.tabs');if(!desktop)return;
 const dock=make('nav','leith-mobile-dock');dock.id='leithMobileDock';dock.setAttribute('aria-label','تنقل الموبايل');
 const presets=[['ceo','⌂','الرئيسية'],['tasks','☑','المهام'],['finance','▣','الفلوس'],['health','◈','الصحة']];
 for(const [id,ico,label] of presets){const a=make('a','');a.href='#'+id;a.dataset.mobileRoute=id;a.append(make('span','leith-dock-icon',ico),make('span','',label));dock.append(a)}
 const moreBtn=make('button','','');moreBtn.type='button';moreBtn.id='leithMobileMoreBtn';moreBtn.setAttribute('aria-expanded','false');moreBtn.setAttribute('aria-controls','leithMobileMore');moreBtn.append(make('span','leith-dock-icon','☰'),make('span','','المزيد'));dock.append(moreBtn);
 const overlay=make('div','leith-mobile-more');overlay.id='leithMobileMore';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','كل أقسام ليث');overlay.setAttribute('aria-hidden','true');
 const panel=make('div','leith-mobile-more-panel');const head=make('div','leith-mobile-more-head');head.append(make('strong','','الأقسام والاختصارات'));
 const close=make('button','','✕');close.type='button';close.setAttribute('aria-label','إغلاق قائمة الأقسام');head.append(close);panel.append(head);
 const all=make('div','leith-mobile-more-links');
 const seen=new Set();
 for(const a of desktop.querySelectorAll('a')){
  if(a.dataset.route && !seen.has(a.dataset.route)){
   seen.add(a.dataset.route);
   const clone=make('a','');clone.href=a.href;clone.dataset.mobileRoute=a.dataset.route;
   const icon=a.querySelector('.nav-icon')?.textContent?.trim()||'◇';
   clone.append(make('span','',icon),make('span','',a.textContent.trim()));all.append(clone);
  }else if(a.dataset.careerEntry){const clone=make('a','');clone.href=a.href;clone.append(make('span','','⚙'),make('span','','Career OS'));all.append(clone)}
 }
 if(!all.querySelector('a[href*="career.html"]')){
  const a=make('a','');a.href='./career.html#dashboard';a.append(make('span','','⚙'),make('span','','Career OS'));all.append(a);
 }
 // Existing utilities stay accessible despite compact mobile header.
 for(const [label,id] of [['💾 تصدير البيانات','exportBtn'],['↶ استرجاع آخر تعديل','undoBtn']]){
  const base=document.getElementById(id);if(!base)continue;
  const b=make('button','leith-mob-utility',label);b.type='button';b.addEventListener('click',()=>{hide();base.click()});all.append(b);
 }
 const backupImport=document.getElementById('importFile');if(backupImport){const b=make('button','leith-mob-utility','📂 استيراد نسخة');b.type='button';b.addEventListener('click',()=>{hide();backupImport.click()});all.append(b)}
 panel.append(all);overlay.append(panel);document.body.append(overlay,dock);
 let lastFocus=null;
 function show(){lastFocus=document.activeElement;overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');moreBtn.setAttribute('aria-expanded','true');document.body.classList.add('leith-mobile-menu-open');close.focus()}
 function hide(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');moreBtn.setAttribute('aria-expanded','false');document.body.classList.remove('leith-mobile-menu-open');lastFocus?.focus?.()}
 function sync(){let id='ceo';try{id=decodeURIComponent(location.hash.slice(1))||'ceo'}catch{};
  for(const a of document.querySelectorAll('[data-mobile-route]')){const active=a.dataset.mobileRoute===id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
  moreBtn.classList.toggle('active',!presets.some(x=>x[0]===id));
 }
 moreBtn.addEventListener('click',()=>overlay.classList.contains('open')?hide():show());
 close.addEventListener('click',hide);
 overlay.addEventListener('click',e=>{if(e.target===overlay)hide();if(e.target.closest('.leith-mobile-more-links a'))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))hide()});
 window.addEventListener('hashchange',()=>{sync();if(overlay.classList.contains('open'))hide()});
 window.matchMedia('(min-width: 761px)').addEventListener?.('change',e=>{if(e.matches)hide()});
 sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
