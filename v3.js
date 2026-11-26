/* LEITH V3: private profile + optional onboard info without exposing it in public repository */
(()=>{
'use strict';
const KEY='leith_private_founder_profile_v3';
const safeId=id=>document.getElementById(id);
const dialog=safeId('v3ProfileDialog'),form=safeId('v3ProfileForm'),summary=safeId('v3OwnerSummary');
if(!dialog||!form||!summary)return;
const sanitize=o=>({displayName:String(o?.displayName||'').slice(0,45),field:String(o?.field||'').slice(0,90),mission:String(o?.mission||'').slice(0,280),focus:String(o?.focus||'').slice(0,210)});
let profile=sanitize(window.LEITH_DATA?.get()?.profile||{});
function paint(){const vals=[profile.displayName?`أهلاً ${profile.displayName}`:null,profile.field||null,profile.focus?`أولويتي: ${profile.focus}`:null].filter(Boolean);summary.textContent=vals.length?vals.join(' • '):'عرّف ليث بنفسك مرة واحدة، وغيّر معلوماتك في أي وقت.'}
function open(){Object.keys(sanitize({})).forEach(k=>{if(form.elements[k])form.elements[k].value=profile[k]||''});if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}
function close(){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open')}
safeId('v3EditProfile')?.addEventListener('click',open);
safeId('v3CloseProfile')?.addEventListener('click',close);
form.addEventListener('submit',e=>{e.preventDefault();const obj={};Object.keys(sanitize({})).forEach(k=>obj[k]=form.elements[k]?.value||'');profile=sanitize(obj);if(window.LEITH_DATA?.updateProfile(profile)){paint();close()}else alert('تعذر الحفظ. احتفظ بنسخة احتياطية وحاول مرة أخرى.')});
safeId('v3EraseProfile')?.addEventListener('click',()=>{if(!confirm('مسح معلومات البطاقة الشخصية من هذا المتصفح؟'))return;if(window.LEITH_DATA?.updateProfile(sanitize({}))){profile=sanitize({});paint();close()}else alert('تعذر المسح')});
paint();
// Profile data is not silently sent to online AI or added to public source.
})();
