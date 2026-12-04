/* Our Little Universe — customizable settings live in content.js */
const C = window.LOLA_CONTENT || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const storageKey = 'lola-universe-v1';
let state = {}; try { state=JSON.parse(localStorage.getItem(storageKey))||{} } catch {state={}}
const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}};
const ids=['intro','secret','reveal','hub','cake','rose','hearts','letters','gifts','final','bouquet','butterflies','twelve','newspaper','storybook','clock','mirror','crystal','musicbox','balloons','moon','qrroom'];
let current='intro',toastTimer=null;
const toast=msg=>{const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)};
function show(id){if(!ids.includes(id))id='intro';if(current==='hearts' && id!=='hearts')stopHeartGame();current=id;$$('.screen').forEach(el=>el.classList.toggle('active',el.id===id));window.scrollTo({top:0,behavior:'instant'});if(id==='reveal')playReveal();if(id==='gifts')drawGifts();if(id==='rose')renderRose();if(id==='hub')updateCountdown();state.last=id;persist()}
$$('[data-back]').forEach(btn=>btn.addEventListener('click',()=>show('hub')));
$$('[data-open]').forEach(btn=>btn.addEventListener('click',()=>show(btn.dataset.open)));
$('#begin').addEventListener('click',()=>{musicStart();show('secret')});$('#brand').addEventListener('click',e=>{e.preventDefault();show('hub')});
$('#reset').addEventListener('click',()=>{if(confirm('تحبي تبدئي تجربة المفاجأة من الأول؟')){state.last='intro';persist();show('intro')}});

// Audio: gentle original WebAudio chimes; no copyrighted song or external audio required.
let audioCtx=null, musicOn=false, musicTimer=null;
function chime(f=440,d=.55,volume=.025){if(!musicOn)return;try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const osc=audioCtx.createOscillator(),g=audioCtx.createGain(),now=audioCtx.currentTime;osc.type='sine';osc.frequency.setValueAtTime(f,now);g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(Math.max(.001,volume),now+.03);g.gain.exponentialRampToValueAtTime(.001,now+d);osc.connect(g).connect(audioCtx.destination);osc.start(now);osc.stop(now+d+.03)}catch{}}
const notes=[392,493.88,587.33,493.88,440,523.25,659.25,523.25];let noteIndex=0;
function musicStart(){if(musicOn)return;musicOn=true;$('#music-label').textContent='ON';chime(523,.6);musicTimer=setInterval(()=>chime(notes[noteIndex++%notes.length],.8,.016),900)}
$('#music').addEventListener('click',()=>{if(musicOn){musicOn=false;clearInterval(musicTimer);$('#music-label').textContent='OFF'}else musicStart()});

// A playful secret phrase, not secure authentication (this is a static website).
$('#lovePasswordForm').addEventListener('submit', e=>{ e.preventDefault(); const answer=$('#lovePassword').value.trim().replace(/\s+/g,''); if(answer===(C.secretPhrase||'بحبك').replace(/\s+/g,'')){ $('#passHint').textContent='إنتي فتحتي أول باب لقلبي 💗';setTimeout(()=>show('reveal'),500); } else { $('#passHint').textContent='فكري في الكلمة اللي بحب أقولها ليكي ❤️';$('#lovePassword').classList.remove('shake');void $('#lovePassword').offsetWidth;$('#lovePassword').classList.add('shake'); }});
let revealTimers=[];
function playReveal(){revealTimers.forEach(clearTimeout);$('#revealMessage').hidden=true;$('#revealCount').hidden=false;let v=3;$('#revealCount').textContent=v;const go=()=>{if(current!=='reveal')return;v--;if(v>0){$('#revealCount').textContent=v;chime(370+v*95,.32);revealTimers.push(setTimeout(go,900))}else{$('#revealCount').hidden=true;$('#revealMessage').hidden=false;celebrate(95);chime(783,.8)}};revealTimers.push(setTimeout(go,1000))}
$('#revealNext').addEventListener('click',()=>show('hub'));

