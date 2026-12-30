// Motor heráldico: toda bandeira é uma lista de camadas desenhada em SVG.
// x, y, w, h são frações do pano (0 a 1); s é fração da altura.
import {SIMB} from './simbolos.js';
import {PAISES} from './dados-paises.js';

export const FORMAS = {ret:'Retangular',quad:'Quadrada',est:'Estandarte',tri:'Flâmula',cau:'Cauda de andorinha'};
// c cor · C lista de cores · n número · i inteiro · g ângulo · b sim/não · S símbolo · L traços livres
export const CAMADAS = {
fundo:{n:'Fundo liso',p:{c:'c'}},
lh:{n:'Listras horizontais',p:{c:'C'}},
lv:{n:'Listras verticais',p:{c:'C'}},
quad:{n:'Quadrantes',p:{c:'C'}},
diag:{n:'Diagonal',p:{c:'c',e:'n',m:'b'}},
meia:{n:'Metade diagonal',p:{c:'c',m:'b'}},
tri:{n:'Triângulo lateral',p:{c:'c',w:'n'}},
cruz:{n:'Cruz',p:{c:'c',e:'n',x:'n'}},
sautor:{n:'Cruz em X',p:{c:'c',e:'n'}},
los:{n:'Losango',p:{c:'c',x:'n',y:'n',w:'n',h:'n'}},
ret:{n:'Retângulo ou cantão',p:{c:'c',x:'n',y:'n',w:'n',h:'n'}},
disco:{n:'Disco',p:{c:'c',x:'n',y:'n',s:'n'}},
anel:{n:'Anel',p:{c:'c',x:'n',y:'n',s:'n',e:'n'}},
borda:{n:'Borda',p:{c:'c',e:'n'}},
orn:{n:'Borda ornamental',p:{c:'c',e:'n'}},
xad:{n:'Xadrez',p:{c:'c',i:'i'}},
raios:{n:'Raios',p:{c:'c',x:'n',y:'n',i:'i'}},
esc:{n:'Escudo',p:{c:'c',d:'c',x:'n',y:'n',s:'n'}},
manto:{n:'Manto real',p:{c:'c',d:'c',x:'n',y:'n',s:'n'}},
estr:{n:'Círculo de estrelas',p:{c:'c',i:'i',x:'n',y:'n',s:'n',e:'n'}},
grade:{n:'Fileiras de estrelas',p:{c:'c',i:'i',x:'n',y:'n',w:'n',h:'n'}},
uniao:{n:'Cruzes da União',p:{x:'n',y:'n',w:'n',h:'n'}},
simb:{n:'Símbolo',p:{id:'S',c:'c',x:'n',y:'n',s:'n',g:'g',m:'b'}},
livre:{n:'Desenho livre',p:{L:'L'}}
};
const TIPOS=Object.keys(CAMADAS), IDS=Object.keys(SIMB);
const H=200, f1=v=>Math.round(v*10)/10;
const estrela=(x,y,r,rot=0)=>{let d='';for(let i=0;i<10;i++){const a=(-90+rot+i*36)*Math.PI/180,q=i%2?r*.4:r;d+=(i?'L':'M')+f1(x+Math.cos(a)*q)+' '+f1(y+Math.sin(a)*q)}return d+'Z'};
const cor=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
const num=(v,d=0)=>Number.isFinite(+v)?+v:d;
let uid=0;

