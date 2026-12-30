// Decisões dos países controlados pelo computador e dos ministros delegados pelo jogador.
import {PAISES} from './dados-paises.js';
import * as X from './motor.js';
import {S,P,rel,somaRel,trat,temTrat,nome,noticia,lim,rnd,chance,sorte,inimigos,emGuerra,mesmoBloco,vassalos,ef,temTec} from './motor.js';
import * as D from './dados-jogo.js';
import * as G from './diplomacia.js';
import * as W from './guerra.js';

export function economia(p){const s=p.saldo||0,res=p.pib*.12+20;
  if(s<0&&p.din<res*2){if(p.imp<62)p.imp+=2;if(p.gEdu>15)p.gEdu-=2;if(p.gAss>15)p.gAss-=2;if(p.gExe>45&&!emGuerra(p.t))p.gExe-=2}
  else if(p.din>res*2){if(p.gEdu<72)p.gEdu+=2;if(p.imp>36&&p.sat.agr<50)p.imp-=1;if(p.gAss<60)p.gAss+=1;if(p.gExe<78)p.gExe+=2;if(p.gAdm<62)p.gAdm+=1}
  if(emGuerra(p.t)&&p.gExe<95)p.gExe+=5}
export function obras(p){if(p.din<p.pib*.05+30)return;const l=p._pv.filter(i=>!S.pv[i].oc);if(!l.length)return;let n=0;const e=S.obras.filter(o=>o.p===p.t).length;if(e>1+p._pv.length/4)return;
  if(p.t!==S.j&&p.din>900&&!S.obras.some(o=>o.g&&o.p===p.t))for(const g in D.GRANDES)if(!X.podeGrande(p,g)&&p.saldo*20>D.GRANDES[g].custo*.4&&chance(.12)){X.fazGrande(p,g);return}
  const op=[],pr=S.preco;const amostra=l.length>12?Array.from({length:12},()=>sorte(l)):l;
  for(const i of amostra){const s=S.pv[i],m=X.M.provs[i],w=Math.sqrt(s.p/200);if(s.ca<8)op.push(['campo',i,w*(1.6-s.ca*.15)*(pr[m.g[0]]/D.BENS[m.g[0]].p)]);if(m.mar&&s.po<5)op.push(['porto',i,w*(1.1-s.po*.3)]);if(temTec(p,'ferrovia')&&s.fe<5)op.push(['ferrovia',i,w*(2.3-s.fe*.42)]);if(s.fo<2&&m.v.some(j=>S.pv[j].o&&S.pv[j].o!==p.t&&rel(p.t,S.pv[j].o)<-40))op.push(['forte',i,.7*w]);
    for(const k in D.FAB){const F=D.FAB[k];if(F.req&&!temTec(p,F.req))continue;let gan=0;for(const g in F.s)gan+=F.s[g]*pr[g];for(const g in F.e)gan-=F.e[g]*pr[g];const local=Object.keys(F.e).some(g=>m.g.includes(g))?1.25:1;const falta=k==='arsenal'&&(p.esto.armas||0)<X.forcaMax(p)*.12+3?2:1;op.push([k,i,w*gan/F.custo*3.8*local*falta*(p.alf/60+.35)*(.4+.6*Math.min(...Object.keys(F.e).map(g=>p.sg?.[g]??1)))])}}
  op.sort((a,b)=>b[2]*(.8+rnd()*.4)-a[2]);for(const[k,i]of op.slice(0,6)){if(p.din<X.custoObra(p,k,i)+p.pib*.05)continue;if(!X.podeObra(p,k,i)){X.constroi(p,k,i);if(++n>=(p.pib>6000?3:p.pib>2500?2:1))break}}}
