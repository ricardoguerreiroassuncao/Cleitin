// Diplomacia: tratados, esferas, declarações de guerra e paz.
import {PAISES} from './dados-paises.js';
import * as X from './motor.js';
import {S,P,rel,somaRel,poeRel,trat,temTrat,nome,noticia,lim,rnd,chance,inimigos,emGuerra,inimigo,mesmoBloco,vassalos,titulo,art,plural,ef,din} from './motor.js';
import * as D from './dados-jogo.js';

export const OBJ={conquista:{n:'Conquistar província',d:'Tomar o território escolhido.',agr:12},vassalo:{n:'Impor vassalagem',d:'O inimigo passa a obedecer.',agr:18},humilhar:{n:'Humilhar',d:'Prestígio e indenização.',agr:5},regime:{n:'Mudar o regime',d:'O inimigo adota a sua ideologia.',agr:9},libertar:{n:'Libertar povo',d:'Um país nasce ou se separa.',agr:4},independencia:{n:'Independência',d:'Deixar de ser vassalo.',agr:0},unificar:{n:'Unificar a nação',d:'Unir povos da mesma cultura.',agr:9}};
export const forca=t=>{const p=P(t);let n=0;for(const e of S.ex)if(e.o===t)n+=e.n*(.4+e.org/170);return n*(1+ef(p).exe/100)*(1+(ef(p).qual||0)/100)+p.man*.25};
export const aliados=t=>[...new Set([...trat(t,'ali').map(x=>x.a===t?x.b:x.a),...vassalos(t),...(P(t).sup?[P(t).sup]:[])])].filter(x=>P(x)?.vivo);
export const forcaBloco=t=>forca(t)+aliados(t).reduce((a,x)=>a+forca(x)*.5,0);
const dist=(a,b)=>X.kmEntre(X.M.provs[P(a).cap],X.M.provs[P(b).cap]);
export const ehPot=t=>X.posicao(t)<=8&&X.posicao(t)>0;

// cada pedido devolve as razões, para o jogador entender a resposta
export function razoes(k,de,para,x={}){const a=P(de),b=P(para),r=rel(de,para),R=[['Relações',Math.round(r*.6)]],viz=X.vizinhosDe(para).has(de),d=dist(de,para);const ad=(n,v)=>{v=Math.round(v);if(v)R.push([n,v])};
  ad('Nosso ministro do Exterior',(a.mins.ext?.h||0)*2+(ef(a).dip>30?4:0));
  if(k==='ali'){ad('Base',-32);ad('Mesma ideologia',a.ideo===b.ideo?8:-4);const f=forca(de)/(forca(para)+1);ad('Nossa força',lim(Math.log2(f+.01)*7,-22,20));ad('Distância',d>6000?-14:d>3000?-6:4);const ini=[...X.vizinhosDe(para)].some(t=>rel(t,para)<-40&&rel(t,de)<-10);ad('Rival em comum',ini?16:0);ad('Já em guerra',emGuerra(de)?-25:0);ad('Alianças demais',-7*Math.max(0,trat(para,'ali').length-1));ad('Medo de nós',a.agr>30?-a.agr*.4:0);ad('Obedece a outro país',b.sup?-60:0)}
  if(k==='com'){ad('Base',4);ad('Livre-comércio',b.leis.economia===2?14:b.leis.economia===1?-8:0);ad('Portos fechados',b.leis.fronteira===0?-70:b.leis.fronteira===1?-14:0);ad('Nossa economia',lim(Math.log2(a.pib/(b.pib+1)+.1)*4,-8,12));ad('Tarifas altas',a.tar>45?-10:0)}
  if(k==='uni'){ad('Base',-30);ad('Mesma cultura',PAISES[de].cul===PAISES[para].cul?16:0);ad('Já temos acordo comercial',temTrat(de,para,'com')?16:-20);ad('Nossa economia',lim(Math.log2(a.pib/(b.pib+1)+.1)*8,-20,26));ad('Vizinhos',viz?6:-10)}
  if(k==='pas'){ad('Base',-14);ad('Inimigo em comum',[...(inimigos(de)||[])].some(t=>rel(t,para)<-20)?22:0)}
  if(k==='vas'){ad('Base',-85);const f=forcaBloco(de)/(forcaBloco(para)+1);ad('Nossa força',lim(Math.log2(f+.01)*13,-30,55));ad('Nossa influência',(b.inf[de]||0)*.6);ad('Ameaçado por outros',[...X.vizinhosDe(para)].some(t=>t!==de&&rel(t,para)<-50&&forca(t)>forca(para)*2)?18:0);ad('Potência independente',ehPot(para)?-60:0);ad('Já obedece a outro',b.sup?-100:0)}
  if(k==='compra'){const s=S.pv[x.i],pr=x.v||0,val=precoProv(x.i);ad('Preço oferecido',lim((pr/val-1)*40,-60,60));ad('Território nacional',s.nc===para?-70:0);ad('Capital',b.cap===x.i?-200:0);ad('Cofres vazios',b.div>b.pib*2?25:b.din<b.pib*.2?12:0);ad('Longe da capital',X.kmEntre(X.M.provs[b.cap],X.M.provs[x.i])>4000?16:0)}
  if(k==='exige'){const f=forcaBloco(de)/(forcaBloco(para)+1);ad('Base',-45);ad('Nossa força',lim(Math.log2(f+.01)*22,-60,62));ad('Orgulho nacional',S.pv[x.i].nc===para?-24:-4);ad('Capital',b.cap===x.i?-200:0);ad('Em guerra',emGuerra(para)?14:0);ad('Protegido por potência',S.tr.some(q=>q.k==='gar'&&q.b===para&&forca(q.a)>forca(de))||trat(para,'ali').some(q=>forca(q.a===para?q.b:q.a)>forca(de)*.8)?-26:0)}
  if(k==='pazb'){ad('Base',-6);ad('Cansaço da guerra',b.cans*.7);const g=guerraEntre(de,para);ad('Rumo da guerra',g?pontosDe(g,de)*.8:0)}
  return R}
