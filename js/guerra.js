// Exércitos, rotas, suprimento, batalhas, cercos e frentes.
import {PAISES} from './dados-paises.js';
import * as X from './motor.js';
import {S,P,lim,rnd,chance,nome,noticia,ef,inimigo,inimigos,emGuerra,temTrat,mesmoBloco,gente} from './motor.js';
import {guerraEntre,placar,forca,guerrasDe,ladoDe} from './diplomacia.js';
import * as D from './dados-jogo.js';

export const dono=i=>S.pv[i].oc||S.pv[i].o;
export const exDe=t=>S.ex.filter(e=>e.o===t);
let emP=null,emT=-1;
export function noLocal(i){if(emT!==S.t||!emP){emP={};for(const e of S.ex)if(typeof e.pv==='number')(emP[e.pv]??=[]).push(e);emT=S.t}return emP[i]||[]}
export const relocal=()=>{emT=-1};
export function passavel(t,i){const c=dono(i);if(!c)return true;if(c===t||inimigo(t,c))return true;if(mesmoBloco(t,c)||temTrat(t,c,'pas'))return true;const I=inimigos(t);if(I)for(const g of S.gu)if(g.at.includes(t)&&g.at.includes(c)||g.de.includes(t)&&g.de.includes(c))return true;return false}

// ---------- rotas (terra + mar) ----------
let LIG=null; // vizinhos com distância
function ligacoes(){LIG=X.M.provs.map(p=>p.v.map(j=>[j,X.kmEntre(p,X.M.provs[j])]));
  const ns={};for(const n of X.M.nos)ns[n]=[];X.M.provs.forEach(p=>{if(p.nos)p.nos.forEach(n=>ns[n].push([p.i,X.kmEntre(p,D.MAR[n])]))});LIG.ns=ns}
export const velMar=p=>1300*(1+(p.tecs.includes('navio_vapor')?.7:0)+(p.tecs.includes('casco_ferro')?.4:0)+(p.tecs.includes('jato')?1:0));
export function tempoTerra(p,i,j,km){const T=D.TERR[X.M.provs[j].t].m,s=S.pv[j],fe=dono(j)===p.t||!inimigo(p.t,dono(j)||'')?Math.min(s.fe,S.pv[i].fe):0;return Math.max(.8,km*T/(165*(1+fe*.55)*(1+ef(p).infra/250)))}
class Fila{constructor(){this.a=[]}
  poe(k,v){const a=this.a;let i=a.push([k,v])-1;while(i){const p=i-1>>1;if(a[p][0]<=a[i][0])break;[a[p],a[i]]=[a[i],a[p]];i=p}}
  tira(){const a=this.a,r=a[0],u=a.pop();if(a.length){a[0]=u;let i=0;for(;;){let m=i,l=2*i+1;if(l<a.length&&a[l][0]<a[m][0])m=l;if(l+1<a.length&&a[l+1][0]<a[m][0])m=l+1;if(m===i)break;[a[m],a[i]]=[a[i],a[m]];i=m}}return r}}
export function rota(t,de,para,{mar=true,max=90}={}){if(!LIG)ligacoes();const p=P(t);if(typeof de==='number'&&de===para)return[];const d=new Map([[de,0]]),v=new Map(),f=new Fila();f.poe(0,de);const fr=p.frota>=1&&mar;
  while(f.a.length){const[c,n]=f.tira();if(c>(d.get(n)??1e9))continue;if(n===para){const r=[];let q=n;while(q!==de){r.unshift(q);q=v.get(q)}r.custo=c;return r}if(c>max)break;
    const tenta=(m,q)=>{const k=c+q;if(k<(d.get(m)??1e9)){d.set(m,k);v.set(m,n);f.poe(k,m)}};
    if(typeof n==='number'){for(const[j,km]of LIG[n])if(j===para?passavel(t,j):passavel(t,j))tenta(j,tempoTerra(p,n,j,km)+(S.pv[j].o?0:1.5));if(fr&&X.M.provs[n].nos&&(!inimigo(t,dono(n)||'')||n===de))for(const s of X.M.provs[n].nos)tenta(s,1.4+X.kmEntre(X.M.provs[n],D.MAR[s])/velMar(p))}
    else{for(const s of D.MAR[n].v)tenta(s,X.kmEntre(D.MAR[n],D.MAR[s])/velMar(p));for(const[j,km]of LIG.ns[n])if(passavel(t,j))tenta(j,1.4+km/velMar(p)+(inimigo(t,dono(j)||'')?1.5:0))}}
  return null}
