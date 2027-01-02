/* מסך אחד בלי גלילה + כפתורי קדימה ואחורה בכל מסך
   – כל מסך מוקטן אוטומטית כך שייכנס כולו למסך, בלי דפדוף למטה.
   – בתחתית יש תמיד שני כפתורים: אחורה (ימין) וקדימה (שמאל).
   הכפתורים לוחצים על הכפתור המתאים שבמסך: קדימה = הכפתור המסומן data-fwd, אחורה = data-bk.
   כשיש כמה, נבחר זה עם המספר הנמוך ביותר (data-fwd="1" לפני data-fwd="2").
   אם אין כפתור אחורה במסך – חוזרים לדף הבית של הלומדות. */
(function(){
const BAR=72,MIN=.5;
const st=document.createElement('style');
st.textContent=`.lnav.lp{height:calc(${BAR}px + 40px + env(safe-area-inset-bottom,0px));padding-top:50px}
.lpb{position:absolute;top:0;left:0;right:0;height:40px;background:#f4f7fc;border-bottom:1px solid #e3e8f2;direction:rtl;display:none;align-items:center;gap:8px;padding:0 10px}
.lnav.lp .lpb{display:flex}
.lpb b{font:800 18px/1 Rubik,"Segoe UI",Arial,sans-serif;color:#1b2440;min-width:26px;text-align:center}
.lpb .trk{position:relative;flex:1;height:26px;background:#dfe7f4;border-radius:8px;overflow:hidden;box-shadow:inset 0 1px 3px rgba(27,36,64,.15)}
.lpb .trk i{position:absolute;top:0;bottom:0;right:0;width:0;background:linear-gradient(270deg,#2c6fe0,#35b36b);transition:width .7s cubic-bezier(.3,1.35,.5,1)}
.lpb .trk em{position:absolute;inset:0;background:repeating-linear-gradient(to left,transparent 0,transparent calc(100% / var(--n,10) - 2px),rgba(27,36,64,.32) calc(100% / var(--n,10) - 2px),rgba(27,36,64,.32) calc(100% / var(--n,10)))}
.lpb .trk span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 16px/1 Rubik,"Segoe UI",Arial,sans-serif;color:#1b2440;text-shadow:0 0 3px #fff,0 0 6px #fff,0 0 9px #fff}
html,body{height:100%;overflow:hidden!important}
#app{transform-origin:top center;padding-bottom:0}
body::after{content:'';display:block;height:var(--lnavh,${BAR}px)}
.lnav{position:fixed;left:0;right:0;bottom:0;z-index:60;direction:rtl;display:flex;justify-content:space-between;align-items:center;gap:12px;
height:calc(${BAR}px + env(safe-area-inset-bottom,0px));padding:10px max(16px,env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));
background:rgba(255,255,255,.97);border-top:2px solid #e3e8f2;box-shadow:0 -4px 16px rgba(27,36,64,.08)}
.lnav button{font:700 21px/1 Rubik,"Segoe UI",Arial,sans-serif;min-width:150px;height:52px;padding:0 22px;border:0;border-radius:18px;cursor:pointer;
background:#2c6fe0;color:#fff;box-shadow:0 4px 0 #1b4fa8;display:inline-flex;align-items:center;justify-content:center;gap:10px}
.lnav button.bk{background:#e7eef9;color:#1b2440;box-shadow:0 4px 0 #c5d3ea}
.lnav button:disabled{opacity:.28;cursor:default;box-shadow:none}
.lnav button .ar{font-size:28px;line-height:1}
.lnav .ver{font:500 13px/1.35 Rubik,Arial,sans-serif;color:#6b7590;text-align:center;white-space:nowrap}
@media(max-width:480px){.lnav button{min-width:96px;padding:0 12px;font-size:17px}.lnav .ver{font-size:11px}}`;
document.head.appendChild(st);

const nav=document.createElement('nav');nav.className='lnav';nav.setAttribute('aria-label','ניווט');
const V=window.LOMDOT_VER;
nav.innerHTML='<div class="lpb" role="progressbar"><b class="n0">0</b><div class="trk"><i></i><em></em><span></span></div><b class="n1"></b></div><button class="bk" type="button" data-nav="bk"><span class="ar">→</span>אחורה</button>'+(V?`<span class="ver">גרסה ${V.n}<br>עודכנה ${V.date} ${V.time}</span>`:'')+'<button class="fw" type="button" data-nav="fw">קדימה<span class="ar">←</span></button>';
const root=()=>{const p=location.pathname;return /\/(english|hebrew|math|abc)\/?[^/]*$/.test(p)?'../':'./'};
const who=()=>{try{return new URLSearchParams(location.search).get('who')||localStorage.getItem('lomdot-who')||''}catch(e){return''}};
const vis=el=>el&&el.offsetParent!==null&&!el.disabled;
function pick(attr){
  let best=null,bv=1e9;
  document.querySelectorAll('['+attr+']').forEach(el=>{if(nav.contains(el)||!vis(el))return;const v=+el.getAttribute(attr)||1;if(v<bv){bv=v;best=el}});
  return best;
}
function sync(){
  const bk=nav.querySelector('.bk'),fw=nav.querySelector('.fw');
  fw.disabled=!pick('data-fwd');
  bk.disabled=!pick('data-bk')&&root()==='./'&&!window.lomdotNavHome;
}
nav.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const t=pick(b.dataset.nav==='fw'?'data-fwd':'data-bk');
  if(t){t.click();return}
  if(b.dataset.nav==='bk'){
    if(window.lomdotNavHome){window.lomdotNavHome();return}
    if(root()==='../'){const w=who();location.href='../'+(w?'?who='+w:'')}
  }
});