function camada(k,W){
  const X=v=>f1(num(v)*W),Y=v=>f1(num(v)*H),c=cor(k.c);
  switch(k.t){
  case 'fundo':return`<rect width="${W}" height="${H}" fill="${c}"/>`;
  case 'lh':{const n=k.c.length;return k.c.map((q,i)=>`<rect y="${f1(i*H/n)}" width="${W}" height="${f1(H/n+.6)}" fill="${cor(q)}"/>`).join('')}
  case 'lv':{const n=k.c.length;return k.c.map((q,i)=>`<rect x="${f1(i*W/n)}" width="${f1(W/n+.6)}" height="${H}" fill="${cor(q)}"/>`).join('')}
  case 'quad':return[0,1,2,3].map(i=>`<rect x="${i%2*W/2}" y="${(i>>1)*H/2}" width="${W/2+.5}" height="${H/2+.5}" fill="${cor(k.c[i%k.c.length])}"/>`).join('');
  case 'diag':{const e=num(k.e,.2)*H;return`<path d="${k.m?`M${-e} ${-e/2}L${W+e} ${H+e/2}`:`M${-e} ${H+e/2}L${W+e} ${-e/2}`}" stroke="${c}" stroke-width="${f1(e)}"/>`}
  case 'meia':return`<path d="${k.m?`M0 0L${W} ${H}L0 ${H}Z`:`M${W} 0L${W} ${H}L0 ${H}Z`}" fill="${c}"/>`;
  case 'tri':return`<path d="M0 0L${X(k.w)} ${H/2}L0 ${H}Z" fill="${c}"/>`;
  case 'cruz':{const e=f1(num(k.e,.2)*H);return`<path d="M${X(k.x)} 0V${H}M0 ${H/2}H${W}" stroke="${c}" stroke-width="${e}"/>`}
  case 'sautor':return`<path d="M0 0L${W} ${H}M${W} 0L0 ${H}" stroke="${c}" stroke-width="${f1(num(k.e,.2)*H)}"/>`;
  case 'los':return`<path d="M${X(k.x-k.w/2)} ${Y(k.y)}L${X(k.x)} ${Y(k.y-k.h/2)}L${X(k.x+k.w/2)} ${Y(k.y)}L${X(k.x)} ${Y(k.y+k.h/2)}Z" fill="${c}"/>`;
  case 'ret':return`<rect x="${X(k.x)}" y="${Y(k.y)}" width="${X(k.w)}" height="${Y(k.h)}" fill="${c}"/>`;
  case 'disco':return`<circle cx="${X(k.x)}" cy="${Y(k.y)}" r="${Y(k.s/2)}" fill="${c}"/>`;
  case 'anel':return`<circle cx="${X(k.x)}" cy="${Y(k.y)}" r="${Y(k.s/2)}" fill="none" stroke="${c}" stroke-width="${f1(num(k.e,.05)*H)}"/>`;
  case 'borda':{const e=f1(num(k.e,.08)*H);return`<rect x="${e/2}" y="${e/2}" width="${W-e}" height="${H-e}" fill="none" stroke="${c}" stroke-width="${e}"/>`}
  case 'orn':{const e=num(k.e,.09)*H;let d='';const nx=Math.round(W/e/1.3),ny=Math.round(H/e/1.3);const lo=(x,y)=>`M${f1(x-e*.42)} ${f1(y)}L${f1(x)} ${f1(y-e*.42)}L${f1(x+e*.42)} ${f1(y)}L${f1(x)} ${f1(y+e*.42)}Z`;
    for(let i=0;i<=nx;i++){const x=e*.7+i*(W-e*1.4)/nx;d+=lo(x,e*.7)+lo(x,H-e*.7)}for(let j=1;j<ny;j++){const y=e*.7+j*(H-e*1.4)/ny;d+=lo(e*.7,y)+lo(W-e*.7,y)}
    return`<path d="${d}" fill="${c}"/><rect x="${f1(e*1.45)}" y="${f1(e*1.45)}" width="${f1(W-e*2.9)}" height="${f1(H-e*2.9)}" fill="none" stroke="${c}" stroke-width="${f1(e*.16)}"/>`}
  case 'xad':{const n=Math.max(2,num(k.i,6)|0),q=H/n,m=Math.ceil(W/q);let d='';for(let i=0;i<m;i++)for(let j=0;j<n;j++)if((i+j)%2)d+=`M${f1(i*q)} ${f1(j*q)}h${f1(q)}v${f1(q)}h${f1(-q)}Z`;return`<path d="${d}" fill="${c}"/>`}
  case 'raios':{const n=Math.max(3,num(k.i,12)|0),cx=X(k.x),cy=Y(k.y),R=W+H;let d='';for(let i=0;i<n;i++){const a=(i*2)*Math.PI/n,b=(i*2+1)*Math.PI/n;d+=`M${cx} ${cy}L${f1(cx+Math.cos(a)*R)} ${f1(cy+Math.sin(a)*R)}L${f1(cx+Math.cos(b)*R)} ${f1(cy+Math.sin(b)*R)}Z`}return`<path d="${d}" fill="${c}"/>`}
  case 'esc':{const s=num(k.s,.5)*H,x=X(k.x),y=Y(k.y),w=s*.42;return`<path d="M${f1(x-w)} ${f1(y-s/2)}H${f1(x+w)}V${f1(y+s*.05)}C${f1(x+w)} ${f1(y+s*.3)} ${f1(x+w*.45)} ${f1(y+s*.42)} ${x} ${f1(y+s/2)}C${f1(x-w*.45)} ${f1(y+s*.42)} ${f1(x-w)} ${f1(y+s*.3)} ${f1(x-w)} ${f1(y+s*.05)}Z" fill="${c}" stroke="${cor(k.d)}" stroke-width="${f1(s*.05)}"/>`}
  case 'manto':{const s=num(k.s,.8)*H,x=X(k.x),y=Y(k.y),q=(a,b)=>f1(x+a*s)+' '+f1(y+b*s);return`<path d="M${q(0,-.5)}C${q(-.2,-.46)} ${q(-.42,-.42)} ${q(-.52,-.26)}C${q(-.44,-.2)} ${q(-.47,.2)} ${q(-.58,.42)}C${q(-.36,.5)} ${q(-.16,.4)} ${q(0,.5)}C${q(.16,.4)} ${q(.36,.5)} ${q(.58,.42)}C${q(.47,.2)} ${q(.44,-.2)} ${q(.52,-.26)}C${q(.42,-.42)} ${q(.2,-.46)} ${q(0,-.5)}Z" fill="${c}" stroke="${cor(k.d)}" stroke-width="${f1(s*.035)}"/><path d="M${q(0,-.4)}C${q(-.18,-.34)} ${q(-.3,-.24)} ${q(-.33,-.08)}C${q(-.33,.1)} ${q(-.34,.24)} ${q(-.4,.35)}C${q(-.24,.38)} ${q(-.12,.32)} ${q(0,.38)}C${q(.12,.32)} ${q(.24,.38)} ${q(.4,.35)}C${q(.34,.24)} ${q(.33,.1)} ${q(.33,-.08)}C${q(.3,-.24)} ${q(.18,-.34)} ${q(0,-.4)}Z" fill="#f4eedd"/>`}
  case 'estr':{const n=Math.max(1,num(k.i,8)|0),r=num(k.s,.6)*H/2,e=num(k.e,.05)*H;let d='';for(let i=0;i<n;i++){const a=(-90+i*360/n)*Math.PI/180;d+=estrela(X(k.x)+Math.cos(a)*r,Y(k.y)+Math.sin(a)*r,e)}return`<path d="${d}" fill="${c}"/>`}
  case 'grade':{const n=Math.max(1,num(k.i,8)|0),w=num(k.w,.4)*W,h=num(k.h,.5)*H,cols=Math.max(1,Math.round(Math.sqrt(n*w/h))),lin=Math.ceil(n/cols),e=Math.min(w/cols,h/lin)*.38;let d='';for(let i=0;i<n;i++){const l=i/cols|0,na=l===lin-1?n-l*cols:cols;d+=estrela(X(k.x)+(i%cols+.5)*w/na,Y(k.y)+(l+.5)*h/lin,e)}return`<path d="${d}" fill="${c}"/>`}
  case 'uniao':{const x=X(k.x),y=Y(k.y),w=X(k.w),h=Y(k.h),id='u'+(++uid);const p=(a,b)=>`${f1(x+a*w)} ${f1(y+b*h)}`;return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1d2f6f"/><path d="M${p(0,0)}L${p(1,1)}M${p(1,0)}L${p(0,1)}" stroke="#fff" stroke-width="${f1(h*.2)}"/><path d="M${p(-.01,.035)}L${p(.5,.535)}M${p(1,.965)}L${p(.5,.465)}M${p(1,-.035)}L${p(.5,.465)}M${p(0,1.035)}L${p(.5,.535)}" stroke="#c8102e" stroke-width="${f1(h*.067)}"/><path d="M${p(.5,0)}L${p(.5,1)}M${p(0,.5)}L${p(1,.5)}" stroke="#fff" stroke-width="${f1(h*.333)}"/><path d="M${p(.5,0)}L${p(.5,1)}M${p(0,.5)}L${p(1,.5)}" stroke="#c8102e" stroke-width="${f1(h*.2)}"/></g>`}
  case 'simb':{const q=SIMB[k.id];if(!q)return'';const s=num(k.s,.5)*H/512;return`<path transform="translate(${X(k.x)} ${Y(k.y)}) rotate(${num(k.g)}) scale(${(k.m?-s:s).toFixed(4)} ${s.toFixed(4)}) translate(-256 -256)" d="${q.d}" fill="${c}"/>`}
  case 'livre':return(k.L||[]).map(l=>{const p=l.p,cc=cor(l.c);if(l.f){let d='';for(let i=0;i<p.length;i+=2)d+=(i?'L':'M')+X(p[i])+' '+Y(p[i+1]);return`<path d="${d}Z" fill="${cc}"/>`}
      let d='M'+X(p[0])+' '+Y(p[1]);if(p.length===2)d+='h.1';for(let i=2;i<p.length;i+=2)d+='L'+X(p[i])+' '+Y(p[i+1]);return`<path d="${d}" fill="none" stroke="${cc}" stroke-width="${f1(num(l.w,.03)*H)}" stroke-linecap="round" stroke-linejoin="round"/>`}).join('');
  }return''}

export const largura=b=>b.f==='quad'?200:b.f==='est'?130:f1(H*Math.max(.5,Math.min(2.6,num(b.r,1.5))));
export function svg(b,{extra='',cls='bnd',alt=''}={}){
  const W=largura(b),id='c'+(++uid),forma=b.f==='tri'?`M0 0L${W} ${H/2}L0 ${H}Z`:b.f==='cau'?`M0 0H${W}L${W*.78} ${H/2}L${W} ${H}H0Z`:`M0 0H${W}V${H}H0Z`;
  return`<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt.replace(/["<&]/g,'')}" ${extra}><clipPath id="${id}"><path d="${forma}"/></clipPath><g clip-path="url(#${id})">${b.k.map(k=>camada(k,W)).join('')}</g></svg>`}
const cacheImg=new Map();
export function imagem(b,chave){ // para desenhar no mapa
  let i=cacheImg.get(chave);if(i)return i;i=new Image();const W=largura(b);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(b,{extra:`width="${W}" height="${H}"`}));cacheImg.set(chave,i);if(cacheImg.size>500)cacheImg.delete(cacheImg.keys().next().value);return i}