export function marcha(e,para){const de=e.cam?.length&&e.pg>0?e.pv:e.pv,r=rota(e.o,de,para);if(!r)return false;const mesmo=e.cam?.[0]===r[0];e.cam=r;if(!mesmo)e.pg=0;e.dest=para;e.bat=0;return true}
export const pos=e=>typeof e.pv==='number'?X.M.provs[e.pv]:D.MAR[e.pv];
function custoTrecho(e){const p=P(e.o),a=e.pv,b=e.cam[0];if(typeof a==='number'&&typeof b==='number')return tempoTerra(p,a,b,X.kmEntre(X.M.provs[a],X.M.provs[b]));const km=X.kmEntre(pos(e),typeof b==='number'?X.M.provs[b]:D.MAR[b]);return(typeof a==='number'||typeof b==='number'?1.4:0)+km/velMar(p)}

// ---------- recrutar ----------
export const custoTropa=(p,n)=>Math.round(n*(2.6+p.tecs.length*.12));
export function podeRecrutar(p,n=5){if(p.man<n)return`Só há ${Math.floor(p.man)} mil reservistas.`;if(p.din<custoTropa(p,n))return`Faltam ${X.din(custoTropa(p,n)-p.din)}.`;if((p.esto.armas||0)<n*.25)return'Faltam armas no estoque.';if(S.pv[p.cap].oc)return'Capital ocupada.';return''}
export function recruta(p,n,i=p.cap){p.din-=custoTropa(p,n);p.man-=n;p.esto.armas-=n*.25;const e={id:S.cont++,o:p.t,n,mx:n,org:35,xp:0,pv:i,cam:null,pg:0,g:null,nm:nomeEx(p)};S.ex.push(e);daGeneral(p,e);relocal();return e}
const nomeEx=p=>{p.nEx=(p.nEx||0)+1;return p.nEx+'º Exército'};
export function daGeneral(p,e){const u=exDe(p.t).map(x=>x.g);const l=p.gens.map((g,i)=>i).filter(i=>!u.includes(i)).sort((a,b)=>p.gens[b].h-p.gens[a].h);e.g=l.length?l[0]:null}
export const general=e=>e.g!=null?P(e.o)?.gens[e.g]:null;
export function divide(e){if(e.n<4)return null;const n=Math.floor(e.n/2*10)/10;const f={...e,id:S.cont++,n,mx:e.mx/2,g:null,cam:null,pg:0,nm:nomeEx(P(e.o))};e.n-=n;e.mx/=2;S.ex.push(f);daGeneral(P(e.o),f);relocal();return f}
export function junta(L){const a=L[0];for(const b of L.slice(1)){a.org=(a.org*a.n+b.org*b.n)/(a.n+b.n);a.xp=(a.xp*a.n+b.xp*b.n)/(a.n+b.n);a.n+=b.n;a.mx+=b.mx;S.ex=S.ex.filter(x=>x!==b);tiraDaFrente(b.id)}relocal();return a}
export function dispensa(e){P(e.o).man+=e.n*.8;S.ex=S.ex.filter(x=>x!==e);tiraDaFrente(e.id);relocal()}
const tiraDaFrente=id=>{for(const f of S.fr)f.ex=f.ex.filter(x=>x!==id)};
export function exercitosIniciais(){for(const t in S.ps){const p=P(t);if(!p.vivo)continue;const d=PAISES[t],tot=X.forcaMax(p)*(d.desc?.55:.62);p.man=X.forcaMax(p)*.38;const maxA=Math.min(8,1+Math.floor(p._pv.length/5)),n=tot<1?1:Math.min(maxA,Math.max(1,Math.round(tot/22)));
    const viz=[];for(const i of p._pv)if(X.M.provs[i].v.some(j=>S.pv[j].o&&S.pv[j].o!==t&&X.rel(t,S.pv[j].o)<-15))viz.push(i);const lon=p._pv.filter(i=>S.pv[i].p>80&&X.kmEntre(X.M.provs[i],X.M.provs[p.cap])>3000);
    for(let k=0;k<n;k++){const i=k===0?p.cap:k%3===2&&lon.length?lon[Math.floor(rnd()*lon.length)]:viz.length?viz[Math.floor(rnd()*viz.length)]:p._pv[Math.floor(rnd()*p._pv.length)];const e={id:S.cont++,o:t,n:Math.max(.5,Math.round(tot/n*10)/10),mx:Math.max(.5,tot/n),org:75,xp:0,pv:i,cam:null,pg:0,g:null,nm:nomeEx(p)};S.ex.push(e);daGeneral(p,e)}
    p._hom=tot;p.esto.armas=6+tot*.35}relocal()}

