/* LEITH V6: tiny independent navigation palette + accurate local status. No AI/API calls. */
(()=>{'use strict';
const ready=()=>{
 const nav=document.querySelector('nav.tabs');if(!nav||document.getElementById('leithFastPalette'))return;
 const links=[...nav.querySelectorAll('a[href^="#"]')].filter(a=>a.dataset.route);
 const status=document.createElement('span');status.id='leithPerfStatus';status.setAttribute('aria-label','حالة النظام');
 status.textContent='● LOCAL READY';document.querySelector('.top-right')?.append(status);
 const overlay=document.createElement('div');overlay.id='leithFastPalette';overlay.hidden=true;
 overlay.innerHTML='<div class="lf-box" role="dialog" aria-modal="true" aria-labelledby="leithPaletteTitle"><div class="lf-header"><strong id="leithPaletteTitle">⌘ LEITH COMMAND CENTER</strong><button type="button" class="lf-close" aria-label="إغلاق">ESC ✕</button></div><input id="leithFastSearch" placeholder="ابحث عن قسم..." autocomplete="off" aria-label="البحث في أقسام الموقع"><div class="lf-results" id="leithFastResults"></div><div class="lf-foot"><span>Ctrl + K للبحث السريع</span><span>↵ افتح القسم</span></div></div>';
 document.body.append(overlay);
 const input=overlay.querySelector('input'),results=overlay.querySelector('#leithFastResults');
 let previousFocus=null;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','"':'&quot;',"'":'&#39;'}[c]));
 function draw(){const q=input.value.trim().toLowerCase();const matching=links.filter(a=>a.textContent.toLowerCase().includes(q)||a.dataset.route.toLowerCase().includes(q));results.replaceChildren();
 matching.forEach(a=>{const row=document.createElement('a');row.href=a.getAttribute('href');row.textContent=a.textContent.trim();row.addEventListener('click',close);results.append(row)});
 if(!matching.length){const n=document.createElement('p');n.textContent='مفيش أقسام مطابقة';n.style.padding='12px';results.append(n)} }
 function open(){previousFocus=document.activeElement;overlay.hidden=false;input.value='';draw();input.focus()}
 function close(){overlay.hidden=true;previousFocus?.focus?.()}
 overlay.querySelector('.lf-close').addEventListener('click',close);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 input.addEventListener('input',draw);
 overlay.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Enter'){const first=results.querySelector('a');if(first){e.preventDefault();first.click()}}else if(e.key==='Tab'){const focusable=[...overlay.querySelectorAll('button,input,a')].filter(x=>x.offsetParent!==null);if(focusable.length){const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();overlay.hidden?open():close()}});
 // Repair route status when changing tabs; data rendering is still owned by existing app.js.
 const valid=new Set([...document.querySelectorAll('main > section[data-view]')].map(x=>x.id));
 function route(){let id='ceo';try{const v=decodeURIComponent(location.hash.slice(1));if(valid.has(v))id=v}catch{}
 document.querySelectorAll('main > section[data-view]').forEach(section=>{const yes=section.id===id;section.classList.toggle('is-current',yes);section.setAttribute('aria-hidden',String(!yes));if('inert' in section)section.inert=!yes});
 links.forEach(a=>{const yes=a.dataset.route===id;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}); }
 window.addEventListener('hashchange',route);route();
 // Career entry exists in the repo; show it if career page is deployed.
 if(!nav.querySelector('[data-career-entry]')){const entry=document.createElement('a');entry.href='./career.html#dashboard';entry.dataset.careerEntry='1';entry.innerHTML='<span class="nav-icon">⚙</span><span>Career OS</span>';nav.append(entry)}
 const backupBtn=document.getElementById('exportBtn');if(backupBtn){backupBtn.title='نزّل نسخة JSON من بياناتك المحلية';}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
