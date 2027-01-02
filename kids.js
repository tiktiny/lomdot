/* הדמויות של הנכדים, משותף לכל הלומדות – צוירו מחדש לפי תמונות המשפחה */
const KIDS={
 hodaya:{name:'הודיה',en:'Hodaya',f:1,age:4,h:190,hair:'#d9b77e',hairD:'#b8935a',eye:'#6f9cb4',top:'#ffffff',topD:'#d9d4cc',skirt:'#f2b632',skirtD:'#d39418',shoe:'#f1ede6',pony:1,pearls:1,pleats:1},
 talia:{name:'טליה',en:'Talia',f:1,age:3,h:176,hair:'#5a3a22',hairD:'#3e2716',eye:'#5b3a1f',top:'#ffffff',topD:'#d9d4cc',skirt:'#e7a9cc',skirtD:'#c985ab',shoe:'#f6cfe0',braid:1,sparkle:1},
 noya:{name:'נויה',en:'Noya',f:1,age:2,h:156,hair:'#6b4a30',hairD:'#4a321f',eye:'#4a2e18',top:'#f7d3de',topD:'#dfaebe',skirt:'#8fb0d2',skirtD:'#6b8fb6',shoe:'#f08fb0',pony:1,small:1},
 boy:{name:'דויד',en:'David',f:0,age:1,h:124,hair:'#f0cf86',hairD:'#cfa65b',eye:'#4f8fc9',top:'plaid',topD:'#6b4a33',pants:'#8d8f8a',pantsD:'#6f716c',shoe:'#f4f4f2',boy:1}
};
let kidN=0;
function kid(id,o={}){
 const k=KIDS[id],u='kd'+(kidN++),skin='#f7d4bb',skinD='#e6b897',B=!!k.boy;
 /* דויד: חולצה משובצת בדרך כלל, ובחגיגות – חולצת גיבור־העל שלו */
 const hero=B&&/cheer/.test(o.cls||'');
 const top=hero?'#e2453c':k.top==='plaid'?`url(#${u}p)`:k.top;
 const topD=hero?'#b52f28':k.topD;
 const defs=k.top==='plaid'&&!hero?`<defs><pattern id="${u}p" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#efe6d8"/><rect width="12" height="4" fill="#8a5a3a" opacity=".75"/><rect width="4" height="12" fill="#8a5a3a" opacity=".55"/><rect x="0" y="0" width="4" height="4" fill="#2b2420"/><path d="M8 0V12M0 8H12" stroke="#fff" stroke-width=".8" opacity=".7"/></pattern></defs>`:'';
 let back='';
 if(k.pony) back=k.small
  ?`<path class="pony" d="M80 30 Q104 36 100 72 Q98 84 90 80 Q96 58 76 42 Z" fill="${k.hairD}"/><circle cx="82" cy="33" r="4" fill="#f08fb0"/>`
  :`<path class="pony" d="M84 38 Q114 48 106 92 Q103 106 93 99 Q101 72 80 52 Z" fill="${k.hairD}"/>`;
 if(k.braid) back=`<g class="pony">${[0,1,2,3,4,5].map(i=>`<ellipse cx="${86+i*1.6}" cy="${76+i*10}" rx="${7-i*.5}" ry="6.5" fill="${i%2?k.hairD:k.hair}" stroke="${k.hairD}" stroke-width="1"/>`).join('')}<rect x="90" y="132" width="9" height="5" rx="2" fill="#f08fb0"/><path d="M92 137 Q95 146 91 150 M96 137 Q98 146 100 149" stroke="${k.hairD}" stroke-width="2.4" stroke-linecap="round" fill="none"/></g>`;
 const hairBack=B?'':`<ellipse cx="60" cy="52" rx="33" ry="35" fill="${k.hair}"/>`;
 let body;
 if(B){
  const cape=hero?`<path d="M38 92 Q60 86 82 92 L94 168 Q60 176 26 168 Z" fill="#c22a2a"/>`:'';
  const emblem=hero?`<circle cx="60" cy="112" r="11" fill="#ffd23f" stroke="#b52f28" stroke-width="1.5"/><text x="60" y="118" text-anchor="middle" font-size="16" font-weight="800" font-family="Rubik,Arial" fill="#b52f28">ד</text>`
   :`<path d="M60 90 L60 132" stroke="#5a3a26" stroke-width="1"/><circle cx="60" cy="102" r="1.4" fill="#fff"/><circle cx="60" cy="114" r="1.4" fill="#fff"/><circle cx="60" cy="126" r="1.4" fill="#fff"/><path d="M52 89 L60 97 L68 89" fill="none" stroke="#5a3a26" stroke-width="1.6"/>`;
  body=`${cape}<path d="M36 92 Q60 86 84 92 L86 134 L34 134 Z" fill="${top}" stroke="${topD}" stroke-width="1.5"/>${emblem}
  <path d="M35 132 L85 132 L86 166 L63 166 L60 150 L57 166 L34 166 Z" fill="${k.pants}" stroke="${k.pantsD}" stroke-width="1.2"/>
  <rect x="38" y="142" width="9" height="8" rx="1.5" fill="${k.pantsD}"/><rect x="73" y="142" width="9" height="8" rx="1.5" fill="${k.pantsD}"/>
  ${hero?'':`<path d="M38 130 L36 154 M41 130 L40 152 M82 130 L84 154 M79 130 L80 152" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`}
  <ellipse cx="46" cy="172" rx="11" ry="6" fill="${k.shoe}" stroke="#cfcfcf"/><ellipse cx="74" cy="172" rx="11" ry="6" fill="${k.shoe}" stroke="#cfcfcf"/>
  <path d="M40 170 L52 170 M68 170 L80 170" stroke="#9ab" stroke-width="1.6"/>
  <g class="armL"><path d="M38 96 Q30 112 30 130" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="30" cy="136" r="6" fill="${skin}"/></g>
  <g class="armR"><path d="M82 96 Q90 112 90 130" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="90" cy="136" r="6" fill="${skin}"/></g>`;
 }else{
  const neck=k.pearls?`<path d="M49 92 Q60 102 71 92" fill="none" stroke="#f4efe6" stroke-width="3.4" stroke-dasharray="0.1 4" stroke-linecap="round"/><path d="M49 92 Q60 102 71 92" fill="none" stroke="#cfc6b6" stroke-width="3.4" stroke-dasharray="0.1 4" stroke-linecap="round" opacity=".35" transform="translate(.6 .6)"/>`
   :`<path d="M51 90 Q60 96 69 90" fill="none" stroke="${k.topD}" stroke-width="2"/>`;
  const spark=k.sparkle?`<g transform="translate(79 97)"><circle r="5" fill="#e8ecf2" stroke="#aab4c2"/><circle r="2" fill="#fff"/><circle cx="-4" cy="-4" r="1.2" fill="#d5dbe4"/><circle cx="4" cy="4" r="1.2" fill="#d5dbe4"/></g>`:'';
  const pleats=k.pleats?[34,40,46,52,60,68,74,80,86].map(x=>`M${x} 143 L${x+(x-60)*.25} 201`).join(' '):'M46 143 L40 200 M60 143 L60 204 M74 143 L80 200';
  body=`<path d="M36 92 Q60 86 84 92 L88 142 L32 142 Z" fill="${top}" stroke="${topD}" stroke-width="1.5"/>${neck}
  <path d="M31 140 L89 140 L99 198 Q60 206 21 198 Z" fill="${k.skirt}"/>
  <path d="${pleats}" stroke="${k.skirtD}" stroke-width="1.6"/>
  <rect x="31" y="137" width="58" height="7" rx="3" fill="${k.skirtD}"/>
  <rect x="45" y="199" width="10" height="18" fill="#efc8a6"/><rect x="65" y="199" width="10" height="18" fill="#efc8a6"/>
  <ellipse cx="49" cy="219" rx="10" ry="5.5" fill="${k.shoe}"/><ellipse cx="71" cy="219" rx="10" ry="5.5" fill="${k.shoe}"/>
  <g class="armL"><path d="M38 96 Q26 120 28 146" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M38 96 Q26 120 28 146" stroke="${topD}" stroke-width="13" stroke-linecap="round" fill="none" opacity=".18"/><circle cx="28" cy="151" r="6.5" fill="${skin}"/></g>
  <g class="armR"><path d="M82 96 Q94 120 92 146" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M82 96 Q94 120 92 146" stroke="${topD}" stroke-width="13" stroke-linecap="round" fill="none" opacity=".18"/><circle cx="92" cy="151" r="6.5" fill="${skin}"/></g>${spark}`;
 }
 const hairFront=B
  ?`<path d="M30 50 Q27 18 60 17 Q93 18 90 50 Q87 33 72 30 Q66 37 54 30 Q38 32 30 50 Z" fill="${k.hair}"/><path d="M54 30 Q60 24 72 30" stroke="${k.hairD}" stroke-width="1.6" fill="none"/>
    <path d="M42 24 Q60 8 78 24 Q60 19 42 24 Z" fill="#2f5fa8"/><path d="M46 21.5 Q60 13 74 21.5" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2" fill="none"/>`
  :`<path d="M31 54 Q29 21 60 19 Q91 21 89 54 Q85 36 63 32 Q61 26 60 25 Q59 26 57 32 Q35 36 31 54 Z" fill="${k.hair}"/><path d="M60 25 L60 20" stroke="${k.hairD}" stroke-width="1.6"/>`;
 const eye=x=>`<ellipse cx="${x}" cy="53" rx="5.6" ry="6.3" fill="#fff"/><circle cx="${x}" cy="54" r="4.1" fill="${k.eye}"/><circle cx="${x}" cy="54.6" r="2.1" fill="#1a1414"/><circle cx="${x+1.5}" cy="52.3" r="1.4" fill="#fff"/>`;
 const lash=B?'':`<path d="M43 49 L41 47 M77 49 L79 47" stroke="#2a1d16" stroke-width="1.6" stroke-linecap="round"/>`;
 const ear=B?'':`<circle cx="29.5" cy="63" r="1.9" fill="#e7b73c"/><circle cx="90.5" cy="63" r="1.9" fill="#e7b73c"/>`;
 const vh=B?186:230;
 return `<svg class="kid ${o.cls||''}" viewBox="0 0 120 ${vh}" style="--h:${k.h}px;--d:${o.d||0}s" role="img" aria-label="${k.name}" ${o.id?`id="${o.id}"`:''}>${defs}<g class="bodyg">
 ${body}
 <g class="headg">${back}${hairBack}
 <circle cx="30" cy="56" r="5.5" fill="${skinD}"/><circle cx="90" cy="56" r="5.5" fill="${skinD}"/>
 <rect x="54" y="78" width="12" height="13" fill="${skinD}"/>
 <ellipse cx="60" cy="55" rx="28" ry="30" fill="${skin}"/>
 ${hairFront}
 <path d="M43 43 Q49 40 55 43 M65 43 Q71 40 77 43" stroke="${k.hairD}" stroke-width="2.3" stroke-linecap="round" fill="none"/>
 <g class="eyes">${eye(49)}${eye(71)}${lash}</g>
 <circle cx="42" cy="65" r="5" fill="#f39aa2" opacity=".45"/><circle cx="78" cy="65" r="5" fill="#f39aa2" opacity=".45"/>
 <path d="M58 60.5 Q60 63.5 62 60.5" stroke="${skinD}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <path d="M51 67 Q60 78 69 67 Z" fill="#b8384d"/><path d="M55 72 Q60 76 65 72 Q60 70 55 72Z" fill="#f08a96"/>
 ${ear}</g></g></svg>`;
}

