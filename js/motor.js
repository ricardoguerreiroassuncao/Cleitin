// Motor da simulação. Não usa a tela: roda também em Node, nos testes.
import {PAISES,NOMES} from './dados-paises.js';
import * as D from './dados-jogo.js';
import {gera,historica} from './bandeiras.js';

export let M=null;          // mapa fixo (províncias)
export let S=null;          // estado da partida
export const usa=(m)=>{M=m;prepara()};
export const poe=s=>{S=s};
export const VERSAO=1;
const {BENS,IDS_BEM,FAB,OBRA,LEIS,IDS_LEI,TEC,IDS_TEC,IDEOS,IDS_IDEO,GRANDES,TRACOS,PASTAS}=D;

// ---------- utilidades ----------
export const lim=(v,a,b)=>v<a?a:v>b?b:v;
let rs=1;export const semente=n=>{rs=n>>>0||1};
export const rnd=()=>{rs=(rs+0x6D2B79F5)>>>0;let t=rs;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);if(S)S.rs=rs;return((t^t>>>14)>>>0)/4294967296};
export const sorte=a=>a[Math.floor(rnd()*a.length)];
export const chance=p=>rnd()<p;
export const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
export const anoDe=t=>1828+(8+t/3)/12;
export const ano=()=>1828+Math.floor((8+Math.floor(S.t/3))/12);
export const mes=()=>(8+Math.floor(S.t/3))%12;
export const data=(t=S.t)=>{const m=8+Math.floor(t/3);return`${[1,11,21][t%3]} de ${MESES[m%12]} de ${1828+Math.floor(m/12)}`};
export const dataCurta=(t=S.t)=>{const m=8+Math.floor(t/3);return`${[1,11,21][t%3]} ${MESES[m%12].slice(0,3)} ${1828+Math.floor(m/12)}`};
export const quando=(a,m=0)=>((a-1828)*12+m-8)*3;    // ano e mês (0-11) em passos
export const P=t=>S.ps[t];
export const nome=t=>PAISES[t].nome;
const troca=(s)=>s;
export const kmEntre=(a,b)=>{const r=Math.PI/180,dl=(a.lat-b.lat)*r,dn=(a.lon-b.lon)*r,h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h))};

// províncias que podem formar países novos
export const NUCLEOS={URU:'Montevidéu|Campanha Oriental',VEN:'Caracas|Barinas|Maracaibo|Cumaná|Apure|Guayana',ECU:'Quito|Guayaquil|Cuenca',NGR:'Cundinamarca|Boyacá|Socorro|Popayán|Cartagena|Antioquia|Panamá|Santa Marta|Caquetá|Chocó|Casanare',TEX:'Texas',CSA:'Virgínia|Carolina do Norte|Carolina do Sul|Geórgia_US|Alabama|Mississippi|Luisiana|Flórida|Arkansas|Tennessee',FAR:'São Pedro do Rio Grande|Santa Catarina',GUA:'Guatemala',SAL:'São Salvador',HON:'Honduras',NIC:'Nicarágua',CRI:'Costa Rica',DOM:'Santo Domingo',CUB:'Havana|Santiago de Cuba',CAN:'Alto Canadá|Baixo Canadá|Nova Escócia|Nova Brunswick|Terra Nova|Labrador',IRL:'Leinster|Munster|Connacht|Úlster',HUN:'Buda|Transdanúbia|Debrecen|Alta Hungria',POL:'Varsóvia|Lublin|Kalisz|Kielce|Podláquia|Posnânia|Galícia Ocidental',CZE:'Boêmia|Morávia',CRO:'Croácia|Dalmácia|Carníola',ROM:'Transilvânia|Bessarábia|Banato',BUL:'Sófia|Plovdiv|Varna|Dobruja',ALB:'Albânia|Kosovo',LEB:'Monte Líbano',SYR:'Damasco|Alepo|Deir ez-Zor|Transjordânia|Palestina',ARM:'Erivã|Van',GEO:'Geórgia',UKR:'Kiev|Podólia|Carcóvia|Odessa|Ecaterinoslau|Galícia Oriental',BLT:'Lituânia|Livônia|Estônia',BEL:'Flandres|Brabante|Valônia|Luxemburgo',IND:'Bengala|Bengala Oriental|Bihar|Doab e Agra|Benares|Madras|Circars|Orissa|Bombaim|Madurai|Délhi|Decão|Karnatak|Jharkhand|Jubbulpore|Malabar|Assam|Colinas de Simla|Kumaon',INO:'Batávia|Semarang|Surabaia|Palembang|Pontianak|Menado|Kupang|Molucas',FIL:'Manila|Visayas',SAF:'Cabo|Fronteira Oriental',AUS:'Nova Gales do Sul|Terra de Van Diemen|Queensland|Terra Kulin|Terra Kaurna|Terra Noongar',ANG:'Luanda|Benguela',MOZ:'Ilha de Moçambique|Quelimane|Sofala|Tete',GRE:'Grécia Central|Tessália|Epiro|Ilhas do Egeu|Creta|Salônica'};
export let POT=[];           // POT[i] = país potencial da província i
export const porNome=n=>M.idx[n];
function prepara(){
  M.idx={};M.provs.forEach((p,i)=>{if(M.idx[p.n]===undefined||p.o==='USA'&&p.n!=='Geórgia')M.idx[p.n]=i;p.i=i;p.mar=!!p.c&&!(p.lat>36&&p.lat<48&&p.lon>46&&p.lon<56)});
  const usaGeo=M.provs.findIndex(p=>p.n==='Geórgia'&&p.o==='USA'),rusGeo=M.provs.findIndex(p=>p.n==='Geórgia'&&p.o==='RUS');M.idx['Geórgia_US']=usaGeo;M.idx['Geórgia']=rusGeo;
  POT=M.provs.map(()=>null);for(const t in NUCLEOS)for(const n of NUCLEOS[t].split('|')){const i=M.idx[n];if(i===undefined)console.warn('núcleo sem província',t,n);else POT[i]=t}
  const nos=Object.keys(D.MAR);M.nos=nos;
  M.provs.forEach(p=>{if(!p.mar)return;const d=nos.map(n=>[kmEntre(p,D.MAR[n]),n]).sort((a,b)=>a[0]-b[0]);if(d[0][0]>2100){p.mar=false;return}p.nos=d.slice(0,2).filter((x,i)=>!i||x[0]<d[0][0]*1.5).map(x=>x[1])});
}

// ---------- pessoas ----------
export function pessoa(cul,{ideo='M',idade=0,n=null,tr=null,nTr=2,hab=0,gen=false,som=null}={}){
  const L=NOMES[cul]||NOMES.ing,pr=L[0].split(' '),so=L[1].split(' ');idade=idade||28+Math.floor(rnd()*32);
  const sobre=som||sorte(so).replace(/-/g,' '),lista=gen?Object.keys(D.TRACOS_GEN):Object.keys(TRACOS),t=tr||[];
  while(t.length<nTr){const k=sorte(lista);if(!t.includes(k)&&!(k==='reformista'&&t.includes('conservador'))&&!(k==='conservador'&&t.includes('reformista')))t.push(k)}
  return{n:n||(cul==='chi'||cul==='cor'||cul==='vie'?sorte(pr)+' '+sobre:sorte(pr)+' '+sobre),so:sobre,s:Math.floor(rnd()*1e6),nasc:S.t-Math.floor(idade*36+rnd()*30),tr:t,h:hab||1+Math.floor(rnd()*rnd()*5+.6),i:ideo,cul}}
