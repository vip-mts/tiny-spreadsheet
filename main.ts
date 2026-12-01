import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},U={e:'#NUM!'},N={e:'#NAME?'},C={e:'#CIRC!'};
const ie=v=>typeof v=='object',fi=x=>Number.isFinite(x)?x:U;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const PS=['^','*/','+-','&','=<> < > <= >='];
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s,o){
const q=[...s.matchAll(TOK)];
let i=0;
const op=v=>q[i]?.[5]===v;
const pc=()=>{let a=op('-')||op('+')?['n',q[i++][5],pc()]:pr();for(;op('%');i++)a=['p',a];return a};
const ex=l=>{let a=l?ex(l-1):pc();while(l&&PS[l-1].includes(q[i]?.[5]))a=['b',q[i++][5],a,ex(l-1)];return a};
const pr=()=>{
const t=q[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const u=t[3].replaceAll('$','').split(':'),a=at(u[0]),b=at(u[1]||u[0]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]),g=['g',c1,r1,c2,r2,u[1]?0:1];o.push(g);return g}
if(t[4]){
const w=t[4].toUpperCase();
if(op('(')){i++;const a=[];while(!op(')')){a.push(ex(5));if(!op(','))break;i++}i++;return['f',w,a]}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
return['m',w]}
const e=ex(5);i++;return e};
return ex(5)}
function wb(text){
const cs=new Map(),ol=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),x={ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),ds:[]};
if(s[0]==='='){x.a=ps(s.slice(1),x.ds);ol.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs.set(x.r*32+x.c,x)}
for(const f of ol){
const o=new Set();
for(const n of f.ds)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=cs.get(r*32+c);g&&g.a&&o.add(g)}
f.dp=o}
for(const f of ol){
const sn=new Set(),st=[...f.dp];
while(st.length){
const w=st.pop();
if(w===f){f.cc=1;break}
if(sn.has(w))continue;
sn.add(w);
for(const u of w.dp)st.push(u)}}
const gv=(c,r)=>{
const x=cs.get(r*32+c);
if(!x)return;
if(!x.a)return x.v;
if(x.cc)return C;
if(x.v===undefined){try{x.v=ev(x.a)??0}catch(e){x.v=e?.e?e:V}}
return x.v};
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(typeof v==='number')return v;if(v===undefined)return 0;if(ie(v))throw v;if(typeof v==='boolean')return+v;const m=NRE.exec(v);if(!m)throw V;return m[2]?+m[1]/100:+m[1]}
function tt(v){if(ie(v))throw v;return typeof v==='string'?v:v===undefined?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))}
function tb(v){if(ie(v))throw v;if(typeof v==='boolean')return v;if(v===undefined)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u==='TRUE';throw V}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(a,b)=>a===undefined?(typeof b==='number'?0:typeof b==='string'?'':false):a;
const oc=(a,b)=>{a=bl(a,b);b=bl(b,a);const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const cf=(c1,r1,c2,r2)=>{const o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(gv(c,r));return o};
const ni=x=>Math.trunc(tn(ev(x)));
const ns=a=>{
const o=[];
for(const n of a){
if(n[0]==='g'){for(const v of cf(n[1],n[2],n[3],n[4])){if(ie(v))throw v;typeof v==='number'&&o.push(v)}}
else o.push(tn(ev(n)))}
return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===undefined||ie(x)||rk(x)!==rk(v))continue;
const o=oc(x,v);
if(t===0){if(o===0)return k}
else if(o*t<=0)f=k;
else break}
return f};
const sd=(a,l)=>{
const t=tt(ev(a[0])),n=a[1]?ni(a[1]):1;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{
const n=ni(a[0]);
if(n<61||n>2958465)throw U;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,av)=>{
const x=ns(a);
if(av&&!x.length)throw D;
const s=x.reduce((p,y)=>p+y,0);
return fi(av?s/x.length:s)};
const et=(x,h)=>{let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>et(ns(a),0),
MAX:a=>et(ns(a),1),
COUNT:a=>{
let n=0;
for(const x of a){
if(x[0]==='g'){for(const v of cf(x[1],x[2],x[3],x[4]))typeof v==='number'&&n++}
else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&NRE.test(v))?1:0}}
return n},
IF:a=>tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false,
VLOOKUP:a=>{
const v=ev(a[0]);
if(ie(v))return v;
if(v===undefined)return A;
const q=a[1];
if(q[0]!=='g')return V;
const col=ni(a[2]),ap=a[3]?tb(ev(a[3])):true;
if(col<1||col>q[3]-q[1]+1)return col<1?V:R;
const k=lk(v,cf(q[1],q[2],q[1],q[4]),ap?1:0);
return k<0?A:gv(q[1]+col-1,q[2]+k)},
INDEX:a=>{
const q=a[0];
if(q[0]!=='g')return V;
let row=ni(a[1]),col=1;
if(a[2])col=ni(a[2]);
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}
if(row<1||col<1)return V;
if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;
return gv(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{
const v=ev(a[0]);
if(ie(v))return v;
if(v===undefined)return A;
const q=a[1];
if(q[0]!=='g')return V;
let t=1;
if(a[2])t=Math.sign(ni(a[2]));
if(q[2]!==q[4]&&q[1]!==q[3])return A;
const k=lk(v,cf(q[1],q[2],q[3],q[4]),t);
return k<0?A:k+1},
CONCAT:a=>{
let s='';
for(const x of a){
const vs=x[0]==='g'?cf(x[1],x[2],x[3],x[4]):[ev(x)];
for(const v of vs)s+=tt(v)}
return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>tt(ev(a[0])).length,
DATE:a=>{
if(a.length!==3)return V;
const p=[];
for(const x of a)p.push(ni(x));
const y=p[0],m=p[1],d=p[2];
if(y<1900||y>9999)throw U;
const mo=y*12+(m-1),yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)/864e5|0)+(d-1)+25569;
if(s<61||s>2958465)throw U;
return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[5]?gv(n[1],n[2]):V;
if(k==='m')return N;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;return-tn(v)||0}
if(k==='p')return tn(ev(n[1]))/100;
if(k==='f')return Object.hasOwn(F,n[1])?F[n[1]](n[2]):N;
return bi(n[1],ev(n[2]),ev(n[3]))}
function bi(op,a,b){
if(op==='&')return tt(a)+tt(b);
if(PS[4].includes(op)){
if(ie(a))return a;
if(ie(b))return b;
const o=oc(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=tn(a),y=tn(b);
if(op==='/')return y===0?D:fi(x/y);
if(op==='^'){
if(x===0&&y<=0)throw y?D:U;
const p=Math.pow(x,y);
return Number.isNaN(p)?U:fi(p)}
return fi(op==='+'?x+y:op==='-'?x-y:x*y)}
const fm=v=>ie(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===undefined?'0':''+v;
return ol.map(x=>x.ref+'\t'+fm(gv(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
