// LEITH V6 password-only convenience gate. This is NOT authentication/security for private data.
// PUBLIC GitHub Pages source makes this gate inspectable and bypassable.
(()=>{
  'use strict';
  const HASH='e7eb71133a5800d331f650cfbb9366705aed71ad02cac5c9729d109b251e869b';
  const SESSION_KEY='leith_access_session_v6';
  const gate=document.getElementById('leithAuthGate');
  const form=document.getElementById('leithGateForm');
  const input=document.getElementById('leithGatePassword');
  const notice=document.getElementById('leithGateNotice');
  if(!gate||!form||!input)return;
  const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  const digest=async value=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))));
  function unlock(){document.body.classList.add('leith-authenticated');gate.hidden=true;gate.setAttribute('aria-hidden','true');document.getElementById('leith-auth-failsafe')?.remove();}
  try{if(sessionStorage.getItem(SESSION_KEY)==='yes'){unlock();return}}catch{}
  form.addEventListener('submit',async e=>{
    e.preventDefault();const button=form.querySelector('[type="submit"]');if(button)button.disabled=true;
    try{if(await digest(input.value)===HASH){try{sessionStorage.setItem(SESSION_KEY,'yes')}catch{}input.value='';unlock()}
    else{notice.textContent='الباسورد مش صحيح. اكتب Leith بحرف L كبير.';notice.classList.remove('ok');input.select()}}
    catch{notice.textContent='تعذر التحقق. افتح الموقع عبر HTTPS.'}
    finally{if(button)button.disabled=false}
  });
})();