export const idade=q=>Math.floor((S.t-q.nasc)/36);
const LIDER0={BRA:[29,['impulsivo','carismatico']],GCO:[45,['estrategista','ambicioso']],USA:[61,['esclarecido','diplomata']],GBR:[66,['conservador','avarento']],FRA:[70,['conservador','piedoso']],RUS:[32,['conservador','estrategista']],OTT:[43,['reformista','ambicioso']],EGY:[59,['reformista','industrioso']],QNG:[46,['austero','conservador']],JAP:[54,['conservador','corrupto']],PRU:[58,['conservador','austero']],AUT:[60,['conservador','diplomata']],POR:[25,['conservador','piedoso']],ESP:[43,['conservador','corrupto']],MEX:[42,['carismatico','diplomata']],PER:[50,['estrategista','ambicioso']],BOL:[45,['reformista','austero']],ARG:[41,['reformista','impulsivo']],PAR:[62,['austero','conservador']],HAI:[52,['conservador','mercador']],ZUL:[41,['estrategista','impulsivo']],SIK:[47,['estrategista','reformista']],SIA:[40,['mercador','diplomata']],VIE:[37,['conservador','industrioso']],MDG:[50,['conservador','piedoso']],PRS:[55,['piedoso','corrupto']],GRE:[52,['reformista','diplomata']],NLD:[56,['industrioso','mercador']],SWE:[65,['estrategista','austero']],SOK:[47,['esclarecido','piedoso']],NEP:[15,['conservador','impulsivo']],BSO:[42,['diplomata','carismatico']]};

// ---------- nova partida ----------
export function novo(tag,opts={}){
  semente(opts.semente||(Date.now()&0x7fffffff));
  S={ver:VERSAO,t:0,j:tag,rs,opts:{auto:'leve',...opts},pv:[],ps:{},ex:[],gu:[],tr:[],fr:[],preco:{},calib:{},news:[],ob:{},fila:[],bnd:{},ev:{},obras:[],col:[],cont:1,hist:[],mig:0};
  for(const p of M.provs)S.pv.push({o:p.o==='UNC'?null:p.o,oc:null,p:p.p,u:0,fe:0,po:0,fo:0,ca:0,fb:{},nc:p.o==='UNC'?null:p.o,ce:0,rv:0});
  for(const t in PAISES){if(PAISES[t].fora)continue;criaPais(t)}
  indexa();
  for(const t in S.ps){const p=S.ps[t],d=PAISES[t];p.cap=porNome(D.CAPITAL[t]);if(p.cap===undefined||S.pv[p.cap].o!==t)p.cap=p._pv.slice().sort((a,b)=>S.pv[b].p-S.pv[a].p)[0];
    const c=S.pv[p.cap];c.fo=d.tec>4?2:1;if(M.provs[p.cap].mar)c.po=Math.max(c.po,d.tec>5?2:1)}
  // portos, fortes e fábricas de partida
  for(const n of 'Londres|Lancashire|Nova York|Pensilvânia|Lisboa|Porto|Andaluzia|Havana|Constantinopla|Holanda|Hamburgo|São Petersburgo|Odessa|Bengala|Bombaim|Madras|Batávia|Cabo|Rio de Janeiro|Bahia|Pernambuco|Buenos Aires|Montevidéu|Malta|Cantão|Provença|Aquitânia|Normandia|Copenhague|Danzig|Nápoles|Ligúria|Vêneto|Delta do Nilo|Zanzibar e Costa|Lima|Cartagena|Veracruz|Manila|Luisiana|Singapura|Hizen'.split('|')){const i=porNome(n);if(i!==undefined)S.pv[i].po=Math.max(2,S.pv[i].po)}
  const F=(n,k,q)=>{const i=porNome(n);if(i!==undefined)S.pv[i].fb[k]=q};
  F('Lancashire','tecelagem',14);F('Midlands','tecelagem',6);F('Yorkshire','tecelagem',8);F('Baixa Escócia','tecelagem',5);F('Gales','siderurgica',5);F('Midlands','siderurgica',6);F('Londres','maquinas',4);F('Londres','arsenal',4);F('Lancashire','maquinas',3);
  F('Normandia','tecelagem',4);F('Alsácia','tecelagem',4);F('Lyon','tecelagem',3);F('Lorena','siderurgica',2);F('Paris','arsenal',3);F('Flandres','tecelagem',4);F('Valônia','siderurgica',3);F('Valônia','maquinas',1);F('Renânia','tecelagem',3);F('Alta Silésia','siderurgica',2);F('Brandemburgo','arsenal',2);
  F('Nova Inglaterra','tecelagem',5);F('Pensilvânia','siderurgica',2);F('Nova York','arsenal',1);F('Boêmia','tecelagem',3);F('Viena','arsenal',2);F('Moscou','tecelagem',3);F('Tula e Oriol','arsenal',3);F('Perm','siderurgica',2);F('Zurique','tecelagem',2);F('Catalunha','tecelagem',2);F('Saxônia','tecelagem',2);F('Cairo','arsenal',1);F('Constantinopla','arsenal',2);F('Estocolmo','siderurgica',1);F('Piemonte','tecelagem',1);F('Lahore e Amritsar','arsenal',1);F('Holanda','arsenal',1);F('Madri','arsenal',1);F('Rio de Janeiro','arsenal',1);F('Lisboa','arsenal',1);
  for(const t in S.ps){const p=S.ps[t];for(const o in S.ps)if(o!==t&&o>t){const r=relBase(t,o);if(r)poeRel(t,o,r)}}
  const viz=paresVizinhos();for(const k in viz){const[a,b]=k.split('|');if(!mesmoBloco(a,b))somaRel(a,b,-8-Math.floor(rnd()*14))}
  for(const[a,b]of D.RIVAIS)if(S.ps[a]&&S.ps[b])somaRel(a,b,-45);for(const[a,b]of D.AMIGOS)if(S.ps[a]&&S.ps[b])somaRel(a,b,40);
  for(const t in S.ps)if(S.ps[t].sup)somaRel(t,S.ps[t].sup,30);
  // preços: a procura inicial é igual à oferta inicial
  for(const g of IDS_BEM){S.preco[g]=BENS[g].p;S.calib[g]=1}
  for(let k=0;k<3;k++){const o={},d={};for(const t in S.ps){contas(S.ps[t]);for(const g of IDS_BEM){o[g]=(o[g]||0)+S.ps[t]._pr[g];d[g]=(d[g]||0)+S.ps[t]._ne[g]}}for(const g of IDS_BEM)if(o[g]>1&&d[g]>0&&!['petroleo','borracha','eletronicos'].includes(g))S.calib[g]*=lim(o[g]/d[g],.05,20)*.98}
  for(const t in S.ps){const p=S.ps[t];for(const g of IDS_BEM)p.esto[g]=Math.round((p._pr[g]+p._ne[g]*.5)*1.5);p.esto.armas=Math.max(p.esto.armas,6+p.man*.12);p.din=Math.round(20+p.pib*.35)}
  return S}