export const soma=R=>R.reduce((a,x)=>a+x[1],0);
export const aceita=(k,de,para,x)=>soma(razoes(k,de,para,x))>=0;
export const precoProv=i=>Math.round(260+S.pv[i].p*3.2+Object.values(S.pv[i].fb).reduce((a,b)=>a+b,0)*150+(X.M.provs[i].g.includes('ouro')?600:0)+Math.sqrt(X.M.provs[i].a)*.4);

export function firma(k,a,b,ate=0){if(temTrat(a,b,k)&&k!=='emb'&&k!=='gar')return;S.tr.push({k,a,b,t:S.t,ate})}
export function rompe(k,a,b){const n=S.tr.length;S.tr=S.tr.filter(x=>!(x.k===k&&(x.a===a&&x.b===b||x.a===b&&x.b===a)));return S.tr.length<n}
const NT={ali:'aliança',com:'acordo comercial',uni:'união aduaneira',pas:'direito de passagem',gar:'garantia de independência',emb:'embargo',tre:'trégua'};export const nomeTrat=k=>NT[k];
export const CUSTO={mel:12,ali:30,com:15,uni:50,pas:12,gar:25,emb:20,inf:18,vas:60,compra:25,exige:35,ajuda:5,romp:10,arb:40};
export function podeDip(de,para,k){const a=P(de),b=P(para);if(!b?.vivo||de===para)return'Impossível.';if(inimigo(de,para)&&!['paz','pazb','arb'].includes(k))return'Estamos em guerra.';if(a.pp<(CUSTO[k]||0))return`Exige ${CUSTO[k]} de influência.`;if(a.sup&&['ali','vas','uni','guerra','gar','exige'].includes(k)&&!(k==='guerra'&&a.sup===para))return'Um vassalo não decide isso.';
  if(['ali','com','uni','pas'].includes(k)&&temTrat(de,para,k))return'Já existe '+NT[k]+'.';if(k==='mel'&&(a.sec['mel'+para]||0)>S.t)return'Os diplomatas já estão trabalhando. Espere alguns meses.';if(k==='inf'&&(a.sec['inf'+para]||0)>S.t)return'Espere alguns meses para influenciar de novo.';if(k==='inf'&&b.sup&&b.sup!==de)return'Já está sob outra potência.';if(k==='gar'&&S.tr.some(x=>x.k==='gar'&&x.a===de&&x.b===para))return'Já garantimos sua independência.';if(k==='emb'&&S.tr.some(x=>x.k==='emb'&&x.a===de&&x.b===para))return'O embargo já existe.';return''}
