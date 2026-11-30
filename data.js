/* LEITH CORPORATION — versioned local repository. No cloud credentials. */
(() => {
 'use strict';
 const KEY='leith_corporation_v3', BACKUP='leith_corporation_v3_previous';
 const TODAY=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 const fresh=()=>({schema:3,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),settings:{name:'',monthlyBudget:0,weightGoal:0,privateMode:true},tasks:[],events:[],time:[],transactions:[],goals:[],steps:[],weights:[],meals:[],workouts:[],sleep:[],habits:[],habitLogs:[],prayers:[],quran:[],adhkar:[],learning:[],skills:[],reviews:[],memories:[],timeline:[],vision:[],notes:[],chat:[]});
 const COLLECTIONS=Object.keys(fresh()).filter(x=>Array.isArray(fresh()[x]));
 let cache=null, problem='';
 const parse=(raw)=>{try{return raw?JSON.parse(raw):null}catch{return null}};
 const valid=(data)=>data&&typeof data==='object'&&!Array.isArray(data)&&data.schema===3&&COLLECTIONS.every(k=>Array.isArray(data[k]));
 function init(){
   try{
     const raw=localStorage.getItem(KEY);
     if(raw){const parsed=parse(raw);if(!valid(parsed)){problem='البيانات المحفوظة لا تطابق شكل النسخة الحالية؛ تم إيقاف الكتابة لحمايتها. استخدم الاستيراد بعد الاحتفاظ بنسخة.';cache=fresh();return cache}cache=parsed;return cache}
     cache=fresh();return cache;
   }catch(e){problem='تعذر الوصول للتخزين المحلي. البيانات في هذه الجلسة مؤقتة.';cache=fresh();return cache}
 }
 const clone=data=>JSON.parse(JSON.stringify(data));
 function commit(mutator){
   if(problem && problem.includes('إيقاف الكتابة'))throw Error(problem);
   const next=clone(cache||init());mutator(next);next.updatedAt=new Date().toISOString();
   if(!valid(next))throw Error('بيانات غير صالحة؛ لم يتم الحفظ.');
   try{
     const old=localStorage.getItem(KEY);
     if(old&&valid(parse(old)))localStorage.setItem(BACKUP,old);
     localStorage.setItem(KEY,JSON.stringify(next));cache=next;problem='';return next;
   }catch(e){throw Error('تعذر حفظ التعديل على الجهاز. تحقق من مساحة التخزين أو إذن المتصفح، وصدّر نسخة احتياطية.')}
 }
 const id=()=>globalThis.crypto?.randomUUID?.()||`${Date.now().toString(36)}${Math.random().toString(36).slice(2,9)}`;
 const get=()=>cache||init();
 const list=(collection)=>{if(!COLLECTIONS.includes(collection))throw Error('قسم غير معروف');return get()[collection]};
 const add=(collection,values)=>commit(s=>{s[collection].unshift({id:id(),createdAt:new Date().toISOString(),...values})});
 const update=(collection,recordId,values)=>commit(s=>{const item=s[collection].find(x=>x.id===recordId);if(!item)throw Error('العنصر غير موجود');Object.assign(item,values,{updatedAt:new Date().toISOString()})});
 const remove=(collection,recordId)=>commit(s=>{s[collection]=s[collection].filter(x=>x.id!==recordId);if(collection==='goals')s.steps=s.steps.filter(x=>x.goalId!==recordId)});
 const settings=(values)=>commit(s=>{s.settings={...s.settings,...values}});
 function restore(text){const parsed=parse(text);if(!valid(parsed))throw Error('الملف مش نسخة LEITH V3 صالحة. بياناتك الحالية لم تتغير.');if(JSON.stringify(parsed).length>4_000_000)throw Error('حجم النسخة أكبر من المسموح (4 MB).');const old=localStorage.getItem(KEY);try{if(old)localStorage.setItem(BACKUP,old);localStorage.setItem(KEY,JSON.stringify(parsed));cache=parsed;problem=''}catch(e){throw Error('تعذر استيراد الملف. بياناتك الحالية لم يتم حذفها.')}}
 function undo(){const x=parse(localStorage.getItem(BACKUP));if(!valid(x))throw Error('لا توجد نسخة سابقة صالحة');const old=localStorage.getItem(KEY);localStorage.setItem(KEY,JSON.stringify(x));if(old)localStorage.setItem(BACKUP,old);cache=x;problem=''}
 function migratePreview(){
  // Explicitly requested migration only; never overwrite previous LEITH data.
  const previous=parse(localStorage.getItem('leith_corporation_v1'));
  if(!previous||!Array.isArray(previous.time))throw Error('مش لاقي بيانات قديمة متوافقة على نفس المتصفح.');
  const next=clone(get());const mk=(x)=>({id:id(),createdAt:new Date().toISOString(),...x});
  const date=(x)=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)?x:TODAY();
  (previous.time||[]).forEach(x=>next.time.push(mk({date:date(x.date),title:String(x.task||x.name||x.category||'نشاط قديم'),minutes:Number(x.minutes)||0})));
  (previous.finance||[]).forEach(x=>next.transactions.push(mk({date:date(x.date),title:String(x.note||x.description||x.category||'حركة قديمة'),type:x.type==='income'?'income':x.type==='saving'?'saving':'expense',amount:Math.abs(Number(x.amount)||0),category:String(x.category||'عام')})));
  (previous.body||[]).forEach(x=>next.weights.push(mk({date:date(x.date),weight:Number(x.bodyWeight)||0,waist:Number(x.waist)||0,note:'مستورد من النسخة القديمة'})));
  (previous.foods||[]).forEach(x=>next.meals.push(mk({date:date(x.date),title:String(x.name||x.meal||'وجبة قديمة'),calories:Number(x.calories)||0,protein:Number(x.protein)||0})));
  (previous.study||[]).forEach(x=>next.learning.push(mk({date:date(x.date),title:String(x.track||x.topic||'دراسة قديمة'),minutes:Number(x.minutes)||0,status:'progress'})));
  (previous.habits||[]).forEach(name=>{if(!next.habits.some(h=>h.name===name))next.habits.push(mk({name:String(name)}))});
  Object.entries(previous.prayers||{}).forEach(([d,prayers])=>Object.entries(prayers||{}).forEach(([name,done])=>{if(done)next.prayers.push(mk({date:date(d),name,done:true}))}));
  if(!valid(next))throw Error('فشل تحويل البيانات القديمة');return {draft:next,counts:{time:previous.time?.length||0,finance:previous.finance?.length||0,body:previous.body?.length||0}};
 }
 function confirmMigration(draft){if(!valid(draft))throw Error('الملف المحوّل غير صالح');commit(s=>Object.assign(s,draft))}
 window.LeithDB={KEY,BACKUP,TODAY,COLLECTIONS,get,list,add,update,remove,settings,commit,restore,undo,migratePreview,confirmMigration,export:()=>JSON.stringify(get(),null,2),problem:()=>problem,makeId:id};
 init();
})();