// ---------- cores ----------
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
export const mistura=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
const lum=h=>{const[r,g,b]=rgb(h);return(.299*r+.587*g+.114*b)/255};
export const sobre=(f,...op)=>{op.push('#ffffff','#1a1a1a');return op.find(c=>Math.abs(lum(c)-lum(f))>.34)||(lum(f)>.5?'#1a1a1a':'#ffffff')};
const viva=cs=>cs.find(c=>lum(c)<.78&&lum(c)>.13&&Math.max(...rgb(c))-Math.min(...rgb(c))>40)||cs[0];
const OURO='#d9a441',CARM='#b3202a',MARF='#f4eedd',PRETO='#1c1c1f',PRATA='#c9d1d6',PETR='#0f4c5c';

// ---------- desenho básico de cada país ----------
function campo(des,[a,b,c]){switch(des){
  case 'h3':return[{t:'lh',c:[a,b,c]}];case 'v3':return[{t:'lv',c:[a,b,c]}];case 'h2':return[{t:'lh',c:[a,b]}];case 'v2':return[{t:'lv',c:[a,b]}];
  case 'h5':return[{t:'lh',c:[a,b,c,b,a]}];case 'h7':return[{t:'lh',c:[b,a,b,a,b,a,b]}];
  case 'losango':return[{t:'fundo',c:a},{t:'los',c:b,x:.5,y:.5,w:.88,h:.86}];
  case 'cantao':return[{t:'lh',c:[a,b,a,b,a,b,a]},{t:'ret',c,x:0,y:0,w:.42,h:.571}];
  case 'saltire':return[{t:'fundo',c:a},{t:'sautor',c:b,e:.2}];case 'disco':return[{t:'fundo',c:a},{t:'disco',c:b,x:.5,y:.5,s:.62}];
  case 'borda':return[{t:'fundo',c:a},{t:'borda',c:b,e:.12}];case 'ch':return[{t:'lh',c:[a,b]},{t:'tri',c,w:.42}];case 'tri':return[{t:'fundo',c:a},{t:'tri',c:b,w:.5}];
  case 'cruz':return[{t:'fundo',c:a},{t:'cruz',c:b,e:.22,x:.5}];case 'cruzc':return[{t:'fundo',c:a},{t:'ret',c:b,x:.41,y:.2,w:.18,h:.6},{t:'ret',c:b,x:.3,y:.36,w:.4,h:.28}];
  case 'nord':return[{t:'fundo',c:a},{t:'cruz',c:b,e:.2,x:.36}];case 'quad':return[{t:'quad',c:[a,b,b,a]}];case 'diag':return[{t:'fundo',c:a},{t:'meia',c:b},{t:'diag',c,e:.12}];
  case 'pal':return[{t:'lv',c:[a,b,b,a]}];case 'raios':return[{t:'fundo',c:a},{t:'raios',c:b,x:.5,y:.6,i:12}];case 'xadrez':return[{t:'fundo',c:a},{t:'xad',c:b,i:6}];
  case 'escudo':return[{t:'lh',c:[a,a,b,a,a]},{t:'los',c,x:.5,y:.5,w:.34,h:.9}];case 'uniao':return[{t:'uniao',x:0,y:0,w:1,h:1}];
  default:return[{t:'fundo',c:a}]}}
const ASTRO={tur:'moon',ara:'moon',sah:'moon',per:'heraldic-sun',mal:'concentric-crescents',lus:'cruz-latina',esp:'cruz-latina',ita:'keyring',fra:'cruz-latina',ale:'cruz-latina',ing:'cruz-latina',nor:'cruz-latina',esl:'cruz-latina',gre:'cruz-latina',rom:'cruz-latina',hun:'cruz-latina',eti:'cruz-latina',ind:'sol-raiado',tib:'lotus-flower',bir:'lotus-flower',tai:'lotus-flower',chi:'heraldic-sun',vie:'heraldic-sun',cor:'yin-yang',jap:'meio-sol',mon:'sun',nat:'sol-raiado',pol:'polar-star'};
const sim=(id,c,x,y,s,g)=>({t:'simb',id,c,x,y,s,g:g||0});