export function criaPais(t,de=null){
  const d=PAISES[t],b=de&&S.ps[de];
  const leis={estado:d.vari,voto:0,trabalho:d.esc||d.serv?0:d.tec<3&&!d.desc?1:2,imprensa:d.tec>5?1:0,educacao:d.alf>60?2:d.alf>15?1:0,economia:d.tec>5?1:0,exercito:d.tec>4?2:d.tec>2?1:0,religiao:0,assistencia:d.tec>3?1:0,fronteira:d.iso?0:d.tec<2?1:2,...(D.LEI0[t]||{})};
  if(d.ideo==='R'&&!leis.voto)leis.voto=1;
  const a={M:6,R:6,S:0,A:6,T:8,C:3};a[d.ideo]+=55;if(d.tec>5)a.R+=12;if(d.cul==='esp')a.R+=10;
  const p={t,ideo:d.ideo,v:d.vari,fh:true,leis,apoio:a,est:d.desc?42:50+Math.min(12,d.tec*2),pp:60,din:50,div:0,imp:45,tar:20,gEdu:30,gAdm:50,gAss:40,gExe:70,gMar:50,alf:d.alf,tec:d.tec,tecs:[],pq:null,vida:32+d.tec*2.4,esto:{},lider:null,herd:null,mins:{},gens:[],frota:0,man:0,pre:0,agr:0,sup:d.sup||null,aut:50,cap:0,vivo:true,del:{eco:true,gue:true,dip:true,pol:true,cie:true,obr:true},ref:null,cl:null,sat:{agr:50,ope:50,com:52,nob:58,esc:25},pib:0,cans:0,rel:{},inf:{},nasc:S.t,esc:!!d.esc,serv:!!d.serv,desc:!!d.desc,elei:0,rev:0,agi:0,sec:{},alf0:d.alf};
  if(b){p.tec=b.tec;p.tecs=b.tecs.slice();p.alf=b.alf*.95;p.vida=b.vida;p.leis={...b.leis,voto:Math.max(1,b.leis.voto),imprensa:Math.max(1,b.leis.imprensa),estado:d.vari};if(!d.esc&&p.leis.trabalho<2)p.leis.trabalho=2;p.esc=d.esc;for(const g of IDS_BEM)p.esto[g]=0;p.pp=80;p.est=58}
  else{const nT=d.tec;for(const id of IDS_TEC){const q=TEC[id];if(q.a<=1822&&nT>=3||q.a<=1826&&nT>=5||q.a<=1829&&nT>=8||q.a===1820&&nT>=2&&q.r==='exe')p.tecs.push(id)}for(const g of IDS_BEM)p.esto[g]=0}
  p.cl=classes(p,d);S.ps[t]=p;
  const L=LIDER0[t];p.lider=pessoa(d.cul,{ideo:d.ideo,n:b&&!d.lider?null:d.lider||null,idade:L&&!b?L[0]:0,tr:L&&!b?L[1].slice():null,hab:L?3:0});if(d.lider)p.lider.so=d.lider.split(' ').slice(-1)[0];
  if(/^(Dieta|Senado)/.test(d.lider||''))p.lider.col=1;
  for(const k in PASTAS)p.mins[k]=pessoa(d.cul,{ideo:p.ideo,nTr:1});
  const ng=d.tec>5?4:d.tec>2?2:1;for(let i=0;i<ng;i++)p.gens.push(pessoa(d.cul,{gen:true,nTr:1}));
  if(p.ideo==='M'||p.ideo==='T')p.herd=chance(.85)?herdeiro(p):null;
  p.elei=S.t+36*(1+Math.floor(rnd()*4));
  p.frota={GBR:120,FRA:55,RUS:35,USA:22,NLD:22,ESP:24,POR:16,OTT:20,EGY:18,BRA:18,SWE:14,DNK:10,AUT:9,TSI:8,GCO:6,ARG:5,CHL:4,PER:4,MEX:5,OMA:9,GRE:4,TRI:2,TUN:3,ALG:5,QNG:14,JAP:2,VIE:6,SIA:4,SAR:5,PRU:2,HAW:1}[t]||0;
  return p}
const herdeiro=p=>pessoa(PAISES[p.t].cul,{ideo:p.ideo,idade:2+Math.floor(rnd()*28),som:p.lider&&p.lider.so});
function classes(p,d){const ope=lim(.01+d.tec*.012,.01,.14),com=.03+d.tec*.006,nob=.03,esc=d.esc?({BRA:.3,USA:.16,OMA:.25,FRA:.007,ESP:.03,GBR:.03,POR:.08,NLD:.01,MEX:.002,GCO:.04}[d.t]??.1):0;return{agr:1-ope-com-nob-esc,ope,com,nob,esc}}

// ---------- índices ----------
export function indexa(){for(const t in S.ps){S.ps[t]._pv=[];S.ps[t].vivo=false}
  S.pv.forEach((s,i)=>{if(s.o){const p=S.ps[s.o]||criaPais(s.o);p._pv??=[];p._pv.push(i);p.vivo=true}});
  for(const t in S.ps){const p=S.ps[t];p._pop=p._pv.reduce((a,i)=>a+S.pv[i].p,0);if(p.vivo&&(p.cap==null||S.pv[p.cap]?.o!==t))p.cap=p._pv.slice().sort((a,b)=>S.pv[b].p-S.pv[a].p)[0]}
  S._vas={};for(const t in S.ps){const s=S.ps[t].sup;if(s&&S.ps[t].vivo&&S.ps[s]?.vivo)(S._vas[s]??=[]).push(t)}
  S._mudou=(S._mudou||0)+1}
export const vassalos=t=>S._vas[t]||[];
export function paresVizinhos(){const o={};S.pv.forEach((s,i)=>{if(!s.o)return;for(const j of M.provs[i].v){const q=S.pv[j].o;if(q&&q!==s.o){const k=s.o<q?s.o+'|'+q:q+'|'+s.o;o[k]=(o[k]||0)+1}}});return o}
export const vizinhosDe=t=>{const s=new Set();for(const i of P(t)._pv)for(const j of M.provs[i].v){const q=S.pv[j].o;if(q&&q!==t)s.add(q)}return s};
export const topo=t=>{let n=0;while(S.ps[t]?.sup&&n++<4)t=S.ps[t].sup;return t};
export const mesmoBloco=(a,b)=>topo(a)===topo(b);

// ---------- relações ----------
export const rel=(a,b)=>a===b?100:(a<b?S.ps[a]?.rel[b]:S.ps[b]?.rel[a])||0;
export function poeRel(a,b,v){if(a===b||!S.ps[a]||!S.ps[b])return;v=Math.round(lim(v,-100,100));if(a<b)v?S.ps[a].rel[b]=v:delete S.ps[a].rel[b];else v?S.ps[b].rel[a]=v:delete S.ps[b].rel[a]}
export const somaRel=(a,b,v)=>poeRel(a,b,rel(a,b)+v);
function relBase(a,b){const x=PAISES[a],y=PAISES[b];let r=0;if(x.cul===y.cul)r+=10;if(x.ideo===y.ideo)r+=5;else if(x.ideo!=='C'&&y.ideo!=='C')r-=3;return r}

// ---------- efeitos somados ----------
export function ef(p){if(p._e&&p._et===S.t&&!p._es)return p._e;const e={agri:0,ind:0,mina:0,infra:0,com:0,mar:0,exe:0,def:0,cerco:0,org:0,adm:0,est:0,lib:0,edu:0,pesq:0,pop:0,vida:0,pp:0,pre:0,inq:0,rec:0,qual:0,rel:0,custo:0,ref:0,dip:0};
  const s=(f,m=1)=>{for(const k in f)e[k]=(e[k]||0)+f[k]*m};
  for(const id of p.tecs)s(TEC[id].f);for(const g of IDS_LEI)s(LEIS[g].o[p.leis[g]].f);
  if(p.lider)for(const t of p.lider.tr)if(TRACOS[t])s(TRACOS[t].f);
  for(const k in PASTAS){const m=p.mins[k];if(!m)continue;e[PASTAS[k].f]+=m.h*(k==='gue'?1.6:k==='ext'?6:3);for(const t of m.tr)if(TRACOS[t])s(TRACOS[t].f,.35)}
  for(const g in S.ob)if(S.ob[g].t===p.t)s(GRANDES[g].f);
  p._e=e;p._et=S.t;p._es=false;return e}
export const suja=p=>{p._es=true};
export const temTec=(p,id)=>!id||p.tecs.includes(id);
export const liberdade=p=>Math.round(lim(45+ef(p).lib,0,100));