// ---------- suprimento ----------
export function capSup(t,i){const s=S.pv[i],m=X.M.provs[i],c=dono(i),p=P(t);const am=c===t||c&&mesmoBloco(c,t);let v=9+Math.sqrt(s.p)*.42+s.fe*13+(m.mar?4+s.po*7:0);v*=(am?1.35:.85)*(1+ef(p).infra/160)/Math.sqrt(D.TERR[m.t].m);if(!am&&!m.v.some(j=>{const d=dono(j);return d&&(d===t||mesmoBloco(d,t))})&&!m.mar)v*=.6;return v}
export function supre(e){if(typeof e.pv!=='number')return .8;let n=0;for(const x of noLocal(e.pv))if(!inimigo(x.o,e.o))n+=x.n;const c=capSup(e.o,e.pv)*(general(e)?.tr.includes('logistico')?1.35:1);return lim(c/(n+.1),.15,1)}

// ---------- combate ----------
export function qualidade(e,ataca,i){const p=P(e.o),x=ef(p),g=general(e);let q=1+x.exe/100;q*=1+(x.qual||0)/100;q*=.55+e.org/220;q*=1+e.xp*.004;if(g){q*=1+g.h*.045;for(const t of g.tr){const T=D.TRACOS_GEN[t];if(T)q*=1+(ataca?T.a:T.d)}}
  if(!ataca)q*=1+x.def/100+D.TERR[X.M.provs[i].t].d+(dono(i)===e.o||mesmoBloco(dono(i)||'',e.o)?S.pv[i].fo*.1:0);q*=.55+.45*supre(e);const ar=(p.esto.armas||0)/(1+(p._hom||1)*.03);q*=.6+.4*Math.min(1,ar);if(p.gExe<60)q*=.75+p.gExe/240;return q}
export function rodada(A,Df,i){const fa=A.reduce((s,e)=>s+Math.pow(e.n,.97)*qualidade(e,true,i),0),fd=Df.reduce((s,e)=>s+Math.pow(e.n,.97)*qualidade(e,false,i),0);const T=X.lim(anoF(),1,1.7);
  const ga=fd*(.045+rnd()*.03)*T,gd=fa*(.045+rnd()*.03)*T;const na=A.reduce((s,e)=>s+e.n,0),nd=Df.reduce((s,e)=>s+e.n,0);const pa=Math.min(na*.3,ga),pd=Math.min(nd*.3,gd);
  for(const e of A){const w=e.n/na;e.n-=pa*w;e.org-=lim(ga/na*170,2,26);e.xp=Math.min(60,e.xp+.8)}for(const e of Df){const w=e.n/nd;e.n-=pd*w;e.org-=lim(gd/nd*170,2,26);e.xp=Math.min(60,e.xp+.8)}return{fa,fd,pa,pd,na,nd}}