// 6 ideologias × 5 versões, sempre com as cores, o desenho e o símbolo do país
export function gera(p,ideo,v,n=8){
  const [a,b,c]=p.cores,cam=campo(p.des,p.cores),S=p.simb,A=viva(p.cores),B=viva([c,b,a])===A?sobre(A,b,c):viva([c,b,a]),N=Math.max(3,Math.min(24,n)),AE=mistura(A,PRETO,.45),astro=ASTRO[p.cul]||'sol-raiado';
  const o=(k,r=1.5)=>({r,f:'ret',k});
  if(ideo==='M')switch(v){
    case 0:return o([...cam,{t:'esc',c:MARF,d:OURO,x:.5,y:.56,s:.56},sim(S,A,.5,.54,.36),sim('crown',OURO,.5,.18,.24)]);
    case 1:return o([{t:'fundo',c:A},{t:'borda',c:mistura(A,PRETO,.3),e:.05},sim(S,sobre(A,OURO,b),.5,.56,.66),sim('queen-crown',sobre(A,OURO),.5,.15,.2)]);
    case 2:return o([{t:'quad',c:[A,MARF,MARF,A]},sim(S,sobre(A,OURO,b),.25,.25,.32),sim(S,sobre(A,OURO,b),.75,.75,.32),sim('castle',B===MARF?A:sobre(MARF,B),.75,.25,.3),sim('crown',sobre(MARF,B,A),.25,.75,.3),{t:'disco',c:AE,x:.5,y:.5,s:.44},{t:'estr',c:OURO,i:N,x:.5,y:.5,s:.35,e:.024},sim('crown',OURO,.5,.5,.2)]);
    case 3:return o([...cam,{t:'borda',c:OURO,e:.06},{t:'manto',c:AE,d:OURO,x:.5,y:.57,s:.74},sim(S,A,.5,.58,.4),sim('imperial-crown',OURO,.5,.16,.22)]);
    default:return o([...cam,{t:'disco',c:MARF,x:.17,y:.27,s:.38},{t:'anel',c:A,x:.17,y:.27,s:.34,e:.02},sim('crown',A,.17,.27,.24)])}
  if(ideo==='R')switch(v){
    case 0:return['fundo','borda','liso','disco'].includes(p.des)||p.des==='uniao'?o([{t:'lv',c:[A,sobre(A,b,MARF),B]}]):o(p.des==='losango'?[...cam,{t:'disco',c,x:.5,y:.5,s:.42},sim('estrela5',MARF,.5,.5,.26)]:[...cam,sim('estrela5',sobre(p.des==='v3'||p.des==='h3'?b:a,B,A),.5,.5,.18)]);
    case 1:return o([...cam,{t:'disco',c:MARF,x:.5,y:.5,s:.6},{t:'anel',c:A,x:.5,y:.5,s:.54,e:.025},sim(S,A,.5,.5,.42)]);
    case 2:return p.des==='losango'?o([...cam,{t:'disco',c,x:.5,y:.5,s:.52},{t:'estr',c:MARF,i:N,x:.5,y:.5,s:.38,e:.03},sim(S,b,.5,.5,.24)]):o([{t:'lh',c:[A,sobre(A,MARF),A,sobre(A,MARF),A,sobre(A,MARF),A]},{t:'ret',c:B===A?AE:B,x:0,y:0,w:.44,h:.571},{t:'grade',c:sobre(B===A?AE:B,MARF,OURO),i:N,x:.02,y:.03,w:.4,h:.51}]);
    case 3:return o([...cam,{t:'disco',c:AE,x:.5,y:.5,s:.74},sim('sol-raiado',OURO,.5,.5,.72),{t:'disco',c:MARF,x:.5,y:.5,s:.36},sim(S,A,.5,.5,.28),{t:'estr',c:OURO,i:5,x:.5,y:.5,s:.9,e:.035}]);
    default:return o([{t:'fundo',c:sobre(A,MARF)},{t:'ret',c:A,x:0,y:0,w:.36,h:1},{t:'ret',c:B===A?AE:B,x:.36,y:.62,w:.64,h:.38},{t:'disco',c:sobre(A,b,OURO),x:.18,y:.5,s:.3}],1.6)}
  if(ideo==='S')switch(v){
    case 0:return o([{t:'fundo',c:CARM},{t:'ret',c:A,x:0,y:0,w:.1,h:1},sim('big-gear',OURO,.53,.5,.8),{t:'disco',c:CARM,x:.53,y:.5,s:.42},sim(S,OURO,.53,.5,.34)]);
    case 1:return o([{t:'lh',c:[CARM,A===CARM?AE:A]},sim('wheat',OURO,.5,.5,.6),sim('estrela5',OURO,.5,.15,.2)]);
    case 2:return o([{t:'fundo',c:CARM},{t:'estr',c:OURO,i:N,x:.5,y:.5,s:.74,e:.045},sim(S,OURO,.5,.5,.44),{t:'ret',c:A,x:0,y:.92,w:1,h:.08}]);
    case 3:return o([{t:'fundo',c:CARM},{t:'borda',c:A===CARM?AE:A,e:.07},sim('laurels',OURO,.5,.54,.86),sim('wireframe-globe',MARF,.5,.5,.42),sim('estrela5',OURO,.5,.16,.18)],1.7);
    default:return o([{t:'fundo',c:CARM},{t:'meia',c:A===CARM?AE:A,m:1},{t:'diag',c:OURO,e:.08,m:1},{t:'disco',c:MARF,x:.74,y:.3,s:.26}],1.7)}
  if(ideo==='A')switch(v){ // sempre com escudos, faixas e chevrons, nunca disco branco sobre vermelho
    case 0:return o([{t:'fundo',c:AE},{t:'lh',c:[AE,A,AE]},sim('laurels',OURO,.5,.54,.84),{t:'esc',c:MARF,d:OURO,x:.5,y:.5,s:.52},sim('broadsword',AE,.5,.48,.4,0)]);
    case 1:return o([{t:'fundo',c:A},{t:'diag',c:sobre(A,b,MARF),e:.36},{t:'diag',c:AE,e:.24},sim(S,OURO,.5,.5,.36)]);
    case 2:return o([{t:'fundo',c:sobre(AE,MARF)},{t:'ret',c:AE,x:0,y:0,w:.27,h:1},{t:'ret',c:AE,x:.73,y:0,w:.27,h:1},{t:'ret',c:A,x:.27,y:0,w:.03,h:1},{t:'ret',c:A,x:.7,y:0,w:.03,h:1},sim(S,A,.5,.5,.56)]);
    case 3:return o([{t:'fundo',c:AE},{t:'borda',c:PRATA,e:.06},{t:'orn',c:PRATA,e:.07},{t:'esc',c:A,d:PRATA,x:.5,y:.52,s:.62},sim(S,sobre(A,PRATA),.5,.49,.38),sim('crenel-crown',PRATA,.5,.17,.16)]);
    default:return o([{t:'fundo',c:AE},{t:'tri',c:A,w:.62},{t:'tri',c:sobre(A,b,PRATA),w:.4},{t:'tri',c:AE,w:.24},{t:'ret',c:PRATA,x:.62,y:.47,w:.38,h:.06}],1.7)}
  if(ideo==='T')switch(v){
    case 0:return o([{t:'fundo',c:AE},{t:'raios',c:mistura(AE,A,.45),x:.5,y:.5,i:16},sim(astro,OURO,.5,.5,.68)]);
    case 1:return o([{t:'fundo',c:A},{t:'orn',c:sobre(A,OURO,MARF),e:.085},sim(astro,sobre(A,MARF,OURO),.5,.44,.44),{t:'ret',c:sobre(A,OURO,MARF),x:.28,y:.74,w:.44,h:.025},{t:'los',c:sobre(A,OURO,MARF),x:.5,y:.753,w:.05,h:.07}]);
    case 2:return o([{t:'lv',c:[A,MARF]},{t:'disco',c:AE,x:.5,y:.5,s:.62},{t:'estr',c:OURO,i:N,x:.5,y:.5,s:.52,e:.022},sim(S,MARF,.5,.5,.36)]);
    case 3:return o([{t:'lh',c:[A,MARF,MARF,A]},{t:'disco',c:B===A?AE:B,x:.5,y:.5,s:.66},sim(astro,sobre(B===A?AE:B,OURO,MARF),.5,.5,.5)]);
    default:return o([{t:'fundo',c:MARF},sim(astro,AE,.5,.5,.6)])}
  switch(v){ // C
    case 0:return o([{t:'fundo',c:PETR},{t:'ret',c:A,x:0,y:.82,w:1,h:.18},{t:'ret',c:PRATA,x:0,y:.79,w:1,h:.03},sim('rosa-ventos',PRATA,.5,.4,.7)]);
    case 1:return o([{t:'fundo',c:MARF},{t:'ret',c:PETR,x:0,y:0,w:.32,h:.48},{t:'ret',c:PRATA,x:.34,y:0,w:.32,h:.48},{t:'ret',c:A,x:.68,y:0,w:.32,h:.48},{t:'ret',c:A,x:0,y:.52,w:.32,h:.48},{t:'ret',c:PETR,x:.34,y:.52,w:.32,h:.48},{t:'ret',c:PRATA,x:.68,y:.52,w:.32,h:.48},{t:'disco',c:MARF,x:.5,y:.5,s:.46},sim(S,PETR,.5,.5,.34)]);
    case 2:return o([{t:'lh',c:[PETR,PETR,A]},{t:'estr',c:PRATA,i:N,x:.5,y:.42,s:.68,e:.032},sim('anchor',MARF,.5,.42,.46)]);
    case 3:return o([{t:'fundo',c:PETR},{t:'ret',c:PRATA,x:0,y:.12,w:1,h:.02},{t:'ret',c:sobre(PETR,A,OURO),x:0,y:.17,w:1,h:.03},{t:'ret',c:PRATA,x:0,y:.86,w:1,h:.02},{t:'ret',c:sobre(PETR,A,OURO),x:0,y:.8,w:1,h:.03},sim('orbitas',MARF,.5,.5,.6)],1.7);
    default:return o([{t:'fundo',c:MARF},{t:'ret',c:PETR,x:0,y:0,w:.14,h:1},{t:'ret',c:PETR,x:.86,y:0,w:.14,h:1},{t:'ret',c:A,x:.17,y:0,w:.03,h:1},{t:'ret',c:A,x:.8,y:0,w:.03,h:1},{t:'anel',c:PETR,x:.5,y:.5,s:.44,e:.045},{t:'disco',c:A,x:.5,y:.5,s:.2}],1.7)}}

