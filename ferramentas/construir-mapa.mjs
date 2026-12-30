// Monta dados/mapa.json a partir das subdivisões do Natural Earth (domínio público) e de provincias.txt.
// Uso: node construir-mapa.mjs <pasta com o shapefile> <pasta com node_modules> <pasta temporária>
import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';import {createRequire} from 'module';
const [,,SHP,NM,TMP]=process.argv,req=createRequire(path.join(NM,'x.js'));
const pc=req('polygon-clipping'),{Delaunay}=req('d3-delaunay');
const ms=(...a)=>execFileSync('node',[path.join(NM,'node_modules/mapshaper/bin/mapshaper'),...a],{stdio:['ignore','ignore','inherit'],maxBuffer:1e9});
const AQUI=path.dirname(new URL(import.meta.url).pathname),RAIZ=path.join(AQUI,'..');
// 1. sementes
const S=[];let iso=[],dono='';
for(const l of fs.readFileSync(path.join(AQUI,'provincias.txt'),'utf8').split('\n')){
  if(!l.trim()||l.startsWith('# '))continue;
  if(l[0]==='#'){const [a,b]=l.slice(1).trim().split(' ');iso=a.split(',');dono=b;continue}
  const f=l.split(';');S.push({i:S.length,n:f[0],lat:+f[1],lon:+f[2],pop:+f[3],g:f[4].split(','),t:f[5],o:f[6]||dono,iso})}
const porIso={};for(const s of S)for(const i of s.iso)(porIso[i]??=[]).push(s);
// 2. unidades reais
const bruto=path.join(TMP,'unid.json');
if(!fs.existsSync(bruto))ms(path.join(SHP,'ne_10m_admin_1_states_provinces.shp'),'-filter-fields','adm0_a3,name','-simplify','interval=600','keep-shapes','-o',bruto,'format=geojson','precision=0.0001');
const U=JSON.parse(fs.readFileSync(bruto)).features.filter(f=>f.geometry);
const polis=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates;
const area=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=(r[j][0]*r[i][1]-r[i][0]*r[j][1]);return a/2};
const centro=g=>{let m=null,ma=-1;for(const p of polis(g)){const a=Math.abs(area(p[0]));if(a>ma){ma=a;m=p[0]}}let x=0,y=0,A=0;for(let i=0,j=m.length-1;i<m.length;j=i++){const c=m[j][0]*m[i][1]-m[i][0]*m[j][1];x+=(m[j][0]+m[i][0])*c;y+=(m[j][1]+m[i][1])*c;A+=c}return A?[x/(3*A),y/(3*A)]:m[0]};
const noAnel=(r,x,y)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])d=!d;return d};
const dentro=(g,x,y)=>polis(g).some(p=>noAnel(p[0],x,y)&&!p.slice(1).some(h=>noAnel(h,x,y)));
const dist=(a,b,c,d)=>{const k=Math.PI/180;return Math.acos(Math.min(1,Math.sin(a*k)*Math.sin(c*k)+Math.cos(a*k)*Math.cos(c*k)*Math.cos((b-d)*k)))};
const acaso=(...v)=>{let h=2166136261;for(const x of v){h^=Math.round(x*1e4);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);return((h>>>0)/4294967295)*2-1};
function ondula(a,b,n){ // divide a linha reta em traçado irregular, igual para os dois lados
  const inv=a[0]>b[0]||(a[0]===b[0]&&a[1]>b[1]);if(inv)[a,b]=[b,a];
  const rec=(p,q,k)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(k<=0||L<.12)return[p];const d=acaso(p[0],p[1],q[0],q[1])*.17*L,m=[(p[0]+q[0])/2-(q[1]-p[1])/L*d,(p[1]+q[1])/2+(q[0]-p[0])/L*d];return[...rec(p,m,k-1),...rec(m,q,k-1)]};
  const r=[...rec(a,b,n),b];return inv?r.reverse():r}
const F=[],sem={};let cortes=0;
const poe=(s,g)=>{s.ok=1;F.push({type:'Feature',properties:{pid:s.i},geometry:g})};
for(const u of U){const a=u.properties.adm0_a3,c=porIso[a];if(!c){sem[a]=(sem[a]||0)+1;continue}
  const [x,y]=centro(u.geometry),ins=c.filter(s=>dentro(u.geometry,s.lon,s.lat));
  if(ins.length<2){const s=ins[0]||c.reduce((m,s)=>{const d=dist(y,x,s.lat,s.lon);return d<m[1]?[s,d]:m},[null,9])[0];poe(s,u.geometry);continue}
  cortes++;const k=Math.cos(y*Math.PI/180);
  let b=[1e9,1e9,-1e9,-1e9];for(const p of polis(u.geometry))for(const [X,Y] of p[0])b=[Math.min(b[0],X),Math.min(b[1],Y),Math.max(b[2],X),Math.max(b[3],Y)];
  const v=Delaunay.from(ins.map(s=>[s.lon*k,s.lat])).voronoi([(b[0]-3)*k,b[1]-3,(b[2]+3)*k,b[3]+3]);
  ins.forEach((s,i)=>{const cel=v.cellPolygon(i).map(p=>[+(p[0]/k).toFixed(5),+p[1].toFixed(5)]);const anel=[];
    for(let j=0;j<cel.length-1;j++)anel.push(...ondula(cel[j],cel[j+1],7).slice(0,-1));anel.push(anel[0]);
    const r=pc.intersection(polis(u.geometry),[[anel]]);if(r.length)poe(s,{type:'MultiPolygon',coordinates:r})})}