export function politica(p){if(p.ref||p.pp<70)return;const fora=S.t-p.nasc<18;if(fora)return;
  const v=[];for(const g of D.IDS_LEI)for(const n of[p.leis[g]-1,p.leis[g]+1]){if(!D.LEIS[g].o[n])continue;const L=D.LEIS[g].o[n],A=D.LEIS[g].o[p.leis[g]];if(X.podeLei(p,g,n))continue;let q=(X.apoioLei(p,g,n)-52)*.25;q+=((L.f.lib||0)-(A.f.lib||0))*p.tens*.032;q+=((L.f.edu||0)-(A.f.edu||0))*.07;q+=((L.f.vida||0)-(A.f.vida||0))*.35-((L.f.custo||0)-(A.f.custo||0))*.35;q+=((L.f.est||0)-(A.f.est||0))*.18;if(g==='trabalho')q+=n>p.leis[g]?Math.max(-4,(X.ano()-(p.cl.esc>.1?1862:1838))*.16):-20;if(g==='fronteira')q+=n>p.leis[g]?(X.ano()-1862)*.14:-9;if(g==='exercito'&&n>p.leis[g])q+=emGuerra(p.t)?3:X.ano()>1870?1.5:0;if(g==='estado'){q=n===4?(X.ano()-1885)*.12:-6}if(g==='economia'&&n===3)q-=p.ideo==='S'?-6:7;if(p.sec['l'+g]>S.t)q-=8;v.push([q+rnd()*2,g,n])}
  if(p.leis.estado!==4&&!X.podeLei(p,'estado',4))v.push([(X.ano()-1890)*.14+rnd()*2,'estado',4]);
  v.sort((a,b)=>b[0]-a[0]);if(v.length&&v[0][0]>2.2){const[,g,n]=v[0];X.reforma(p,g,n);p.sec['l'+g]=S.t+220}
  else if(p.pp>230&&p.est<48){const i=D.IDS_IDEO.filter(k=>k!==p.ideo).sort((a,b)=>p.apoio[b]-p.apoio[a])[0];if(p.apoio[i]>p.apoio[p.ideo]+6&&p.apoio[i]>36&&chance(.12))X.constituicao(p,i)}}

const cobica=(p,i)=>{const s=S.pv[i],m=X.M.provs[i];return Math.sqrt(s.p)*.9+(s.nc===p.t?45:0)+(m.g.includes('ouro')?10:0)+(m.g.includes('petroleo')&&X.ano()>1900?14:0)+(m.mar&&!p._pv.some(j=>X.M.provs[j].mar)?22:0)+(PAISES[s.o]?.cul===PAISES[p.t].cul?9:0)};
export function diplomacia(p){const t=p.t,viz=[...X.vizinhosDe(t)],pot=G.ehPot(t);
  if(p.sup){const s=P(p.sup);if(s&&p.aut>72&&G.forca(t)*1.15+(emGuerra(p.sup)?G.forca(p.sup)*.4:0)>G.forca(p.sup)*.8&&chance(.03)&&!G.podeGuerra(t,p.sup))G.declara(t,p.sup,'independencia');else if(p.aut>=99&&chance(.02)&&X.ano()>1900)G.liberta(t);return}
  const alvo=viz.length&&chance(.75)?sorte(viz):sorte(X.potencias());if(!alvo||alvo===t||!P(alvo)?.vivo)return;const r=rel(t,alvo);
  if(chance(.35)&&p.pp>40&&r>-30&&r<55&&!G.podeDip(t,alvo,'mel')){G.aplicaDip(t,alvo,'mel')}
  if(chance(.4)&&r>12&&p.pp>50&&!G.podeDip(t,alvo,'com')&&G.aceita('com',t,alvo)&&G.aceita('com',alvo,t)){if(alvo===S.j)S.fila.push({k:'proposta',de:t,q:'com'});else G.aplicaDip(t,alvo,'com')}
  if(chance(.25)&&r>30&&trat(t,'ali').length<3&&!P(alvo).sup&&!G.podeDip(t,alvo,'ali')&&G.aceita('ali',alvo,t)){if(alvo===S.j){if(!S.fila.some(f=>f.k==='proposta')&&(p.sec.prop||0)<S.t){p.sec.prop=S.t+180;S.fila.push({k:'proposta',de:t,q:'ali'})}}else if(G.aceita('ali',t,alvo))G.aplicaDip(t,alvo,'ali')}
  if(pot&&chance(.3)&&p.pp>60){const c=Object.values(S.ps).filter(q=>q.vivo&&!q.sup&&!G.ehPot(q.t)&&q._pop<9000&&rel(t,q.t)>-20);const q=c.length&&sorte(c);if(q&&q.t!==S.j&&!G.podeDip(t,q.t,'inf')&&X.kmEntre(X.M.provs[p.cap],X.M.provs[q.cap])<(p.frota>30?18000:3500))G.aplicaDip(t,q.t,'inf')}
  if(pot&&p.pp>110&&chance(.12))for(const q of Object.values(S.ps))if(q.vivo&&!q.sup&&q.t!==S.j&&(q.inf[t]||0)>=70&&G.aceita('vas',t,q.t)&&!G.podeDip(t,q.t,'vas')){G.aplicaDip(t,q.t,'vas');break}
  for(const a of trat(t,'ali'))if(rel(a.a,a.b)<-10&&chance(.3)&&a.a!==S.j&&a.b!==S.j)G.rompe('ali',a.a,a.b);
  // guerra
  if(emGuerra(t)||p.cans>12||p.est<34||p.reg||p.din<p.pib*.04||S.gu.length>13||p.desc&&!chance(.15))return;const f=G.forca(t);if(f<1)return;let m=null,mv=0;const an=X.ano();const amb=(p.lider?.tr.includes('ambicioso')?1.35:1)*(p.v===3?1.25:1)*(p.ideo==='A'?1.3:p.ideo==='C'?.8:1)*(an>1946?.16:an>1919?.75:1);
  const cand=new Set(viz);if(p.frota>22&&an>1838&&an<1940)for(let k=0;k<4;k++){const i=Math.floor(rnd()*S.pv.length),o=S.pv[i].o;if(o&&o!==t&&X.M.provs[i].mar&&P(o).tec<=4)cand.add(o)}
  for(const o of cand){if(!P(o)?.vivo||mesmoBloco(t,o)||G.podeGuerra(t,o))continue;const alv=X.topo(o),fo=G.forcaBloco(alv)+S.tr.filter(q=>q.k==='gar'&&q.b===alv).reduce((a,q)=>a+G.forca(q.a)*.3,0),raz=(f+vassalos(t).reduce((a,x)=>a+G.forca(x)*.5,0))/(fo+1);if(raz<1.25)continue;const r2=rel(t,o);if(r2>12)continue;
    let bi=null,bc=0;for(const i of P(o)._pv){const perto=X.M.provs[i].v.some(j=>S.pv[j].o===t)||X.M.provs[i].mar&&p.frota>10;if(!perto)continue;const c=cobica(p,i)*(X.M.provs[i].v.some(j=>S.pv[j].o===t)?1:.7);if(c>bc){bc=c;bi=i}}if(bi==null)continue;
    const v=(-r2*.35+Math.min(28,(raz-1)*11)+bc*.35-p.agr*.75-(G.ehPot(o)?22:0)-(o===S.j&&S.opts.dif==='leve'?22:0))*amb+rnd()*9;if(v>mv){mv=v;m=[o,bi]}}
  if(m&&mv>35&&chance(.16)){const[o,i]=m;const jun=PAISES[o].cul===PAISES[t].cul&&an>1845&&['ita','ale'].includes(PAISES[t].cul);const obj=S.pv[i].nc===t||!PAISES[o].desc&&P(o)._pv.length>2||jun?'conquista':P(o).tec<=4&&pot&&P(o)._pop>1500?'vassalo':'conquista';G.declara(t,o,obj,{i});}}