// ---------- bandeiras de 1828 desenhadas à mão ----------
const V='#c8242b',Z='#1d3f94',W_='#ffffff',Y_='#f2c12e',G='#1f7a4a',K='#1a1a1a',lh=(...c)=>({t:'lh',c}),lv=(...c)=>({t:'lv',c}),fd=c=>({t:'fundo',c}),rt=(c,x,y,w,h)=>({t:'ret',c,x,y,w,h}),dc=(c,x,y,s)=>({t:'disco',c,x,y,s}),br=(c,e)=>({t:'borda',c,e}),un=(x,y,w,h)=>({t:'uniao',x,y,w,h}),es=(c,d,x,y,s)=>({t:'esc',c,d,x,y,s}),es2=(c,i,x,y,s,e)=>({t:'estr',c,i,x,y,s,e}),cz=(c,e,x)=>({t:'cruz',c,e,x});
const nord=(a,b)=>[fd(a),cz(b,.2,.36)];
export const HIST={
ITA:[1.5,lv('#1f7a4a',W_,V),es(V,Z,.5,.5,.4),rt(W_,.485,.34,.03,.28),rt(W_,.42,.44,.16,.05)],DEU:[1.5,lh(K,W_,V)],PBO:[1.5,fd(V),es(G,Y_,.36,.5,.34),es('#7ab6e0',Y_,.5,.5,.34),es(Y_,Y_,.64,.5,.34),sim('laurels',Y_,.5,.56,.8)],TUR:[1.5,fd(V),sim('moon',W_,.4,.5,.56),sim('estrela5',W_,.6,.5,.2)],
BRA:[1.45,fd('#1f8a3f'),{t:'los',c:Y_,x:.5,y:.5,w:.98,h:.98},sim('laurels','#2f7a35',.5,.56,.72),es('#1f8a3f',Y_,.5,.53,.46),{t:'anel',c:Z,x:.5,y:.51,s:.3,e:.05},es2(W_,19,.5,.51,.3,.013),sim('wireframe-globe',Y_,.5,.51,.24),rt(V,.492,.42,.016,.19),rt(V,.46,.5,.08,.02),sim('crown',Y_,.5,.21,.2)],
ARG:[1.5,lh('#7ab6e0',W_,'#7ab6e0'),sim('sol-raiado','#d99a26',.5,.5,.3)],URU:[1.5,lh(W_,'#7ab6e0',W_,'#7ab6e0',W_,'#7ab6e0',W_,'#7ab6e0',W_),rt(W_,0,0,.34,.555),sim('sol-raiado','#d99a26',.17,.27,.44)],
CHL:[1.5,lh(W_,'#d3232e'),rt(Z,0,0,.333,.5),sim('estrela5',W_,.166,.25,.32)],BOL:[1.5,lh(Y_,V,G),sim('laurels',G,.5,.5,.32),sim('estrela5',Y_,.5,.5,.12)],PER:[1.5,lv(V,W_,V),sim('laurels',G,.5,.53,.44),es('#8fc7e0',Y_,.5,.52,.26),sim('sun','#d99a26',.5,.27,.16)],
GCO:[1.5,lh('#f5c518',Z,'#cf2435'),es(W_,'#d99a26',.5,.5,.4),sim('cornucopia','#d99a26',.5,.45,.2),sim('bow-arrow',V,.5,.6,.14)],PAR:[1.67,lh(V,W_,Z),dc(W_,.5,.5,.3),{t:'anel',c:G,x:.5,y:.5,s:.27,e:.02},sim('estrela5',Y_,.5,.5,.14)],
HAI:[1.6,lh(Z,V),es(W_,W_,.5,.5,.36),sim('palm-tree',G,.5,.5,.3)],USA:[1.9,lh('#b22234',W_,'#b22234',W_,'#b22234',W_,'#b22234',W_,'#b22234',W_,'#b22234',W_,'#b22234'),rt('#3c3b6e',0,0,.4,.54),{t:'grade',c:W_,i:24,x:.02,y:.03,w:.36,h:.48}],
MEX:[1.6,lv('#0f6b45',W_,V),sim('eagle-emblem','#7a5326',.5,.45,.38),sim('cactus','#2f7a35',.5,.7,.2)],CAM:[1.6,lh('#4d97d1',W_,'#4d97d1'),{t:'anel',c:'#d99a26',x:.5,y:.5,s:.3,e:.015},sim('mountains','#2f7a35',.5,.52,.2),sim('sun','#d99a26',.5,.41,.09)],
HAW:[1.9,lh(W_,V,Z,W_,V,Z,W_,V,Z),un(0,0,.45,.555)],MSQ:[1.5,lh(Z,W_,Z,W_,Z,W_,Z,W_),un(0,0,.4,.5)],HBC:[1.9,fd('#b5212a'),un(0,0,.42,.5),rt(W_,.62,.68,.28,.05),sim('beaver',W_,.76,.45,.34)],
CHK:[1.6,fd('#1f3f93'),br('#d97a1f',.08),es2('#d97a1f',7,.5,.5,.62,.07),sim('seven-pointed-star',W_,.5,.5,.26)],
GBR:[2,un(0,0,1,1)],EIC:[2,lh(V,W_,V,W_,V,W_,V,W_,V,W_,V,W_,V),un(0,0,.42,.54)],ION:[2,fd(Z),br(V,.06),un(0,0,.4,.45),sim('lion',Y_,.68,.55,.5)],HAN:[1.5,lh(Y_,W_)],LIB:[1.9,lh(V,W_,V,W_,V,W_,V),rt('#1d2f6f',0,0,.36,.57),rt(W_,.155,.1,.05,.37),rt(W_,.08,.23,.2,.1)],
FRA:[1.5,fd(W_),sim('fleur-de-lys','#d9a441',.3,.3,.2),sim('fleur-de-lys','#d9a441',.7,.3,.2),sim('fleur-de-lys','#d9a441',.18,.6,.2),sim('fleur-de-lys','#d9a441',.82,.6,.2),es(Z,'#d9a441',.5,.56,.42),sim('fleur-de-lys','#d9a441',.46,.47,.12),sim('fleur-de-lys','#d9a441',.54,.47,.12),sim('fleur-de-lys','#d9a441',.5,.61,.12),sim('queen-crown','#d9a441',.5,.24,.2)],
ESP:[1.5,lh('#b5212a',Y_,Y_,'#b5212a'),es(V,'#d99a26',.33,.52,.3),sim('castle',Y_,.33,.5,.17),sim('crown','#d99a26',.33,.3,.13)],POR:[1.5,fd(W_),es(V,'#d9a441',.5,.56,.5),es(W_,W_,.5,.55,.3),es2(Z,5,.5,.54,.13,.03),sim('crown','#d9a441',.5,.22,.2)],
NLD:[1.5,lh('#c8242b',W_,Z)],BEL:[1.2,lv(K,Y_,'#d3232e')],PRU:[1.5,lh(K,W_,W_,W_,K),sim('eagle-emblem',K,.46,.5,.52)],AUT:[1.5,lh(K,Y_),sim('eagle-emblem',V,.5,.5,.5),sim('imperial-crown',V,.5,.16,.16)],
BAV:[1.5,fd(W_),{t:'xad',c:'#4f9fd6',i:7}],SAX:[1.5,lh(W_,'#1f8a3f')],WUR:[1.5,lh(K,V)],BAD:[1.5,lh(V,Y_)],HES:[1.5,lh(V,W_,V)],HEK:[1.5,lh(V,W_)],NAS:[1.5,lh(Z,'#e8872b')],OLD:[1.5,fd(Z),cz(V,.18,.5)],BRW:[1.5,lh('#2f7fc4',Y_)],MEC:[1.5,lh('#2f7fc4',W_,V)],THU:[1.5,lh(G,Y_)],HSA:[1.5,fd(V),sim('castle',W_,.5,.5,.68)],
KRA:[1.5,lh(W_,'#2f7fc4')],CPL:[1.5,lh(W_,V),rt(W_,0,0,.4,.5),sim('eagle-emblem',K,.2,.25,.36)],SUI:[1,fd('#d3232e'),rt(W_,.4,.18,.2,.64),rt(W_,.18,.4,.64,.2)],SAR:[1.5,fd(Z),rt(V,0,0,.42,.5),rt(W_,0,.2,.42,.1),rt(W_,.17,0,.07,.5)],PMA:[1.5,{t:'quad',c:[Y_,V,V,Y_]}],MOD:[1.5,lh(V,Z,Z,V),sim('eagle-emblem',W_,.5,.5,.4)],LUC:[1.5,lh(Y_,V)],
TUS:[1.5,lh(V,W_,V),es(V,'#d9a441',.5,.5,.32),rt(W_,.46,.47,.08,.05)],PAP:[1.5,lv(Y_,W_),sim('keyring','#b98a2a',.75,.52,.4),sim('pope-crown'in SIMB?'pope-crown':'crown','#b98a2a',.75,.22,.2)],TSI:[1.5,fd(W_),es(Z,'#d9a441',.5,.55,.44),sim('fleur-de-lys',Y_,.5,.53,.26),sim('crown','#d9a441',.5,.23,.2)],
SWE:[1.6,...nord('#1f5fa8',Y_),rt(V,0,0,.26,.4),{t:'sautor',c:W_,e:0}],NOR:[1.6,...nord('#1f5fa8',Y_),rt(V,0,0,.26,.4),rt(W_,0,.16,.26,.08),rt(W_,.11,0,.04,.4)],DNK:[1.32,...nord('#c8102e',W_)],FIN:[1.5,lh(W_,Z,V),sim('bear-head',Z,.17,.17,.26)],RUS:[1.5,lh(W_,Z,V)],
OTT:[1.5,fd(V),sim('moon',W_,.42,.5,.6),sim('estrela8',W_,.64,.5,.28)],GRE:[1.5,lh('#1f5fa8',W_,'#1f5fa8',W_,'#1f5fa8',W_,'#1f5fa8',W_,'#1f5fa8'),rt('#1f5fa8',0,0,.37,.555),rt(W_,.15,0,.074,.555),rt(W_,0,.222,.37,.111)],SER:[1.5,lh(V,Z,W_),es(V,W_,.5,.5,.4),sim('cruz-latina',W_,.5,.48,.24)],MNE:[1.5,fd(V),br(W_,.07),sim('cruz-latina',W_,.5,.5,.56)],WAL:[1.5,lh(V,Y_,Z),sim('hawk-emblem',K,.5,.5,.44)],MOL:[1.5,lh(Z,V),sim('buffalo-head',Y_,.5,.5,.5)],
EGY:[1.5,fd(V),sim('moon',W_,.42,.5,.56),sim('estrela5',W_,.62,.5,.2)],TUN:[1.5,lh(Z,V,G,V,Z),sim('moon',W_,.5,.5,.3)],TRI:[1.5,lh(V,G,V,W_,V,G,V)],ALG:[1.5,fd(V),sim('crossed-sabres',Y_,.5,.5,.6)],MAR:[1.5,fd('#b5212a')],OMA:[1.5,fd('#b5212a')],TRU:[1.5,fd(V),br(W_,.12)],BHR:[1.5,lv(W_,V,V,V)],PRS:[1.6,fd(W_),br(G,.09),sim('sol-raiado','#d9a441',.5,.36,.4),sim('lion','#c98a2a',.5,.58,.46)],
NEJ:[1.5,fd(G),rt(W_,0,0,.18,1),sim('crossed-swords',W_,.6,.56,.4)],CIR:[1.5,fd(G),sim('crossed-swords',Y_,.5,.62,.4),es2(Y_,12,.5,.42,.6,.035)],BUK:[1.5,fd(G),br('#d9a441',.06),sim('moon','#d9a441',.72,.5,.4)],SIK:[1.6,fd('#e8872b'),{t:'tri',c:'#e8872b',w:1},sim('swords-emblem',Z,.34,.5,.5)],NEP:[1.1,fd(V),br(Z,.05),sim('moon',W_,.3,.28,.3),sim('sun',W_,.34,.68,.34)],
SIA:[1.5,fd(V),dc(W_,.5,.5,.7),{t:'anel',c:V,x:.5,y:.5,s:.6,e:.02},sim('elephant',V,.5,.52,.42)],BUR:[1.5,fd(W_),dc(V,.5,.5,.68),sim('swan',Y_,.5,.5,.46)],VIE:[1.5,fd(Y_),br(V,.07),sim('dragon-spiral',V,.5,.5,.6)],KHM:[1.5,fd(Z),br(V,.12),sim('greek-temple',W_,.5,.5,.48)],
QNG:[1.5,fd(Y_),sim('spiked-dragon-head','#1d5fae',.55,.52,.72),dc(V,.18,.24,.18)],KOR:[1.5,fd(W_),sim('yin-yang',V,.5,.5,.5),rt(K,.1,.14,.13,.025),rt(K,.1,.19,.13,.025),rt(K,.1,.24,.13,.025),rt(K,.77,.78,.13,.025),rt(K,.77,.83,.13,.025)],JAP:[1.5,fd(W_),dc('#c8242b',.5,.5,.6)],RYU:[1.5,fd(W_),sim('triple-yin',V,.5,.5,.62)],TIB:[1.5,fd(V),{t:'raios',c:Z,x:.5,y:.7,i:12},sim('mountaintop',W_,.5,.72,.6),sim('sun',Y_,.5,.32,.26)],
ETH:[1.6,lh(G,Y_,V),sim('lion','#7a4a1a',.5,.5,.5)],SOK:[1.5,fd(G),sim('moon',W_,.5,.5,.5)],ZUL:[1.5,fd('#8a5a2b'),sim('spears',W_,.5,.5,.8),es(W_,K,.5,.5,.66),rt(K,.455,.3,.09,.12),rt(K,.455,.52,.09,.12)],ASA:[1.5,lh(Y_,K,G),sim('throne-king',Y_,.5,.5,.3)],MDG:[1.5,lh(W_,V),sim('eagle-emblem',V,.25,.25,.34)],DAH:[1.5,fd(W_),br(Z,.05),sim('elephant',Z,.5,.5,.56),sim('crown',V,.5,.18,.16)],
KON:[1.5,fd(V),cz(W_,.12,.5),es(Y_,W_,.5,.5,.4),sim('crossed-swords',V,.5,.48,.24)],TEX:[1.5,rt(W_,0,0,1,.5),rt('#b22234',0,.5,1,.5),rt('#1d2f6f',0,0,.333,1),sim('estrela5',W_,.166,.5,.42)],FAR:[1.45,fd(G),{t:'meia',c:Y_},{t:'diag',c:V,e:.42}],HUN:[1.5,lh(V,W_,G),es(V,Y_,.5,.5,.36),sim('cruz-latina',W_,.5,.48,.2)],IRL:[1.8,lv('#1f8a4f',W_,'#e8872b')],TON:[1.9,fd(V),rt(W_,0,0,.42,.5),rt(V,.17,.08,.08,.34),rt(V,.1,.18,.22,.13)],
CAN:[1.9,fd(V),un(0,0,.42,.5),sim('maple-leaf',W_,.72,.52,.52)],AUS:[1.9,fd('#1d2f6f'),un(0,0,.45,.5),sim('seven-pointed-star',W_,.22,.76,.32),es2(W_,5,.74,.5,.56,.07)]
};
const EXATAS=new Set('ARG CHL PER GCO HAI USA MEX CAM GBR EIC ESP FRA POR NLD RUS OTT DNK SUI PRU SAX WUR HES NAS GRE BRA TEX SWE HAW TUS BEL HUN FAR IRL'.split(' '));
function generica(p){const [a,b,c]=p.cores,S=p.simb,k=campo(p.des,p.cores),em=(f,x,y,s)=>sim(S,sobre(f,c,b,a),x,y,s),disco=(f,s=.56)=>[...k,dc(f,.5,.5,s),em(f,.5,.5,s*.72)];
  const outra=c===a||c===b?mistura(a,PRETO,.5):c;
  switch(p.des){case'h3':return[...k,em(b,.5,.5,.3)];case'v3':return[...k,em(b,.5,.5,.46)];case'pal':return[...k,em(b,.5,.5,.56)];case'ch':return[...k,em(c,.13,.5,.34)];case'tri':return[...k,em(b,.16,.5,.42),{...em(a,.72,.5,.0)}].slice(0,-1);
    case'cantao':return[...k,em(c,.21,.285,.42)];case'disco':return[...k,em(b,.5,.5,.46)];case'h2':case'v2':case'quad':case'diag':case'saltire':case'h5':case'h7':case'xadrez':return disco(outra);
    case'escudo':return[...k,em(c,.5,.5,.44)];case'nord':return[...k,em(a,.72,.24,.3)];case'cruz':return[...k,em(a,.25,.24,.3)];case'raios':return disco(outra);default:return[...k,em(a,.5,.5,.52)]}}
