/* LEITH V7: responsive utilities. Private data stays with existing LEITH state. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='leith_v7_interface_settings';
let settings={lite:false,sound:false,voice:false,favorites:[],welcome:true};
try{settings={...settings,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
function saveSettings(){try{localStorage.setItem(KEY,JSON.stringify(settings))}catch{}}
function toast(text){const old=$('.v7-toast');old?.remove();const t=document.createElement('div');t.className='v7-toast';t.role='status';t.textContent=text;document.body.appendChild(t);setTimeout(()=>t.remove(),3400)}
const nav=$('.tabs');if(!nav)return;
const links=$$('.tabs a[data-route]');
const rootSections=$$('main > section[data-view]');
const valid=new Set(rootSections.map(s=>s.id));
function route(){let id='ceo';try{const v=decodeURIComponent(location.hash.slice(1));if(valid.has(v))id=v}catch{}
 for(const el of rootSections){const current=el.id===id;el.classList.toggle('is-current',current);el.setAttribute('aria-hidden',String(!current));if('inert'in el)el.inert=!current}
 for(const el of links){const current=el.dataset.route===id;el.classList.toggle('active',current);if(current)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')}
 document.title=(links.find(x=>x.dataset.route===id)?.textContent.trim()||'LEITH')+' — LEITH CORPORATION';
 window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);window.addEventListener('pageshow',route);route();
const header=$('.top-right');
function addHeaderButton(id,text,cb){const btn=document.createElement('button');btn.type='button';btn.id=id;btn.textContent=text;btn.addEventListener('click',cb);header?.append(btn);return btn}
function makeModal(title){const shade=document.createElement('div');shade.className='v7-shade';shade.hidden=true;shade.innerHTML='<div class="v7-sheet" role="dialog" aria-modal="true"><div class="v7-sheet-head"><h2></h2><button class="v7-close" type="button">✕ إغلاق</button></div><div class="v7-body"></div></div>';shade.querySelector('h2').textContent=title;document.body.append(shade);let prior=null;
 function open(){prior=document.activeElement;shade.hidden=false;shade.querySelector('.v7-close').focus()}
 function close(){shade.hidden=true;prior?.focus?.()}
 shade.querySelector('.v7-close').addEventListener('click',close);shade.addEventListener('click',e=>{if(e.target===shade)close()});shade.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()};if(e.key==='Tab'){const all=$$('button,input,a,select').filter(el=>shade.contains(el)&&!el.disabled&&el.getClientRects().length);const a=all[0],b=all.at(-1);if(a&&b&&e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}else if(a&&b&&!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}});
 return {shade,body:shade.querySelector('.v7-body'),open,close};}
const palette=makeModal('⌘ LEITH COMMAND PALETTE');
palette.body.innerHTML='<p>اختار أي إدارة فورًا. اكتب اسم القسم أو جزء منه.</p><input class="v7-find" aria-label="البحث في أقسام ليث" placeholder="دور على الصحة، الفلوس، المهام..." autocomplete="off"><div class="v7-results"></div>';
const search=palette.body.querySelector('input'),results=palette.body.querySelector('.v7-results');
function allOptions(){const x=links.map(a=>({title:a.textContent.trim(),href:a.getAttribute('href'),key:a.dataset.route}));if(document.querySelector('[data-career-entry]'))x.push({title:'Career OS · الهندسة',href:'./career.html#dashboard',key:'career'});return x}
function renderSearch(){const q=search.value.trim().toLocaleLowerCase();const matches=allOptions().filter(x=>x.title.toLocaleLowerCase().includes(q)||x.key.includes(q));results.replaceChildren();for(const item of matches){const b=document.createElement('button');b.type='button';b.className='v7-result';const title=document.createElement('span');title.textContent=item.title;const sym=document.createElement('small');sym.textContent='↗';b.append(title,sym);b.addEventListener('click',()=>{palette.close();location.href=item.href});results.append(b)}if(!matches.length){const p=document.createElement('p');p.className='v7-empty';p.textContent='مفيش قسم مطابق للبحث';results.append(p)}}
const basePaletteOpen=palette.open;palette.open=()=>{basePaletteOpen();search.value='';renderSearch();search.focus()};search.addEventListener('input',renderSearch);search.addEventListener('keydown',e=>{if(e.key==='Enter'){const b=results.querySelector('button');if(b){e.preventDefault();b.click()}}});
addHeaderButton('v7QuickBtn','⌕ بحث سريع',palette.open);
const settingsModal=makeModal('⚙️ LEITH SYSTEM SETTINGS');
function applySettings(){document.body.classList.toggle('v7-lite',!!settings.lite)}
function drawSettings(){settingsModal.body.innerHTML='';const intro=document.createElement('p');intro.textContent='تحكم في شكل ليث وسرعته من غير ما تحذف أي بيانات.';settingsModal.body.append(intro);
 const sw=document.createElement('label');sw.className='v7-switch';const detail=document.createElement('span');const label=document.createElement('b');label.textContent='⚡ وضع LEITH LITE';const info=document.createElement('small');info.textContent='يوقف الحركات والزينة الثقيلة على الأجهزة الأبطأ';detail.append(label,info);const c=document.createElement('input');c.type='checkbox';c.checked=!!settings.lite;c.addEventListener('change',()=>{settings.lite=c.checked;saveSettings();applySettings();toast(c.checked?'تم تشغيل الوضع الخفيف':'تم تشغيل المؤثرات الأساسية')});sw.append(detail,c);settingsModal.body.append(sw);
 const greeting=document.createElement('label');greeting.className='v7-switch';const copy=document.createElement('span');copy.innerHTML='<b>🤖 الترحيب عند الفتح</b><small>Welcome back, Commander عند أول فتح للتبويب</small>';const welcome=document.createElement('input');welcome.type='checkbox';welcome.checked=!!settings.welcome;welcome.addEventListener('change',()=>{settings.welcome=welcome.checked;saveSettings()});greeting.append(copy,welcome);settingsModal.body.append(greeting);
 const p=document.createElement('p');p.textContent='الحفظ الأساسي بيستخدم نظام LEITH القديم بدون تغيير. Career OS يحتفظ بسجلاته في مساحة منفصلة. كلمة مرور الموقع مجرد قفل واجهة، وليست تشفيرًا للبيانات.';settingsModal.body.append(p);
 const backup=document.createElement('button');backup.type='button';backup.className='v7-result';backup.textContent='⬇️ تنزيل نسخة احتياطية من LEITH';backup.addEventListener('click',()=>{document.getElementById('exportBtn')?.click();settingsModal.close()});settingsModal.body.append(backup);
}
addHeaderButton('v7SystemBtn','⚙ النظام',()=>{drawSettings();settingsModal.open()});applySettings();
const focusModal=makeModal('⏱️ LEITH FOCUS — جلسة تركيز');
focusModal.body.innerHTML='<p>مؤقت خفيف للمذاكرة أو الشغل. مش بيسجل ساعات تلقائيًا علشان بيانات إنجازك تفضل دقيقة.</p><div class="v7-pills"><button data-focus-min="25" aria-pressed="true">تركيز 25 دقيقة</button><button data-focus-min="50" aria-pressed="false">تركيز 50 دقيقة</button><button data-focus-min="5" aria-pressed="false">راحة 5 دقائق</button></div><div class="v7-timer" aria-live="off">25:00</div><div class="v7-actions"><button class="primary" id="v7Play" type="button">▶ ابدأ</button><button class="ghost" id="v7Reset" type="button">↺ إعادة</button></div><p id="v7FocusInfo" role="status" style="text-align:center">جاهز للتركيز</p>';
let seconds=25*60, selected=25, running=false, startAt=0, endsAt=0, timer=null;
const display=focusModal.body.querySelector('.v7-timer');const play=focusModal.body.querySelector('#v7Play');const info=focusModal.body.querySelector('#v7FocusInfo');
function paintTimer(){const mm=Math.floor(seconds/60),ss=seconds%60;display.textContent=String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0')}
function stop(){running=false;clearInterval(timer);timer=null;play.textContent='▶ ابدأ'}
function tick(){seconds=Math.max(0,Math.ceil((endsAt-Date.now())/1000));paintTimer();if(seconds===0){stop();info.textContent='خلصت الجلسة. ممتاز! سجل الوقت يدويًا لو أنجزته فعلًا.';toast('⏱️ انتهت جلسة LEITH FOCUS')}}
play.addEventListener('click',()=>{if(running){tick();stop();info.textContent='متوقف مؤقتًا';return}if(seconds<=0)seconds=selected*60;running=true;endsAt=Date.now()+seconds*1000;play.textContent='Ⅱ إيقاف';info.textContent='جلسة نشطة';timer=setInterval(tick,1000);tick()});
focusModal.body.querySelector('#v7Reset').addEventListener('click',()=>{stop();seconds=selected*60;paintTimer();info.textContent='جاهز للتركيز'});
focusModal.body.querySelectorAll('[data-focus-min]').forEach(b=>b.addEventListener('click',()=>{stop();selected=Number(b.dataset.focusMin);seconds=selected*60;paintTimer();focusModal.body.querySelectorAll('[data-focus-min]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));info.textContent='جاهز للتركيز'}));
addHeaderButton('v7FocusBtn','⏱ تركيز',focusModal.open);
const status=document.createElement('span');status.id='v7Status';status.innerHTML='<b>●</b> LOCAL';header?.append(status);
window.addEventListener('leith:save',()=>{status.innerHTML='<b>●</b> SAVED LOCAL'});
// Navigate intelligently without pushing a duplicate Career OS link.
if(!nav.querySelector('[data-career-entry]')){const a=document.createElement('a');a.href='./career.html#dashboard';a.dataset.careerEntry='1';a.innerHTML='<span class="nav-icon">⚙</span><span>Career OS</span>';nav.appendChild(a)}
// Welcome notification is opt-in and only after unlocking; do not annoy on every visit.
function welcome(){if(!settings.welcome)return;try{if(sessionStorage.getItem('leith_v7_welcome')==='yes')return;sessionStorage.setItem('leith_v7_welcome','yes')}catch{}
 const data=globalThis.LEITH_DATA?.get?.();const open=(data?.tasks||[]).filter(t=>!t.done).length;const text='Welcome back, Commander ✦'+(data?' عندك '+open+' مهمة مفتوحة.':'');toast(text)}
const observer=new MutationObserver(()=>{if(document.body.classList.contains('leith-authenticated')){observer.disconnect();welcome()}});if(document.body.classList.contains('leith-authenticated'))welcome();else observer.observe(document.body,{attributes:true,attributeFilter:['class']});
document.addEventListener('keydown',e=>{const typing=e.target instanceof HTMLElement&&(/input|textarea|select/i.test(e.target.tagName)||e.target.isContentEditable);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palette.shade.hidden?palette.open():palette.close()}else if(!typing&&e.key==='/'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();palette.open()}});
})();
