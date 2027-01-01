/* הקראה באפליקציה לטאבלט
   בתוך אפליקציית האנדרואיד אין הקראה של הדפדפן, ולכן מחברים את ההקראה של הטאבלט עצמו.
   בדפדפן רגיל (כרום, ספארי) הקובץ לא עושה כלום. */
(function(){
const C=window.Capacitor;
if(!C||!(C.isNativePlatform?C.isNativePlatform():C.platform==='android'))return;
let T=null;
try{T=C.registerPlugin?C.registerPlugin('TextToSpeech'):(C.Plugins&&C.Plugins.TextToSpeech)}catch(e){}
if(!T)return;

function Utterance(text){this.text=text==null?'':String(text);this.lang='';this.rate=1;this.pitch=1;this.volume=1;this.voice=null;this.onstart=null;this.onend=null;this.onerror=null}
let gen=0,chain=Promise.resolve();
const S={
  speaking:false,pending:false,paused:false,onvoiceschanged:null,
  getVoices(){return[]},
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
