// 명함 배경 무늬
function paths(d, stroke, width = 1, opacity = 1, fill = 'none') {
  return `<path d="${d}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" fill="${fill}"/>`;
}
function ring(x,y,r,stroke,opacity=1,width=1) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}"/>`;
}
function dot(x,y,r,fill,opacity=1) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;
}
function grid(x,y,w,h,gap,ink,opacity) {
  let d = '';
  for (let offset=0;offset<=w;offset+=gap) d += `M${x+offset} ${y}v${h}`;
  for (let offset=0;offset<=h;offset+=gap) d += `M${x} ${y+offset}h${w}`;
  return paths(d,ink,1,opacity);
}
function flat(d, fill, opacity=1) {
  return paths(d,'none',0,opacity,fill);
}
function cross(x,y,span,ink,opacity=1) {
  return paths(`M${x-span} ${y}h${span*2}m${-span} ${-span}v${span*2}`,ink,1,opacity);
}
function shard(x,y,rotation,size,light,dark,alpha=1) {
  return `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${size})" opacity="${alpha}">${flat('M-1-.7 .88-.25 .35.84Z',dark)}${flat('M-1-.7 .88-.25 -.12.14Z',light)}${paths('M-1-.7 -.12.14 .35.84',light,.012,.75)}</g>`;
}
function ticks(x,y,length,spacing,stroke,opacity=1) {
  let d = '';
  for (let i=0;i<=length/spacing;i++) d += `M${x+i*spacing} ${y}v${i%5===0?13:6}`;
  return paths(d,stroke,1,opacity);
}
const REAR_MOTIFS = {
  abyss(accent) {
    let contours = '';
    for (let index=0;index<16;index++) {
      const y=121+index*33;
      contours += paths(`M590 ${y+45}C795 ${y-158} 944 ${y+188} 1138 ${y+18}S1477 ${y-107} 1690 ${y+54}`,accent,index%5===0?2.2:1,.12+index*.006);
    }
    return contours
      + paths('M1640 731C1380 811 1483 533 1314 510S1057 711 933 591 1046 407 962 323 806 407 767 348',accent,4,.24)
      + paths('M1642 745C1372 823 1465 555 1306 533S1043 727 914 601 1026 417 946 341 798 421 754 364',accent,1,.3)
      + ring(1372,276,219,accent,.16,1)
      + ring(1372,276,231,accent,.10,1);
  },
  halo(accent) {
    return [178,223,272,318].map(r=>ring(1242,339,r,accent,r===272?.36:.18,r===272?1.6:1)).join('')
      + paths('M1242 21 1560 339 1242 657 924 339Z',accent,1,.23);
  },
  void(accent) {
    return dot(1224,371,267,accent,.07)
      + paths('M1028 91A340 340 0 0 1 1553 486 M1478 649A340 340 0 0 1 911 325',accent,1.4,.3)
      + paths('M943 272A294 294 0 0 1 1388 118 M1499 468A294 294 0 0 1 1042 609',accent,3,.16)
      + paths('M809 154h181m29 0h31 M1431 688h-164m-30 0h-16 M862 592l78-27m-111 39-23 8',accent,1.2,.35)
      + [[836,224,-31,40],[1455,128,26,29],[1547,534,-12,55],[1013,705,34,24],[1650,299,40,32]].map(([x,y,rotation,size])=>shard(x,y,rotation,size,'#f8f7fa',accent,.33)).join('');
  },
  weaver(accent) {
    const points=[[711,88],[968,78],[1261,61],[1580,139],[1641,396],[1518,709],[1191,726],[826,672],[670,414],[949,319],[1308,413]];
    const links=[[0,3],[0,5],[0,10],[1,4],[1,6],[1,8],[2,5],[2,7],[2,9],[3,6],[3,8],[3,10],[4,7],[5,9],[6,8],[7,10],[8,10],[9,10]];
    return links.map(([from,to])=>paths(`M${points[from].join(' ')}L${points[to].join(' ')}`,accent,1.2,.25)).join('')
      + points.map(([x,y])=>ring(x,y,5,accent,.45,1.5)+cross(x,y,10,accent,.2)).join('')
      + paths('M591 731Q863 73 1588 257 M606 749Q881 92 1608 273',accent,2,.2)
      + paths('M759 126Q1562 406 994 737',accent,1,.29);
  },
  spore(accent) {
    const cells=[[700,171,67],[827,252,105],[1081,144,91],[1454,174,113],[1528,392,148],[1346,633,97],[1090,685,116],[822,609,88],[698,421,45]];
    return paths('M593 728C790 657 751 497 827 252S1072 277 1081 144 M697 170Q847 159 827 252T1090 685 M827 252Q1292 182 1454 174T1528 392 1346 633 1090 685 M698 421Q822 438 822 609T1090 685',accent,1.6,.3)
      + cells.map(([x,y,radius])=>ring(x,y,radius,accent,.19)+ring(x+5,y-3,radius-9,accent,.11)+dot(x,y,3,accent,.32)).join('')
      + cells.map(([x,y,radius],index)=>dot(x+radius*.73,y-radius*.69,index%2?5:3,accent,.27)).join('')
      + paths('M1088 682q91-82 146-17m-90-8q17-91 59-87 M1484 323q-54-92-117-82m59 21q19-53-5-83',accent,1,.32);
  },
  claude(accent) {
    return paths('M865 122H1515V683H865Z M914 174H1566V633H914Z',accent,1,.26)
      + paths('M838 174v-59h84 M1476 115h46v59 M838 637v53h84 M1476 690h46v-53',accent,3,.42)
      + paths('M749 240h152m-152 15h71 M1482 508h120m-83 16h83 M1041 88v47 M1041 681v46',accent,1.5,.37)
      + paths('M747 365H1580 M1217 83V725',accent,1,.18)
      + ticks(942,663,430,14,accent,.35)
      + cross(865,365,12,accent,.38)+cross(1515,365,12,accent,.38);
  }
};
