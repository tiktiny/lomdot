/* הדמויות של הנכדים, משותף לכל הלומדות */
const KIDS={
 hodaya:{name:'הודיה',en:'Hodaya',f:1,age:4,h:190,hair:'#c99d5e',hairD:'#a47a3c',eye:'#3f7fc4',top:'#c3daf4',topD:'#8fb1dc',skirt:'#27355f',skirtD:'#18223f',shoe:'#e9e4dc',pony:1,collar:1},
 talia:{name:'טליה',en:'Talia',f:1,age:3,h:176,hair:'#7a5233',hairD:'#5a3b22',eye:'#5b3a1f',top:'#fff4e6',topD:'#e2cfb6',skirt:'#eda9ca',skirtD:'#cf86aa',shoe:'#f4c6d8',pony:1},
 noya:{name:'נויה',en:'Noya',f:1,age:2,h:156,hair:'#4a3222',hairD:'#30201a',eye:'#3a2414',top:'roses',topD:'#dccbbb',skirt:'#a9c8e6',skirtD:'#7fa6cf',shoe:'#f3a9c0',bun:1},
 boy:{name:'דויד',en:'David',f:0,age:1,h:124,hair:'#efcb80',hairD:'#cfa65b',eye:'#5f86a8',top:'#e2453c',topD:'#b52f28',shoe:'#3a3f4a',boy:1}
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

/* המבוגרים שמעודדים: ההורים והסבים */
const ADULTS={
 arava:{name:'ערבה',w:1,scarf:'#9cc3e6',scarfD:'#6f9fca',top:'#f6dce8',topD:'#d9b3c6',skirt:'#55688f',eye:'#4a3222'},
 aharon:{name:'אהרון',hair:'#2f2219',beard:'#2f2219',top:'#5f6b5b',topD:'#46513f',pants:'#1f2430',eye:'#3a2414'},
 yuval:{name:'סבא יובל',old:1,hair:'#cfcfcf',beard:'#bdbdbd',top:'#ffffff',topD:'#cfd6e2',pants:'#2a2f3a',eye:'#3a2a1e',glasses:1},
 gali:{name:'סבתא גלי',w:1,old:1,scarf:'#c9a0dc',scarfD:'#a77cbc',top:'#e8eef8',topD:'#c3cde0',skirt:'#4a4a6a',eye:'#4a3222',glasses:1},
 bluma:{name:'סבתא בלולה',w:1,old:1,scarf:'#e9b27c',scarfD:'#c98f57',top:'#fff3e0',topD:'#e6d2b3',skirt:'#6b4a3a',eye:'#3a2414'},
 yaakov:{name:'סבא יעקוב',old:1,hair:'#e6e6e6',beard:'#e0e0e0',top:'#dfe6f0',topD:'#b8c3d4',pants:'#30343f',eye:'#3a2a1e'}
};
const ADULT_ORDER=['arava','aharon','yuval','gali','bluma','yaakov'];
function adult(id,o={}){
 const a=ADULTS[id],skin='#f5d0b5',skinD='#e2b291';
 const eye=x=>`<ellipse cx="${x}" cy="48" rx="4.4" ry="4.8" fill="#fff"/><circle cx="${x}" cy="48.8" r="3.1" fill="${a.eye}"/><circle cx="${x+1}" cy="47.6" r="1" fill="#fff"/>`;
 const head=a.w
  ?`<path d="M33 52 Q31 14 60 13 Q89 14 87 52 Q90 66 84 72 L80 50 Q76 31 60 30 Q44 31 40 50 L36 72 Q30 66 33 52 Z" fill="${a.scarf}"/><path d="M80 24 Q96 26 98 40 Q90 36 84 34 Z" fill="${a.scarfD}"/>`
  :`<path d="M36 48 Q34 22 60 21 Q86 22 84 48 Q80 32 60 31 Q40 32 36 48 Z" fill="${a.hair}"/><ellipse cx="60" cy="22" rx="13" ry="5" fill="#1d1d24"/>`;
 const beard=a.w?'':`<path d="M37 50 Q38 82 60 84 Q82 82 83 50 Q78 66 68 64 Q60 70 52 64 Q42 66 37 50 Z" fill="${a.beard}"/>`;
 const glasses=a.glasses?`<g fill="none" stroke="#5a4a3a" stroke-width="1.6"><circle cx="50" cy="48" r="7"/><circle cx="70" cy="48" r="7"/><path d="M57 48 L63 48"/></g>`:'';
 const lower=a.w
  ?`<path d="M31 146 L89 146 L97 232 Q60 240 23 232 Z" fill="${a.skirt}"/><ellipse cx="50" cy="238" rx="10" ry="5" fill="#3a3a44"/><ellipse cx="70" cy="238" rx="10" ry="5" fill="#3a3a44"/>`
  :`<rect x="38" y="146" width="20" height="88" rx="4" fill="${a.pants}"/><rect x="62" y="146" width="20" height="88" rx="4" fill="${a.pants}"/><ellipse cx="47" cy="238" rx="12" ry="5.5" fill="#15151a"/><ellipse cx="73" cy="238" rx="12" ry="5.5" fill="#15151a"/>`;
 const sleeve=a.w?13:12;
 return `<svg class="kid adult ${o.cls||''}" viewBox="0 0 120 250" style="--d:${o.d||0}s" role="img" aria-label="${a.name}"><g class="bodyg">
 ${lower}
 <path d="M34 84 Q60 78 86 84 L90 150 L30 150 Z" fill="${a.top}" stroke="${a.topD}" stroke-width="1.5"/>
 <g class="aL"><path d="M36 88 Q28 116 32 142" stroke="${a.top}" stroke-width="${sleeve}" stroke-linecap="round" fill="none"/><path d="M36 88 Q28 116 32 142" stroke="${a.topD}" stroke-width="${sleeve}" stroke-linecap="round" fill="none" opacity=".2"/><circle cx="32" cy="147" r="6" fill="${skin}"/></g>
 <g class="aR"><path d="M84 88 Q92 116 88 142" stroke="${a.top}" stroke-width="${sleeve}" stroke-linecap="round" fill="none"/><path d="M84 88 Q92 116 88 142" stroke="${a.topD}" stroke-width="${sleeve}" stroke-linecap="round" fill="none" opacity=".2"/><circle cx="88" cy="147" r="6" fill="${skin}"/></g>
 <rect x="54" y="70" width="12" height="14" fill="${skinD}"/>
 <ellipse cx="60" cy="50" rx="23" ry="26" fill="${skin}"/>
 ${head}${beard}
 <path d="M44 39 Q50 36 55 39 M65 39 Q70 36 76 39" stroke="${a.w?'#6b4a33':a.hair}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
 <g class="eyes">${eye(50)}${eye(70)}</g>${glasses}
 ${a.old?`<path d="M44 55 Q47 57 50 55 M70 55 Q73 57 76 55" stroke="${skinD}" stroke-width="1.2" fill="none"/>`:''}
 <circle cx="43" cy="59" r="4" fill="#f39aa2" opacity=".4"/><circle cx="77" cy="59" r="4" fill="#f39aa2" opacity=".4"/>
 <path d="M58 55 Q60 58 62 55" stroke="${skinD}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 <path d="M52 62 Q60 71 68 62 Z" fill="#b8384d"/>
 </g></svg>`;
}