// Birthday is Jan 1 in Cairo. Show next occurrence, without age assumptions.
function updateCountdown(){const now=new Date();const cairo=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now);let parts={};cairo.forEach(p=>parts[p.type]=p.value);let yr=+parts.year;let month=+parts.month,day=+parts.day;const todayBirthday=(month===1 && day===1);if(todayBirthday){$('#birthdayChip').textContent='🎉 IT IS YOUR SPECIAL DAY · HAPPY BIRTHDAY LOLA';return}const nextYear=(month===1&&day===1)?yr:yr+(month>1||day>1?1:0);const target=new Date(`${nextYear}-01-01T00:00:00+02:00`);let delta=Math.max(0,target-now),days=Math.floor(delta/86400000),hours=Math.floor((delta%86400000)/3600000);$('#birthdayChip').textContent=`✦ 01.01.${nextYear} · ${days} days ${hours} hours until your birthday`}
setInterval(()=>{if(current==='hub')updateCountdown()},60000);

const candles=$$('#candles .candle');let blown=false;
function candleCheck(){if(!candles.every(c=>c.classList.contains('off')))return;blown=true;$('#wishBox').hidden=false;celebrate(40)}
candles.forEach(c=>c.addEventListener('click',()=>{c.classList.add('off');chime(620,.3);candleCheck()}));
$('#blowAll').addEventListener('click',()=>{candles.forEach((c,i)=>setTimeout(()=>{c.classList.add('off');chime(650+i*35,.3);candleCheck()},i*160))});
$('#cutCake').addEventListener('click',()=>{$('#cakeDone').hidden=false;$('#cutCake').hidden=true;celebrate(110);state.cake=true;persist();toast('يا رب كل أمنياتك تتحقق ❤️')});

// Enchanted Rose: seven petal reveals, pointer-friendly on touch devices.
const roseLines=C.roseMessages||[
'أول بتلة... وجودك بيخلّي أي يوم أحلى. 💗',
'تاني بتلة... ضحكتك عندي أجمل من ألف نجمة. ✨',
'تالت بتلة... بحب تفاصيلك الصغيرة اللي محدش بياخد باله منها. 🌷',
'رابع بتلة... مهما الدنيا اتلخبطت، إنتي دايمًا راحتي. 🌙',
'خامس بتلة... أتمنالك سنة تليق بقلبك الحلو. 💫',
'سادس بتلة... حكايتنا لسه فيها مفاجآت كتير حلوة. 💌',
'آخر بتلة... كل سنة وإنتي حبيبتي، يا أجمل لولا. ❤️'
];
let roseStep=0;
function renderRose(){const stage=$('#roseStage');stage.style.setProperty('--bloom',roseStep/7);stage.dataset.step=roseStep;$('#roseProgress').textContent='♥ '.repeat(roseStep)+'♡ '.repeat(7-roseStep);if(roseStep===0)$('#roseMessage').textContent='كل لمسة بتفتح حكاية صغيرة...'}
function addRoseSparkles(){const box=$('#roseSparkles');for(let i=0;i<13;i++){const p=document.createElement('i');p.style.setProperty('--x',(Math.random()*280-140)+'px');p.style.setProperty('--y',(Math.random()*260-150)+'px');p.style.left=(35+Math.random()*30)+'%';p.style.top=(26+Math.random()*35)+'%';box.append(p);setTimeout(()=>p.remove(),1250)}}
$('#roseTouch').addEventListener('click',()=>{if(roseStep>=7){toast('كل بتلات الورد مفتوحة ليكي ❤️');return}roseStep++;renderRose();$('#roseMessage').classList.remove('rose-text-in');void $('#roseMessage').offsetWidth;$('#roseMessage').classList.add('rose-text-in');$('#roseMessage').textContent=roseLines[roseStep-1]||'كل سنة وإنتي أحلى لولا';addRoseSparkles();chime(460+roseStep*45,.45,.02);if(roseStep===7){state.rose=true;persist();celebrate(55)}});
$('#roseReset').addEventListener('click',()=>{roseStep=0;renderRose()});