const anoF=()=>1+(X.ano()-1860)/160;
function limpa(){let z=false;S.ex=S.ex.filter(e=>{if(e.n<.25){z=true;tiraDaFrente(e.id);return false}return true});if(z)relocal()}
export function recua(e){const i=e.pv;if(typeof i!=='number')return;const op=X.M.provs[i].v.filter(j=>passavel(e.o,j)&&!noLocal(j).some(x=>inimigo(x.o,e.o))&&!inimigo(e.o,dono(j)||'')).sort((a,b)=>S.pv[b].p-S.pv[a].p);e.org=Math.max(e.org,8);
  if(op.length){e.pv=op[0];e.cam=null;e.pg=0;e.rec=S.t+3}else if(X.M.provs[i].mar&&P(e.o).frota>2&&S.pv[P(e.o).cap].oc==null){e.pv=P(e.o).cap;e.n*=.7;e.cam=null}else{e.n=0}relocal()}
export function fimBatalha(i,venc,A,Df,b){const V=venc==='a'?A:Df,L=venc==='a'?Df:A;const g=guerraEntre(V[0].o,L[0].o);const tam=(b.pa+b.pd);const pt=lim(tam/((P(L[0].o)._hom||10)+8)*26,.6,11);if(g){g.bat=lim(g.bat+(g.at.includes(V[0].o)?pt:-pt),-45,45)}
  for(const e of L)recua(e);for(const e of V)e.org=Math.min(100,e.org+6);const gn=general(V[0]);if(gn){gn.v=(gn.v||0)+1;if(gn.v%4===0&&gn.h<5)gn.h++}
  const gr=b.na0+b.nd0>28;P(V[0].o).pre+=gr?1.2:.3;P(L[0].o).cans=Math.min(100,P(L[0].o).cans+(gr?2.5:.8));P(V[0].o).cans+=.4;
  const meu=V[0].o===S.j||L[0].o===S.j;noticia('batalha',`${nome(V[0].o)} vence em ${X.M.provs[i].n}. Perdas: ${gente(b.pa+b.pd)}`,[V[0].o,L[0].o],meu?2:gr?1:0);if(meu)S._ult={i,v:V[0].o,l:L[0].o,b}}
export function combates(){const vis=new Set();S._bat={};for(const e0 of S.ex.slice()){const i=e0.pv;if(typeof i!=='number'||vis.has(i)||!emGuerra(e0.o))continue;vis.add(i);const L=noLocal(i).filter(e=>e.n>.2);if(L.length<2)continue;let a=null;for(const x of L){if(L.some(y=>inimigo(x.o,y.o))){a=x;break}}if(!a)continue;
    const la=L.filter(e=>!inimigo(e.o,a.o)&&(e.o===a.o||L.some(y=>inimigo(e.o,y.o)&&inimigo(a.o,y.o)))),lb=L.filter(e=>inimigo(e.o,a.o));const c=dono(i);let Df=la,A=lb;const cheg=l=>Math.min(...l.map(e=>e.ch||0));if(c&&lb.some(e=>e.o===c||mesmoBloco(e.o,c)))[A,Df]=[la,lb];else if(!(c&&la.some(e=>e.o===c||mesmoBloco(e.o,c)))&&cheg(lb)<cheg(la))[A,Df]=[la,lb];
    const k=S.bt??={};const b=k[i]??={r:0,pa:0,pd:0,na0:A.reduce((s,e)=>s+e.n,0),nd0:Df.reduce((s,e)=>s+e.n,0),a:A[0].o,d:Df[0].o};
    if(b.r===0&&(A[0].o===S.j||Df[0].o===S.j)&&Math.min(b.na0,b.nd0)>=3&&S.opts.bat&&!b.perg){b.perg=1;S.fila.push({k:'batalha',i});S._bat[i]=b;continue}
    if(b.perg===1&&S.fila.some(f=>f.k==='batalha'&&f.i===i)){S._bat[i]=b;continue}
    const r=rodada(A,Df,i);b.r++;b.pa+=r.pa;b.pd+=r.pd;b.fa=r.fa;b.fd=r.fd;S._bat[i]=b;const oa=media(A),od=media(Df);
    if(oa<16||od<16||r.fa<.2||r.fd<.2||b.r>9){const v=oa<16&&od<16?(r.fa>r.fd?'a':'d'):oa<16?'d':od<16?'a':r.fa>r.fd*1.05?'a':'d';fimBatalha(i,v,A,Df,b);delete k[i]}}
  if(S.bt)for(const i in S.bt)if(!S._bat[i])delete S.bt[i];limpa()}
