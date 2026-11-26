/* V4 executive layer: strictly read-only dashboard indicators from existing logs. */
(()=>{'use strict';
const $=id=>document.getElementById(id), api=window.LEITH_DATA;
if(!api||!$('v4Tasks'))return;
const money=n=>Number(n||0).toLocaleString('ar-EG',{maximumFractionDigits:1});
const d=()=>{const x=new Date();return [x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-')};
function render(){
 const s=api.get(),today=d(),open=(s.tasks||[]).filter(t=>!t.done);
 $('v4Tasks').textContent=money(open.length);
 const gs=(s.goals||[]).filter(g=>Number(g.target)>0).map(g=>({...g,rem:Math.max(0,Number(g.target)-Number(g.current||0)),pct:Math.min(100,Math.max(0,Number(g.current||0)/Number(g.target)*100))}));
 const next=gs.filter(g=>g.rem>0).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'))[0]||gs[0];
 $('v4Goal').textContent=next?Math.round(next.pct)+'%':'—';
 $('v4GoalMeta').textContent=next?next.title+' · فاضل '+money(next.rem)+' '+(next.unit||''):'مافيش أهداف رقمية مسجلة';
 const time=(s.time||[]).filter(x=>x.date===today).reduce((n,x)=>n+Number(x.minutes||0),0);
 $('v4Time').textContent=money(time);
 const prayers=['الفجر','الظهر','العصر','المغرب','العشاء'];const done=prayers.filter(x=>s.prayers?.[today]?.[x]).length;
 $('v4Prayers').textContent=done+' / 5';
 const due=open.filter(t=>t.date&&t.date<=today).sort((a,b)=>a.date.localeCompare(b.date));
 $('v4Focus').textContent=due.length?'أول مهمة مستحقة أو متأخرة: '+due[0].title:open.length?'اختار واحدة من '+open.length+' مهام مفتوحة.':'سجّل هدفًا أو مهمة عشان ليث يقترح خطوة تالية.';
 const month=today.slice(0,7),studied=(s.study||[]).filter(t=>String(t.date||'').startsWith(month)).reduce((n,x)=>n+Number(x.minutes||0),0);
 const completed=Object.entries(s.finished||{}).filter(([date,yes])=>date.startsWith(month)&&yes).length;
 $('v4Pulse').textContent=money(studied/60)+' ساعة مذاكرة مسجلة · '+money(completed)+' تمرين مكتمل خلال الشهر.';
 const name=s.profile?.displayName?.trim();$('v4Welcome').textContent=name?'أهلًا '+name+'، دي لوحة المتابعة المبنية على بياناتك الحقيقية.':'سجل بياناتك واسمك في ملفك الشخصي علشان رسالة ليث تكون ليك.';
}
$('v4BriefButton').addEventListener('click',()=>{const b=$('leithCoreButton');if(b?.getAttribute('aria-expanded')!=='true')b?.click();setTimeout(()=>{const p=document.querySelector('[data-leith-prompt="راجع يومي"]');p?.click()},120)});
window.addEventListener('leith:save',render);window.addEventListener('pageshow',render);render();
})();
