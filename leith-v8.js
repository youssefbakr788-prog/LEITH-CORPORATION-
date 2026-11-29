/* LEITH V8: non-destructive UI simplification. All original state keys stay intact. */
(()=>{'use strict';
const $=id=>document.getElementById(id),q=sel=>document.querySelector(sel);
const removed=['leith-ai','briefing','vision','memory','library'];
const merged=['faith','habits'];
const redirects={faith:'tasks',habits:'tasks',...Object.fromEntries(removed.map(v=>[v,v==='vision'?'goals':v==='briefing'?'reports':'ceo']))};
const taskSection=$('tasks'), extra=$('v8-task-extra'), taskCore=$('v8-task-core');
function setTaskTab(name){
 if(!taskCore||!extra)return;
 const core=name==='core';taskCore.hidden=!core;
 extra.hidden=core;
 extra.querySelectorAll('section').forEach(s=>s.classList.toggle('v8-active',s.dataset.taskPanel===name));
 document.querySelectorAll('[data-task-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.taskTab===name)));
}
for(const id of merged){const sec=$(id);if(!sec||!extra)continue;
 sec.removeAttribute('data-view');sec.removeAttribute('aria-hidden');sec.classList.remove('is-current','reveal');
 sec.dataset.taskPanel=id;sec.id='v8-'+id;extra.appendChild(sec);
}
for(const b of document.querySelectorAll('[data-task-tab]'))b.addEventListener('click',()=>setTaskTab(b.dataset.taskTab));
setTaskTab('core');
for(const id of removed){const sec=$(id);if(sec){sec.setAttribute('aria-hidden','true');sec.classList.remove('is-current');}}
function validRoute(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{};
 if(Object.prototype.hasOwnProperty.call(redirects,h)){
  if(merged.includes(h)){history.replaceState(null,'','#tasks');setTaskTab(h)}
  else history.replaceState(null,'','#'+redirects[h]);
 }
 const active=location.hash.slice(1)||'ceo';
 document.querySelectorAll('main > section[data-view]').forEach(s=>{const yes=s.id===active;s.classList.toggle('is-current',yes);s.setAttribute('aria-hidden',String(!yes))});
 document.querySelectorAll('.tabs a[data-route]').forEach(a=>{const yes=a.dataset.route===active;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
window.addEventListener('hashchange',validRoute);window.addEventListener('pageshow',validRoute);validRoute();
const safeNumber=n=>Number.isFinite(Number(n))?Number(n):0;
const sum=(arr,kind)=>Array.isArray(arr)?arr.reduce((a,x)=>a+safeNumber(x[kind]),0):0;
const date=()=>{const x=new Date();return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
function render(){const s=window.LEITH_DATA?.get?.();if(!s)return;
 const d=date(), tasks=(s.tasks||[]).filter(x=>!x.done),goals=(s.goals||[]).filter(x=>safeNumber(x.target)>safeNumber(x.current)),prayers=Object.values(s.prayers?.[d]||{}).filter(Boolean).length;
 const habitChecks=s.habitChecks?.[d]||{};
 const auto=h=>h==='الصلاة'?prayers===5:h==='جيم'?Boolean(s.finished?.[d]):h==='النوم'?s.sleep?.[d]!=null:h==='قرآن'?Boolean(s.faith?.[d]?.['قرآن']):h==='أذكار الصباح'?Boolean(s.faith?.[d]?.['أذكار الصباح']):h==='أذكار المساء'?Boolean(s.faith?.[d]?.['أذكار المساء']):h==='مذاكرة'?Boolean((s.study||[]).some(x=>x.date===d)):h==='تحويش يومي'?Boolean((s.finance||[]).some(x=>x.date===d&&x.type==='saving')):undefined;
 const habits=(s.habits||[]).filter(h=>auto(h)??Boolean(habitChecks[h])).length;
 const fin=s.finance||[];const balance=sum(fin.filter(x=>x.type==='income'),'amount')-sum(fin.filter(x=>x.type==='expense'),'amount')-sum(fin.filter(x=>x.type==='saving'),'amount');
 const minutes=sum((s.time||[]).filter(x=>x.date===d),'minutes');
 const values={v8Tasks:String(tasks.length),v8Prayers:`${prayers} / 5`,v8Habits:`${habits} / ${(s.habits||[]).length}`,v8Goals:String(goals.length),v8Balance:`${balance.toLocaleString('en-US',{maximumFractionDigits:2})} EGP`,v8Time:`${minutes.toLocaleString('en-US')} min`};
 for(const [k,v] of Object.entries(values)){const node=$(k);if(node)node.textContent=v}
 const welcome=$('v8Welcome');if(welcome)welcome.textContent=tasks.length?`عندك ${tasks.length} مهمة مفتوحة. افتح مركز المهام وحدد أولوياتك.`:'مفيش مهام مفتوحة مسجلة حاليًا.';
}
window.addEventListener('leith:save',render);window.addEventListener('storage',render);window.addEventListener('pageshow',render);
// old V4 script loaded before us; its save updates trigger LEITH_DATA as usual.
render();
// Keep calculations updated even for old app saving flows that do not dispatch events.
const orig=$('tasks');if(orig)orig.addEventListener('change',()=>setTimeout(render,50));
})();
