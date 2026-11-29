// LEITH V5.2 - password-only convenience gate (NOT server-side security).
// GitHub Pages serves public source; do not store sensitive data based on this gate alone.
(() => {
  'use strict';
  const HASH = 'e7eb71133a5800d331f650cfbb9366705aed71ad02cac5c9729d109b251e869b';
  const SESSION_KEY='leith_access_session_v2';
  const gate=document.getElementById('leithAuthGate');
  const form=document.getElementById('leithGateForm');
  const input=document.getElementById('leithGatePassword');
  const notice=document.getElementById('leithGateNotice');
  if(!gate||!form||!input)return;
  const hex = bytes => Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  const digest = async value => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))));
  const unlock = () => {
    document.body.classList.add('leith-authenticated');
    gate.hidden=true;
    gate.setAttribute('aria-hidden','true');
    const failSafe=document.getElementById('leith-auth-failsafe');
    if(failSafe)failSafe.remove();
  };
  try{if(sessionStorage.getItem(SESSION_KEY)==='yes'){unlock();return;}}catch{}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const value=input.value;
    const button=form.querySelector('button[type="submit"]');
    if(button)button.disabled=true;
    try{
      if(await digest(value)===HASH){try{sessionStorage.setItem(SESSION_KEY,'yes')}catch{} input.value='';unlock();}
      else {notice.textContent='الباسورد مش صحيح. جرّب تاني.';notice.classList.remove('ok');input.select();}
    }catch{notice.textContent='المتصفح لا يدعم التحقق هنا. افتح الموقع عبر HTTPS على GitHub Pages.';}
    finally{if(button)button.disabled=false;}
  });
})();
