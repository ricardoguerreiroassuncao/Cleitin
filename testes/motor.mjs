import fs from 'fs';import * as X from '../js/motor.js';
X.usa(JSON.parse(fs.readFileSync(new URL('../dados/mapa.json',import.meta.url))));
const t0=Date.now();X.novo('BRA',{semente:7});console.log('novo',Date.now()-t0,'ms');
const mostra=()=>{const s=X.S;const tot=Object.values(s.ps).reduce((a,p)=>a+(p.vivo?p._pop:0),0);console.log('\n'+X.data(),'pop',X.gente(tot),'preços',Object.entries(s.preco).map(([k,v])=>k.slice(0,4)+' '+v.toFixed(1)).join(' '));
 for(const t of ['BRA','GBR','USA','FRA','RUS','QNG','JAP','ZUL','PRU'])
 {const p=s.ps[t];if(!p.vivo){console.log(t,'morto');continue}console.log(t,p.ideo+p.v,'pop',X.gente(p._pop),'pib',X.din(p.pib),'rec',X.din(Object.values(p.rec||{}).reduce((a,b)=>a+b,0)),'saldo',X.din(p.saldo||0),'cx',X.din(p.din),'dív',X.din(p.div),'est',p.est|0,'vida',p.vida|0,'alf',p.alf|0,'agi',p.agi|0,'rev',p.rev|0,'tec',p.tecs.length,'fmax',X.forcaMax(p)|0,'ap',Object.entries(p.apoio).map(([k,v])=>k+Math.round(v)).join(' '),'cl',Object.values(p.cl).map(v=>(v*100).toFixed(0)).join('/'))}};
for(let i=0;i<3;i++)X.passo();mostra();
const t1=Date.now();for(const a of [1840,1860,1880,1900,1930,1960,1990,2020]){while(X.ano()<a)X.passo();X.S.fila.length=0;mostra()}
console.log('tempo',Date.now()-t1,'ms; notícias',X.S.news.length,'save KB',(X.salva().length/1024)|0);
let nan=0;for(const t in X.S.ps){const p=X.S.ps[t];for(const k in p)if(typeof p[k]==='number'&&!Number.isFinite(p[k])){nan++;console.log('NaN',t,k)}}process.exit(nan?1:0);
