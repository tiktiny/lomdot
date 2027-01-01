/* הקראה בלומדות
   הקראה מלאה רק לנויה ולדויד. הודיה וטליה קוראות לבד,
   ומילה שקשה להן – נוגעות בה, היא נצבעת בצהוב והמחשב מקריא רק אותה. */
(function(){
const RA=who=>who==='noya'||who==='boy';

/* סימני פיסוק בקצה המילה לא מוקראים; ניקוד נשאר */
const clean=w=>String(w).replace(/^[^\p{L}\p{N}\p{M}]+|[^\p{L}\p{N}\p{M}]+$/gu,'');
function speakWord(w){
  if(!('speechSynthesis' in window))return;
  const t=clean(w);if(!t)return;
  try{
    speechSynthesis.cancel();
    const he=/[\u0590-\u05FF]/.test(t),lang=he?'he-IL':'en-US';
    const u=new SpeechSynthesisUtterance(t);u.lang=lang;u.rate=.8;
    const vs=speechSynthesis.getVoices();
    const v=he?vs.find(v=>/^(he|iw)/i.test(v.lang)):(vs.find(v=>/^en[-_]US/i.test(v.lang)&&/Samantha|Google US English|Aria|Jenny|Zira/i.test(v.name))||vs.find(v=>/^en[-_]US/i.test(v.lang)));
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){}
}

/* הופך את המילים שבתוך אזור למילים שאפשר לגעת בהן (לא בתוך כפתורים ושדות) */
function tapify(root){
  if(!root)return;
  const nodes=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{
    if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
    const p=n.parentElement;
    if(!p||p.closest('button,a,input,textarea,select,svg,.tw,.opts,.chips,.notap'))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT}});
  while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const f=document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach(p=>{
      if(!p)return;
      if(/^\s+$/.test(p)||!clean(p)){f.appendChild(document.createTextNode(p));return}
      const s=document.createElement('span');s.className='tw';s.textContent=p;f.appendChild(s);
    });
    n.parentNode.replaceChild(f,n);
  });
}

const hint=f=>`<div class="taphint">מילה קשה? ${f===0?'גע בה, והמחשב יקריא אותה':'געי בה, והמחשב יקריא אותה'}</div>`;

document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('.tw');if(!t)return;
  e.preventDefault();e.stopPropagation();
  t.classList.add('marked');speakWord(t.textContent);
},true);

const st=document.createElement('style');
st.textContent='.tw{cursor:pointer;border-radius:6px;transition:background .2s,box-shadow .2s}.tw:hover{background:rgba(255,214,90,.35)}.tw.marked{background:#ffe27a;box-shadow:0 0 0 3px #ffe27a}.taphint{font-size:15px;color:#6b5a1e;background:#fff6d6;border:1px solid #ffe29a;border-radius:12px;padding:6px 12px;margin:10px auto 0;max-width:420px;text-align:center}';
document.head.appendChild(st);

window.lomdotRA=RA;
window.lomdotTapify=tapify;
window.lomdotTapHint=hint;
})();