export function pazes(){for(const g of S.gu.slice()){if(!S.gu.includes(g)||(S.t+g.id)%3||S.t-g.t<18)continue;const A=g.at[0],B=g.de[0];const meu=g.at.includes(S.j)||g.de.includes(S.j);const pt=g.pt;const lider=pt>=0?A:B,per=pt>=0?B:A;const ab=Math.abs(pt);const dur=(S.t-g.t)/36;
    if(lider===S.j||per===S.j){if(lider===S.j)continue; // jogador perdendo: o inimigo propõe
      if((g.prop||0)>S.t||S.fila.some(f=>f.k==='paz?'))continue;const d=pede(g,lider,ab);if(ab>26&&d.length||dur>3&&ab<10){g.prop=S.t+45;S.fila.push({k:'paz?',g:g.id,dem:d,de:lider})}continue}
    if(meu&&(A===S.j||B===S.j))continue;
    const cus=ab+P(per).cans*.4+dur*3;if(ab>=62||cus>58&&ab>14||dur>7){G.paz(g,lider,pede(g,lider,ab+P(per).cans*.3))}else if(P(A).cans>45&&P(B).cans>45||dur>5&&ab<14)G.paz(g,lider,[])}}
function pede(g,v,cr){const l=G.ladoDe(g,v),per=g[l==='at'?'de':'at'][0],D0=[];let c=0;const ad=d=>{const k=G.custoDem(g,d,per);if(c+k<=cr+4){c+=k;D0.push(d);return true}return false};const at=l==='at';
  if(at&&g.obj==='independencia'){ad({k:'soltar'});}if(!at&&g.obj==='independencia'&&ad({k:'anx'}))return D0;
  if(at&&g.obj==='libertar'&&g.x)ad({k:'lib',t:g.x});if(at&&g.obj==='vassalo')ad({k:'vas'});if(at&&g.obj==='regime')ad({k:'reg'});if(at&&g.obj==='humilhar')ad({k:'hum'});if(at&&g.i!=null&&S.pv[g.i].o!==v)ad({k:'prov',i:g.i});
  if(at&&g.obj==='unificar'||!(at&&g.obj==='independencia')){const L=S.pv.map((s,i)=>i).filter(i=>g[l==='at'?'de':'at'].includes(S.pv[i].o)&&i!==g.i&&(S.pv[i].oc===v||X.M.provs[i].v.some(j=>S.pv[j].oc===v||S.pv[j].o===v))&&(S.pv[i].oc||S.pv[i].nc===v)).sort((a,b)=>cobica(P(v),b)-cobica(P(v),a));const mx=g.obj==='unificar'?12:at?2:1;let n=0;for(const i of L){if(n>=mx)break;if(!X.M.provs[i].v.some(j=>S.pv[j].o===v||D0.some(d=>d.i===j))&&!X.M.provs[i].mar)continue;if(ad({k:'prov',i}))n++}}
  if(!D0.length&&cr>16)ad({k:'ind'});return D0}
