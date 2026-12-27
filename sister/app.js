'use strict';
{
const $=q=>document.querySelector(q),W=2160,H=1080,INK='#14141b',LINE='#0c0c0f',CREAM='#fffaf0',PAPER='#f9f7f0',IV='#f8f7f4';
const HEAD={priest:'PARISH PRIEST',nun:'HOLY SISTER'};
const COLORS=['#ff88b7','#fa504d','#ff8a3d','#ffb52d','#8fcf7a','#5cc6c9','#74a9ff','#b6a0ff'];
const SIGNS=['뿔','하트','송곳니','십자가'];
// 처음 보이는 예시 카드. 그림을 올리면 바뀜
const START={
 devil:{ko:'벨',en:'BEL',jp:'ベル',title:'능청스러운 쾌락주의자',race:'인큐버스',sex:'남성',age:'276세 (외견 27세)',tall:'183cm',bio:'누구에게나 다정하게 웃어 주고,\n숨 쉬듯 달콤한 말을 속삭이는 인큐버스.',bio2:'276년간 수없이 사랑을 고백해 왔지만,\n정작 사랑에 빠져 본 적은 한 번도 없다.',accent:'#ffb52d',real:'',no:'01',sign:'0'},
 holy:{ko:'노엘',en:'NOEL',jp:'ノエル',title:'무뚝뚝한 원칙주의자',race:'인간',sex:'남성',age:'27세',tall:'181cm',bio:'성미카엘 성당의 무뚝뚝한 젊은 신부님.\n성실하고 신실하지만, 감정 표현에는 유독 서툴다.',bio2:'당신을 남몰래 짝사랑하고 있다.\n이루어질 수 없는 마음이라는 걸 알면서도.',accent:'#b6a0ff',real:'한서원 / 가톨릭 사제',no:'04',sign:'3'}};
// 수녀를 고르면 바뀌는 칸. 소개 문구는 바꾸지 않음
const NUN={sex:'여성',real:'가톨릭 수녀'};
const example=(type,role)=>type==='holy'&&role==='nun'?{...START.holy,...NUN}:START[type];
// 손대지 않은 칸만 새 예시로 바꾸고, 직접 쓴 직책은 사제와 수녀만 맞바꿈
function change(type,role){const a=example(S.type,S.role),b=example(type,role);for(const n in b)if(S[n]===a[n])S[n]=b[n];
 if(type==='holy')S.real=role==='nun'?S.real.replace('가톨릭 사제','가톨릭 수녀'):S.real.replace('가톨릭 수녀','가톨릭 사제');S.type=type;S.role=role}
const SAMPLE={devil:{src:'img/bel.webp',x:859.7,y:-83.2,w:1286.3,w0:1286.3},holy:{src:'img/noel.webp',x:927.7,y:-51.8,w:1170.7,w0:1170.7}};
const sample=t=>{const{src,...p}=SAMPLE[t];return{...p,img:null,ar:1216/832,clear:true,cut:false,flip:false}};
const fresh=()=>({type:'devil',role:'priest',...structuredClone(START.devil),jpAuto:true,tol:36,...sample('devil')});
let S=fresh(),art=null; // art: 화면에 그리는 이미지 {src,ar}

const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),f=n=>n.toFixed(1);
const ruler=()=>document.createElement('canvas').getContext('2d');let cv=ruler(),glyphs=new Map;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>hex(rgb(a).map((v,i)=>v+(rgb(b)[i]-v)*t));
const lum=h=>rgb(h).reduce((s,v,i)=>s+[.2126,.7152,.0722][i]*((v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
// 색 위에 검은 글씨가 올라가므로 너무 어두운 색은 읽힐 만큼만 밝힘
const readable=h=>{let c=h;for(let i=1;i<20&&lum(c)<.22;i++)c=mix(h,'#ffffff',i*.05);return c};

/* 글자: 실제로 칠해지는 크기를 재서 자리에 맞춤 */
const FACE={T:["PreBlack,Pretendard,sans-serif",900],Y:["Pretendard,sans-serif",700],V:["Pretendard,sans-serif",500],X:["'Plex Mono',Pretendard,monospace",600],U:["'Unbounded Black',PreBlack,Pretendard,sans-serif",900],F:["DelaKana,PreBlack,Pretendard,sans-serif",400]};
function glyph(k,ch){const id=k+ch;let g=glyphs.get(id);if(!g){cv.font=`${FACE[k][1]} 1000px ${FACE[k][0]}`;const m=cv.measureText(ch);g=[m.width,-m.actualBoundingBoxLeft,m.actualBoundingBoxRight,-m.actualBoundingBoxAscent,m.actualBoundingBoxDescent];glyphs.set(id,g)}return g}
function typeset(str,k,track=0,lead=1490){
 let x1=1e6,y1=1e6,x2=-1e6,y2=-1e6;const rows=str.normalize().split('\n').map((line,j)=>{let a=0,t='';const xs=[];for(const ch of line){const g=glyph(k,ch);if(ch.trim()){t+=ch;xs.push(a);x1=Math.min(x1,a+g[1]);x2=Math.max(x2,a+g[2]);y1=Math.min(y1,j*lead+g[3]);y2=Math.max(y2,j*lead+g[4])}a+=g[0]+track}return{t,xs,y:j*lead}});
 return x2<x1?null:{rows,k,x1,y1,x2,y2,w:x2-x1,h:y2-y1}}
// top: 글자 윗선, h: 글자 높이, max: 최대 폭
function text(str,k,x,top,h,track=0,{max=2700,shear=0,angle=0}={}){
 const p=typeset(str,k,track);if(!p)return null;const w=Math.min(max,p.w/p.h*h);return seat(p,x,top,w/p.w,shear,angle)}
function seat(p,x,top,z,shear=0,angle=0){const w=p.w*z,h=p.h*z,cx=x+w/2,cy=top+h/2;
 return{x,w,h,cx,cy,right:x+w,z,at:`translate(${f(cx)} ${f(cy)}) rotate(${angle}) skewX(${shear}) scale(${z.toFixed(5)}) translate(${f(-(p.x1+p.x2)/2)} ${f(-(p.y1+p.y2)/2)})`,
 ink:p.rows.filter(r=>r.t).map(r=>`<text font-family="${FACE[p.k][0]}" font-weight="${FACE[p.k][1]}" font-size="1000" y="${r.y}" x="${r.xs.map(v=>v.toFixed(0)).join(' ')}">${esc(r.t)}</text>`).join('')}}
const put=(l,fill,stroke,w)=>l?`<g transform="${l.at}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${f(w/l.z)}" stroke-linejoin="round"`:''}>${l.ink}</g>`:'';
function wrap(str,em,w){const out=[],wide=t=>[...t].reduce((a,c)=>a+glyph('V',c)[0]-12,0)*em/1000;
 for(const para of str.split('\n')){let l='';for(const word of para.split(' ')){const n=l?l+' '+word:word;if(wide(n)<=w){l=n;continue}if(l)out.push(l);l=word;while(wide(l)>w){let i=l.length;while(i>1&&wide(l.slice(0,i))>w)i--;out.push(l.slice(0,i));l=l.slice(i)}}out.push(l)}
 return out.join('\n').replace(/\n+$/,'')}
function story(){let em=38.5;for(;;em-=.5){let y=795;const out=[];for(const b of [S.bio,S.bio2]){const t=wrap(b.trim(),em,802),p=t&&typeset(t,'V',-12,1480);if(!p)continue;const z=em/1000;out.push(seat(p,86,y,t===b.trim()?Math.min(z,686/p.w):z));y+=em*1.48*t.split('\n').length+17}
 if(y-17<=1052||em<=20)return out}}

/* 장식 */
const path=(d,fill='none',s='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,ring=(x,y,r,c,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const box=(x,y,w,h,c,o=1)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}" opacity="${o}"/>`;
const star=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s/10} ${s*.145})" d="M0 -10Q.9 -1 10 0Q.9 1 0 10Q-.9 1 -10 0Q-.9 -1 0 -10" fill="${c}"/>`;
const rule=(x,y,w)=>w>0?path(`M${f(x)} ${y}h${f(w)}`,'none',LINE,1.6):'';
const crest=(x,y,r,c,holy)=>`<g transform="translate(${x} ${y}) scale(${r/50})">`+path('M0 -51 L6 -37 3 -30 3 -15 20 -15 28 -19 38 -12 28 -5 20 -9 3 -9 3 30 6 36 0 52 -6 36 -3 30 -3 -9 -20 -9 -28 -5 -38 -12 -28 -19 -20 -15 -3 -15 -3 -30 -6 -37Z',c)+path('M0 35 C-81 -7 -27 -33 0 4 C27 -33 81 -7 0 35Z','none',c,3.4)+(holy?`<ellipse cy="-35" rx="26" ry="6" fill="none" stroke="${c}" stroke-width="2"/>`:path('M-31 2 Q-57 -8 -51 -34 Q-45 -14 -26 -10 M31 2 Q57 -8 51 -34 Q45 -14 26 -10',c))+'</g>';
const SIGN=['M0 20 C-13 6 -8 -15 -24 -15 C-45 -15 -43 14 -28 11 C-20 9 -24 -2 -29 1 M0 20 C13 6 8 -15 24 -15 C45 -15 43 14 28 11 C20 9 24 -2 29 1','M0 22 C-55 -11 -14 -35 0 -8 C14 -35 55 -11 0 22Z','M-26 13 Q-22 -2 -26 -21 Q-11 -11 -9 11 L-3 22 M26 16 L21 4 29 -3 18 -4 16 -12 Q5 1 6 17','M0 -24 V25 M-17 -9 H17 M-25 -16 Q-44 2 -14 15 M25 -16 Q44 2 14 15'];
function medal(x,y,r,c,bg){let b=dot(0,0,98,bg)+ring(0,0,98,c,3)+ring(0,0,87,c,1.6)+`<g transform="scale(1.5)">${path(SIGN[S.sign],'none',c,3)}</g>`;for(let j=0;j<32;j++)b+=`<g transform="rotate(${j*11.25})">${j%8?dot(0,-71,2.4,c):star(0,-71,8,c)}</g>`;return`<g transform="translate(${x} ${y}) scale(${r/100}) rotate(-12)">${b}</g>`}