// ---------- economia ----------
const moda={petroleo:a=>a<1862?0:.5+Math.max(0,a-1885)/3,borracha:a=>a<1845?.12:1+Math.max(0,a-1870)/6,eletronicos:a=>a<1950?0:(a-1948)/5,maquinas:a=>1+Math.max(0,a-1850)/16,aco:a=>1+Math.max(0,a-1845)/18,carvao:a=>a<1920?1+Math.max(0,a-1835)/25:Math.max(1.2,4.4-(a-1920)/30),peles:a=>Math.max(.25,1-(a-1828)/160),salitre:a=>a<1915?1:.5};
const Y0=9; // renda média mensal em 1828 (mil libras por mil pessoas... escala do jogo)
export function contas(p){ // produção e necessidade do mês, antes do comércio
  const e=ef(p),pr={},ne={},a=ano();for(const g of IDS_BEM){pr[g]=0;ne[g]=0}
  const base=(.45+.085*p.tec),ag=1+e.agri/100,mi=1+e.mina/100,inf=1+e.infra/260;let ope=0,fabN=0;
  for(const i of p._pv){const s=S.pv[i],m=M.provs[i];if(s.oc)continue;const pop=s.p/1000,q=80*Math.pow(pop,.9)*base*inf*(1+.12*s.ca)*(1+.06*s.fe)*(1+.03*s.po)*(1-.6*s.u/100);
    pr.grao+=q*.26*ag;
    m.g.forEach((g,k)=>{if(g==='petroleo'&&!p.tecs.includes('refino'))return;const f=m.g.length>1?(k?.36:.62):1,min=BENS[g].k==='mat'&&g!=='algodao'&&g!=='madeira'&&g!=='borracha'||g==='ouro';let x=q*f*(min?mi*.55:ag);if(g==='ouro')x*=.16;else if(g==='borracha')x*=a<1845?.12:.7;else if(g==='tecidos')x*=.55;else if(g==='especiarias'||g==='cha'||g==='peles')x*=.6;pr[g]+=x});
    for(const k in s.fb){const F=FAB[k],n=s.fb[k];let sat=1;for(const g in F.e)sat=Math.min(sat,.15+.85*(p.sg?.[g]??1));const ren=n*sat*(1+e.ind/100)*(1-.5*s.u/100);for(const g in F.e)ne[g]+=F.e[g]*n*(1+e.ind/300);for(const g in F.s)pr[g]+=F.s[g]*ren;ope+=n*9;fabN+=n}}
  p._fab=fabN;p._ope=ope;
  const pop=p._pop/1000,y=lim((p.pib||pop*Y0*22)/(pop*200+1),.25,14),rl=Math.pow(y,.85),rm=Math.pow(y,1.02),rc=Math.pow(y,.3);
  for(const g of IDS_BEM){const b=BENS[g];ne[g]+=pop*b.c*(S.calib[g]||1)*(moda[g]?moda[g](a):1)*(b.k==='com'?rc:b.k==='lux'?rl:rm)}
  let hom=0;for(const x of S.ex)if(x.o===p.t)hom+=x.n;p._hom=hom;const g=emGuerra(p.t)?3:1;ne.armas+=hom*.012*g;ne.tecidos+=hom*.02;ne.grao+=hom*.05*g;
  p._pr=pr;p._ne=ne}
export function eficiencia(p){return lim((.26+.05*p.tec)*(1+ef(p).adm/100)*(.8+p.gAdm/250)/(1+p._pop/170000),.04,1.35)}
export function forcaMax(p){return Math.round(Math.pow(p._pop,.94)*(ef(p).rec||.5)/100*(p.desc?2.4:1)*10)/10}
function mercado(){ // comércio mundial do mês
  const of={},pe={},vivos=Object.values(S.ps).filter(p=>p.vivo);for(const g of IDS_BEM){of[g]=0;pe[g]=0}
  const tot={},nec={};for(const g of IDS_BEM){tot[g]=0;nec[g]=0}
  for(const p of vivos){contas(p);const e=ef(p);let ac=(p._pv.some(i=>M.provs[i].mar)?.82:.5)+trat(p.t,'com').length*.03;ac*=1+e.com/100;if(p.bloq)ac*=1-p.bloq;p._ac=lim(ac,.05,1);p._of={};p._pe={};
    for(const g of IDS_BEM){tot[g]+=p._pr[g];nec[g]+=p._ne[g];const h=p._pr[g]+(p.esto[g]||0),n=p._ne[g],alvo=n*2.5+(g==='armas'?forcaMax(p)*.2+4:2);
      if(h>=n){const s=h-n;p.esto[g]=Math.min(s,alvo);p._of[g]=Math.max(0,s-alvo)*p._ac;of[g]+=p._of[g]}else{p.esto[g]=0;p._pe[g]=(n-h)*p._ac;pe[g]+=p._pe[g]}
      if(h>=n&&p.esto[g]<alvo*.6){const q=(alvo*.6-p.esto[g])*.25*p._ac;p._pe[g]=q;pe[g]+=q}}}
  for(const g of IDS_BEM){const alvo=BENS[g].p*lim(Math.pow((nec[g]+1)/(tot[g]+1),.75),.4,4.2);S.preco[g]+=(alvo-S.preco[g])*.07;S._mun??={};S._mun[g]=[tot[g],nec[g]]}
  for(const p of vivos){let imp=0,exp=0;p.sg={};p._im={};p._ex={};
    for(const g of IDS_BEM){const n=p._ne[g],pr=S.preco[g];let got=0;if(p._pe[g]){got=p._pe[g]*Math.min(1,of[g]/(pe[g]||1));imp+=got*pr;p._im[g]=got}if(p._of[g]){const x=p._of[g]*Math.min(1,pe[g]/(of[g]||1));exp+=x*pr;p._ex[g]=x}
      const tinha=p._pr[g]+(p.esto[g]||0);p.sg[g]=n<=.01?1:lim((Math.max(p._pr[g],0)+got+(tinha>=n?n:0))/n,0,1);if(tinha>=n)p.esto[g]+=got}
    p.impo=imp;p.expo=exp;financas(p,imp,exp)}
}
export function financas(p,imp,exp){const e=ef(p);let pib=0;for(const g of IDS_BEM)pib+=p._pr[g]*S.preco[g];for(const i of p._pv){const s=S.pv[i];for(const k in s.fb)for(const g in FAB[k].e)pib-=FAB[k].e[g]*s.fb[k]*S.preco[g]*.8}
  pib=Math.max(1,pib)*(1+Math.min(.2,trat(p.t,'com').length*.012))+exp*.12;p.pib=p.pib?p.pib+(pib-p.pib)*.25:pib;
  const B=p.pib*eficiencia(p),R={},G={};R.imp=B*p.imp/100*.36;R.tar=(imp*.9+exp*.35)*p.tar/100*.55*Math.min(1,.5+p.tec/16);
  R.tri=0;for(const v of vassalos(p.t)){const q=S.ps[v];R.tri+=(q.trib||0)}if(p.sup){G.tri=p.trib=(R.imp+R.tar)*.12}else p.trib=0;
  G.edu=B*.075*p.gEdu/100+B*(LEIS.educacao.o[p.leis.educacao].f.custo||0)/100*.6;G.adm=B*.09*p.gAdm/100;G.ass=B*.03*p.gAss/100+B*(LEIS.assistencia.o[p.leis.assistencia].f.custo||0)/100*.6;
  const gu=emGuerra(p.t);G.exe=(p._hom||0)*(gu?1.05:.62)*(.35+p.gExe/100)*(1+p.tecs.length*.02);G.mar=p.frota*(.9+p.tecs.length*.03)*(.3+p.gMar/100);G.jur=p.div*.0035;
  let r=0,g=0;for(const k in R)r+=R[k];for(const k in G)g+=G[k];p.rec=R;p.gas=G;p.saldo=r-g;p.din+=p.saldo;
  if(p.din<0){p.div+=-p.din;p.din=0}else if(p.div>0&&p.din>p.pib*.2){const x=Math.min(p.div,(p.din-p.pib*.2)*.5);p.div-=x;p.din-=x}
  if(p.div>p.pib*14&&p.div>200){p.div=0;p.est-=18;p.pre-=12;p.din=0;noticia('moratoria',`${nome(p.t)} suspende o pagamento da dívida`,[p.t],2)}
}

