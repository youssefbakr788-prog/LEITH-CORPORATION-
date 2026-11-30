/* Optional Supabase cloud sync. Local-first; auth+RLS; conflict-safe revision saves. */
(()=>{'use strict';
const cfg=window.LEITH_SUPABASE_CONFIG||{},app=window.LEITH_APP,$=id=>document.getElementById(id);
let db=null,user=null,revision=null,remoteTime=null,pending=false,busy=false,saveTimer=0,started=false;
const status=(text,ok=false)=>{for(const id of ['syncStatus','cloudStatus']){const n=$(id);if(n){n.textContent=text;n.className='cloud-state '+(ok?'status-ok':'status-warn')}}};
const info=text=>{if($('syncExplanation'))$('syncExplanation').textContent=text};
const toast=t=>app.notify(t);
window.LEITH_CLOUD={get connected(){return !!user},get ready(){return !!db},sync:()=>syncNow(true)};
async function fetchDocument(){const {data,error}=await db.from('leith_state').select('payload,revision,updated_at').eq('user_id',user.id).maybeSingle();if(error)throw error;return data}
function setRemote(r){revision=r.revision;remoteTime=r.updated_at;}
async function attach(){if(!user)return;try{status('CHECKING CLOUD…');const r=await fetchDocument();if(!r){const {data,error}=await db.from('leith_state').insert({user_id:user.id,payload:app.getState()}).select('payload,revision,updated_at').single();if(error)throw error;setRemote(data);pending=false;status('CLOUD · SYNCED',true);toast('Created private cloud document');return}
setRemote(r);const local=app.getState();if(JSON.stringify(local)!==JSON.stringify(r.payload)){if(confirm('Cloud account already contains LEITH data. Load it onto this device? Cancel to preserve this device’s local data and export a backup before resolving.')){app.setState(r.payload);pending=false;status('CLOUD · SYNCED',true)}else {pending=true;status('SYNC PAUSED · DIFFERENT DATA');info('Local/cloud data differ. Export a backup, then LOAD CLOUD TO THIS DEVICE, or sync manually with caution.')}}else{pending=false;status('CLOUD · SYNCED',true)}
}catch(e){status('CLOUD · ERROR');info('Sync error: '+(e.message||String(e)));toast('Cloud connection failed')}}
async function saveCloud(){if(!db||!user||revision===null||busy||!pending)return;busy=true;try{
 const latest=await fetchDocument();if(!latest||latest.revision!==revision){status('CONFLICT · RESOLVE');info('Another device changed this account. Local edits are safe on this device. Export a local backup, then load cloud data manually.');return}
 const snapshot=app.getState();const {data,error}=await db.rpc('leith_save',{expected_revision:revision,new_payload:snapshot});if(error)throw error;const row=Array.isArray(data)?data[0]:data;if(!row||!row.new_revision)throw Error('Save not confirmed');revision=Number(row.new_revision);remoteTime=row.saved_at;
 // If user edited during network request, keep pending true and re-save.
 pending=JSON.stringify(snapshot)!==JSON.stringify(app.getState());status(pending?'CLOUD · QUEUED':'CLOUD · SYNCED',!pending);if(pending)schedule();
}catch(e){status('SAVE FAILED · LOCAL SAFE');info('Your latest edits are still saved on this device. '+(e.message||String(e)))}finally{busy=false}}
function schedule(){clearTimeout(saveTimer);saveTimer=setTimeout(saveCloud,1200)}
async function syncNow(manual=false){if(!db||!user){status('LOCAL ONLY');if(manual)toast('Configure Supabase and sign in first');return}if(busy)return;try{
 const r=await fetchDocument();if(r&&revision!==null&&r.revision!==revision){status('REMOTE CHANGES FOUND');info('Another device has updated the cloud. Your local data has not been overwritten. Export a backup and load cloud data to reconcile.');if(manual)toast('Cloud changed on another device; please resolve.');return}
 if(pending){await saveCloud();return}if(r&&JSON.stringify(r.payload)!==JSON.stringify(app.getState())){app.setState(r.payload);setRemote(r);status('CLOUD · UPDATED',true)}else{status('CLOUD · SYNCED',true)}
}catch(e){status('SYNC ERROR');info(e.message||String(e))}}
async function loadCloud(){if(!user||!db){toast('Sign in first');return}try{const r=await fetchDocument();if(!r){toast('No cloud backup exists yet');return}if(!confirm('Replace this device’s local data with cloud data? Export a backup before proceeding.'))return;app.setState(r.payload);setRemote(r);pending=false;status('CLOUD · LOADED',true);toast('Cloud data loaded') }catch(e){toast('Failed: '+e.message)}}
async function signIn(e){e?.preventDefault();if(!db){toast('Configure config.js first');return}const email=$('authEmail').value.trim(),password=$('authPassword').value;if(!email||password.length<8){toast('Enter email and password (8+ characters)');return}status('SIGNING IN…');const {error}=await db.auth.signInWithPassword({email,password});if(error){status('LOGIN FAILED');toast(error.message)}else{$('authPassword').value='';toast('Signed in')}}
async function signUp(){if(!db){toast('Configure Supabase first');return}const email=$('authEmail').value.trim(),password=$('authPassword').value;if(!email||password.length<8){toast('Enter email and password (8+ characters)');return}const {data,error}=await db.auth.signUp({email,password});if(error)toast(error.message);else toast(data.session?'Account ready':'Check email for the confirmation link')}
async function signOut(){if(!db)return;await db.auth.signOut();user=null;revision=null;pending=false;status('LOCAL ONLY');info('Signed out. Local data remains on this device.')} 
async function init(){if(started)return;started=true;$('authForm').onsubmit=signIn;$('signUp').onclick=signUp;$('signOut').onclick=signOut;$('syncNow').onclick=()=>syncNow(true);$('cloudDownload').onclick=loadCloud;
 if(!cfg.url||!cfg.publishableKey){status('LOCAL ONLY');info('To sync phone + PC: run supabase-schema.sql in Supabase, then paste Project URL and publishable key in config.js and deploy over HTTPS.');return}
 try{const mod=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');db=mod.createClient(cfg.url,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true}});window.addEventListener('leith:changed',()=>{if(!user)return;pending=true;status('CLOUD · PENDING');schedule()});
 db.auth.onAuthStateChange((event,session)=>{const id=session?.user?.id||null;if(id&&id!==user?.id){user=session.user;revision=null;setTimeout(attach,0)}else if(!id&&user){user=null;revision=null;pending=false;status('LOCAL ONLY')}});
 const {data,error}=await db.auth.getSession();if(error)throw error;if(data.session?.user){if(!user){user=data.session.user;await attach()}}else status('SIGN IN TO SYNC');
 window.addEventListener('online',()=>syncNow());document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()});
 }catch(e){status('CLOUD OFFLINE');info('Cannot load Supabase SDK or connect: '+(e.message||String(e)))}
}
if(app)init();else window.addEventListener('leith:ready',init,{once:true});
})();