export function aplicaDip(de,para,k,x={}){const a=P(de),b=P(para);a.pp-=CUSTO[k]||0;const e=ef(a).dip;let ok=true;
  switch(k){
  case'mel':somaRel(de,para,Math.round(9*(1+e/100)));a.sec['mel'+para]=S.t+9;break;
  case'inf':b.inf[de]=lim((b.inf[de]||0)+Math.round(8*(1+e/150)*lim(a.pib/(b.pib+1),.5,1.6)),0,100);a.sec['inf'+para]=S.t+9;for(const q in b.inf)if(q!==de)b.inf[q]=Math.max(0,b.inf[q]-3);break;
  case'gar':S.tr.push({k:'gar',a:de,b:para,t:S.t});somaRel(de,para,10);break;
  case'emb':S.tr.push({k:'emb',a:de,b:para,t:S.t});rompe('com',de,para);rompe('uni',de,para);somaRel(de,para,-30);noticia('embargo',`${nome(de)} impõe embargo ${X.ao(para)}`,[de,para],2);break;
  case'ajuda':a.din-=x.v;b.din+=x.v;somaRel(de,para,Math.round(lim(x.v/(b.pib+1)*60,3,30)));b.inf[de]=lim((b.inf[de]||0)+4,0,100);break;
  case'ali':case'com':case'uni':case'pas':ok=aceita(k,de,para);if(ok){firma(k,de,para);somaRel(de,para,k==='ali'?18:8);noticia('tratado',`${nome(de)} e ${nome(para)} assinam ${NT[k]}`,[de,para],k==='ali'?2:1)}else somaRel(de,para,-3);break;
  case'vas':ok=aceita(k,de,para);if(ok)avassala(de,para);else somaRel(de,para,-15);break;
  case'compra':ok=a.din>=x.v&&aceita(k,de,para,x);if(ok){a.din-=x.v;b.din+=x.v;cede(x.i,de);noticia('compra',`${nome(de)} compra ${X.M.provs[x.i].n} por ${din(x.v)}`,[de,para],3)}else somaRel(de,para,-6);break;
  case'exige':ok=aceita(k,de,para,x);a.agr+=6;somaRel(de,para,-35);if(ok){cede(x.i,de);noticia('ultimato',`Sob ameaça, ${art(para)} ${plural(para)?'entregam':'entrega'} ${X.M.provs[x.i].n} ${X.ao(de)}`,[de,para],3)}else noticia('ultimato',`${art(para,true)} ${plural(para)?'recusam':'recusa'} o ultimato ${PAISES[de].gen}`,[de,para],2);break;
  case'romp':rompe(x.k,de,para);somaRel(de,para,x.k==='ali'?-25:-10);if(x.k==='ali')noticia('tratado',`${nome(de)} rompe a aliança com ${art(para)}`,[de,para],2);break}
  return ok}
export function avassala(de,para){const b=P(para);b.sup=de;b.aut=45;for(const x of S.tr.filter(x=>x.k==='ali'&&(x.a===para||x.b===para)))rompe('ali',x.a,x.b);somaRel(de,para,10);X.indexa();noticia('vassalo',`${art(para,true)} ${plural(para)?'aceitam':'aceita'} a proteção ${PAISES[de].gen}`,[de,para],2)}
export function liberta(t,paz=true){const p=P(t),s=p.sup;p.sup=null;p.aut=50;X.indexa();if(s)somaRel(s,t,paz?25:-20);noticia('independencia',`${art(t,true)} ${plural(t)?'conquistam':'conquista'} a independência`,[t,s].filter(Boolean),3)}
export function anexaVassalo(de,t){for(const i of P(t)._pv.slice()){cede(i,de,false);S.pv[i].nc=S.pv[i].nc===de?de:t}X.indexa();P(de).agr+=10;S.ex=S.ex.filter(e=>{if(e.o===t)e.o=de;return true});noticia('anexacao',`${art(de,true)} ${plural(de)?'anexam':'anexa'} ${art(t)}`,[de,t],2);fimPais(t,de)}
export function fimPais(t,por){for(const g of S.gu){g.at=g.at.filter(x=>x!==t);g.de=g.de.filter(x=>x!==t)}S.gu=S.gu.filter(g=>g.at.length&&g.de.length);X.reinimigos();S.ex=S.ex.filter(e=>e.o!==t);S.tr=S.tr.filter(x=>x.a!==t&&x.b!==t);for(const v in S.ps)if(S.ps[v].sup===t)S.ps[v].sup=null;P(t).vivo=false;P(t).sup=null;X.indexa();if(t===S.j)S.fila.push({k:'fim',por})}
export function cede(i,para,ind=true){const s=S.pv[i],de=s.o;s.o=para;s.oc=null;s.ce=0;s.rv=0;s.cat=S.t;if(s.nc===para)s.u=Math.min(s.u,20);else s.u=Math.max(s.u,45);S.obras=S.obras.filter(o=>o.i!==i);if(ind){X.indexa();if(de&&!P(de)._pv.length)fimPais(de,para)}}