// ---------- sociedade ----------
export function pesoVoto(p){const v=p.leis.voto;return v===0?{nob:6,com:1.6,agr:.35,ope:.35,esc:0}:v===1?{nob:4,com:4,agr:.7,ope:.4,esc:0}:v===2?{nob:2.4,com:2.2,agr:1,ope:1.2,esc:0}:{nob:1.6,com:1.6,agr:1,ope:1.3,esc:0}}
function sociedade(p){const e=ef(p),s=p.sg||{},cl=p.cl,pop=p._pop/1000;
  const com=.6*(s.grao??1)+.2*(s.tecidos??1)+.2*(s.gado??1),y=lim(p.pib/(pop*200+1),.1,16);
  const alvoV=lim(3+17*com+13.5*Math.log2(1+y*.85)+e.vida-(p.imp-45)*.12-p.cans*.15+p.gAss*.04,4,98);p.vida+=(alvoV-p.vida)*.04;
  const alvoA=lim(e.edu*.72+p.gEdu*.22+(p.tec-3)*.8,1,99);p.alf+=(Math.max(alvoA,p.gEdu>15?(p.alf0||0):0)-p.alf)*(alvoA>p.alf?.0034:.0009);
  p.tec=Math.min(10,p.tec+(10-p.tec)*.0009*(p.alf/60)*(p.leis.fronteira===2?1:.25));const ope=lim(p.tec*.007+(p._ope||0)/(p._pop+1)*4.5,.005,.6);cl.ope+=(ope-cl.ope)*.02;cl.com+=(lim(.03+p.alf*.0011+ef(p).com*.0004,.02,.24)-cl.com)*.01;cl.nob+=((p.leis.economia===3?.005:.03-ano()/1e5)-cl.nob)*.003;
  if(p.leis.trabalho>=2&&cl.esc>0){cl.esc=cl.esc>.002?cl.esc*.9:0}else if(p.leis.trabalho===1&&cl.esc>0)cl.esc*=.9988;cl.agr=Math.max(.02,1-cl.ope-cl.com-cl.nob-cl.esc);
  const g=emGuerra(p.t),lib=liberdade(p);p.tens=Math.max(0,8+p.alf*.42+Math.max(0,ano()-1838)*.24-lib);p.tens=Math.min(45,p.tens);
  for(const k in cl){let a=52+(p.vida-45)*.45+(k==='nob'?8:0)-(p.imp-42)*(k==='nob'?.42:k==='esc'?0:.32);for(const l of IDS_LEI)a+=(LEIS[l].o[p.leis[l]].g[k]||0)*4.2;if(k==='com')a+=e.com*.18-(p.tar-20)*.25-(p.bloq||0)*30;if(k==='ope'&&ano()>1860)a-=lim((ano()-1860)*.12,0,9)*(p.leis.trabalho<3?1:0);if(k==='esc')a-=30;else if(k!=='nob')a-=p.tens*.45;if(g)a-=p.cans*.2;p.sat[k]+=(lim(a,2,98)-p.sat[k])*.06}
  // apoio às ideias
  const w=pesoVoto(p),al={M:4,R:4,S:0,A:4,T:4,C:2},an=ano(),lit=p.alf/100,ind=cl.ope,mod=lim((an-1828)/120,0,1);
  const soma=(o,q)=>{for(const k in o)al[k]+=o[k]*q};
  soma({M:5-mod*3,T:2.5-mod,A:1.5+mod,C:mod},cl.nob*w.nob*22);soma({R:4+lit*2,C:.6+mod*2.2,M:1.6-mod*1.4},cl.com*w.com*18);
  soma({T:4-lit*3,M:3.4-mod*3,R:1+lit*3.4+mod,S:lit*mod*2.2,A:.7},cl.agr*w.agr*18);soma({S:an<1846?.3:1+mod*2.6,R:2+lit,A:.8,T:.4},ind*w.ope*30);
  const med=(p.sat.agr*cl.agr*w.agr+p.sat.ope*cl.ope*w.ope+p.sat.com*cl.com*w.com+p.sat.nob*cl.nob*w.nob)/(cl.agr*w.agr+cl.ope*w.ope+cl.com*w.com+cl.nob*w.nob);p.agrado=med;
  let t=0;for(const k in al)t+=al[k];al[p.ideo]+=t*lim((med-34)/40,.02,.95);if(p.sup&&S.ps[p.sup])al[S.ps[p.sup].ideo]+=t*.12;for(const k in p.inf)if(S.ps[k]?.vivo)al[S.ps[k].ideo]+=t*p.inf[k]/420;if(an<1846)al.S*=.25;
  t=0;for(const k in al)t+=al[k];let tt=0;for(const k in al){p.apoio[k]=(p.apoio[k]||0)+(al[k]/t*100-(p.apoio[k]||0))*.018;tt+=p.apoio[k]}for(const k in al)p.apoio[k]=p.apoio[k]/tt*100;
  let aE=10+med*.72-p.tens*.35+e.est*.8+(p.apoio[p.ideo]-35)*.22-p.cans*.3-(p.div>p.pib*6?8:0)+(p.gAdm-50)*.06;if(!p.lider)aE-=10;if(p.reg)aE-=8;p.est+=(lim(aE,2,98)-p.est)*.05;
  p.cans=Math.max(0,p.cans+(g?(p._hom>forcaMax(p)*.4?.28:.14)-(1-Math.min(1,p.cans/60))*0:-1.1));p.cans=Math.min(100,p.cans);
  p.pp=lim(p.pp+2.6+e.pp+p.est/45,0,400);p.pre+=e.pre+(p.pre>0?-.004*p.pre:.05);p.agr=Math.max(0,p.agr-.16);
  if(p.sup)p.aut=lim(p.aut+(rel(p.t,p.sup)>20?-.03:.06),0,100);
  // tropas de reserva
  const mx=Math.max(0,forcaMax(p)-(p._hom||0));p.man+=(mx-p.man)*(mx>p.man?.05:.2);
  // províncias
  const cr=(.36+e.pop*1.15+(p.vida-45)*.006-(1-(s.grao??1))*2.2-(p.alf>82&&p.vida>72?.75:p.alf>65&&p.vida>58?.3:0))/1200;
  const iq=54-p.est*.62+(p.imp-45)*.2+e.inq+p.cans*.22+(1-com)*45+(cl.esc>.05?5:0);let mu=0,mp=0;
  for(const i of p._pv){const v=S.pv[i];v.p*=1+cr*(v.oc?-.5:1);let u=iq;if(v.nc!==p.t){u+=20;if(an>1935)u+=(an-1935)*.45;if(v.cat!==undefined)u-=Math.min(22,(S.t-v.cat)/45)}if(v.pot)u+=v.pot;u-=v.fo*1.5;if(v.rep)u-=v.rep;if(v.rep)v.rep=Math.max(0,v.rep-.6);v.u+=(lim(u,0,100)-v.u)*.07;mu+=v.u*v.p;mp+=v.p}
  p.agi=mp?mu/mp:0;
}