export const historica=p=>{const h=HIST[p.t];return h?{r:h[0],f:'ret',k:h.slice(1)}:{r:1.5,f:'ret',k:generica(p)}};
export const origem=t=>EXATAS.has(t)?'Baseada na bandeira usada por volta de 1828.':HIST[t]?'Adaptação livre dos símbolos da época.':'Bandeira criada para o jogo: não há registro seguro de bandeira nacional em 1828.';

// ---------- código curto ----------
const b64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export function codigo(b){const o=[1,Object.keys(FORMAS).indexOf(b.f||'ret'),Math.round(num(b.r,1.5)*50)];const pc=c=>o.push(...rgb(cor(c))),pn=v=>o.push(Math.max(0,Math.min(255,Math.round((num(v)+.25)*160))));
  for(const k of b.k){const d=CAMADAS[k.t];if(!d)continue;o.push(TIPOS.indexOf(k.t));for(const q in d.p){const v=k[q];switch(d.p[q]){case'c':pc(v);break;case'C':o.push(v.length);v.forEach(pc);break;case'n':pn(v);break;case'i':o.push(num(v)&255);break;case'g':o.push(Math.round(((num(v)%360+360)%360)/360*255));break;case'b':o.push(v?1:0);break;case'S':o.push(IDS.indexOf(v)&255);break;
    case'L':o.push(Math.min(255,v.length));for(const l of v.slice(0,255)){pc(l.c);o.push(l.f?0:Math.max(1,Math.round(num(l.w)*400)));const n=Math.min(255,l.p.length/2);o.push(n);for(let i=0;i<n*2;i++)pn(l.p[i])}}}}
  let s='';for(let i=0;i<o.length;i+=3){const n=(o[i]<<16)|((o[i+1]||0)<<8)|(o[i+2]||0),r=o.length-i;s+=b64[n>>18]+b64[n>>12&63]+(r>1?b64[n>>6&63]:'')+(r>2?b64[n&63]:'')}return'AN-'+s}