// ---------- guerras ----------
export const guerraEntre=(a,b)=>S.gu.find(g=>g.at.includes(a)&&g.de.includes(b)||g.at.includes(b)&&g.de.includes(a));
export const guerrasDe=t=>S.gu.filter(g=>g.at.includes(t)||g.de.includes(t));
export const ladoDe=(g,t)=>g.at.includes(t)?'at':g.de.includes(t)?'de':null;
export const pontosDe=(g,t)=>g.at.includes(t)?g.pt:-g.pt;
export function podeGuerra(de,para){const m=podeDip(de,para,'guerra');if(m)return m;if(mesmoBloco(de,para)&&P(de).sup!==para)return'Fazem parte do mesmo bloco.';if(temTrat(de,para,'ali'))return'Somos aliados. Rompa a aliança antes.';const t=S.tr.find(x=>x.k==='tre'&&(x.a===de&&x.b===para||x.a===para&&x.b===de));if(t)return'Trégua até '+X.data(t.ate)+'.';if(P(de).pp<40)return'Exige 40 de influência.';return''}
export function declara(de,para,obj,x={}){const p=P(de);if(P(para).sup&&P(para).sup!==de&&!(x.semSup)){const s=X.topo(para);if(s!==de)para=obj==='independencia'?para:s}
  p.pp=Math.max(0,p.pp-40);const O=OBJ[obj],g={id:S.cont++,at:[de],de:[para],obj,i:x.i??null,alvo:x.alvo||para,x:x.x||null,pt:0,bat:0,t:S.t,n:''};
  p.agr+=O.agr*.5;if(!x.so){for(const v of vassalos(de))if(v!==para)g.at.push(v);for(const v of vassalos(para))if(v!==de&&!g.at.includes(v))g.de.push(v)}
  if(p.sup===para){p.sup=null;X.indexa()}
  g.n=x.nome||(obj==='independencia'?`Guerra de Independência ${PAISES[de].gen}`:obj==='unificar'?`Guerra de Unificação ${PAISES[de].gen}`:`Guerra ${adj(de)}-${adj(para)}`);
  S.gu.push(g);for(const a of g.at)for(const b of g.de){for(const k of['com','uni','ali','pas','gar'])rompe(k,a,b);if(rel(a,b)>-60)poeRel(a,b,-60)}
  X.reinimigos();noticia('guerra',`${art(de,true)} ${plural(de)?'declaram':'declara'} guerra ${X.ao(para)}`,[de,para],ehPot(de)||ehPot(para)?3:2);
  if(!x.so){chama(g,'de',para);chama(g,'at',de)}
  if(!x.so)for(const q of S.tr.filter(q=>q.k==='gar'&&q.b===para&&!g.at.includes(q.a)&&!g.de.includes(q.a)))if(q.a===S.j)S.fila.push({k:'chamado',g:g.id,l:'de',de:para});else if(forca(q.a)>forca(de)*.5&&!temTrat(q.a,de,'ali')&&!inimigos(q.a)?.size&&chance(.6))entra(g,'de',q.a);
  if(g.de.includes(S.j)||g.at.includes(S.j)&&de!==S.j)S.fila.push({k:'guerra',g:g.id});return g}