const media=L=>{const n=L.reduce((a,e)=>a+e.n,0);return n?L.reduce((a,e)=>a+e.org*e.n,0)/n:0};

// ---------- movimento e cerco ----------
function movimento(){for(const e of S.ex){const p=P(e.o);if(!p){e.n=0;continue}if(S._bat?.[e.pv]&&S.bt?.[e.pv]){continue}
    if(e.cam?.length){e.pg=(e.pg||0)+1*(general(e)?.tr.includes('cavalariano')?1.2:1);let g=0;while(e.cam.length&&g++<4){const c=custoTrecho(e);if(e.pg<c)break;const n=e.cam[0];if(typeof n==='number'&&!passavel(e.o,n)){e.cam=null;e.pg=0;break}
          if(typeof n!=='number'&&chance(perigoMar(e.o,n))){e.n*=.8;e.org-=12}e.pg-=c;e.pv=n;e.cam.shift();e.ch=S.t;relocal();if(typeof n==='number'&&noLocal(n).some(x=>inimigo(x.o,e.o))){e.pg=0;break}}if(e.cam&&!e.cam.length){e.cam=null;e.pg=0}}
    else if(typeof e.pv==='string'){const r=rota(e.o,e.pv,p.cap);if(r)e.cam=r;else e.n*=.7}
    else{const c=dono(e.pv);if(c&&c!==e.o&&!passavel(e.o,e.pv)){const r=rota(e.o,e.pv,p.cap);if(r)e.cam=r;else if(p._pv.length){e.pv=p.cap;e.n*=.85;relocal()}}}
    // recuperação e atrito
    const s=supre(e),gu=emGuerra(e.o),casa=typeof e.pv==='number'&&S.pv[e.pv].o===e.o;if(!S._bat?.[e.pv]){const al=Math.min(100,(gu?88:92)*(.5+p.gExe/200)+ef(p).org*.4);e.org+=(e.org<al?(e.cam?1.2:4.2)*(.6+s*.6):-1)}
    if(s<.75&&(gu||!casa)){e.n*=1-(.75-s)*.035;e.org-=(.75-s)*5}
    if(!e.cam&&e.n<e.mx&&(casa||s>.6)){const q=Math.min(p.man,(e.mx-e.n)*.09,(p.esto.armas||0)*2);if(q>.01){e.n+=q;p.man-=q;p.esto.armas=Math.max(0,p.esto.armas-q*.18)}}e.org=lim(e.org,0,100)}limpa()}