// ---------- política ----------
export const cargo=p=>p.lider?.col?'Governo colegiado':p.ideo==='M'?(p.v===3&&!p.fh?'Imperador':{BRA:'Imperador',AUT:'Imperador',RUS:'Czar',OTT:'Sultão',QNG:'Imperador',VIE:'Imperador',JAP:'Xogum',PRS:'Xá'}[p.t]||'Monarca'):D.CARGO[p.ideo];
export const titulo=(p)=>{const d=PAISES[p.t];if(p.nomeP)return p.nomeP;if(p.fh||p.ideo===d.ideo&&p.v===d.vari)return d.titulo;return D.TITULOS[p.ideo][p.v].replace('$',d.gen)};
export const chaveBandeira=p=>p.fh?'H':p.ideo+p.v;
export function bandeiraDe(t,ch){return S.bnd[t+':'+ch]||(ch==='H'?historica(PAISES[t]):gera(PAISES[t],ch[0],+ch[1],Math.max(3,Math.min(26,S.ps[t]?._pv?.length||6))))}
export const bandeira=t=>bandeiraDe(t,S.ps[t]?chaveBandeira(S.ps[t]):'H');
export function apoioLei(p,g,n){const L=LEIS[g].o[n],w=pesoVoto(p);let s=50,t=0,q=0;for(const k in p.cl){t+=p.cl[k]*(w[k]||0);q+=p.cl[k]*(w[k]||0)*(L.g[k]||0)}s+=t?q/t*24:0;s+=L.i.includes(p.ideo)?12:-14;s+=(p.est-50)*.2;if(g==='estado')s+=4;return Math.round(lim(s,2,98))}
export const custoLei=(p,g,n)=>Math.round((55+18*Math.abs(n-p.leis[g])+(g==='trabalho'&&n===2&&p.cl.esc>.05?60:0))*(1-(ef(p).ref||0)/250));
export const mesesLei=(p,g,n)=>Math.max(3,Math.round((8+4*Math.abs(n-p.leis[g]))*(1-(ef(p).ref||0)/100)*lim(75/Math.max(25,apoioLei(p,g,n)),.7,2.2)));
export function podeLei(p,g,n){const L=LEIS[g].o[n];if(p.leis[g]===n)return'Já está em vigor.';if(p.ref)return'Já há uma reforma em debate.';if(L.req&&!temTec(p,L.req))return'Exige a tecnologia '+TEC[L.req].n+'.';if(p.pp<custoLei(p,g,n))return`Faltam ${Math.ceil(custoLei(p,g,n)-p.pp)} de influência.`;if(apoioLei(p,g,n)<30)return'Apoio baixo demais no governo (mínimo 30%).';return''}
export function reforma(p,g,n){if(podeLei(p,g,n))return false;p.pp-=custoLei(p,g,n);p.ref={g,n,m:mesesLei(p,g,n),t:mesesLei(p,g,n)};return true}
export function aplicaLei(p,g,n){const de=p.leis[g];p.leis[g]=n;suja(p);for(const k in p.cl)p.sat[k]=lim(p.sat[k]+((LEIS[g].o[n].g[k]||0)-(LEIS[g].o[de].g[k]||0))*4,2,98);
  if(g==='estado'&&p.v!==n){p.v=n;p.fh=false;trocouBandeira(p,'reforma')}
  if(g==='trabalho'&&n>=2&&de<2&&(p.esc||p.serv)){noticia('abolicao',p.serv&&!p.esc?`A servidão acaba ${em(p.t)}`:`${titulo(p)} decreta o fim da escravidão`,[p.t],3);p.pre+=10;p.esc=p.serv=false}
  else noticia('lei',`${nome(p.t)} adota: ${LEIS[g].n.toLowerCase()} – ${LEIS[g].o[n].n.toLowerCase()}`,[p.t],g==='voto'||g==='estado'?2:1)}
export const em=t=>{const g=PAISES[t].gen;return g.startsWith('do ')?'no '+g.slice(3):g.startsWith('da ')?'na '+g.slice(3):g.startsWith('dos ')?'nos '+g.slice(4):g.startsWith('das ')?'nas '+g.slice(4):'em '+g.slice(3)};
export const art=(t,mai=false)=>{const g=PAISES[t].gen,n=PAISES[t].nome;const r=g.startsWith('do ')?'o ':g.startsWith('da ')?'a ':g.startsWith('dos ')?'os ':g.startsWith('das ')?'as ':'';return(mai&&r?r[0].toUpperCase()+r.slice(1):r)+n};
export const plural=t=>/^d[oa]s /.test(PAISES[t].gen);
export const ao=t=>{const g=PAISES[t].gen,n=PAISES[t].nome;return g.startsWith('do ')?'ao '+n:g.startsWith('da ')?'à '+n:g.startsWith('dos ')?'aos '+n:g.startsWith('das ')?'às '+n:'a '+n};
export function trocouBandeira(p,motivo){S.hist.push({t:S.t,p:p.t,ch:chaveBandeira(p),m:motivo});if(S.hist.length>400)S.hist.splice(0,100);noticia('bandeira',`${art(p.t,true)} ${plural(p.t)?'passam':'passa'} a se chamar ${titulo(p)} e ${plural(p.t)?'hasteiam':'hasteia'} nova bandeira`,[p.t],3);if(p.t===S.j)S.fila.push({k:'bandeira',m:motivo})}
export function mudaRegime(p,ideo,motivo='revolução',v=0){p.ideo=ideo;p.v=v;p.leis.estado=v;p.fh=false;p.nomeP=null;suja(p);const d=PAISES[p.t];p.lider=pessoa(d.cul,{ideo});p.herd=ideo==='M'||ideo==='T'?herdeiro(p):null;p.reg=0;for(const k in PASTAS)p.mins[k]=pessoa(d.cul,{ideo,nTr:1});p.apoio[ideo]+=30;p.est=Math.max(38,p.est);p.rev=0;p.ref=null;for(const k in p.cl)p.sat[k]=Math.max(48,p.sat[k]);p.elei=S.t+144;
  if(ideo==='R')p.leis.voto=Math.max(p.leis.voto,1);if(ideo==='A')p.leis.imprensa=0;if(ideo==='S'){p.leis.trabalho=Math.max(p.leis.trabalho,2);if(temTec(p,'partidos'))p.leis.trabalho=Math.max(3,p.leis.trabalho);p.esc=p.serv=false}
  trocouBandeira(p,motivo)}
export const podeConst=(p,i)=>i===p.ideo?'É a ordem atual.':p.pp<150?`Faltam ${Math.ceil(150-p.pp)} de influência.`:p.apoio[i]<25?`Só ${Math.round(p.apoio[i])}% apoiam. O mínimo é 25%.`:emGuerra(p.t)?'Impossível durante a guerra.':'';
export function constituicao(p,i){if(podeConst(p,i))return false;p.pp-=150;mudaRegime(p,i,'nova Constituição');p.est=lim(p.est-10+(p.apoio[i]-25)*.3,10,90);return true}

function politica(p){const d=PAISES[p.t];
  if(p.ref){p.ref.m--;if(p.ref.m<=0){const r=p.ref;p.ref=null;aplicaLei(p,r.g,r.n);if(p.t===S.j&&r.g!=='estado')S.fila.push({k:'lei',g:r.g,n:r.n})}}
  // morte e sucessão
  const L=p.lider;if(L&&!L.col){const i=idade(L);if(chance(i<50?.0006:Math.pow(1.09,i-50)*.0011))morre(p)}
  if(p.reg&&p.lider&&idade(p.lider)>=18)p.reg=0;
  if((p.ideo==='M'||p.ideo==='T')&&!p.herd&&idade(L||{nasc:0})<62&&chance(.012)){p.herd=pessoa(d.cul,{ideo:p.ideo,idade:1,som:L?.so});p.herd.nasc=S.t;if(p.t===S.j)noticia('herdeiro',`Nasce ${p.herd.n}, herdeiro do trono`,[p.t],2)}
  for(const k in p.mins)if(p.mins[k]&&idade(p.mins[k])>72&&chance(.02)){p.mins[k]=pessoa(d.cul,{ideo:p.ideo,nTr:1});suja(p)}
  p.gens.forEach((g,i)=>{if(idade(g)>70&&chance(.02))p.gens[i]=pessoa(d.cul,{gen:true,nTr:1})});
  // eleições
  if(p.ideo!=='M'&&p.ideo!=='A'&&p.ideo!=='T'&&p.leis.voto>0&&S.t>=p.elei){p.elei=S.t+144;let m=p.ideo;const lib=liberdade(p);if(lib>42)for(const k of IDS_IDEO)if(p.apoio[k]>p.apoio[m]+12)m=k;
    if(m!==p.ideo&&p.apoio[m]>42&&m!=='M'&&S.t-p.nasc>120)mudaRegime(p,m,'eleição');else{const r=chance(.45)&&idade(p.lider)<70;if(!r){p.lider=pessoa(d.cul,{ideo:p.ideo});p.est-=1;suja(p)}noticia('eleicao',`${p.lider.n} ${r?'é reeleito':'vence a eleição'} ${em(p.t)}`,[p.t],p.t===S.j?2:0)}if(p.t===S.j)S.fila.push({k:'eleicao'})}
  // revolução
  let op=null;for(const k of IDS_IDEO)if(k!==p.ideo&&(!op||p.apoio[k]>p.apoio[op]))op=k;p.opo=op;
  const press=(p.agi-42)*.12+(p.apoio[op]-p.apoio[p.ideo])*.06-(p.est-40)*.09;p.rev=lim(p.rev+lim(press,-4,4.2),0,100);
  if(p.rev>=100&&!p.sup){if(p.t===S.j)S.fila.push({k:'revolucao',i:op});else mudaRegime(p,op);p.rev=45}
  // separatismo
  for(const i of p._pv){const s=S.pv[i],x=separa(i);if(!x||s.oc){s.rv=0;continue}s.rv=lim(s.rv+(s.u-62)*.11,0,100);if(s.rv>=100&&!emGuerraTotal(p)){levante(p,x,i);break}}
}
const emGuerraTotal=p=>S.gu.length>26;
export const separa=i=>{const s=S.pv[i];if(!s.o)return null;if(s.nc&&s.nc!==s.o&&PAISES[s.nc])return s.nc;const q=POT[i];return q&&q!==s.o&&!(S.ps[q]?.vivo&&S.ps[q].sup===s.o&&false)?q:null};
export let levante=()=>{};export const defLevante=f=>{levante=f};
export function morre(p,causa=''){const d=PAISES[p.t],L=p.lider;let nv;
  if(p.ideo==='M'||p.ideo==='T'){if(p.herd){nv=p.herd;p.herd=null;p.est-=4;if(idade(nv)<18){p.reg=1;p.est-=6}}else{nv=pessoa(d.cul,{ideo:p.ideo});p.est-=16;p.rev=lim(p.rev+20,0,95);p.crise=S.t}nv.i=p.ideo}else nv=pessoa(d.cul,{ideo:p.ideo});
  p.lider=nv;suja(p);noticia('morte',`Morre ${L.n}. ${nv.n} assume ${em(p.t)}${p.reg?', sob regência':''}`,[p.t],p.t===S.j||D.POTENCIAS.includes(p.t)?2:0);if(p.t===S.j)S.fila.push({k:'sucessao',n:L.n,c:causa})}