const adj=t=>PAISES[t].nome;
function chama(g,l,t){const ot=l==='at'?'de':'at';for(const q of trat(t,'ali')){const a=q.a===t?q.b:q.a;if(!P(a)?.vivo||g.at.includes(a)||g.de.includes(a)||g[ot].some(e=>temTrat(a,e,'ali')||mesmoBloco(a,e)))continue;if(a===S.j){S.fila.push({k:'chamado',g:g.id,l,de:t});continue}
    const v=18+rel(a,t)*.5-P(a).cans*1.2+(l==='de'?16:-8)-(emGuerra(a)?28:0)-(forca(g[ot][0])>forca(a)*3?14:0)+rnd()*20;if(v>18)entra(g,l,a);else{rompe('ali',a,t);somaRel(a,t,-20);noticia('tratado',`${art(a,true)} não ${plural(a)?'atendem':'atende'} ao chamado ${PAISES[t].gen}`,[a,t],1)}}}
export function entra(g,l,t){const ot=l==='at'?'de':'at';if(g.at.includes(t)||g.de.includes(t))return;g[l].push(t);for(const v of vassalos(t))if(!g.at.includes(v)&&!g.de.includes(v))g[l].push(v);for(const a of g[l])for(const b of g[ot]){for(const k of['com','uni','ali','pas','gar'])rompe(k,a,b);if(rel(a,b)>-40)poeRel(a,b,-40)}X.reinimigos();noticia('guerra',`${art(t,true)} ${plural(t)?'entram':'entra'} na ${g.n}`,[t,g.at[0],g.de[0]],2)}
export function recusaChamado(t,de){rompe('ali',t,de);somaRel(t,de,-30);P(t).pre-=6}

// placar da guerra, visto pelo atacante
export function placar(g){let oa=0,od=0,ta=1,td=1;const la=new Set(g.at),ld=new Set(g.de);
  for(const t of g.at){const p=P(t);const w=t===g.at[0]?1:.35;for(const i of p._pv){ta+=S.pv[i].p*w;if(S.pv[i].oc&&ld.has(S.pv[i].oc))oa+=S.pv[i].p*w*(i===p.cap?1.6:1)}}
  for(const t of g.de){const p=P(t);const w=t===g.de[0]?1:.35;for(const i of p._pv){td+=S.pv[i].p*w;if(S.pv[i].oc&&la.has(S.pv[i].oc))od+=S.pv[i].p*w*(i===p.cap?1.6:1)}}
  let o=0;if(g.i!=null){const c=X.S.pv[g.i];const k=c.oc||c.o;o=la.has(k)?18:0;g.ob=lim((g.ob||0)+(la.has(k)?.45:-.3),0,30)}
  g.pt=Math.round(lim(od/td*110-oa/ta*110+lim(g.bat,-30,30)+o+(g.ob||0)-(g.i!=null||g.obj==='independencia'?0:0)+(g.obj==='independencia'?Math.min(35,(S.t-g.t)/9):0),-100,100))}
export const custoDem=(g,d,t)=>{ // d: demanda; t: quem perde
  if(d.k==='prov'){const p=P(S.pv[d.i].o),i=d.i,q=S.pv[i].p/(p._pop+1);let c=7+q*75+(i===p.cap?25:0);if(g.i===i)c*=.55;if(S.pv[i].nc&&S.pv[i].nc!==S.pv[i].o)c*=.75;return Math.round(Math.min(95,c))}
  if(d.k==='vas')return g.obj==='vassalo'?48:72;if(d.k==='ind')return 14;if(d.k==='hum')return g.obj==='humilhar'?14:22;if(d.k==='reg')return g.obj==='regime'?42:60;if(d.k==='lib')return g.obj==='libertar'?24:34;if(d.k==='soltar')return g.obj==='independencia'?20:30;if(d.k==='anx')return g.obj==='independencia'?42:P(t)?._pv.length<=3?70:140;return 10};
