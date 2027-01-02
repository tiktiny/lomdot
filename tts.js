/* הקראה באפליקציה לטאבלט
   בתוך אפליקציית האנדרואיד אין הקראה של הדפדפן, ולכן מחברים את ההקראה של הטאבלט עצמו.
   בדפדפן רגיל (כרום, ספארי) הקובץ לא עושה כלום. */
(function(){
const C=window.Capacitor;
if(!C||!(C.isNativePlatform?C.isNativePlatform():C.platform==='android'))return;
/* באפליקציה ישנה (לפני גרסה 4 של קובץ ההתקנה) אין את מנוע ההקראה – מציגים לסבא הודעה להתקין מחדש */
if(C.isPluginAvailable&&!C.isPluginAvailable('TextToSpeech')){
  const show=()=>{if(document.getElementById('needapk'))return;const d=document.createElement('div');d.id='needapk';
    d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:70;background:#ffecea;color:#8a2a20;border-bottom:2px solid #ffc9c2;font:600 15px/1.4 Rubik,Arial,sans-serif;padding:8px 14px;text-align:center;direction:rtl';
    d.textContent='לסבא: בטאבלט הזה מותקנת גרסה ישנה של האפליקציה, ולכן אין קול. צריך להוריד שוב את קובץ ההתקנה מהקישור ולהתקין מעל הקיימת.';
    document.body.appendChild(d)};
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',show):show();
  return;
}
let T=null;
try{T=C.registerPlugin?C.registerPlugin('TextToSpeech'):(C.Plugins&&C.Plugins.TextToSpeech)}catch(e){}
if(!T)return;

function Utterance(text){this.text=text==null?'':String(text);this.lang='';this.rate=1;this.pitch=1;this.volume=1;this.voice=null;this.onstart=null;this.onend=null;this.onerror=null}
let gen=0,chain=Promise.resolve();
/* רשימת הקולות שמותקנים בטאבלט, כדי שהלומדה תדע אם חסר קול בעברית או ברוסית */
let VOICES=[];
try{T.getSupportedLanguages().then(r=>{
  const ls=(r&&r.languages)||[];
  VOICES=ls.map(l=>{const t=String(l).replace('_','-').replace(/^iw/i,'he');return {lang:t,name:t,voiceURI:t,localService:true,default:false}});
  try{S.onvoiceschanged&&S.onvoiceschanged({})}catch(e){}
  try{window.dispatchEvent(new Event('lomdot-voices'))}catch(e){}
}).catch(()=>{})}catch(e){}
const S={
  speaking:false,pending:false,paused:false,onvoiceschanged:null,
  getVoices(){return VOICES},
  speak(u){
    const g=gen;
    chain=chain.then(()=>{
      if(g!==gen)return;
      S.speaking=true;
      try{u.onstart&&u.onstart({utterance:u})}catch(e){}
      return T.speak({text:u.text,lang:u.lang||'he-IL',rate:u.rate||1,pitch:u.pitch||1,volume:u.volume==null?1:u.volume,category:'playback'})
        .then(()=>{S.speaking=false;if(g===gen){try{u.onend&&u.onend({utterance:u})}catch(e){}}},
              err=>{S.speaking=false;if(g===gen){try{u.onerror&&u.onerror({utterance:u,error:String(err)})}catch(e){}try{u.onend&&u.onend({utterance:u})}catch(e){}}});
    });
  },
  cancel(){gen++;chain=Promise.resolve();S.speaking=false;try{T.stop().catch(()=>{})}catch(e){}},
  pause(){},resume(){}
};
const put=(k,v)=>{try{Object.defineProperty(window,k,{value:v,configurable:true,writable:true})}catch(e){try{window[k]=v}catch(e2){}}};
put('speechSynthesis',S);
put('SpeechSynthesisUtterance',Utterance);
})();
