// LEITH Cloud Sync — Opt-in, explicit conflict resolution and RLS.
const $ = id => document.getElementById(id);
const form = $('cloudLoginForm'), status = $('cloudState'), config=globalThis.LEITH_CLOUD_CONFIG||{};
const dataApi=globalThis.LEITH_DATA;
let client=null, user=null, rev=null, connected=false, blocked=true, busy=false, pending=false, timer=null;
let syncedText='';
function tell(text,kind=''){status.textContent=text;status.className='cloud-status '+kind;}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const lastKey=()=>user?'leith_cloud_last_synced_'+user.id:null;
function noteSynced(){if(user)try{localStorage.setItem(lastKey(),JSON.stringify(current()))}catch{}}
async function safeReceive(r){if(!dataApi.compatible(r.payload))throw new Error('نسخة سحابية غير متوافقة');backupLocal();rev=r.revision;connected=true;blocked=false;pending=false;syncedText=JSON.stringify(r.payload);noteSyncedRemote(r.payload);dataApi.replace(r.payload)}
function noteSyncedRemote(payload){if(user)try{localStorage.setItem(lastKey(),JSON.stringify(payload))}catch{}}
const current=()=>dataApi.get();
function backupLocal(){const str=JSON.stringify(current(),null,2);const file=new Blob([str],{type:'application/json'});const a=document.createElement('a');const u=URL.createObjectURL(file);a.href=u;a.download=`LEITH-before-cloud-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
async function remote(){let {data,error}=await client.from('leith_state').select('payload, revision').eq('user_id',user.id).maybeSingle();if(error)throw error;return data}
function showUser(){ $('cloudUser').textContent=user?'👤 متصل بحساب '+user.email:'غير مسجل دخول';}
async function check(){
 if(!user)return;
 try{
  const r=await remote();
  if(!r){rev=0;connected=false;blocked=true;tell('السحابة فاضية. اضغط «رفع بيانات الجهاز» لإنشاء أول نسخة خاصة بحسابك.');return;}
  rev=r.revision;
  if(eq(current(),r.payload)){connected=true;blocked=false;pending=false;syncedText=JSON.stringify(current());noteSynced();tell('✓ بيانات الجهاز والسحابة متطابقة. المزامنة التلقائية مفعّلة','ok');return;}
  const last=localStorage.getItem(lastKey());
  if(last && last===JSON.stringify(current())){tell('↻ بيانات جديدة من جهازك التاني. جاري تحديث النسخة المحلية بأمان…');await safeReceive(r);return;}
  // No automatic replace: user must choose the correct side before autosync.
  connected=false;blocked=true;tell('⚠️ بيانات الجهاز مختلفة عن السحابة. اختار «تنزيل» أو «رفع» يدويًا بعد نسخة احتياطية. لن نستبدل أي نسخة تلقائيًا.','error');
 }catch(e){connected=false;blocked=true;tell('⚠️ تعذر التحقق من السحابة: '+e.message,'error')}
}
async function push(){
 if(!user){tell('سجل دخولك الأول');return}if(busy)return;
 if(!confirm('هترفع بيانات الجهاز الحالية لحسابك. لو فيه بيانات سحابية مختلفة، ممكن تستبدلها. هل أنت متأكد إن دي النسخة الصحيحة؟'))return;
 backupLocal();busy=true;
 try{
  let r=await remote();
  if(!r){let out=await client.from('leith_state').insert({user_id:user.id,payload:current()});if(out.error)throw out.error;rev=1;}
  else { // explicit overwrite, still optimistic to protect concurrent edits
   const out=await client.rpc('leith_save_if_revision',{p_expected:r.revision,p_payload:current()});
   if(out.error)throw out.error;if(out.data==null)throw new Error('جهاز تاني حفظ أثناء عملية الرفع. أعد الفحص.');rev=out.data;
  }
  syncedText=JSON.stringify(current());connected=true;blocked=false;pending=false;noteSynced();tell('✓ النسخة السحابية اتحدثت، والحفظ التلقائي شغّال','ok');
 }catch(e){connected=false;blocked=true;tell('⚠️ الرفع فشل: '+e.message,'error')}finally{busy=false}
}
async function pull(){
 if(!user){tell('سجل دخولك الأول');return}if(busy)return;
 if(!confirm('هتنزل بيانات السحابة وتستبدل عرض بيانات الجهاز. هيتعمل تصدير احتياطي محلي الأول. متأكد؟'))return;
 busy=true;
 try{let r=await remote();if(!r||!dataApi.compatible(r.payload))throw new Error('مفيش نسخة سحابية متوافقة');await safeReceive(r)}catch(e){tell('⚠️ التنزيل فشل: '+e.message,'error')}finally{busy=false}
}
async function flush(){
 if(!user||!connected||blocked||busy||!pending)return;
 const payload=current();const serialized=JSON.stringify(payload);
 if(serialized===syncedText){pending=false;return}
 busy=true;tell('↻ جاري حفظ آخر التعديلات على السحابة…');
 try{
  const result=await client.rpc('leith_save_if_revision',{p_expected:rev,p_payload:payload});
  if(result.error)throw result.error;
  if(result.data===null){connected=false;blocked=true;tell('⚠️ جهاز تاني عدّل البيانات. المزامنة متوقفة لحماية التغييرات. راجع نسختك ثم اختار تنزيل أو رفع.','error');return}
  rev=result.data;syncedText=serialized;noteSyncedRemote(payload);pending=JSON.stringify(current())!==syncedText;tell(pending?'↻ فيه تعديلات جديدة قيد الحفظ':'✓ تم حفظ البيانات على السحابة','ok');
  if(pending)queue();
 }catch(e){pending=true;tell('⚠️ تعذر الرفع. البيانات لسه محفوظة محليًا وسيُعاد المحاولة: '+e.message,'error')}finally{busy=false}
}
function queue(){pending=true;clearTimeout(timer);timer=setTimeout(flush,1300)}
window.addEventListener('leith:save',()=>{if(connected&&!blocked)queue()});
window.addEventListener('online',()=>{if(connected&&!blocked&&pending)queue()});
// LEITH website access code is handled in access.js.
// Supabase login below is separate and used only for cross-device synchronization.
async function submitCredentials(email,password,mode='login'){
 if(!client){tell('تعذر الاتصال بـSupabase. راجع الإعدادات والإنترنت.','error');return false}
 if(!email||!password||password.length<8){tell('اكتب إيميل وباسورد حساب Supabase (8 أحرف على الأقل).','error');return false}
 const out=mode==='signup'?await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}}):await client.auth.signInWithPassword({email,password});
 if(out.error){tell('⚠️ '+out.error.message,'error');return false}
 if(mode==='signup'&&!out.data.session){tell('تم إنشاء الحساب. راجع البريد الإلكتروني للتأكيد.','ok');return true}
 if(out.data.session?.user){user=out.data.session.user;showUser();setTimeout(check,0);tell('✓ تم تسجيل الدخول إلى Supabase','ok');return true}
 tell('راجع تأكيد البريد الإلكتروني.');return false;
}
async function login(e){e.preventDefault();await submitCredentials($('cloudEmail').value.trim(),$('cloudPassword').value,'login');}
async function signupCloud(){await submitCredentials($('cloudEmail').value.trim(),$('cloudPassword').value,'signup');}
$('cloudSignupBtn')?.addEventListener('click',signupCloud);
form.addEventListener('submit',login);
$('cloudLogout').addEventListener('click',async()=>{if(!confirm('هتخرج من حسابك. بيانات هذا المتصفح هتفضل موجودة عليه، فمتستخدمش الجهاز المشترك. تحب تكمّل؟'))return;if(client)await client.auth.signOut();user=null;connected=false;blocked=true;showUser();tell('تم تسجيل الخروج. البيانات المحلية لم تُحذف.');});
$('cloudPull').addEventListener('click',pull);$('cloudPush').addEventListener('click',push);$('cloudRetry').addEventListener('click',check);
if(!config.url||!config.publishableKey){tell('⏺ أضف إعدادات Supabase في cloud-config.js لمزامنة الأجهزة؛ الموقع يعمل بكلمة المرور المحلية.');}
else {
 try{
  const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  client=createClient(config.url,config.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const session=await client.auth.getSession();
  user=session.data.session?.user||null;showUser();if(user){await check()}
  client.auth.onAuthStateChange((_event,session)=>{const newUser=session?.user||null;if(newUser?.id===user?.id)return;user=newUser;connected=false;blocked=true;showUser();if(user){setTimeout(check,0)}});
 }catch(e){tell('⚠️ تعذر تشغيل Supabase: '+e.message,'error');/* Cloud unavailable; local website still opens. */}
}
// Every 25s: if cloud has newer revision, never overwrite local work.
setInterval(async()=>{
 if(!client||!user||!connected||blocked||busy||pending)return;
 try{const r=await remote();if(!r){connected=false;blocked=true;tell('⚠️ نسخة السحابة مش موجودة. توقفت المزامنة.','error');return}
 if(r.revision!==rev){
   if(JSON.stringify(current())===syncedText){tell('↻ لقيت تغييرات من جهازك التاني. هحدّث النسخة المحلية بأمان…');await safeReceive(r);return;}
   connected=false;blocked=true;tell('⚠️ فيه تغييرات محلية وسحابية مختلفة. اختار أي نسخة تحتفظ بيها بعد نسخة احتياطية.','error')}

 }catch{ /* retry next interval */ }
},25000);