export const pedeIA=pede;
function guerraIA(p){const gu=emGuerra(p.t),mx=X.forcaMax(p),h=p._hom||0;const al=gu?.95:.62;if(h<mx*al&&p.man>Math.max(.4,mx*.06)){const L=W.exDe(p.t);const n=Math.min(p.man*.8,mx*.12+.5,gu?14:7);if(L.length<Math.min(14,2+p._pv.length/2+mx/40)&&!W.podeRecrutar(p,n))W.recruta(p,n);else for(const e of L)if(e.mx<34&&e.n>e.mx*.85)e.mx+=n/L.length}
  if(p.din>p.pib*.3&&p._pv.some(i=>X.M.provs[i].mar)&&p.frota<p.pib*.012+(G.ehPot(p.t)?12:2)&&chance(.4))W.fazNavios(p,1);
  if(!gu&&W.exDe(p.t).length>1&&chance(.05)){const L=W.exDe(p.t),a=L[0],b=L.find(x=>x!==a&&x.pv===a.pv&&a.n+x.n<26);if(b&&(p.t!==S.j))W.junta([a,b])}}
function colonizar(p){if(X.ano()<1832||p.desc||p.din<260||p.pp<60||!chance(p.tec>5?.16:.05))return;const c=[];S.pv.forEach((s,i)=>{if(!s.o&&!X.podeCol(p,i)){const perto=X.M.provs[i].v.some(j=>S.pv[j].o===p.t);const d=X.kmEntre(X.M.provs[p.cap],X.M.provs[i]);const af=X.M.provs[i].lat<20&&X.M.provs[i].lon>-20&&X.M.provs[i].lon<52;if(af&&X.ano()<(S.ev.berlim?1700:1882)&&!perto)return;c.push([(perto?22:0)-d/700+Math.sqrt(s.p)*.3+rnd()*9,i])}});c.sort((a,b)=>b[0]-a[0]);if(c.length&&c[0][0]>3)X.coloniza(p,c[0][1])}

X.gancho(f=>{const L=Object.values(S.ps);
  L.forEach((p,k)=>{if(!p.vivo)return;const eu=p.t===S.j,d=p.del;
    if((S.t+k)%2===0&&S.gu.length&&emGuerra(p.t)&&(!eu||d.gue))W.comando(p.t);else if(!eu&&!emGuerra(p.t))W.comando(p.t);
    const q=(S.t+k*5)%9;if(q===0&&(!eu||d.eco))economia(p);if(q===3&&(!eu||d.obr))obras(p);if(q===6&&(!eu||d.pol))politica(p);if(q===1&&!eu)diplomacia(p);if(q===4&&(!eu||d.gue))guerraIA(p);if(q===7&&!eu)colonizar(p);
    if(q===2&&eu&&d.dip&&p.pp>90){const v=[...X.vizinhosDe(p.t)].filter(x=>rel(p.t,x)<40&&!inimigos(p.t)?.has(x)&&!G.podeDip(p.t,x,'mel')).sort((a,b)=>G.forca(b)-G.forca(a))[0];if(v)G.aplicaDip(p.t,v,'mel')}});
  if(S.gu.length)pazes()});
