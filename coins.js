/* לומדונים: המטבע של הלומדות. משותף לכל הדפים */
(function(){
const BASE=10;            /* ציון 100 = 10 לומדונים */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const get=(k,def)=>{try{const v=localStorage.getItem(k);return v==null?def:JSON.parse(v)}catch(e){return def}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
window.lomdotBalance=who=>+get('lomdot-coins-'+who,0)||0;
window.lomdotToday=who=>{const d=get('lomdot-day-'+who,{});return d.date===today()?d.n:0};
/* חישוב: מעל 70 מרוויחים (100 = הכול), מתחת ל-70 מפסידים. כל שיעור נוסף באותו יום מגדיל את הרווח */
/* יומן לימוד: כל שיעור שהסתיים נרשם, ונשלח לדוח כשיש רשת */
window.LOMDOT_REPORT_URL='https://script.google.com/macros/s/AKfycbxxhuIyBKBZneQFn8Y-E0lbe_MlEQq9LBH4ue6TpsB4BclwhuXCO2N98SY574IrjnVq/exec';
const flush=()=>{const url=window.LOMDOT_REPORT_URL;if(!url||!navigator.onLine)return;const box=get('lomdot-outbox',[]);if(!box.length)return;
  fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(box)}).then(()=>put('lomdot-outbox',[])).catch(()=>{})};
addEventListener('online',flush);setTimeout(flush,3000);
const logEv=ev=>{const log=get('lomdot-log',[]);log.push(ev);put('lomdot-log',log.slice(-500));const box=get('lomdot-outbox',[]);box.push(ev);put('lomdot-outbox',box.slice(-500));flush()};
/* התקנה בטאבלט ועבודה בלי רשת */
if('serviceWorker' in navigator){const base=(document.currentScript&&document.currentScript.src)||'';try{navigator.serviceWorker.register(new URL('sw.js',base).href,{scope:new URL('./',base).href})}catch(e){}}
if(!document.querySelector('link[rel=manifest]')){try{const base=document.currentScript.src;const l=document.createElement('link');l.rel='manifest';l.href=new URL('manifest.json',base).href;document.head.appendChild(l)}catch(e){}}
try{const base=document.currentScript.src;[['apple-touch-icon','icon192.png'],['icon','icon192.png']].forEach(([r,f])=>{if(!document.querySelector(`link[rel="${r}"]`)){const l=document.createElement('link');l.rel=r;l.href=new URL(f,base).href;document.head.appendChild(l)}})}catch(e){}
window.lomdotAward=function(who,score,info){
  score=Math.max(0,Math.min(100,Math.round(score)));
  const d=get('lomdot-day-'+who,{});const n=(d.date===today()?d.n:0)+1;put('lomdot-day-'+who,{date:today(),n});
  const mult=Math.min(2,1+0.25*(n-1));
  let gain=Math.round(BASE*(score-70)/30);
  if(gain>0)gain=Math.round(gain*mult);else gain=Math.max(-10,gain);
  const bal=lomdotBalance(who)+gain;put('lomdot-coins-'+who,bal);
  info=info||{};logEv({who,subj:info.subj||'',lesson:info.lesson||'',sec:Math.round(info.sec||0),score,gain,bal,at:new Date().toISOString(),dev:navigator.userAgent.slice(0,80)});
  return{score,gain,n,mult,bal};
};
const word=n=>Math.abs(n)===1?'לומדון':'לומדונים';
/* מסך סיום חגיגי */
window.lomdotCelebrate=function(o){
  const r=o.res,hero=o.who==='boy',up=r.gain>0;
  const old=document.getElementById('lomdot-cel');if(old)old.remove();
  const el=document.createElement('div');el.id='lomdot-cel';el.setAttribute('role','dialog');el.setAttribute('aria-label','סיום שיעור');
  const conf=up?Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*1.6).toFixed(2)}s;animation-duration:${(2.4+Math.random()*2).toFixed(2)}s;background:${['#ffc23d','#ff6b5b','#2c6fe0','#1fa560','#c77dff','#ff8fab'][i%6]};transform:rotate(${Math.random()*360}deg)"></i>`).join(''):'';
  const cape=hero?`<svg class="cape" viewBox="0 0 160 200" aria-hidden="true"><path d="M50 40 Q80 30 110 40 L150 190 Q80 175 10 190 Z" fill="#e63946"/><path d="M50 40 Q80 30 110 40 L118 70 Q80 60 42 70 Z" fill="#b5172a"/></svg>`:'';
  const title=hero?'סופר דויד!':(up?`כל הכבוד, ${o.name}!`:r.gain===0?`סיימת, ${o.name}!`:`סיימת, ${o.name}`);
  const sub=up?(r.score===100?'ציון מושלם! קיבלת את כל הלומדונים!':'עבודה יפה מאוד!'):r.gain===0?'כמעט! עוד קצת תרגול ומרוויחים לומדונים.':'הפעם ירדו לומדונים. נתרגל שוב ונצליח!';
  el.innerHTML=`<style>
#lomdot-cel{position:fixed;inset:0;z-index:99;display:grid;place-items:center;padding:16px;background:${hero?'radial-gradient(circle at 50% 40%,#3a86ff,#14213d)':up?'radial-gradient(circle at 50% 40%,#fff3b0,#ffb703)':'radial-gradient(circle at 50% 40%,#f1f4f9,#b8c4d6)'};overflow:hidden;font-family:Rubik,Arial,sans-serif;direction:rtl}
#lomdot-cel .conf i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;animation:lcfall linear infinite}
@keyframes lcfall{to{transform:translateY(110vh) rotate(720deg)}}
#lomdot-cel .box{position:relative;background:#fff;border-radius:32px;padding:22px 22px 18px;max-width:520px;width:100%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.3);animation:lcpop .5s cubic-bezier(.2,1.6,.4,1)}
@keyframes lcpop{from{transform:scale(.6);opacity:0}}
#lomdot-cel .who{position:relative;height:190px;display:flex;justify-content:center;align-items:flex-end;margin-top:-80px}
#lomdot-cel .who .kid{height:180px;position:relative;z-index:2}
#lomdot-cel .cape{position:absolute;height:170px;bottom:0;z-index:1;animation:lcflap 1s ease-in-out infinite;transform-origin:50% 10%}
@keyframes lcflap{50%{transform:skewX(-8deg) scaleX(1.06)}}
#lomdot-cel .burst{display:inline-block;background:#ffd60a;color:#c1121f;font-weight:900;font-size:34px;padding:10px 26px;clip-path:polygon(50% 0,61% 22%,85% 8%,78% 34%,100% 42%,80% 58%,94% 82%,68% 76%,60% 100%,48% 80%,30% 98%,28% 74%,4% 80%,18% 58%,0 42%,22% 34%,14% 10%,38% 22%);margin:6px 0}
#lomdot-cel h2{margin:6px 0 2px;font-size:34px;line-height:1.1;color:#1b2440}
#lomdot-cel p{margin:4px 0;color:#5b6683;font-size:18px}
#lomdot-cel .score{font-size:20px;font-weight:700;color:#1b2440}
#lomdot-cel .coins{font-size:44px;font-weight:900;margin:8px 0 2px;color:${up?'#b07d00':r.gain<0?'#c1121f':'#5b6683'};animation:lcbounce 1s ease-in-out infinite}
@keyframes lcbounce{50%{transform:scale(1.08)}}
#lomdot-cel .bonus{display:inline-block;background:#e7f7ee;color:#11643a;font-weight:700;border-radius:999px;padding:3px 12px;font-size:15px}
#lomdot-cel .bal{font-weight:700;color:#1b2440;font-size:18px;margin-top:6px}
#lomdot-cel button{margin-top:14px;min-height:52px;padding:10px 30px;border-radius:18px;border:0;background:#2c6fe0;color:#fff;font:inherit;font-weight:800;font-size:20px;cursor:pointer;box-shadow:0 5px 0 #1b4fa8}
@media(prefers-reduced-motion:reduce){#lomdot-cel *{animation:none!important}}
</style><div class="conf">${conf}</div><div class="box"><div class="who">${cape}${o.svg||''}</div>
${hero?`<div class="burst">וואו!</div>`:''}<h2>${title}</h2><p>${sub}</p>
<div class="score">ציון: ${r.score}</div>
<div class="coins">${r.gain>0?'+':''}${r.gain} ${word(r.gain)} 🪙</div>
${up&&r.n>1?`<span class="bonus">שיעור ${r.n} היום: בונוס ×${r.mult}</span>`:''}
<div class="bal">יש לך עכשיו ${r.bal} ${word(r.bal)}</div>
<button type="button">${o.btn||'המשך'}</button></div>`;
  el.querySelector('button').onclick=()=>el.remove();
  document.body.appendChild(el);el.querySelector('button').focus();
};
})();
