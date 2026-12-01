import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=v=>v&&v.e;
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},NA={e:'#N/A'},UE={e:'#NUM!'},CE={e:'#CIRC!'};
const Q=x=>isFinite(x)?x:UE;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const RF=/^([A-Z])([1-9]\d{0,2})$/,AC=new Map();
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(E(v))return v;if(typeof v=='boolean')return+v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:VE};
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(E(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)};
const B=v=>{if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;let u;return{TRUE:true,FALSE:false}[u=v.toUpperCase()]??VE};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const P=s=>{const t=[];s.replace(TR,(m,a,b,c,d,e)=>{t.push(a!==undefined?['l',+a]:b!==undefined?['l',b.slice(1,-1).replaceAll('""','"')]:c!==undefined?['r',c.replaceAll('$','')]:d!==undefined?['w',d.toUpperCase()]:['o',e])});
let i=0;const j=v=>t[i]?.[0]=='o'&&t[i][1]==v,ex=v=>{if(!j(v))throw 0;i++};
const bi=(n,o)=>()=>{let a=n();while(t[i]?.[0]=='o'&&o.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}return a};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='l')return x;
if(x[0]=='r'){const p=x[1].split(':'),A=z=>[z.charCodeAt(0)-64,+z.slice(1)];if(p.length==1){const a=A(p[0]);return['r',a[0],a[1]]}const c=A(p[0]),d=A(p[1]);return['g',Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1])]}
if(x[0]=='w'){if(j('(')){i++;const a=[];if(!j(')')){a.push(cm());while(j(',')){i++;a.push(cm())}}ex(')');return['f',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}
if(x[1]=='('){const e=cm();ex(')');return e}throw 0};
const un=()=>j('-')||j('+')?['u',t[i++][1],un()]:pr();
const pc=()=>{let a=un();while(j('%')){i++;a=['p',a]}return a};
let cm=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bi(cm,o);
const y=cm();if(i<t.length)throw 0;return y};
let ev,V;
const Y=(op,a,b)=>{
if(op=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}
if(op[0]>'9'&&op[0]<'A'){if(E(a))return a;if(E(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if('+-*'.includes(op))return Q(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?DE:Q(x/y);
if(x==0)return y==0?UE:y<0?DE:0;
const p=x**y;return p!==p?UE:Q(p)};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(x));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||K(x)!==K(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>E(v)?v:Math.trunc(v),wn=x=>wh(N(ev(x)));
const g1=a=>{const v=ev(a[0]);return E(v)?v:v===null?NA:v},g2=a=>rc(a[1])||VE;
const sd=(a,l)=>{if(a.length<1||a.length>2)return VE;const t=T(ev(a[0]));if(E(t))return t;const n=a.length==2?wn(a[1]):1;if(E(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!=1)return VE;let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(!(n>=61&&n<=2958465))return UE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=a=>{const x=ns(a);if(E(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const mm=(a,d)=>{const x=ns(a);if(E(x))return x;let m=x.length?x[0]:0;for(const v of x)if(d?v<m:v>m)m=v;return m};
const FN={
SUM:a=>{const r=ag(a);return E(r)?r:Q(r[0])},
AVERAGE:a=>{const r=ag(a);return E(r)?r:r[1]?Q(r[0]/r[1]):DE},
MIN:a=>mm(a,1),MAX:a=>mm(a,0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v)))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return VE;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return VE;const v=g1(a);if(E(v))return v;const q=g2(a);if(E(q))return q;const c=wn(a[2]);if(E(c))return c;const p=a.length==4?B(ev(a[3])):true;if(E(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return VE;const q=rc(a[0])||VE;if(E(q))return q;let r=wn(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(E(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return VE;const v=g1(a);if(E(v))return v;const q=g2(a);if(E(q))return q;let t=1;if(a.length==3){t=wn(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return VE;const t=T(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(a.length!=3)return VE;const p=a.map(wn),e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return UE;const s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;return s>=61&&s<=2958465?s:UE},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
};
const cn=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
const sv=x=>{const at=new Map(),fs=[];
for(const line of x.split('\n'))if(line){const t=line.indexOf('\t'),m=RF.exec(line.slice(0,t));const c={k:m[0],c:m[1].charCodeAt(0)-64,r:+m[2],x:line.slice(t+1)};if(c.x[0]=='='){c.p=1;c.a=AC.get(c.x)??P(c.x.slice(1));AC.set(c.x,c.a);fs.push(c)}else c.v=cn(c.x);at.set(c.r*32+c.c,c)}
const dp=new Map();
for(const f of fs){const o=new Set(),w=[f.a];while(w.length){const t=w.pop();if(t[0]=='r'){const y=at.get(t[2]*32+t[1]);if(y&&y.p)o.add(y)}else if(t[0]=='g'){for(const y of fs)if(y.c>=t[1]&&y.c<=t[3]&&y.r>=t[2]&&y.r<=t[4])o.add(y)}else if(t[0]=='b')w.push(t[2],t[3]);else if(t[0]=='u')w.push(t[2]);else if(t[0]=='p')w.push(t[1]);else if(t[0]=='f')w.push(...t[2])}dp.set(f,[...o])}
const ci=new Set();
for(const f of fs){const s=new Set,q=[...dp.get(f)];while(q.length){const w=q.pop();if(w===f){ci.add(f);break}if(!s.has(w)){s.add(w);q.push(...dp.get(w))}}}
V=(c,r)=>{const z=at.get(r*32+c);if(!z)return null;if(!z.p)return z.v;if(ci.has(z))return CE;if(z.v===undefined)z.v=ev(z.a)??0;return z.v};
ev=t=>{switch(t[0]){case'l':return t[1];case'r':return V(t[1],t[2]);case'g':return VE;case'n':return NE;case'u':{const v=ev(t[2]);if(t[1]=='+')return v;const z=N(v);return E(z)?z:z==0?0:-z}case'p':{const z=N(ev(t[1]));return E(z)?z:z/100}case'f':{const f=FN[t[1]];return f?f(t[2]):NE}case'b':{const a=ev(t[2]),b=ev(t[3]);return Y(t[1],a,b)}}};
return fs.map(f=>f.k+'\t'+fm(V(f.c,f.r))).join('\n')+'\n'};
for(const id of fs.readdirSync(I)){let x;try{x=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{continue}fs.mkdirSync(U+'/'+id,{recursive:true});fs.writeFileSync(U+'/'+id+'/values.txt',sv(x))}
