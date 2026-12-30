import {PAISES} from '../js/dados-paises.js';import {SIMB} from '../js/simbolos.js';import {gera,historica,svg,codigo,decodifica,HIST} from '../js/bandeiras.js';
let n=0,erros=[],max=0;
for(const t in PAISES){const p=PAISES[t];if(!SIMB[p.simb])erros.push(t+' símbolo '+p.simb);const vistas=new Set();
  for(const b of [historica(p),...'MRSATC'.split('').flatMap(i=>[0,1,2,3,4].map(v=>gera(p,i,v,8)))]){n++;const s=svg(b).replace(/id="\w+"|#[cu]\d+/g,'');if(/NaN|undefined/.test(s))erros.push(t+' '+s.match(/.{30}(NaN|undefined).{20}/)?.[0]);if(vistas.has(s))erros.push(t+' repetida');vistas.add(s);
    for(const k of b.k)if(k.t==='simb'&&!SIMB[k.id])erros.push(t+' sem símbolo '+k.id);
    const c=codigo(b),d=decodifica(c);max=Math.max(max,c.length);if(!d||d.k.length!==b.k.length||codigo(d)!==c)erros.push(t+' código não volta igual')}}
console.log(n,'bandeiras,',erros.length,'erros, código mais longo',max);console.log([...new Set(erros)].slice(0,20).join('\n'));process.exit(erros.length?1:0);