console.log('unidades',U.length,'cortadas',cortes,'sem semente',JSON.stringify(sem));
console.log('PROVÍNCIAS VAZIAS:',S.filter(s=>!s.ok).map(s=>s.n+'('+s.iso[0]+')').join(', ')||'nenhuma');
// 3. desloca a linha de data para 169°O, dissolve e simplifica
const LON0=-169;for(const f of F)for(const p of polis(f.geometry)){const oeste=p[0].reduce((m,q)=>m+q[0],0)/p[0].length<LON0;if(oeste)for(const r of p)for(const q of r)q[0]+=360}
const jun=path.join(TMP,'junto.json'),topo=path.join(TMP,'topo.json');
fs.writeFileSync(jun,JSON.stringify({type:'FeatureCollection',features:F}));
ms(jun,'-snap','interval=0.0004','-clean','gap-fill-area=0.002','-dissolve','pid','-simplify','interval=0.03','keep-shapes','-filter-islands','min-area=0.009','-clean','-o',topo,'format=topojson','no-quantization');
const T=JSON.parse(fs.readFileSync(topo)),G=Object.values(T.objects)[0].geometries;
// 4. projeção de Miller em inteiros
const W=32768,R=W/(2*Math.PI),mil=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l*Math.PI/180)),YT=mil(79.5),YB=mil(-56.5),H=Math.round((YT-YB)*R);
const px=lo=>Math.round((lo-LON0)/360*W),py=la=>Math.round((YT-mil(Math.max(-60,Math.min(84,la))))*R);
const tr=T.transform,arcos=T.arcs.map(a=>{let x=0,y=0;const o=[];let ux,uy;for(const q of a){let lo,la;if(tr){x+=q[0];y+=q[1];lo=x*tr.scale[0]+tr.translate[0];la=y*tr.scale[1]+tr.translate[1]}else[lo,la]=q;const X=px(lo),Y=py(la);if(o.length&&X===ux&&Y===uy)continue;if(o.length)o.push(X-ux,Y-uy);else o.push(X,Y);ux=X;uy=Y}return o});
const lados=arcos.map(()=>[]);const provs=S.map(s=>({n:s.n,x:px(s.lon<LON0?s.lon+360:s.lon),y:py(s.lat),lat:s.lat,lon:s.lon,p:s.pop,g:s.g,t:s.t,o:s.o,r:[]}));
for(const g of G){const p=provs[g.properties.pid];const ps=g.type==='Polygon'?[g.arcs]:g.arcs||[];for(const q of ps)for(const r of q){p.r.push(r);for(const a of r)lados[a<0?~a:a].push(g.properties.pid)}}
const viz=S.map(()=>new Set());lados.forEach(l=>{if(l.length===2&&l[0]!==l[1]){viz[l[0]].add(l[1]);viz[l[1]].add(l[0])}});
provs.forEach((p,i)=>{p.v=[...viz[i]];p.c=0;let a=0;const pts=[];for(const r of p.r){for(const k of r){const A=arcos[k<0?~k:k];if(lados[k<0?~k:k].length<2)p.c=1;let x=A[0],y=A[1];const l=[[x,y]];for(let j=2;j<A.length;j+=2){x+=A[j];y+=A[j+1];l.push([x,y])}pts.push(...l)}const an=[];for(const k of r){const A=arcos[k<0?~k:k];let x=A[0],y=A[1];const l=[[x,y]];for(let j=2;j<A.length;j+=2){x+=A[j];y+=A[j+1];l.push([x,y])}an.push(...(k<0?l.reverse():l))}a+=Math.abs(area(an))}
  const la=p.lat*Math.PI/180;p.a=Math.round(a*(1.223**2)*Math.cos(la)*Math.cos(.8*la))});
// ilhas minúsculas que somem na simplificação ganham um contorno simbólico
provs.forEach((p,i)=>{if(p.r.length)return;const n=9,r=26,A=[];let ux,uy;for(let k=0;k<=n;k++){const an=k%n/n*2*Math.PI,X=Math.round(p.x+Math.cos(an)*r),Y=Math.round(p.y+Math.sin(an)*r);k?A.push(X-ux,Y-uy):A.push(X,Y);ux=X;uy=Y}p.r=[[arcos.length]];p.c=1;p.a=600;arcos.push(A);lados.push([i])});
const semGeo=provs.filter(p=>!p.r.length).map(p=>p.n);console.log('sem geometria',semGeo.join(', ')||'nenhuma');
fs.mkdirSync(path.join(RAIZ,'dados'),{recursive:true});
fs.writeFileSync(path.join(RAIZ,'dados/mapa.json'),JSON.stringify({w:W,h:H,lon0:LON0,yt:YT,arcos,lados:lados.map(l=>l.length>1?l:[l[0]??-1]),provs}).replace(/\},\{/g,'},\n{'));
console.log('arcos',arcos.length,'pontos',arcos.reduce((m,a)=>m+a.length/2,0),'W×H',W,H,'KB',Math.round(fs.statSync(path.join(RAIZ,'dados/mapa.json')).size/1024));
console.log('sem vizinho por terra e sem costa:',provs.filter(p=>!p.v.length&&!p.c).map(p=>p.n).join(', ')||'nenhuma');