// Catch My Heart: 15 hearts within one minute, with milestones at 5 / 10 / 15.
let heartRunning=false,heartScore=0,heartSeconds=60,heartInterval=null,heartSpawner=null;
const heartMilestones=['كل 5 قلوب... بحبك أكتر من اللي تتخيليه. 💕','10 قلوب... إنتي أحلى حاجة حصلت في حياتي. 🌷','You caught my heart a long time ago. ❤️'];
function clearFallingHearts(){$$('#heartArena .falling-heart').forEach(h=>h.remove())}
function stopHeartGame(){heartRunning=false;clearInterval(heartInterval);clearInterval(heartSpawner);clearFallingHearts()}
function heartEnd(won){stopHeartGame();const overlay=$('#heartOverlay');overlay.hidden=false;overlay.innerHTML='';const icon=document.createElement('span');icon.textContent=won?'💖':'💞';const title=document.createElement('h3');title.textContent=won?'You caught my heart a long time ago. ❤️':'المحاولة دي خلصت، بس قلبي معاكي!';const desc=document.createElement('p');desc.textContent=won?'15 قلب ليكي، وكل دقة من قلبي بتقول بحبك.':'جمعتي '+heartScore+' قلب! جربي تاني وخدي كل القلوب.';const btn=document.createElement('button');btn.className='primary small';btn.textContent=won?'العبـي تاني ♡':'حاولي تاني ←';btn.addEventListener('click',startHeartGame);overlay.append(icon,title,desc,btn);if(won){state.hearts=true;persist();celebrate(90)}}
function spawnHeart(){if(!heartRunning||current!=='hearts')return;const arena=$('#heartArena'),rect=arena.getBoundingClientRect(),size=38+Math.random()*25,heart=document.createElement('button');heart.type='button';heart.className='falling-heart';heart.setAttribute('aria-label','امسكي القلب');heart.textContent=Math.random()>.5?'♥':'💗';heart.style.left=(8+Math.random()*Math.max(1,rect.width-size-16))+'px';heart.style.fontSize=size+'px';heart.style.animationDuration=(3.6+Math.random()*1.8)+'s';heart.addEventListener('click',()=>{if(!heartRunning||heart.dataset.caught)return;heart.dataset.caught='1';heart.classList.add('caught');heartScore=Math.min(15,heartScore+1);$('#heartScore').textContent=heartScore;chime(540+heartScore*21,.2,.016);if(heartScore%5===0){const i=heartScore/5-1;$('#heartMilestone').textContent=heartMilestones[i];$('#heartMilestone').classList.remove('milestone-pop');void $('#heartMilestone').offsetWidth;$('#heartMilestone').classList.add('milestone-pop')}setTimeout(()=>heart.remove(),300);if(heartScore===15)heartEnd(true)});heart.addEventListener('animationend',()=>heart.remove());arena.append(heart)}
function startHeartGame(){stopHeartGame();heartRunning=true;heartScore=0;heartSeconds=60;$('#heartScore').textContent='0';$('#heartTime').textContent='60';$('#heartMilestone').textContent='';$('#heartOverlay').hidden=true;spawnHeart();heartSpawner=setInterval(spawnHeart,650);heartInterval=setInterval(()=>{if(current!=='hearts'){stopHeartGame();return}heartSeconds--;$('#heartTime').textContent=heartSeconds;if(heartSeconds<=0)heartEnd(false)},1000)}
$('#heartStart').addEventListener('click',startHeartGame);$('#heartRestart').addEventListener('click',startHeartGame);

$('#envelope').addEventListener('click',()=>{const el=$('#envelope');el.classList.add('open');setTimeout(()=>{$('#letterPaper').hidden=false;$('#letterPaper').scrollIntoView({behavior:'smooth',block:'center'});state.letter=true;persist()},400)});