/* המבוגרים שמעודדים: ההורים, הסבים, הדוד והדודה */
const ADULTS={
 arava:{name:'אמא ערבה',w:1,scarf:1,hair:'#2a1a12',top:'#2f5fc4',topD:'#234a9c',low:'skirt',lowC:'#9aa0aa',shoe:'#3a3a44',eye:'#4a2e18',lip:'#b8485a',gold:1},
 aharon:{name:'אבא אהרון',hair:'#22180f',beard:'short',kippah:1,top:'#55583f',topD:'#3f4230',short:1,low:'pants',lowC:'#1f2028',shoe:'#15151a',eye:'#3a2414'},
 yuval:{name:'סבא יובל',old:1,hair:'#6b4a2e',tousle:1,top:'#f0842c',topD:'#c9661a',low:'pants',lowC:'#2f3440',shoe:'#15151a',eye:'#4a3222',glasses:'rect'},
 gali:{name:'סבתא גלי',w:1,old:1,style:'wavy',hair:'#e6c27a',hairD:'#c9a35a',top:'#46536b',topD:'#343f54',low:'skirt',lowC:'#7f93b5',shoe:'#3a3a44',eye:'#4f86c6',lip:'#e0607f'},
 bluma:{name:'סבתא בלולה',w:1,old:1,style:'up',hair:'#e2c07c',hairD:'#c49f5c',top:'#ffffff',topD:'#d8d8d8',jacket:'#9fd2dc',jacketD:'#79b4c0',low:'pants',lowC:'#f4f2ec',shoe:'#c9b9a3',eye:'#5a7f9a',lip:'#c0192f',silver:1},
 yaakov:{name:'סבא יעקוב',old:1,bald:1,hair:'#c9c9c9',beard:'goatee',beardC:'#b9b9b9',top:'#fbfbf8',topD:'#cfd3d8',buttons:1,low:'pants',lowC:'#22283a',shoe:'#15151a',eye:'#3a2a1e'},
 nadav:{name:'דוד נדב',hair:'#5a3a22',beard:'short',beardC:'#8a4f2c',top:'#343a44',topD:'#252a32',low:'pants',lowC:'#4a5a78',shoe:'#15151a',eye:'#4a2e18'},
 avital:{name:'דודה אביטל',w:1,style:'long',hair:'#2e1d14',hairD:'#1f130c',top:'#ffffff',topD:'#d8d8d8',low:'pants',lowC:'#6f8fbf',shoe:'#e9e4dc',eye:'#5a3a1f',lip:'#c4606e'}
};
const ADULT_ORDER=['arava','aharon','yuval','gali','bluma','yaakov','nadav','avital'];
function adult(id,o={}){
 const a=ADULTS[id],u='ad'+(kidN++),skin='#f5d0b5',skinD='#e2b291';
 const eye=x=>`<ellipse cx="${x}" cy="48" rx="4.4" ry="4.8" fill="#fff"/><circle cx="${x}" cy="48.8" r="3.1" fill="${a.eye}"/><circle cx="${x+1}" cy="47.6" r="1" fill="#fff"/>`;
 let defs='',hairBack='',head='';
 if(a.scarf){
  /* מטפחת צבעונית – כחול, כתום וצהוב */
  defs=`<defs><pattern id="${u}s" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="14" height="14" fill="#2d6cc0"/><rect width="14" height="3" y="3" fill="#f28c28"/><rect width="14" height="2" y="9" fill="#f7d046"/></pattern></defs>`;
  head=`<path d="M40 44 Q44 36 60 36 Q76 36 80 44 Q72 40 60 40 Q48 40 40 44Z" fill="${a.hair}"/>
  <path d="M33 52 Q31 14 60 13 Q89 14 87 52 Q90 66 84 72 L80 46 Q76 33 60 32 Q44 33 40 46 L36 72 Q30 66 33 52 Z" fill="url(#${u}s)"/>
  <path d="M82 22 Q100 26 100 44 Q92 38 86 36 Z" fill="url(#${u}s)"/>`;
 }else if(a.w){
  if(a.style==='wavy'){
   hairBack=`<path d="M33 46 Q28 16 60 15 Q92 16 87 46 Q97 66 92 86 Q97 100 88 112 Q84 104 80 110 Q74 96 78 80 L78 60 L42 60 L42 80 Q46 96 40 110 Q36 104 32 112 Q23 100 28 86 Q23 66 33 46Z" fill="${a.hair}"/><path d="M32 86 Q38 92 34 100 M88 86 Q82 92 86 100" stroke="${a.hairD}" stroke-width="2" fill="none"/>`;
   head=`<path d="M37 50 Q34 22 60 21 Q86 22 83 50 Q80 34 66 30 Q56 40 40 44 Q38 46 37 50Z" fill="${a.hair}"/><path d="M66 30 Q58 38 46 41" stroke="${a.hairD}" stroke-width="1.6" fill="none"/>`;
  }else if(a.style==='long'){
   hairBack=`<path d="M34 46 Q30 16 60 15 Q90 16 86 46 L90 124 Q84 128 78 122 L78 62 L42 62 L42 122 Q36 128 30 124 Z" fill="${a.hair}"/>`;
   head=`<path d="M37 50 Q35 21 60 20 Q85 21 83 50 Q80 32 62 28 L60 24 L58 28 Q40 32 37 50Z" fill="${a.hair}"/>`;
  }else{ /* שיער אסוף עם פוני */
   hairBack=`<circle cx="60" cy="20" r="11" fill="${a.hairD}"/><path d="M36 50 Q33 24 60 22 Q87 24 84 50 Z" fill="${a.hair}"/>`;
   head=`<path d="M37 47 Q36 23 60 22 Q84 23 83 47 Q79 40 73 42 Q67 37 60 41 Q53 37 47 42 Q41 40 37 47Z" fill="${a.hair}"/><path d="M35 50 Q33 60 37 66 M85 50 Q87 60 83 66" stroke="${a.hair}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  }
 }else{
  if(a.bald) head=`<path d="M36 52 Q34 36 41 30 Q40 42 44 48 Z M84 52 Q86 36 79 30 Q80 42 76 48 Z" fill="${a.hair}"/><path d="M48 27 Q60 24 72 27" stroke="${a.hair}" stroke-width="2" opacity=".6" fill="none"/>`;
  else if(a.tousle) head=`<path d="M36 48 Q33 22 60 20 Q87 22 84 48 Q80 32 60 31 Q40 32 36 48 Z" fill="${a.hair}"/><path d="M40 30 Q44 16 52 22 Q56 12 64 20 Q70 12 76 22 Q84 18 82 32 Q70 26 60 28 Q48 26 40 30Z" fill="${a.hair}"/>`;
  else head=`<path d="M36 48 Q34 22 60 21 Q86 22 84 48 Q80 32 60 31 Q40 32 36 48 Z" fill="${a.hair}"/>`;
  if(a.kippah) head+=`<path d="M45 23 Q60 6 75 23 Q60 18 45 23Z" fill="#0c0c10" stroke="#55555f" stroke-width="1"/><path d="M52 16 Q60 11 68 16" stroke="#6a6a75" stroke-width="1.2" fill="none"/>`;
 }
 const bc=a.beardC||a.hair;
 const beard=a.beard==='short'
  ?`<path d="M38 50 Q38 78 60 80 Q82 78 82 50 Q79 66 69 65 Q60 69 51 65 Q41 66 38 50 Z" fill="${bc}"/><path d="M51 60 Q60 56.5 69 60 Q60 62 51 60Z" fill="${bc}"/>`
  :a.beard==='goatee'
  ?`<path d="M50 60.5 Q60 56 70 60.5 Q60 62.5 50 60.5Z" fill="${bc}"/><path d="M51 66 Q60 84 69 66 Q60 73 51 66Z" fill="${bc}"/>`:'';
 const glasses=a.glasses==='rect'
  ?`<g fill="none" stroke="#111" stroke-width="2.6"><rect x="41.5" y="42.5" width="16" height="12" rx="2.5"/><rect x="62.5" y="42.5" width="16" height="12" rx="2.5"/><path d="M57.5 47 L62.5 47 M41.5 46 L37 45 M78.5 46 L83 45"/></g>`:'';
 const lower=a.low==='skirt'
  ?`<path d="M31 146 L89 146 L97 232 Q60 240 23 232 Z" fill="${a.lowC}"/><path d="M48 150 L44 234 M72 150 L76 234" stroke="#000" stroke-width="1" opacity=".1"/><ellipse cx="50" cy="238" rx="10" ry="5" fill="${a.shoe}"/><ellipse cx="70" cy="238" rx="10" ry="5" fill="${a.shoe}"/>`
  :`<rect x="38" y="146" width="20" height="88" rx="4" fill="${a.lowC}"/><rect x="62" y="146" width="20" height="88" rx="4" fill="${a.lowC}"/><path d="M48 150 L48 232 M72 150 L72 232" stroke="#000" stroke-width="1" opacity=".08"/><ellipse cx="47" cy="238" rx="12" ry="5.5" fill="${a.shoe}"/><ellipse cx="73" cy="238" rx="12" ry="5.5" fill="${a.shoe}"/>`;
 const slv=a.jacket||a.top,slvD=a.jacketD||a.topD,sw=a.w?13:12;
 const arm=(s,p)=>a.short
  ?`<path d="${p.split(' Q')[0]} Q${s<0?'32 100 33 104':'88 100 87 104'}" stroke="${slv}" stroke-width="${sw+2}" stroke-linecap="round" fill="none"/><path d="M${s<0?'33 104 Q29 124 32 142':'87 104 Q91 124 88 142'}" stroke="${skin}" stroke-width="9" stroke-linecap="round" fill="none"/>`
  :`<path d="${p}" stroke="${slv}" stroke-width="${sw}" stroke-linecap="round" fill="none"/><path d="${p}" stroke="${slvD}" stroke-width="${sw}" stroke-linecap="round" fill="none" opacity=".2"/>`;
 const extras=(a.jacket?`<path d="M34 84 Q44 81 52 82 L50 150 L30 150 Z M86 84 Q76 81 68 82 L70 150 L90 150 Z" fill="${a.jacket}" stroke="${a.jacketD}" stroke-width="1.3"/>`:'')
  +(a.buttons?`<path d="M60 86 L60 150" stroke="${a.topD}" stroke-width="1.2"/>${[96,110,124,138].map(y=>`<circle cx="60" cy="${y}" r="1.6" fill="#445"/>`).join('')}<path d="M50 83 L60 92 L70 83" fill="none" stroke="#3a5ea8" stroke-width="2.4"/>`:'')
  +(a.gold?`<path d="M50 84 Q60 94 70 84" fill="none" stroke="#e0b13c" stroke-width="1.6"/><circle cx="60" cy="91" r="2.2" fill="#e0b13c"/>`:'')
  +(a.silver?`<path d="M51 84 Q60 98 69 84" fill="none" stroke="#b8bec8" stroke-width="1.2"/><circle cx="60" cy="96" r="3" fill="none" stroke="#b8bec8" stroke-width="1.6"/>`:'');
 const ears=a.w&&!a.scarf?`<circle cx="37.5" cy="58" r="2" fill="${a.silver?'#c9ced6':'#e7b73c'}"/><circle cx="82.5" cy="58" r="2" fill="${a.silver?'#c9ced6':'#e7b73c'}"/>`:'';
 return `<svg class="kid adult ${o.cls||''}" viewBox="0 0 120 250" style="--d:${o.d||0}s" role="img" aria-label="${a.name}">${defs}<g class="bodyg">
 ${lower}
 <path d="M34 84 Q60 78 86 84 L90 150 L30 150 Z" fill="${a.top}" stroke="${a.topD}" stroke-width="1.5"/>${extras}
 <g class="aL">${arm(-1,'M36 88 Q28 116 32 142')}<circle cx="32" cy="147" r="6" fill="${skin}"/></g>
 <g class="aR">${arm(1,'M84 88 Q92 116 88 142')}<circle cx="88" cy="147" r="6" fill="${skin}"/></g>
 ${hairBack}
 <rect x="54" y="70" width="12" height="14" fill="${skinD}"/>
 <ellipse cx="60" cy="50" rx="23" ry="26" fill="${skin}"/>
 ${head}${beard}${ears}
 <path d="M44 39 Q50 36 55 39 M65 39 Q70 36 76 39" stroke="${a.w?'#6b4a33':(a.bald?'#9a9a9a':a.hair)}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
 <g class="eyes">${eye(50)}${eye(70)}</g>${glasses}
 ${a.w?`<path d="M44.5 44 L43 42.5 M75.5 44 L77 42.5" stroke="#2a1d16" stroke-width="1.4" stroke-linecap="round"/>`:''}
 ${a.old?`<path d="M44 55 Q47 57 50 55 M70 55 Q73 57 76 55" stroke="${skinD}" stroke-width="1.2" fill="none"/>`:''}
 <circle cx="43" cy="59" r="4" fill="#f39aa2" opacity=".4"/><circle cx="77" cy="59" r="4" fill="#f39aa2" opacity=".4"/>
 <path d="M58 55 Q60 58 62 55" stroke="${skinD}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 <path d="M52 62 Q60 71 68 62 Z" fill="${a.lip||'#b8384d'}"/>
 </g></svg>`;
}