export function decodifica(s){s=String(s).trim().replace(/^AN-/,'').replace(/\s/g,'');if(!s||/[^\w-]/.test(s))return null;const o=[];for(let i=0;i<s.length;i+=4){const q=[0,1,2,3].map(j=>b64.indexOf(s[i+j]??'A')),n=q[0]<<18|q[1]<<12|q[2]<<6|q[3],r=s.length-i;o.push(n>>16&255);if(r>2)o.push(n>>8&255);if(r>3)o.push(n&255)}
  try{let i=0;const g=()=>{if(i>=o.length)throw 0;return o[i++]},gc=()=>hex([g(),g(),g()]),gn=()=>Math.round((g()/160-.25)*1000)/1000;if(g()!==1)return null;const f=Object.keys(FORMAS)[g()],r=g()/50,k=[];if(!f)return null;
    while(i<o.length){const t=TIPOS[g()],d=CAMADAS[t];if(!d)return null;const c={t};for(const q in d.p)switch(d.p[q]){case'c':c[q]=gc();break;case'C':{const n=g();if(n>30)return null;c[q]=Array.from({length:n},gc);break}case'n':c[q]=gn();break;case'i':c[q]=g();break;case'g':c[q]=Math.round(g()/255*360);break;case'b':c[q]=g();break;case'S':c[q]=IDS[g()];break;
      case'L':{const n=g();c[q]=Array.from({length:n},()=>{const l={c:gc()},w=g();if(w)l.w=w/400;else l.f=1;const m=g();l.p=Array.from({length:m*2},gn);return l})}}k.push(c)}
    return k.length&&k.length<=60?{f,r,k}:null}catch{return null}}