/* הקטנה אוטומטית כדי שהכול ייכנס למסך אחד */
let app=null,raf=0;
function fit(){
  raf=0;if(!app)return;
  if(!app.querySelector('.lpmark'))nav.classList.remove('lp');
  document.body.style.setProperty('--lnavh',nav.offsetHeight+'px');
  app.style.zoom='';app.style.overflow='';
  const avail=innerHeight-nav.offsetHeight,h=app.scrollHeight,w=app.scrollWidth,vw=document.documentElement.clientWidth;
  let z=Math.min(1,avail/h,vw/w);
  if(z<1){z=Math.max(MIN,Math.floor(z*100)/100);app.style.zoom=z;if(app.scrollHeight*z>avail+2){app.style.height=(avail/z)+'px';app.style.overflow='auto'}else app.style.height=''}
  else app.style.height='';
  sync();
}
const later=()=>{if(!raf)raf=requestAnimationFrame(fit)};
/* כמה גובה יש למסך בלי הקטנה – לחלוקת סיפור לעמודים */

/* סרגל התקדמות מקצה לקצה של המסך, מעל הכפתורים: מתחיל ריק, כל תשובה מקדמת אותו, ובסוף השיעור הוא מלא */
let LP={cur:0,total:0,word:'',done:0};
const lpDraw=()=>{const b=nav.querySelector('.lpb'),w=LP.total?Math.min(100,LP.done/LP.total*100):0;
  b.querySelector('span').textContent=LP.total?`${LP.word} ${LP.cur} מתוך ${LP.total}`:'';b.querySelector('.n1').textContent=LP.total||'';b.querySelector('.trk').style.setProperty('--n',LP.total||1);b.setAttribute('aria-valuenow',LP.done);b.setAttribute('aria-valuemax',LP.total);
  requestAnimationFrame(()=>{b.querySelector('i').style.width=w+'%'})};
window.lomdotProg=(cur,total,word)=>{
  LP={cur,total,word:word||'תרגיל',done:Math.max(0,cur-1)};nav.classList.add('lp');lpDraw();
  return '<i class="lpmark" hidden></i>';
};
window.lomdotProgDone=()=>{if(LP.done<LP.cur){LP.done=LP.cur;lpDraw()}};
window.lomdotFits=()=>{if(!app)return true;app.style.zoom='';app.style.height='';app.style.overflow='';return app.scrollHeight<=innerHeight-nav.offsetHeight};
window.lomdotRefit=later;
function boot(){
  app=document.getElementById('app')||document.body;
  document.body.appendChild(nav);
  new MutationObserver(later).observe(app,{childList:true,subtree:true,characterData:true});
  addEventListener('resize',later);
  addEventListener('load',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
  app.addEventListener('load',later,true);
  later();
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
})();