const perigoMar=(t,n)=>{const I=inimigos(t);if(!I)return 0;let f=0;for(const x of I)f=Math.max(f,potMar(x));const m=potMar(t);return f>m*.8?lim(.05*(f/(m+1)),0,.28):0};
export const potMar=t=>{const p=P(t);return p.frota*(1+ef(p).mar/100)};
function cercos(){const h=new Set();for(const e of S.ex){const i=e.pv;if(typeof i!=='number'||h.has(i)||e.cam&&e.pg>.5)continue;const c=dono(i);if(!c||!inimigo(e.o,c))continue;if(noLocal(i).some(x=>inimigo(x.o,e.o)&&x.n>.2))continue;h.add(i);const s=S.pv[i];let f=0;for(const x of noLocal(i))if(!inimigo(x.o,e.o))f+=x.n;const g=general(e);
      s.ce+=lim(.35+f/14,.35,1.5)*(1+ef(P(e.o)).cerco/100)*(g?.tr.includes('engenheiro')?1.5:1)*(e.org>25?1:.4);const pr=2+s.fo*2.4+Math.sqrt(s.p)/40;if(s.ce>=pr){s.ce=0;const g0=guerraEntre(e.o,c);if(s.o===e.o||mesmoBloco(s.o,e.o)&&!inimigo(e.o,s.o)||g0&&(g0.at.includes(s.o)&&g0.at.includes(e.o)||g0.de.includes(s.o)&&g0.de.includes(e.o)))s.oc=null;else s.oc=e.o;s.fo=Math.max(0,s.fo-1);S._ocup=(S._ocup||0)+1;
        if(s.oc&&P(s.o)?.cap===i)noticia('cerco',`Cai a capital: ${nome(e.o)} toma ${X.M.provs[i].n}`,[e.o,s.o],3);else if(s.o===S.j||e.o===S.j)noticia('cerco',`${nome(e.o)} ${s.oc?'ocupa':'retoma'} ${X.M.provs[i].n}`,[e.o,s.o],1)}}
  S.pv.forEach((s,i)=>{if(s.ce&&!h.has(i))s.ce=Math.max(0,s.ce-.5)})}
function naval(){for(const g of S.gu){const a=g.at.reduce((s,t)=>s+potMar(t),0),b=g.de.reduce((s,t)=>s+potMar(t),0);if(a>4&&b>4&&chance(.1)){const va=a*(.7+rnd()*.6)>b*(.7+rnd()*.6),pe=va?g.de:g.at,ve=va?g.at:g.de;let l=null;for(const t of pe)if(!l||potMar(t)>potMar(l))l=t;const n=Math.max(1,Math.round(P(l).frota*(.06+rnd()*.1)));P(l).frota-=n;const w=ve.slice().sort((x,y)=>potMar(y)-potMar(x))[0];P(w).frota=Math.max(0,P(w).frota-Math.round(n*.4));g.bat=lim(g.bat+(va?1.5:-1.5),-45,45);noticia('naval',`Combate naval: ${nome(w)} afunda ${n} navio${n>1?'s':''} ${PAISES[l].gen}`,[w,l],l===S.j||w===S.j?2:1)}}
  for(const t in S.ps){const p=S.ps[t];p.bloq=0;const I=inimigos(t);if(!I||!p.vivo)continue;let f=0;for(const x of I)f+=potMar(x);const m=potMar(t);if(f>m*1.4&&p._pv.some(i=>X.M.provs[i].mar))p.bloq=lim((f/(m+4)-1)*.14,0,.6)}}
export const custoNavio=p=>Math.round(26*(1+p.tecs.length*.07));
export function fazNavios(p,n=1){const c=custoNavio(p)*n;if(p.din<c)return false;p.din-=c;p.frota+=n;p.esto.madeira=Math.max(0,(p.esto.madeira||0)-3*n);return true}