export function aceitaPaz(g,de,dem){const l=ladoDe(g,de),ot=l==='at'?'de':'at',v=g[ot][0],pt=pontosDe(g,de),c=dem.reduce((a,d)=>a+custoDem(g,d,v),0);const R=[['Placar da guerra',pt],['Exigências',-c],['Cansaço do inimigo',Math.round(P(v).cans*.35)],['Meses de guerra',Math.min(8,Math.round((S.t-g.t)/18))]];const mil=forca(v)<forca(de)*.25?12:0;if(mil)R.push(['Exército inimigo destruído',mil]);if(!dem.length)R.push(['Paz sem perdas',6]);return R}
export function paz(g,de,dem=[]){ // "de" ganha as exigências
  const l=ladoDe(g,de),ot=l==='at'?'de':'at',vit=g[l].slice(),per=g[ot].slice(),v=per[0];const txt=[];
  S.gu=S.gu.filter(x=>x!==g);X.reinimigos();
  S.pv.forEach(s=>{if(s.oc&&!inimigo(s.oc,s.o)){s.oc=null;s.ce=0}});
  for(const d of dem){if(d.k==='prov'){const o=S.pv[d.i].o;if(!per.includes(o))continue;cede(d.i,d.para||de);P(d.para||de).agr+=2+S.pv[d.i].p/1500;txt.push(X.M.provs[d.i].n)}
    if(!P(v).vivo&&d.k!=='lib')continue;
    if(d.k==='anx'){const nv=nome(v);txt.push('anexação '+PAISES[v].gen);anexaVassalo(de,v);continue}
    if(d.k==='vas'){avassala(de,v);P(de).agr+=14;txt.push('vassalagem')}if(d.k==='ind'){const q=Math.round(P(v).pib*2.5);P(v).din-=q;if(P(v).din<0){P(v).div-=P(v).din;P(v).din=0}P(de).din+=q;txt.push('indenização de '+din(q))}if(d.k==='hum'){P(de).pre+=12;P(v).pre-=12;P(v).est-=8;txt.push('humilhação')}
    if(d.k==='reg'){X.mudaRegime(P(v),P(de).ideo,'derrota na guerra');somaRel(de,v,40);txt.push('troca de regime')}if(d.k==='lib'){nascePais(d.t,v);txt.push('independência '+PAISES[d.t].gen)}if(d.k==='soltar'){if(P(de).sup)liberta(de);txt.push('independência')}}
  for(const a of vit)for(const b of per)if(P(a)?.vivo&&P(b)?.vivo){S.tr=S.tr.filter(x=>!(x.k==='tre'&&(x.a===a&&x.b===b||x.a===b&&x.b===a)));if(!mesmoBloco(a,b))S.tr.push({k:'tre',a,b,t:S.t,ate:S.t+180});if(rel(a,b)<-50)poeRel(a,b,-50)}
  if(dem.length){P(de).pre+=6;P(de).est=lim(P(de).est+4,0,100);if(P(v).vivo){P(v).est-=7;P(v).pre-=5}}
  for(const t of [...vit,...per])if(P(t))P(t).cans*=.6;
  noticia('paz',`Paz na ${g.n}: ${txt.length?art(de)+' '+(plural(de)?'obtêm ':'obtém ')+lista(txt):'tudo volta como antes'}`,[de,v],3);S.ev['paz_'+g.id]=S.t;if([...vit,...per].includes(S.j))S.fila.push({k:'paz',n:g.n,x:txt,gan:de,per:v,ou:vit.includes(S.j)?1:0,nd:dem.length})}
export const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];

// ---------- nascimento de países ----------
export function provsPossiveis(t,de){const L=X.NUCLEOS[t]?X.NUCLEOS[t].split('|').map(X.porNome):[];return X.S.pv.map((s,i)=>i).filter(i=>S.pv[i].o===de&&(S.pv[i].nc===t||X.POT[i]===t||L.includes(i)))}
export function nascePais(t,de,{todas=true,so=null,rel:r=-10}={}){let L=so||provsPossiveis(t,de);if(!L.length)return null;if(!S.ps[t])X.criaPais(t,de);const p=P(t);p.nasc=S.t;if(!p.vivo&&p._pv&&!p._pv.length){p.tecs=P(de).tecs.slice()}
  for(const i of L){S.pv[i].o=t;S.pv[i].oc=null;S.pv[i].nc=t;S.pv[i].u=12;S.pv[i].rv=0;S.pv[i].cat=undefined}p.sup=null;p.vivo=true;p.cap=null;X.indexa();
  p.cap=L.slice().sort((a,b)=>S.pv[b].p-S.pv[a].p)[0];p.din=Math.max(p.din,60+p._pop*.02);p.est=Math.max(p.est,55);p.man=X.forcaMax(p)*.6;for(const g of D.IDS_BEM)p.esto[g]=Math.max(p.esto[g]||0,3);p.esto.armas=10+p.man*.3;poeRel(t,de,r);if(!P(de)._pv.length)fimPais(de,t);
  noticia('nasce',`Nasce um país: ${titulo(p)}`,[t,de],3);return p}
