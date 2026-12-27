'use strict';
{
const $=q=>document.querySelector(q),PAPER='#f1f2ec',FR='M24 25H1638L1676 63V742L1641 776H24Z';
const TYPES={
 staff:{sub:'施設管理　認証済',labels:['직책','성별·신장','담당업무']},
 entity:{sub:'神性封鎖　解除禁止',labels:['개체분류','인간형','권능']}};
const MOTIF={abyss:'물결',halo:'고리',void:'파편',weaver:'실',spore:'균사',claude:'관측 화면'};
const COLORS=['#e2474d','#e08a3c','#d8b13a','#5fb389','#4f8fe0','#8f7be0','#d95a9d','#d5dcda'];
// 원래 명함에서 쓴 영문색
const EN={'#e2474d':'#e5d7d1','#d8b13a':'#e6e6df','#4f8fe0':'#dbe2e2','#d95a9d':'#e6dedd','#d5dcda':'#e5e7e1'};
const KANJI=[['研究','연구'],['隔離','격리'],['拘束','구속'],['観測','관측'],['記録','기록'],['監視','감시'],['深淵','심연'],['光輪','광륜'],['虚無','허무'],['時空','시공'],['胞子','포자'],['応答','응답'],['解剖','해부'],['夢幻','몽환'],['混沌','혼돈'],['終焉','종언'],['静寂','정적'],['星辰','성신'],['月蝕','월식'],['氷結','빙결'],['業火','업화'],['雷鳴','뇌명'],['血潮','피'],['獣性','야수성'],['蛇神','사신(뱀)'],['機械','기계'],['人形','인형'],['鏡像','거울상'],['毒','독'],['影','그림자'],['神','신']];
// 처음 보이는 예시 카드. 그림을 올리면 바뀜
const START={
 staff:{ko:'클로드',en:'CLAUDE',jp:'クロード',v1:'선임연구원',v2:'여성 / 155cm',v3:'개체관리·연구지원·비상대응',kanji:'研究',cap:'夢は、記録されない。',motif:'claude',accent:'#d5dcda'},
 entity:{ko:'헤일로',en:'HALO',jp:'ヘイロー',v1:'질서개변성 고차원 지성체',v2:'남성형 / 165cm',v3:'물리법칙·질서 개변',kanji:'隔離',cap:'秩序を乱すな',motif:'halo',accent:'#d8b13a'}};
const SAMPLE={staff:{src:'img/claude.webp',x:507,y:-93,w:942,w0:942},entity:{src:'img/halo.webp',x:687,y:-81,w:793,w0:793}};
const sample=t=>{const{src,...p}=SAMPLE[t];return{...p,img:null,ar:1216/832,clear:true,cut:false,flip:false}};
const fresh=()=>({type:'entity',...structuredClone(START.entity),jpAuto:true,tol:36,...sample('entity')});
let S=fresh(),art=null; // art: 화면에 그리는 이미지 {src,ar}

const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=n=>n.toFixed(1);
const ruler=()=>document.createElement('canvas').getContext('2d');let cv=ruler();
const fit=(t,font,size,w)=>{cv.font=`${size}px ${font}`;return Math.min(size,size*w/(cv.measureText(t).width||1))};
const vert=(t,x,y,s,gap,at)=>[...t].map((c,i)=>'、。'.includes(c)?`<text x="${x+s*.6}" y="${y+i*(s+gap)-s*.55}" ${at}>${c}</text>`:c==='ー'?`<text transform="translate(${x} ${y+i*(s+gap)}) rotate(90 0 ${-s*.36})" ${at}>${c}</text>`:`<text x="${x}" y="${y+i*(s+gap)}" ${at}>${esc(c)}</text>`).join('');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>hex(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t));
const lum=h=>rgb(h).reduce((s,v,i)=>s+[.2126,.7152,.0722][i]*((v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
// 너무 어두운 색은 배경에 묻히므로 읽힐 만큼만 밝힘
const readable=h=>{let c=h;for(let i=1;i<20&&lum(c)<.14;i++)c=mix(h,'#ffffff',i*.05);return c};

function draw(exporting){
 const s=S,T=TYPES[s.type],a=readable(s.accent),en=s.en.toUpperCase();
 const sky=s.motif==='void'?['#2f3033','#1b1c1e','#0c0d0f']:['#283840','#151f25','#0b1217'],low=sky[2];
 const EC=EN[s.accent]||mix('#e6e8e1',a,.07),h=s.w*(art?art.ar:1),clear=!art||s.clear||s.cut;
 const img=art?`<image href="${art.src}" x="${f(s.x)}" y="${f(s.y)}" width="${f(s.w)}" height="${f(h)}" preserveAspectRatio="none"${s.flip?` transform="translate(${f(2*s.x+s.w)} 0) scale(-1 1)"`:''}/>`:'';
 cv.font='500 100px "Clash Display",Pretendard';
 const wd=cv.measureText(en).width/100||1,EL=[...en].length,[EW,st,EH]=EL<5?[1080,1.45,300]:EL<6?[1130,1.36,300]:[1225,1.24,300],by=390,es=Math.min(EH,EW/wd/st);
 const eng=x=>`<text transform="translate(50 ${by}) scale(${st} 1)" font-family="'Clash Display',Pretendard" font-weight="500" font-size="${f(es)}" stroke-width="5" stroke-linejoin="miter" ${x}>${esc(en)}</text>`;
 cv.font='100px DelaKana,Pretendard';const kz=Math.min(124,600/(cv.measureText(s.jp).width/100||1)/1.25);
 const kana=x=>`<text transform="translate(60 463) scale(1.25 1)" font-family="DelaKana,Pretendard" font-size="${f(kz)}" fill="none" stroke-linejoin="round" ${x}>${esc(s.jp)}</text>`;
 const K=[...s.kanji],ks=Math.min(352,690/Math.max(2,K.length)),KX=1446;
 const kan=x=>K.map((c,i)=>`<text x="${KX}" y="${f(52+(K.length===1?169:0)+ks*.87+i*ks*.985)}" text-anchor="middle" font-family="Shippori,Pretendard,serif" font-size="${f(ks)}" stroke-linejoin="round" ${x}>${esc(c)}</text>`).join('');
 const y0=255,y1=520,p=11;let dots='';for(let r=0,y=y0;y<y1+p;r++,y+=p/2){const q=.9+(y-y0)/(y1-y0)*(p*.52);for(let x=KX-200+(r%2)*p/2;x<KX+200;x+=p)dots+=`M${f(x-q)} ${f(y)}a${f(q)} ${f(q)} 0 1 0 ${f(q*2)} 0a${f(q)} ${f(q)} 0 1 0 ${f(-q*2)} 0`}
 const ns=fit(s.ko,'Pretendard',104,560),cx=[56,442,706];
 const rec=T.labels.map((k,i)=>{const v=s['v'+(i+1)];return`<text x="${cx[i]}" y="700" font-size="18" font-weight="500" fill="#a9b4b8">${esc(k)}</text><text x="${cx[i]}" y="735" font-size="${f(fit(v,'Pretendard',28,i===1?240:i?400:360))}" font-weight="650" letter-spacing="-.5" fill="${PAPER}">${esc(v)}</text>`}).join('');
 const kanjiLayer=`<g mask="url(#mk)" opacity=".42"><path d="${dots}" fill="${a}"/><rect x="1200" y="${y1}" width="500" height="300" fill="${a}"/></g>${kan(`fill="none" stroke="${PAPER}" stroke-opacity=".36" stroke-width="1.5"`)}`;
 const figure=art?`<g clip-path="url(#${clear?'up':'fr'})"><g mask="url(#ed)">${img}</g></g>`:'';
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1700 800" font-family="Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif" role="img" aria-label="${esc(s.ko)} 네임카드"><defs>
<radialGradient id="bg" cx=".56" cy=".3" r=".78"><stop stop-color="${sky[0]}"/><stop offset=".6" stop-color="${sky[1]}"/><stop offset="1" stop-color="${low}"/></radialGradient>
<linearGradient id="eg" gradientUnits="userSpaceOnUse" x1="0" y1="${f(by-es*.7)}" x2="0" y2="${by}"><stop stop-color="${EC}"/><stop offset="1" stop-color="${EC}" stop-opacity=".72"/></linearGradient>
<linearGradient id="dk" x2="0" y2="1"><stop stop-color="${low}" stop-opacity="0"/><stop offset=".42" stop-color="${low}" stop-opacity=".72"/><stop offset=".72" stop-color="${low}" stop-opacity=".95"/><stop offset="1" stop-color="${low}"/></linearGradient>
<linearGradient id="fd"><stop stop-color="#fff" stop-opacity="0"/><stop offset="${clear?.05:.38}" stop-color="#fff"/><stop offset="${clear?.95:.86}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="${clear?0:.25}"/></linearGradient>
<mask id="ed" style="mask-type:alpha"><rect x="${f(s.x)}" y="-3000" width="${f(s.w)}" height="8000" fill="url(#fd)"/></mask>
<mask id="mn" style="mask-type:alpha">${eng('fill="#fff" stroke="#fff"')}</mask>
<mask id="mk" style="mask-type:alpha">${kan('fill="#fff"')}</mask>
<linearGradient id="mg" gradientUnits="userSpaceOnUse" x1="980" x2="1290"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="ms" style="mask-type:alpha"><rect width="1700" height="800" fill="url(#mg)"/></mask>
<clipPath id="fr"><path d="${FR}"/></clipPath><clipPath id="up"><path d="M0 0H1700V400H1676V742L1641 776H24V400H0Z"/></clipPath></defs>
<path d="${FR}" fill="url(#bg)"/>
<g clip-path="url(#fr)"><g transform="translate(-170 -54)" opacity=".7">${REAR_MOTIFS[s.motif](a)}</g>${grid(43,44,1615,712,72,'#ece8dc',.04)}</g>
${clear?kanjiLayer:''}
${eng('fill="url(#eg)" stroke="url(#eg)"')}
${kana(`stroke="${a}" stroke-width="1.8"`)}<g mask="url(#mn)">${kana(`stroke="${low}" stroke-width="2"`)}</g>
<path d="${FR}" fill="none" stroke="#b8c4ca" stroke-opacity=".42"/><path d="M24 106V25H119M1565 25H1638L1676 63V121" fill="none" stroke="${PAPER}" stroke-opacity=".8" stroke-width="3"/>
${figure}${clear?'':kanjiLayer}
<g pointer-events="none"><g clip-path="url(#fr)"><path d="M0 466H1300V800H0Z" fill="url(#dk)" mask="url(#ms)"/></g>
<text x="51" y="626" font-size="${f(ns)}" font-weight="800" letter-spacing="${f(-ns*.035)}" fill="${PAPER}">${esc(s.ko)}</text>
<path d="M302 59V83" stroke="${PAPER}" stroke-opacity=".4"/><text x="320" y="77.5" font-family="ZenKaku" font-size="16" letter-spacing="4" fill="${a}">${T.sub}</text>
<path d="M56 663H1040" stroke="${PAPER}" stroke-opacity=".3"/><path d="M56 663H216" stroke="${a}" stroke-width="3"/>${rec}
${vert(s.cap,1647,122,21,8,`font-family="Shippori,Pretendard,serif" font-size="21" text-anchor="middle" fill="${PAPER}" fill-opacity=".85"`)}
<g transform="translate(54 52)"><path d="M1 1H36V36H1ZM-4 1H8M29 36H41" fill="none" stroke="${PAPER}" stroke-width="1.4"/><path d="M7 28 18.5 8 30 28H25.5L18.5 16 11.5 28Z" fill="${PAPER}"/><text x="54" y="28" font-family="ZenKaku" font-size="25" letter-spacing="5" fill="${PAPER}">神格隔離区域</text></g>
<path d="M24 695V776H119M1676 676V742L1641 776H1554" fill="none" stroke="${PAPER}" stroke-opacity=".8" stroke-width="3"/></g></svg>`}

/* 한글 → 가타카나 */
const ROW={g:'ガギグゲゴ',k:'カキクケコ',n:'ナニヌネノ',r:'ラリルレロ',m:'マミムメモ',b:'バビブベボ',p:'パピプペポ',s:'サシスセソ',h:'ハヒフヘホ','':'アイウエオ',d:['ダ','ディ','ドゥ','デ','ド'],t:['タ','ティ','トゥ','テ','ト'],j:['ジャ','ジ','ジュ','ジェ','ジョ'],c:['チャ','チ','チュ','チェ','チョ']};
const CHO=['g','k','n','d','t','r','m','b','p','s','s','','j','c','c','k','t','p','h'],JUNG=['a','e','ya','e','o','e','yo','e','o','wa','we','we','yo','u','wo','we','wi','yu','U','i','i'],JONG=['','ク','ク','ク','ン','ン','ン','ッ','ル','ル','ル','ル','ル','ル','ル','ル','ム','プ','プ','ッ','ッ','ン','ッ','ッ','ク','ッ','プ','ッ'];
function toKana(t){return[...t].map((ch,i,all)=>{const n=ch.charCodeAt(0)-0xAC00;if(n<0||n>11171)return ch===' '?'・':ch;
 const c=CHO[Math.floor(n/588)],v=JUNG[Math.floor(n%588/28)],R=ROW[c],I='aiueo';let o;
 if(v==='U')o='dt'.includes(c)&&c?R[4]:R[2];
 else if(v.length===1)o=R[I.indexOf(v)];
 else if(v[0]==='y')o=!c?{a:'ヤ',u:'ユ',o:'ヨ'}[v[1]]:'jc'.includes(c)?R[I.indexOf(v[1])]:R[1][0]+{a:'ャ',u:'ュ',o:'ョ'}[v[1]];
 else o=!c&&v[1]==='a'?'ワ':(R[2]+{a:'ァ',i:'ィ',e:'ェ',o:'ォ'}[v[1]]);
 let z=JONG[n%28];if(z==='ッ'&&i===all.length-1)z='ト';return o+z}).join('')}

/* 폰트: 화면은 필요한 조각만 자동으로, 저장할 때는 쓴 조각만 이미지에 넣음 */
const CLASH='https://api.fontshare.com/v2/css?f[]=clash-display@500&display=swap';
// 연결이 잠깐 끊겨도 저장이 실패하지 않게 다시 받음
const get=async u=>{for(let n=0;;n++)try{const r=await fetch(u);if(!r.ok)throw Error(r.status+' '+u);return await r.blob()}catch(e){if(n>2)throw e;await new Promise(y=>setTimeout(y,300*2**n))}};
const b64=async u=>{const b=await get(u);return new Promise((y,n)=>{const d=new FileReader;d.onload=()=>y(d.result);d.onerror=n;d.readAsDataURL(b)})};
const face=(m,src)=>`@font-face{font-family:"${m.f}";src:url("${src}") format("woff2");font-weight:${m.w||'400'};${m.u?`unicode-range:${m.u};`:''}font-display:swap}`;
let FONTS=[];const cache=new Map;
const fontsReady=(async()=>{
 FONTS=(await(await fetch('fonts/fonts.json')).json()).map(m=>({...m,r:m.u.split(',').map(x=>x.slice(2).split('-').map(y=>parseInt(y,16)))}));
 try{const t=await(await fetch(CLASH)).text(),u=t.match(/url\(['"]?([^'")]+\.woff2)/)[1];FONTS.push({f:'Clash Display',w:'500',s:new URL(u,'https://api.fontshare.com').href})}catch{}
 const st=document.createElement('style');st.textContent=FONTS.map(m=>face(m,m.s)).join('');document.head.append(st);
})();
const covers=(m,t)=>!m.r||[...t].some(c=>m.r.some(([a,b=a])=>c.codePointAt(0)>=a&&c.codePointAt(0)<=b));
// 화면용 폰트가 받다가 끊겼을 때 다시 받아 끼움
const refetch=(a,t)=>Promise.all(FONTS.filter(m=>a.includes(m.f)&&covers(m,t)).map(async m=>{if(m.again)return;const x=new FontFace(m.f,`url(${await b64c(m.s)})`,{weight:m.w||'400',...(m.u&&{unicodeRange:m.u})});await x.load();document.fonts.add(x);m.again=true})).catch(()=>0);
const loadFor=()=>Promise.all([['500 20px "Clash Display"',S.en.toUpperCase()||'A'],['800 20px Pretendard',S.ko+S.en+S.v1+S.v2+S.v3+'가A'],['20px Shippori',S.kanji+S.cap+'神'],['20px DelaKana',S.jp||'ア'],['20px ZenKaku','神']].map(([a,t])=>document.fonts.load(a,t).catch(()=>refetch(a,t)))).then(()=>{cv=ruler()}); // 폰트가 온 뒤에는 글자 폭을 새로 잼
const b64c=async u=>{if(!cache.has(u))cache.set(u,await b64(u));return cache.get(u)};
async function fontCSS(){
 const text=[...new Set(draw(true).replace(/href="[^"]*"/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)))].map(c=>c.codePointAt(0));
 const use=FONTS.filter(m=>!m.r||text.some(c=>m.r.some(([a,b=a])=>c>=a&&c<=b)));
 return(await Promise.all(use.map(async m=>face(m,await b64c(m.s))))).join('')}

/* 이미지 */
const load=src=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=src});
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
async function prepare(file){
 const url=URL.createObjectURL(file);try{
 const i=await load(url),k=Math.min(1,2000/Math.max(i.naturalWidth,i.naturalHeight)),w=Math.max(1,Math.round(i.naturalWidth*k)),h=Math.max(1,Math.round(i.naturalHeight*k)),c=canvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data;let l=w,t=h,r=-1,b=-1,n=0;
 for(let y=0;y<h;y++)for(let q=0;q<w;q++)if(d[(y*w+q)*4+3]>12){if(q<l)l=q;if(q>r)r=q;if(y<t)t=y;if(y>b)b=y;n++}
 if(r<0)throw Error('empty');
 const clear=n<w*h*.97;if(!clear)return{src:c.toDataURL('image/jpeg',.93),ar:h/w,clear};
 const o=canvas(r-l+1,b-t+1);o.getContext('2d').drawImage(c,-l,-t);return{src:o.toDataURL('image/png'),ar:o.height/o.width,clear}
 }finally{URL.revokeObjectURL(url)}}
// 가장자리와 이어진 비슷한 색만 지움
async function cutout(src,tol){
 const i=await load(src),w=i.naturalWidth,h=i.naturalHeight,c=canvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);
 const D=x.getImageData(0,0,w,h),d=D.data,m=new Uint8Array(w*h),q=new Int32Array(w*h);let e=0;
 const at=(X,Y)=>{const p=(Y*w+X)*4;return[d[p],d[p+1],d[p+2]]},ref=[at(0,0),at(w-1,0),at(0,h>>2),at(w-1,h>>2)];
 const dist=p=>{let v=1e9;for(const r of ref)v=Math.min(v,Math.hypot(d[p]-r[0],d[p+1]-r[1],d[p+2]-r[2]));return v};
 const put=p=>{if(!m[p]&&dist(p*4)<=tol){m[p]=1;q[e++]=p}};
 for(let X=0;X<w;X++)put(X);for(let Y=0;Y<h;Y++){put(Y*w);put(Y*w+w-1)}
 for(let s=0;s<e;s++){const p=q[s],X=p%w;if(X)put(p-1);if(X<w-1)put(p+1);if(p>=w)put(p-w);if(p<w*(h-1))put(p+w)}
 for(let p=0;p<w*h;p++){if(m[p]){d[p*4+3]=0;continue}const X=p%w;if((X&&m[p-1])||(X<w-1&&m[p+1])||(p>=w&&m[p-w])||(p<w*(h-1)&&m[p+w]))d[p*4+3]=Math.min(255,Math.max(60,(dist(p*4)-tol)/tol*255))}
 x.putImageData(D,0,0);return c.toDataURL('image/png')}
let job=0;async function refreshArt(){const n=++job;const src=!S.img?await b64c(SAMPLE[S.type].src):S.cut?await cutout(S.img,S.tol):S.img;if(n!==job)return false;art={src,ar:S.ar};return true}
function place(){
 if(!S.img)return Object.assign(S,sample(S.type));
 if(S.clear||S.cut){const w=Math.min(960,Math.max(560,1180/S.ar));Object.assign(S,{w,x:1090-w/2,y:8})}
 else{const w=Math.max(1080,752/S.ar);Object.assign(S,{w,x:1676-w,y:Math.min(25,25-(w*S.ar-752)*.15)})}
 S.w0=S.w}

/* 화면 */
const say=t=>$('#msg').textContent=t,idle=()=>say(S.img?'그림을 드래그해서 위치를 맞추세요.':'예시 카드예요. 카드를 눌러 내 그림으로 바꿔 보세요.');
function show(){const b=$('#board');b.className=S.img?'art':'empty';b.innerHTML=draw()}
function form(){
 for(const e of document.querySelectorAll('[data-k]')){const k=e.dataset.k;if(e.type==='checkbox')e.checked=S[k];else e.value=k==='zoom'?Math.round(S.w/S.w0*100):S[k]}
 for(const e of document.querySelectorAll('[name=type]'))e.checked=e.value===S.type;
 TYPES[S.type].labels.forEach((t,i)=>$('#l'+(i+1)).textContent=t);
 $('#kanjiPick').value=KANJI.some(k=>k[0]===S.kanji)?S.kanji:'';
 for(const b of $('#sw').children)b.setAttribute('aria-pressed',b.dataset.c===S.accent);
 $('#imgTools').hidden=$('#unpick').hidden=!S.img;$('#cutRow').hidden=S.clear;$('#tolRow').hidden=S.clear||!S.cut;
 $('#pick').textContent=S.img?'이미지 바꾸기':'이미지 선택';
}
let raf;const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(show);keep();clearTimeout(redraw.t);redraw.t=setTimeout(()=>loadFor().then(show),250)};
const db=new Promise(r=>{try{const q=indexedDB.open('namecard-maker',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
let tm,touched=false;function keep(){touched=true;clearTimeout(tm);tm=setTimeout(async()=>{const d=await db;if(d)try{d.transaction('s','readwrite').objectStore('s').put(S,'card2')}catch{}},400)}

$('#sw').innerHTML=COLORS.map(c=>`<button type="button" data-c="${c}" style="--c:${c}" aria-label="색상 ${c}"></button>`).join('');
$('#kanjiPick').innerHTML='<option value="">직접 입력</option>'+KANJI.map(([k,m])=>`<option value="${k}">${k} ${m}</option>`).join('');
$('[data-k=motif]').innerHTML=Object.entries(MOTIF).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');

$('#form').addEventListener('submit',e=>e.preventDefault());
$('#form').addEventListener('input',async e=>{const t=e.target,k=t.dataset.k;
 if(t.name==='type'){const a=START[S.type],b=START[t.value];for(const n in b)if(S[n]===a[n])S[n]=b[n];S.type=t.value;if(!S.img){place();await refreshArt()}form();redraw();return idle()}
 if(t.id==='kanjiPick'){if(t.value){S.kanji=t.value;form();redraw()}return}
 if(!k)return;
 if(k==='zoom'){const w=S.w0*t.value/100,r=w/S.w,cy=S.clear||S.cut?300:400,mx=S.x+S.w/2;S.x=mx-w/2;S.y=cy-(cy-S.y)*r;S.w=w;return redraw()}
 S[k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
 if(k==='jp')S.jpAuto=false;
 if(k==='ko'&&S.jpAuto){S.jp=toKana(S.ko);$('#jp').value=S.jp}
 if(k==='kanji'||k==='accent')form();
 if(k==='cut'||k==='tol'){if(k==='cut'){place();form()}clearTimeout(cutT);cutT=setTimeout(async()=>{if(await refreshArt())redraw()},k==='tol'?150:0);return}
 redraw()});
let cutT;
// 예시 글은 누르면 통째로 선택돼서 바로 덮어쓸 수 있음
$('#form').addEventListener('focusin',e=>{const k=e.target.dataset.k;if(e.target.select&&START[S.type][k]===S[k]&&e.target.type==='text')e.target.select()});
$('#sw').onclick=e=>{const c=e.target.dataset.c;if(c){S.accent=c;form();redraw()}};
$('#toKana').onclick=()=>{S.jpAuto=true;S.jp=toKana(S.ko);form();redraw()};
$('#flip').onclick=()=>{S.flip=!S.flip;redraw()};
$('#center').onclick=()=>{place();form();redraw()};
$('#pick').onclick=()=>$('#file').click();
$('#unpick').onclick=async()=>{S.img=null;place();await refreshArt();form();redraw();idle()};
async function take(file){if(!file)return;say('이미지를 불러오는 중…');try{const p=await prepare(file);Object.assign(S,{img:p.src,ar:p.ar,clear:p.clear,cut:false,flip:false});place();await refreshArt();form();redraw();if(p.clear)idle();else say('배경이 있는 그림이에요. 단색 배경이면 "단색 배경 지우기"를 켜 보세요.')}catch{say('이 파일은 열 수 없어요. PNG, JPG, WebP 이미지를 골라 주세요.')}}
$('#file').onchange=e=>{const x=e.target.files[0];e.target.value='';take(x)};
addEventListener('dragover',e=>{e.preventDefault();$('#board').classList.add('drop')});
addEventListener('dragleave',e=>{if(!e.relatedTarget)$('#board').classList.remove('drop')});
addEventListener('drop',e=>{e.preventDefault();$('#board').classList.remove('drop');take(e.dataTransfer.files[0])});
$('#reset').onclick=async()=>{if(!confirm('입력한 내용과 그림을 지우고 새로 만들까요?'))return;S=fresh();await refreshArt();form();redraw();idle()};

const B=$('#board');let dr=null;
B.addEventListener('click',()=>{if(!S.img)$('#file').click()});
B.addEventListener('pointerdown',e=>{const g=e.target.closest('svg');if(!g||!S.img||!e.isPrimary)return;e.preventDefault();B.setPointerCapture(e.pointerId);const m=g.getScreenCTM();dr={x:e.clientX,y:e.clientY,ox:S.x,oy:S.y,k:1/m.a}});
B.addEventListener('pointermove',e=>{if(!dr)return;S.x=dr.ox+(e.clientX-dr.x)*dr.k;S.y=dr.oy+(e.clientY-dr.y)*dr.k;redraw()});
for(const n of['pointerup','pointercancel'])B.addEventListener(n,()=>dr=null);

/* 저장 */
async function render(k,fmt){await fontsReady;await loadFor();
 const css=await fontCSS(),t=draw(true).replace('<defs>',()=>`<defs><style>${css}</style>`).replace('<svg ',`<svg width="${1700*k}" height="${800*k}" `),url=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'}));
 try{const i=await load(url);await i.decode().catch(()=>0);const c=canvas(1700*k,800*k),x=c.getContext('2d');
 for(let n=0;n<2;n++){await new Promise(r=>setTimeout(r,200));x.clearRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height)}
 const b=await new Promise(r=>c.toBlob(r,'image/'+fmt,.95));if(!b)throw Error('blob');return b}finally{URL.revokeObjectURL(url)}}
let last;$('#save').onclick=async()=>{const btn=$('#save');btn.disabled=true;say('저장하는 중…');try{
 const want=$('#fmt').value,b=await render(+$('#px').value,want),ext=b.type==='image/webp'?'webp':'png',who=S.ko.replace(/[\\/:*?"<>|]/g,'').trim(),name=(who?who+'_':'')+'네임카드.'+ext;
 if(last)URL.revokeObjectURL(last);last=URL.createObjectURL(b);const a=document.createElement('a');a.href=last;a.download=name;a.click();
 say(ext===want?`${name} 파일로 저장했어요.`:`이 브라우저는 WebP 저장을 지원하지 않아서 ${name} 파일로 저장했어요.`);
 if(matchMedia('(pointer:coarse)').matches){$('#done img').src=last;$('#done').showModal()}
 }catch(e){console.error(e);say('저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.')}btn.disabled=false};
$('#done button').onclick=()=>$('#done').close();

form();show();idle();
(async()=>{const d=await db;if(d)await new Promise(r=>{const q=d.transaction('s').objectStore('s').get('card2');q.onsuccess=()=>{if(q.result&&!touched)S={...fresh(),...q.result};r()};q.onerror=r});
 try{await refreshArt()}catch{S.img=null;place();try{await refreshArt()}catch{art=null}}form();show();idle();try{await fontsReady;await loadFor()}catch{}show()})();
}