// ---------- frentes desenhadas ----------
export function criaFrente(t,pv,ex,modo='seg'){const f={id:S.cont++,o:t,pv:[...new Set(pv)].filter(i=>passavel(t,i)),ex:ex.slice(),modo};if(!f.pv.length)return null;for(const g of S.fr)g.ex=g.ex.filter(x=>!f.ex.includes(x));S.fr.push(f);S.fr=S.fr.filter(g=>g.ex.length||g===f);moveFrente(f,true);return f}
export function moveFrente(f,ja){const L=S.ex.filter(e=>f.ex.includes(e.id));f.ex=L.map(e=>e.id);if(!L.length)return;let al=f.pv.filter(i=>passavel(f.o,i));
  if(f.modo==='ava'&&emGuerra(f.o)){ // cada trecho empurra a linha para dentro do inimigo
    const alvo=new Set();for(const i of al){if(inimigo(f.o,dono(i)||''))alvo.add(i);else for(const j of X.M.provs[i].v)if(inimigo(f.o,dono(j)||''))alvo.add(j)}
    if(!alvo.size&&ja!==true){f.modo='seg'}else{const T=[...alvo].sort((a,b)=>valorAlvo(f.o,b)-valorAlvo(f.o,a));L.forEach((e,k)=>{if(e.cam||e.org<45&&!ja)return;const forca=e.n;const c=T.slice().sort((a,b)=>X.kmEntre(pos(e),X.M.provs[a])-X.kmEntre(pos(e),X.M.provs[b])).slice(0,3).find(i=>{const d=noLocal(i).filter(x=>inimigo(x.o,e.o)).reduce((s,x)=>s+x.n,0);const am=L.filter(x=>x.pv===e.pv||x.dest===i).reduce((s,x)=>s+x.n,0);return d<am*1.25})??null;if(c!=null&&e.pv!==c)marcha(e,c)});f.pv=[...new Set(f.pv.flatMap(i=>{const d=dono(i);return d===f.o||!d||!inimigo(f.o,d)?(X.M.provs[i].v.some(j=>inimigo(f.o,dono(j)||''))?[i]:X.M.provs[i].v.filter(j=>dono(j)===f.o&&X.M.provs[j].v.some(q=>inimigo(f.o,dono(q)||''))).slice(0,1).concat(i)):[i]}))].slice(0,24);return}}
  const uso={};for(const e of L)if(al.includes(e.dest??e.pv))uso[e.dest??e.pv]=(uso[e.dest??e.pv]||0)+1;
  for(const e of L){if(e.cam||al.includes(e.pv)&&(uso[e.pv]||0)<=Math.ceil(L.length/al.length))continue;const c=al.slice().sort((a,b)=>(uso[a]||0)-(uso[b]||0)||X.kmEntre(pos(e),X.M.provs[a])-X.kmEntre(pos(e),X.M.provs[b]))[0];if(c!==undefined&&c!==e.pv){uso[e.pv]=(uso[e.pv]||1)-1;uso[c]=(uso[c]||0)+1;marcha(e,c)}}}
export const valorAlvo=(t,i)=>{const s=S.pv[i],g=guerrasDe(t).find(g=>g.i===i);return Math.sqrt(s.p)*.6+(P(s.o)?.cap===i?30:0)+(g?40:0)+(s.o===t?35:0)-s.fo*6-D.TERR[X.M.provs[i].t].d*20};