// ---------- ciência ----------
export const custoTec=(p,id)=>{const q=TEC[id],a=anoDe(S.t),n=IDS_TEC.indexOf(id);const c=95+n*13;return Math.round(c*(q.a>a?1+(q.a-a)*.16:Math.max(.34,1-(a-q.a)/70)))};
export const pontos=p=>{const e=ef(p),pop=p._pop/1000;return(2.2+Math.pow(p.alf,.9)*.13+Math.log2(1+pop)*.75*(p.alf/100+.12))*(1+e.pesq/100)*(.7+p.gEdu/100)*(p.desc?.5:1)*.86};
export const podeTec=(p,id)=>{if(p.tecs.includes(id))return false;const r=TEC[id].r,l=IDS_TEC.filter(x=>TEC[x].r===r&&!p.tecs.includes(x));return l.indexOf(id)<2};
function ciencia(p){const v=p.pq;if(!v){if(p.del.cie||p.t!==S.j)escolheTec(p);return}p.pq.p+=pontos(p);const c=custoTec(p,v.id);if(p.pq.p>=c){p.tecs.push(v.id);suja(p);p.pq=null;const q=TEC[v.id];
    if(!S.ev['tec_'+v.id]){S.ev['tec_'+v.id]=p.t;p.pre+=4;noticia('invento',`${q.n}: ${art(p.t)} ${plural(p.t)?'chegam':'chega'} primeiro`,[p.t],2)}if(p.t===S.j)S.fila.push({k:'tec',id:v.id});if(p.del.cie||p.t!==S.j)escolheTec(p)}}
export function escolheTec(p){const l=IDS_TEC.filter(id=>podeTec(p,id));if(!l.length)return;const g=emGuerra(p.t);let m=null,mv=1e9;for(const id of l){const q=TEC[id];const v=custoTec(p,id)*(q.r==='exe'?(g?.7:1.1):q.r==='ind'?.88:1)*(.85+rnd()*.3);if(v<mv){mv=v;m=id}}p.pq={id:m,p:0}}

// ---------- obras ----------
export const custoObra=(p,k,i)=>{const s=S.pv[i],b=OBRA[k]||FAB[k],n=OBRA[k]?s[{campo:'ca',ferrovia:'fe',porto:'po',forte:'fo'}[k]]:s.fb[k]||0;const infl=1+Math.max(0,ano()-1850)*.014;return Math.round(1.6*b.custo*(OBRA[k]?1+n*.55:1+n*.09)*infl*(k==='ferrovia'?D.TERR[M.provs[i].t].m:1))};
export const nivel=(i,k)=>{const s=S.pv[i];return OBRA[k]?s[{campo:'ca',ferrovia:'fe',porto:'po',forte:'fo'}[k]]:s.fb[k]||0};
export function podeObra(p,k,i){const s=S.pv[i],b=OBRA[k]||FAB[k];if(s.o!==p.t)return'Só em território seu.';if(s.oc)return'Província ocupada.';if(b.req&&!temTec(p,b.req))return'Exige '+TEC[b.req].n+'.';if(b.costa&&!M.provs[i].mar)return'Precisa de litoral.';if(b.max&&nivel(i,k)>=b.max)return'Já está no máximo.';if(FAB[k]){const t=Object.values(s.fb).reduce((a,c)=>a+c,0);if(t>=vagas(i))return'Faltam trabalhadores: a província precisa crescer.'}if(S.obras.some(o=>o.i===i&&o.k===k))return'Já em construção.';if(p.din<custoObra(p,k,i))return`Faltam ${din(custoObra(p,k,i)-p.din)}.`;return''}
export const vagas=i=>Math.floor(2+S.pv[i].p/90+ (S.pv[i].fe*2));
export function constroi(p,k,i){if(podeObra(p,k,i))return false;const c=custoObra(p,k,i);p.din-=c;const b=OBRA[k]||FAB[k];for(const g in b.mat)p.esto[g]=Math.max(0,(p.esto[g]||0)-b.mat[g]);const m=OBRA[k]?(k==='ferrovia'?10:7):9;S.obras.push({p:p.t,i,k,m,t:m});return true}
export const podeGrande=(p,g)=>{const G=GRANDES[g];if(S.ob[g]&&(g==='suez'||g==='panama'||S.ob[g].t===p.t))return S.ob[g].t===p.t?'Concluída.':`Já feita por ${nome(S.ob[g].t)}.`;if(S.obras.some(o=>o.g===g&&(o.p===p.t||G.prov)))return'Em construção.';if(S.obras.some(o=>o.g&&o.p===p.t))return'Uma grande obra por vez.';if(!temTec(p,G.req))return'Exige '+TEC[G.req].n+'.';if(G.pre&&!p.sec['g_'+G.pre]&&S.ob[G.pre]?.t!==p.t)return'Exige antes: '+GRANDES[G.pre].n+'.';if(G.minp&&p._pv.length<G.minp)return`Exige ${G.minp} províncias.`;if(G.prov&&S.pv[porNome(G.prov[0])].o!==p.t)return'Exige controlar '+G.prov[0]+'.';if(p.din<G.custo*.3)return`Precisa de ${din(G.custo*.3)} para começar.`;return''};
export function fazGrande(p,g){if(podeGrande(p,g))return false;const G=GRANDES[g];p.din-=G.custo*.3;S.obras.push({p:p.t,g,m:G.meses,t:G.meses,i:G.prov?porNome(G.prov[0]):p.cap,c:G.custo*.7/G.meses});noticia('obra',`${nome(p.t)} inicia: ${G.n}`,[p.t],2);return true}
function obras(){S.obras=S.obras.filter(o=>{const p=S.ps[o.p],s=S.pv[o.i];if(!p?.vivo||s.o!==o.p)return false;if(s.oc)return true;if(o.c){if(p.din<o.c)return true;p.din-=o.c}o.m--;if(o.m>0)return true;
    if(o.g){const G=GRANDES[o.g],pri=!S.ob[o.g];if(pri){S.ob[o.g]={t:o.p,i:o.i,q:S.t};if(G.mar)D.LIGA(...G.mar)}else p.sec['g_'+o.g]=1;p.sec['g_'+o.g]=1;p.pre+=pri?25:8;suja(p);noticia('obra',`${nome(o.p)} conclui: ${G.n}`,[o.p],3);if(o.p===S.j)S.fila.push({k:'grande',g:o.g,pri})}
    else if(OBRA[o.k]){const c={campo:'ca',ferrovia:'fe',porto:'po',forte:'fo'}[o.k];s[c]++;if(o.k==='ferrovia'&&!S.ev.trem){S.ev.trem=1;noticia('trem',`Primeira ferrovia pública: ${M.provs[o.i].n}`,[o.p],2)}S._vias=(S._vias||0)+1}else s.fb[o.k]=(s.fb[o.k]||0)+1;
    if(o.p===S.j&&!o.g)noticia('obra',`Obra pronta em ${M.provs[o.i].n}: ${(OBRA[o.k]||FAB[o.k]).n}`,[o.p],1);return false})}