function draw(){
 const s=S,a=readable(s.accent),holy=s.type==='holy',one=[...s.ko.trim()].length<2,h=s.w*(art?art.ar:1);
 const img=art?`<image href="${art.src}" x="${f(s.x)}" y="${f(s.y)}" width="${f(s.w)}" height="${f(h)}" preserveAspectRatio="none"${s.flip?` transform="translate(${f(2*s.x+s.w)} 0) scale(-1 1)"`:''}/>`:'';
 const head=text(s.head||(holy?HEAD[s.role]:'DEVIL’S PROFILE'),'X',158,70,22,110,{max:316}),no=text(s.no,'X',612,66,29,0,{max:150});
 const KO=one?343:323,k0=text(s.ko,'T',74,144,KO,-42,{shear:-6,max:806}),ko=k0&&text(s.ko,'T',74,144+(KO-k0.h)*.55,KO,-42,{shear:-6,max:806}),en=text(s.en.toUpperCase(),'U',one?351:583,361,one?114:94,-36,{angle:-8,max:550});
 const jp=text(s.jp,'F',84,526,44,35,{max:s.real.trim()?330:480}),kr=jp?jp.right:50,real=text(s.real.trim().replace(/\s*\/\s*/g,'   /   '),'Y',Math.max(400,kr+110),531,34,-12,{max:860-Math.max(400,kr+110)});
 const title=text(s.title,'T',82,613,56,-29,{max:800}),spec=text([s.race,s.sex,s.age,s.tall].map(v=>v.trim()).filter(Boolean).join('   ·   '),'Y',85,702,36,-10,{max:836});
 const l0=Math.max(real?291:281,kr+36);
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.ko)} 네임카드" style="font-kerning:none;font-variant-ligatures:none"><defs>
<clipPath id="ac"><path d="M815 0H2160V1080H951L897 628Z"/></clipPath><clipPath id="all"><path d="M0 0H2160V1080H0Z"/></clipPath>
<pattern id="screen" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">${dot(4,4,2.6,LINE)}</pattern>
<mask id="cover" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}" style="mask-type:alpha"><g clip-path="url(#ac)">${img}</g></mask></defs>
<g clip-path="url(#all)">${box(0,0,W,H,PAPER)}
<g transform="rotate(14 1550 480)">${box(1070,-400,900,2100,a)+box(1010,-400,38,2100,a)+box(740,119,1750,330,a)+box(905,-125,121,881,'url(#screen)',.68)}</g>
<g transform="rotate(-22 1540 408)"><ellipse cx="1540" cy="408" rx="631" ry="218" fill="none" stroke="${LINE}" stroke-width="3"/>${star(909,408,22,LINE)}</g>${star(2015,404,71,LINE)+star(2080,313,19,LINE)}
${crest(96,81,39,LINE,holy)+rule(494,81,76)+(real?rule(l0,544,Math.min(64,real.x-l0-30))+rule(real.right+39,544,905-real.right-39):rule(l0,544,905-l0))+star(908,544,11,LINE)+rule(86,765,790)}
${put(head,INK)}${put(no,INK)}${put(ko,INK)}
<g clip-path="url(#ac)">${img}</g>${art&&ko?`<g mask="url(#cover)">${put(ko,'none',CREAM,3.9)}</g>`:''}
<g pointer-events="none">${title?box(title.x-3,title.cy+7,title.w+15,25,a):''}${medal(2003,911,111,LINE,a)+star(1870,863,18,IV)+star(1941,784,10,IV)}
${en?`<g transform="translate(${f(en.cx)} ${f(en.cy)}) rotate(-8)">${box(-en.w/2-28,-en.h/2-18,en.w+56,en.h+36,a)}</g>${put(en,INK)}`:''}
${put(jp,INK)}${put(real,INK)}${put(title,INK)}${put(spec,INK)}${story().map(l=>put(l,INK)).join('')}</g></g></svg>`}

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
// 연결이 잠깐 끊겨도 저장이 실패하지 않게 다시 받음
const get=async u=>{for(let n=0;;n++)try{const r=await fetch(u);if(!r.ok)throw Error(r.status+' '+u);return await r.blob()}catch(e){if(n>2)throw e;await new Promise(y=>setTimeout(y,300*2**n))}};
const b64=async u=>{const b=await get(u);return new Promise((y,n)=>{const d=new FileReader;d.onload=()=>y(d.result);d.onerror=n;d.readAsDataURL(b)})};
const face=(m,src)=>`@font-face{font-family:"${m.f}";src:url("${src}") format("woff2");font-weight:${m.w||'400'};${m.u?`unicode-range:${m.u};`:''}font-display:swap}`;
let FONTS=[];const cache=new Map;
const fontsReady=(async()=>{
 FONTS=(await(await fetch('fonts/fonts.json')).json()).map(m=>({...m,r:m.u.split(',').map(x=>x.slice(2).split('-').map(y=>parseInt(y,16)))}));
 const st=document.createElement('style');st.textContent=FONTS.map(m=>face(m,m.s)).join('');document.head.append(st);
})();
const covers=(m,t)=>!m.r||[...t].some(c=>m.r.some(([a,b=a])=>c.codePointAt(0)>=a&&c.codePointAt(0)<=b));
// 화면용 폰트가 받다가 끊겼을 때 다시 받아 끼움
const refetch=(a,t)=>Promise.all(FONTS.filter(m=>a.includes(m.f)&&covers(m,t)).map(async m=>{if(m.again)return;const x=new FontFace(m.f,`url(${await b64c(m.s)})`,{weight:m.w||'400',...(m.u&&{unicodeRange:m.u})});await x.load();document.fonts.add(x);m.again=true})).catch(()=>0);
const loadFor=()=>Promise.all([['900 20px PreBlack',S.ko+S.title+S.jp+S.en+'가'],['900 20px "Unbounded Black"',S.en.toUpperCase()+'A'],['600 20px "Plex Mono"','A0'],['20px DelaKana',S.jp||'ア'],['500 20px Pretendard',S.bio+S.bio2+S.real+S.race+S.sex+S.age+S.tall+S.ko+S.en+S.title+'가A·/']].map(([a,t])=>document.fonts.load(a,t).catch(()=>refetch(a,t)))).then(()=>{cv=ruler();glyphs=new Map}); // 폰트가 온 뒤에는 글자 폭을 새로 잼
const b64c=async u=>{if(!cache.has(u))cache.set(u,await b64(u));return cache.get(u)};
async function fontCSS(){
 const text=[...new Set(draw().replace(/href="[^"]*"/g,'').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)))].map(c=>c.codePointAt(0));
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
 if(S.clear||S.cut){const bust=S.ar<1.8,w=bust?1380:Math.max(900,1750/S.ar);Object.assign(S,{w,x:bust?2190-w:1520-w/2,y:-20})}
 else{const w=Math.max(1345,1080/S.ar);Object.assign(S,{w,x:815+(1345-w)/2,y:(1080-w*S.ar)*.15})}
 S.w0=S.w}

/* 화면 */
const say=t=>$('#msg').textContent=t,idle=()=>say(S.img?'그림을 드래그해서 위치를 맞추세요.':'예시 카드예요. 카드를 눌러 내 그림으로 바꿔 보세요.');
function show(){const b=$('#board');b.className=S.img?'art':'empty';b.innerHTML=draw()}
function form(){
 for(const e of document.querySelectorAll('[data-k]')){const k=e.dataset.k;if(e.type==='checkbox')e.checked=S[k];else e.value=k==='zoom'?Math.round(S.w/S.w0*100):S[k]}
 for(const e of document.querySelectorAll('[name=type]'))e.checked=e.value===S.type;
 $('#roleRow').hidden=S.type!=='holy';
 for(const b of $('#sw').children)b.setAttribute('aria-pressed',b.dataset.c===S.accent);
 $('#imgTools').hidden=$('#unpick').hidden=!S.img;$('#cutRow').hidden=S.clear;$('#tolRow').hidden=S.clear||!S.cut;
 $('#pick').textContent=S.img?'이미지 바꾸기':'이미지 선택';
}
let raf;const redraw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(show);keep();clearTimeout(redraw.t);redraw.t=setTimeout(()=>loadFor().then(show),250)};
const db=new Promise(r=>{try{const q=indexedDB.open('namecard-sister',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
let tm,touched=false;function keep(){touched=true;clearTimeout(tm);tm=setTimeout(async()=>{const d=await db;if(d)try{d.transaction('s','readwrite').objectStore('s').put(S,'card3')}catch{}},400)}

$('#sw').innerHTML=COLORS.map(c=>`<button type="button" data-c="${c}" style="--c:${c}" aria-label="색상 ${c}"></button>`).join('');
$('[data-k=sign]').innerHTML=SIGNS.map((n,i)=>`<option value="${i}">${n}</option>`).join('');

$('#form').addEventListener('submit',e=>e.preventDefault());
$('#form').addEventListener('input',async e=>{const t=e.target,k=t.dataset.k;
 if(t.name==='type'){change(t.value,S.role);if(!S.img){place();await refreshArt()}form();redraw();return idle()}
 if(!k)return;
 if(k==='role'){change(S.type,t.value);form();return redraw()}
 if(k==='zoom'){const w=S.w0*t.value/100,r=w/S.w,cy=S.clear||S.cut?430:540,mx=S.x+S.w/2;S.x=mx-w/2;S.y=cy-(cy-S.y)*r;S.w=w;return redraw()}
 S[k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
 if(k==='jp')S.jpAuto=false;
 if(k==='ko'&&S.jpAuto){S.jp=toKana(S.ko);$('#jp').value=S.jp}
 if(k==='accent')form();
 if(k==='cut'||k==='tol'){if(k==='cut'){place();form()}clearTimeout(cutT);cutT=setTimeout(async()=>{if(await refreshArt())redraw()},k==='tol'?150:0);return}
 redraw()});
let cutT;
// 예시 글은 누르면 통째로 선택돼서 바로 덮어쓸 수 있음
$('#form').addEventListener('focusin',e=>{const k=e.target.dataset.k;if(e.target.select&&example(S.type,S.role)[k]===S[k]&&(e.target.type==='text'||e.target.type==='textarea'))e.target.select()});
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
 const css=await fontCSS(),t=draw().replace('<defs>',()=>`<defs><style>${css}</style>`).replace('<svg ',`<svg width="${W*k}" height="${H*k}" `),url=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'}));
 try{const i=await load(url);await i.decode().catch(()=>0);const c=canvas(W*k,H*k),x=c.getContext('2d');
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
(async()=>{const d=await db;if(d)await new Promise(r=>{const q=d.transaction('s').objectStore('s').get('card3');q.onsuccess=()=>{if(q.result&&!touched)S={...fresh(),...q.result};r()};q.onerror=r});
 try{await refreshArt()}catch{S.img=null;place();try{await refreshArt()}catch{art=null}}form();show();idle();try{await fontsReady;await loadFor()}catch{}show()})();
}