// ---------- general no comando (automático) ----------
export function comando(t){const p=P(t),I=inimigos(t);if(!p.vivo)return;const livres=exDe(t).filter(e=>!S.fr.some(f=>f.ex.includes(e.id)));
  if(!I?.size){if((S.t+t.charCodeAt(0))%30===0)for(const e of livres){if(!e.cam&&typeof e.pv==='number'&&S.pv[e.pv].o!==t)marcha(e,p.cap)}return}
  const front=[],alvos=[];for(const i of p._pv){if(S.pv[i].oc){alvos.push(i);continue}if(X.M.provs[i].v.some(j=>{const c=dono(j);return c&&I.has(c)}))front.push(i)}
  for(const i of X.S.pv.keys()){if(S.pv[i].oc===t&&X.M.provs[i].v.some(j=>{const c=dono(j);return c&&I.has(c)}))front.push(i)}
  const sa=new Set(alvos);for(const i of front)for(const j of X.M.provs[i].v){const c=dono(j);if(c&&I.has(c))sa.add(j)}
  const meu=livres.reduce((a,e)=>a+e.n,0);let ini=0;for(const x of I)if(P(x)?.vivo)for(const e of exDe(x))ini+=e.n*(X.kmEntre(pos(e),X.M.provs[p.cap])<5000?1:.4);const sup=meu*(1+ef(p).exe/130)/(ini+1);
  let T=[...sa];if(!T.length&&p.frota>=4&&sup>.6){let q=[];for(const x of I)if(P(x)?.vivo&&potMar(x)<potMar(t)*1.3)for(const i of P(x)._pv)if(X.M.provs[i].mar&&dono(i)===x)q.push(i);const g=guerrasDe(t).find(g=>g.i!=null&&g.at[0]===t);if(g&&X.M.provs[g.i].mar)q.push(g.i);T=q.sort((a,b)=>nota(b)-nota(a)).slice(0,4);function nota(i){return valorAlvo(t,i)-X.kmEntre(X.M.provs[p.cap],X.M.provs[i])/160-noLocal(i).filter(x=>inimigo(x.o,t)).reduce((s,x)=>s+x.n,0)*3+(P(topoI(i))?0:0)}}
  const cont={};for(const e of livres)if(e.cam&&e.dest!=null)cont[e.dest]=(cont[e.dest]||0)+e.n;
  for(const e of livres.sort((a,b)=>b.n-a.n)){if(e.cam||S.bt?.[e.pv]||(e.rec||0)>S.t)continue;if(typeof e.pv!=='number')continue;const aqui=S.pv[e.pv];if(inimigo(t,dono(e.pv)||'')&&e.org>22)continue; // continua o cerco
    if(e.org<48&&e.n>1)continue;let m=null,mv=-1e9;const perto=T.length>14?T.slice().sort((a,b)=>X.kmEntre(X.M.provs[e.pv],X.M.provs[a])-X.kmEntre(X.M.provs[e.pv],X.M.provs[b])).slice(0,10):T;
    for(const i of perto){const d=noLocal(i).filter(x=>inimigo(x.o,t)).reduce((s,x)=>s+x.n*(.6+x.org/250),0)*(1+D.TERR[X.M.provs[i].t].d+S.pv[i].fo*.1),am=e.n*(.6+e.org/250)+(cont[i]||0);if(d>am*(sup>1.4?1.35:1.05))continue;const v=valorAlvo(t,i)-X.kmEntre(X.M.provs[e.pv],X.M.provs[i])/45+(am-d)*.3-(cont[i]||0)*1.2+rnd()*6;if(v>mv){mv=v;m=i}}
    if(m!=null&&(sup>.55||alvos.includes(m))&&marcha(e,m)){cont[m]=(cont[m]||0)+e.n;continue}
    if(front.length){const f=front.slice().sort((a,b)=>X.kmEntre(X.M.provs[e.pv],X.M.provs[a])-X.kmEntre(X.M.provs[e.pv],X.M.provs[b])).slice(0,5);if(!f.includes(e.pv)){const c=f[Math.floor(rnd()*Math.min(3,f.length))];if(marcha(e,c))cont[c]=(cont[c]||0)+e.n}}}}
const topoI=i=>S.pv[i].o;

X.gancho(f=>{if(S.gu.length||S.ex.some(e=>e.cam)||f===0){movimento();if(S.gu.length){combates();cercos()}}
  if(f===2&&S.gu.length){naval();for(const g of S.gu)placar(g)}else if(f===2)for(const t in S.ps)S.ps[t].bloq=0;
  if(S.gu.length)for(const fr of S.fr)if((S.t+fr.id)%2===0)moveFrente(fr);
  if(S.t%30===0)S.tr=S.tr.filter(x=>!x.ate||x.ate>S.t)});