// ---------- colonização ----------
export const custoCol=i=>Math.round(90+Math.sqrt(S.pv[i].p)*5+Math.sqrt(M.provs[i].a)*.08);
export function podeCol(p,i){const s=S.pv[i];if(s.o)return'Já tem governo.';if(S.col.some(c=>c.i===i))return S.col.find(c=>c.i===i).p===p.t?'Em andamento.':'Outro país já se instala aqui.';const pt=p._pv.some(j=>M.provs[i].v.includes(j)),mar=M.provs[i].mar&&p.frota>=3;if(!pt&&!mar)return'Precisa de fronteira ou de litoral com frota (3 navios).';if(M.provs[i].t==='j'&&!temTec(p,'saude')&&!pt)return'Selva distante: exige '+TEC.saude.n+'.';if(S.col.filter(c=>c.p===p.t).length>=1+Math.floor(p.tecs.length/12))return'Limite de assentamentos atingido.';if(p.pp<30)return'Exige 30 de influência.';if(p.din<custoCol(i))return`Faltam ${din(custoCol(i)-p.din)}.`;return''}
export function coloniza(p,i){if(podeCol(p,i))return false;p.din-=custoCol(i);p.pp-=30;S.col.push({p:p.t,i,m:0,t:Math.round(14+Math.sqrt(S.pv[i].p)*.7)});return true}
function colonias(){S.col=S.col.filter(c=>{const p=S.ps[c.p];if(!p?.vivo||S.pv[c.i].o)return false;c.m+=1;if(c.m<c.t)return true;S.pv[c.i].o=c.p;S.pv[c.i].nc=S.pv[c.i].p<60?c.p:null;S.pv[c.i].cat=S.t;S.pv[c.i].u=S.pv[c.i].p<60?10:35;p.pre+=2;p.agr+=1.5;indexa();noticia('colonia',`${nome(c.p)} estabelece governo em ${M.provs[c.i].n}`,[c.p],1);if(c.p===S.j)S._foco=c.i;return false})}

// ---------- tratados e guerras (consultas) ----------
export const trat=(t,k)=>S.tr.filter(x=>x.k===k&&(x.a===t||x.b===t));
export const temTrat=(a,b,k)=>S.tr.some(x=>x.k===k&&(x.a===a&&x.b===b||x.a===b&&x.b===a));
export function reinimigos(){S._ini={};for(const g of S.gu)for(const a of g.at)for(const b of g.de){(S._ini[a]??=new Set()).add(b);(S._ini[b]??=new Set()).add(a)}}
export const inimigos=t=>{if(!S._ini)reinimigos();return S._ini[t]};
export const emGuerra=t=>!!inimigos(t)?.size;
export const inimigo=(a,b)=>!!inimigos(a)?.has(b);

// ---------- notícias ----------
export function noticia(k,x,pa=[],n=1){S.news.unshift({k,x,p:pa,n,t:S.t});if(S.news.length>160)S.news.length=160}
export const din=v=>{const a=Math.abs(v),s=v<0?'−':'';return s+'£'+(a>=1e6?(a/1e6).toFixed(a>=1e7?0:1).replace('.',',')+' bi':a>=1e3?(a/1e3).toFixed(a>=1e4?0:1).replace('.',',')+' mi':Math.round(a)+' mil')};
export const gente=v=>v>=1e6?(v/1e6).toFixed(2).replace('.',',')+' bi':v>=1e3?(v/1e3).toFixed(v>=1e4?1:2).replace('.',',')+' mi':Math.round(v)+' mil';

// ---------- migração ----------
function migra(){if(ano()<1835)return;let pool=0;const at=[];for(const t in S.ps){const p=S.ps[t];if(!p.vivo||p.leis.fronteira<2)continue;const area=p._pv.reduce((a,i)=>a+M.provs[i].a,0)/1000,dens=p._pop/area,ch=(p.vida-40)*.6+liberdade(p)*.35-p.agi*.3;
    if(dens>12&&p.vida<70&&p.tec>3){const q=p._pop*.00022*lim((70-p.vida)/25,0,1.4);pool+=q;p._sai=q;}else p._sai=0;if(dens<14&&ch>14&&p._pv.length>1&&p.tec>2)at.push([p,ch*ch*Math.sqrt(area)])}
  const T=at.reduce((a,x)=>a+x[1],0);if(!T)return;for(const t in S.ps){const p=S.ps[t];if(p._sai)for(const i of p._pv)S.pv[i].p*=1-p._sai/p._pop}
  for(const[p,w]of at){const q=pool*w/T;p.imig=q;const l=p._pv.slice().sort((a,b)=>(S.pv[b].po+S.pv[b].fe*.6+rnd()*2)-(S.pv[a].po+S.pv[a].fe*.6)).slice(0,5);for(const i of l)S.pv[i].p+=q/l.length}}

// ---------- passo do tempo ----------
const ganchos=[];export const gancho=f=>ganchos.push(f);
export function passo(){S.t++;const f=S.t%3;
  if(f===0){mercado();for(const t in S.ps){const p=S.ps[t];if(!p.vivo)continue;p._pop=p._pv.reduce((a,i)=>a+S.pv[i].p,0);sociedade(p);ciencia(p)}obras();colonias();if(mes()%3===0)migra()}
  if(f===1)for(const t in S.ps)if(S.ps[t].vivo)politica(S.ps[t]);
  for(const g of ganchos)g(f)}
export const ranking=()=>{const l=Object.values(S.ps).filter(p=>p.vivo).map(p=>({t:p.t,v:poder(p)})).sort((a,b)=>b.v-a.v);return l};
export function poder(p){return Math.round(Math.sqrt(p.pib)*1.5+(p._hom||0)*.25*(1+ef(p).exe/100)+p.frota*.8+p.pre*.35+(p._fab||0)*.9+vassalos(p.t).length*3)}
export function posicao(t){if(S._rk?.q!==Math.floor(S.t/9)){S._rk={q:Math.floor(S.t/9),l:ranking()}}return S._rk.l.findIndex(x=>x.t===t)+1}
export const potencias=()=>{posicao('BRA');return S._rk.l.slice(0,8).map(x=>x.t)};

// ---------- salvar ----------
export function salva(){return JSON.stringify(S,(k,v)=>k[0]==='_'||k==='sg'||k==='rec'&&typeof v==='object'||k==='gas'?undefined:typeof v==='number'&&!Number.isInteger(v)?Math.round(v*1000)/1000:v)}
export function carrega(txt){const s=JSON.parse(txt);if(!s||s.ver!==VERSAO||!Array.isArray(s.pv)||s.pv.length!==M.provs.length||!PAISES[s.j])return null;S=s;rs=s.rs||1;indexa();reinimigos();for(const g in S.ob)if(GRANDES[g]?.mar)D.LIGA(...GRANDES[g].mar);return S}