const gifts=C.gifts||[
{title:'A Little Promise',body:'أوعدك إني أفضل أسمعك وأحاول أخلي أيامك أحلى. 💗'},
{title:'A Memory',body:'أجمل لحظة مش لازم تكون كبيرة... المهم إننا كنا فيها سوا. 📸'},
{title:'For Your Smile',body:'دي هدية افتراضية: حضن كبير وضحكة من القلب. 🧸'},
{title:'Our Next Adventure',body:'مستني معاكِ ذكريات كتير لسه ما اتصورتش. 🗺️'},
{title:'The Final Gift',body:'أغلى هدية عندي هي وجودك. روحي للمفاجأة الأخيرة! ❤️'}];
function drawGifts(){const grid=$('#giftsGrid');grid.innerHTML='';gifts.forEach((g,i)=>{const b=document.createElement('button');b.className='gift'+(state['gift'+i]?' opened':'');b.innerHTML=`<span>${state['gift'+i]?'💝':'🎁'}</span><b>GIFT 0${i+1}</b>`;b.onclick=()=>{state['gift'+i]=true;persist();drawGifts();const detail=$('#giftDetail');detail.hidden=false;detail.innerHTML='';let h=document.createElement('h3'),p=document.createElement('p');h.textContent=g.title;p.textContent=g.body;detail.append(h,p);if(g.url){let a=document.createElement('a');a.href=g.url;a.target='_blank';a.rel='noopener';a.textContent='افتحي الهدية ↗';detail.append(a)}chime(659,.65);celebrate(20)};grid.append(b)})}

$('#finalCelebrate').addEventListener('click',()=>{celebrate(180);chime(783,.7);setTimeout(()=>chime(1046,.7),300)});$('#goHub').addEventListener('click',()=>show('hub'));
$('#saveCard').addEventListener('click',()=>{const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext('2d'),g=ctx.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#120c2c');g.addColorStop(.55,'#3a174c');g.addColorStop(1,'#100a24');ctx.fillStyle=g;ctx.fillRect(0,0,1080,1350);for(let i=0;i<180;i++){const x=Math.random()*1080,y=Math.random()*1350;ctx.fillStyle='rgba(255,220,245,'+(Math.random()*.65)+')';ctx.beginPath();ctx.arc(x,y,Math.random()*2.8,0,7);ctx.fill()}ctx.textAlign='center';ctx.fillStyle='#ffd6ee';ctx.font='40px Georgia';ctx.fillText('OUR LITTLE UNIVERSE',540,210);ctx.font='215px Georgia';ctx.fillText('♡',540,620);ctx.font='italic 120px Georgia';ctx.fillText('Forever Us',540,825);ctx.font='51px Georgia';ctx.fillText('Happy Birthday, Lola',540,960);ctx.font='30px Georgia';ctx.fillText('01.01  ·  Made with love',540,1090);const a=document.createElement('a');a.download='For-Lola-Birthday-Card.png';a.href=canvas.toDataURL('image/png');a.click();toast('بطاقتك جاهزة 💌')});

// Confetti is DOM based to work reliably on mobile.
function celebrate(count=65){const wrap=$('#confetti');for(let i=0;i<count;i++){let e=document.createElement('i');e.className='confetti';e.style.left=Math.random()*100+'%';e.style.background=['#ff8aca','#ffe6a5','#be8dff','#fff','#fc589f'][Math.floor(Math.random()*5)];e.style.animationDuration=(3+Math.random()*3)+'s';e.style.animationDelay=Math.random()*.8+'s';e.style.borderRadius=Math.random()>.5?'50%':'2px';wrap.append(e);setTimeout(()=>e.remove(),7100)}}

// Star field; reduced motion and paused page honored.
const sky=$('#sky'),ctx=sky.getContext('2d');let stars=[],w=0,h=0,raf;
function resize(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;sky.width=w*d;sky.height=h*d;ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(170,Math.floor(w*h/5200))},()=>({x:Math.random()*w,y:Math.random()*h,r:.4+Math.random()*1.55,t:Math.random()*6.3,v:.004+Math.random()*.012}))}
function paint(){ctx.clearRect(0,0,w,h);for(const s of stars){if(!document.hidden)s.t+=s.v;const alpha=.16+.62*(.5+.5*Math.sin(s.t));ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,207,249,${alpha})`;ctx.fill()}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(paint)}
addEventListener('resize',resize);resize();paint();
// The user must explicitly activate audio. Resume previous page only on same device.
show(state.last&&ids.includes(state.last)?state.last:'intro');
