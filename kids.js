/* הדמויות: טליה (הלומדת), הודיה, נויה והאח הקטן */
const ME='טליה';
const KIDS={
 hodaya:{name:'הודיה',h:190,hair:'#c99d5e',hairD:'#a47a3c',eye:'#3f7fc4',top:'#c3daf4',topD:'#8fb1dc',skirt:'#27355f',skirtD:'#18223f',shoe:'#e9e4dc',pony:1,collar:1},
 talia:{name:'טליה',h:176,hair:'#7a5233',hairD:'#5a3b22',eye:'#5b3a1f',top:'#fff4e6',topD:'#e2cfb6',skirt:'#eda9ca',skirtD:'#cf86aa',shoe:'#f4c6d8',pony:1},
 noya:{name:'נויה',h:156,hair:'#4a3222',hairD:'#30201a',eye:'#3a2414',top:'roses',topD:'#dccbbb',skirt:'#a9c8e6',skirtD:'#7fa6cf',shoe:'#f3a9c0',bun:1},
 boy:{name:'דויד',h:124,hair:'#efcb80',hairD:'#cfa65b',eye:'#5f86a8',top:'#e2453c',topD:'#b52f28',shoe:'#3a3f4a',boy:1}
};
let kidN=0;
function kid(id,o={}){
 const k=KIDS[id],u='kd'+(kidN++),skin='#f7d4bb',skinD='#e6b897',B=!!k.boy;
 const top=k.top==='roses'?`url(#${u}r)`:k.top;
 const defs=k.top==='roses'?`<defs><pattern id="${u}r" width="15" height="15" patternUnits="userSpaceOnUse"><rect width="15" height="15" fill="#fffaf4"/><circle cx="4" cy="4" r="2.7" fill="#d43a44"/><circle cx="11.5" cy="11.5" r="2.7" fill="#d43a44"/><path d="M6.2 6.2l1.8 1.6M13.6 13.6l1.4 1.2" stroke="#3f8a4c" stroke-width="1.5"/></pattern></defs>`:'';
 const back=k.pony?`<path class="pony" d="M84 38 Q114 48 106 92 Q103 106 93 99 Q101 72 80 52 Z" fill="${k.hairD}"/>`:k.bun?`<circle cx="60" cy="19" r="11" fill="${k.hairD}"/>`:'';
 const hairBack=B?'':`<ellipse cx="60" cy="52" rx="33" ry="35" fill="${k.hair}"/>`;
 let body;
 if(B){
  body=`<path d="M36 92 Q60 86 84 92 L86 132 L34 132 Z" fill="${top}" stroke="${k.topD}" stroke-width="1.5"/>
  <path d="M35 130 L85 130 L87 154 L62 154 L60 142 L58 154 L33 154 Z" fill="#e9ddc5" stroke="#cdbd9f" stroke-width="1.2"/>
  <path d="M38 128 L36 152 M41 128 L40 150 M82 128 L84 152 M79 128 L80 150" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="41" y="152" width="12" height="22" rx="5" fill="${skin}"/><rect x="67" y="152" width="12" height="22" rx="5" fill="${skin}"/>
  <ellipse cx="46" cy="177" rx="10" ry="5.5" fill="${k.shoe}"/><ellipse cx="74" cy="177" rx="10" ry="5.5" fill="${k.shoe}"/>
  <g class="armL"><path d="M38 96 L34 108" stroke="${top}" stroke-width="14" stroke-linecap="round"/><path d="M34 108 Q28 122 30 134" stroke="${skin}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="30" cy="137" r="6" fill="${skin}"/></g>
  <g class="armR"><path d="M82 96 L86 108" stroke="${top}" stroke-width="14" stroke-linecap="round"/><path d="M86 108 Q92 122 90 134" stroke="${skin}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="90" cy="137" r="6" fill="${skin}"/></g>`;
 }else{
  body=`<path d="M36 92 Q60 86 84 92 L88 142 L32 142 Z" fill="${top}" stroke="${k.topD}" stroke-width="1.5"/>
  ${k.collar?`<path d="M51 89 L60 99 L47 99 Z M69 89 L60 99 L73 99 Z" fill="${top}" stroke="${k.topD}" stroke-width="1.3"/><circle cx="60" cy="108" r="1.8" fill="${k.topD}"/><circle cx="60" cy="120" r="1.8" fill="${k.topD}"/><circle cx="60" cy="132" r="1.8" fill="${k.topD}"/>`:`<path d="M51 90 Q60 96 69 90" fill="none" stroke="${k.topD}" stroke-width="2"/>`}
  <path d="M31 140 L89 140 L99 198 Q60 206 21 198 Z" fill="${k.skirt}"/>
  <path d="M46 143 L40 200 M60 143 L60 204 M74 143 L80 200" stroke="${k.skirtD}" stroke-width="1.6"/>
  <rect x="31" y="137" width="58" height="7" rx="3" fill="${k.skirtD}"/>
  <rect x="45" y="199" width="10" height="18" fill="#efc8a6"/><rect x="65" y="199" width="10" height="18" fill="#efc8a6"/>
  <ellipse cx="49" cy="219" rx="10" ry="5.5" fill="${k.shoe}"/><ellipse cx="71" cy="219" rx="10" ry="5.5" fill="${k.shoe}"/>
  <g class="armL"><path d="M38 96 Q26 120 28 146" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M38 96 Q26 120 28 146" stroke="${k.topD}" stroke-width="13" stroke-linecap="round" fill="none" opacity=".18"/><circle cx="28" cy="151" r="6.5" fill="${skin}"/></g>
  <g class="armR"><path d="M82 96 Q94 120 92 146" stroke="${top}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M82 96 Q94 120 92 146" stroke="${k.topD}" stroke-width="13" stroke-linecap="round" fill="none" opacity=".18"/><circle cx="92" cy="151" r="6.5" fill="${skin}"/></g>`;
 }
 const hairFront=B
  ?`<path d="M30 50 Q27 18 60 17 Q93 18 90 50 Q87 33 72 30 Q66 37 54 30 Q38 32 30 50 Z" fill="${k.hair}"/><path d="M54 30 Q60 24 72 30" stroke="${k.hairD}" stroke-width="1.6" fill="none"/>`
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
const fig=(id,o={})=>`<figure>${kid(id,o)}<figcaption>${KIDS[id].name}</figcaption></figure>`;
const crew=(cls)=>`<div class="kids">${fig('hodaya',{cls,d:.3})}${fig('talia',{cls:cls||'wave',d:0})}${fig('noya',{cls,d:.6})}${fig('boy',{cls,d:.9})}</div>`;
