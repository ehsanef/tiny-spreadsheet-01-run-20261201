import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const J=c=>({e:c}),E=v=>v&&v.e,N=v=>v===+v,S=v=>typeof v=='string',B=v=>v===true||v===false;
const[VE,DE,NE,NA,RE,ME,CE]='#VALUE! #DIV/0! #NUM! #N/A #REF! #NAME? #CIRC!'.split(' ').map(J);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const u=v=>{if(N(v))return v;if(v==null)return 0;if(E(v))return v;if(B(v))return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):VE;};
const g=v=>{if(S(v))return v;if(v==null)return '';if(E(v))return v;if(B(v))return v?'TRUE':'FALSE';return v==0?'0':''+ +v.toPrecision(15);};
const o=v=>{if(B(v)||E(v))return v;if(v==null)return false;if(N(v))return v!=0;return(v=v.toUpperCase())=='TRUE'||v=='FALSE'?v=='TRUE':VE;};
const z=x=>isFinite(x)?x:NE;
const V=v=>N(v)?0:S(v)?1:2;
const Q=(a,b)=>{a=a??(N(b)?0:S(b)?'':false);b=b??(N(a)?0:S(a)?'':false);const x=V(a),y=V(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return(p>q)-(p<q);}return(a>b)-(a<b);};
const RX=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z]\w*)|(<[=>]?|>=?|[-+*/^&=%,()]))/y;
const q=s=>{const o=[];let m,w;while(m=RX.exec(s))o.push(m[1]!=null?[4,+m[1]]:m[2]!=null?[4,m[2].slice(1,-1)]:m[3]!=null?[5,m[3].replaceAll('$','')]:m[4]!=null?(w=m[4].toUpperCase())=='TRUE'||w=='FALSE'?[4,w=='TRUE']:[7,w]:[3,m[5]]);return o;};
const j=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const P=(src,o)=>{const t=q(src);let i=0;const is=v=>t[i]&&t[i][0]==3&&t[i][1]==v;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const prim=()=>{const x=t[i++];if(!x)throw 0;if(x[0]==4)return x;if(x[0]==5){const p=x[1].split(':'),a=j(p[0]),b=p[1]?j(p[1]):a,n=[p[1]?6:5,a[0],a[1],b[0],b[1]];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.add(r*32+c);return n;}if(x[0]==7){if(is('(')){i++;const A=[];while(!is(')')){A.push(ex(1));if(!is(','))break;i++;}i++;return[3,x[1],A];}return[7,x[1]];}if(x[1]=='('){const e=ex(1);i++;return e;}throw 0;};
const pc=()=>{let a=is('-')||is('+')?[1,t[i++][1],pc()]:prim();while(is('%')){i++;a=[2,a];}return a;};
const ex=p=>{let a=pc();while(t[i]&&PR[t[i][1]]>=p){const o=t[i++][1];a=[0,o,a,ex(PR[o]+1)];}return a;};
const a=ex(1);if(i-t.length)throw 0;return a;};
const A=(a,l,h)=>a.length<l|a.length>h?VE:0;
const R=n=>n[0]>4&n[0]<7;
const W=text=>{
const m={},fs=[];
for(const ln of text.split('\n'))if(ln){const[rf,s]=ln.split('\t'),c=rf.charCodeAt(0)&31,r=+rf.slice(1),x=[,0,0,0,c,r,rf];if(s[0]=='='){const o=new Set();try{x[1]=P(s.slice(1),o);}catch{x[1]=[7,''];}x[2]=o;fs.push(x);}else x[0]=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s[0]=='T':/^-?\d+(\.\d+)?$/.test(s)?+s:s;m[r*32+c]=x;}
for(const f of fs){const s=new Set([f]),q=[...f[2]];while(q.length){const x=m[q.pop()];if(!x?.[1])continue;if(x===f){f[3]=1;break;}if(s.has(x))continue;s.add(x);q.push(...x[2]);}}
const l=(c,r)=>{const x=m[r*32+c];return!x?null:x[1]?x[3]?CE:x[0]??(x[0]=e(x[1])):x[0];};
const H=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(l(c,r));return o;};
const T=a=>{const v=u(e(a));return E(v)?v:Math.trunc(v);};
const U=a=>{const o=[];for(const n of a)for(const v of R(n)?H(n):[u(e(n))]){if(E(v))return v;N(v)&&o.push(v);}return o;};
const X=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||V(x)!==V(v))continue;const o=Q(x,v);if(!t&&!o)return k;if(t)if(t*o<=0)f=k;else break;}return f;};
const K=(a,l)=>{if(A(a,1,2))return VE;const t=g(e(a[0]));if(E(t))return t;const n=T(a[1]||[4,1]);if(E(n))return n;if(n<0)return VE;return l?t.slice(0,n):t.slice(-n||1/0);};
const Y=(a,k)=>{if(A(a,1,1))return VE;let n=u(e(a[0]));if(E(n))return n;if((n=Math.floor(n))<61||n>2958465)return NE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const M=(a,h)=>{const x=U(a);if(E(x))return x;let m=x[0]??0;for(const v of x)if(h?v>m:v<m)m=v;return m;};
const $=a=>a.reduce((s,v)=>s+v,0);
const F={
SUM:a=>{const x=U(a);return E(x)?x:z($(x));},
AVERAGE:a=>{const x=U(a);return E(x)?x:x.length?z($(x)/x.length):DE;},
MIN:a=>M(a),MAX:a=>M(a,1),
COUNT:a=>{let n=0;for(const x of a){const r=R(x);for(const v of r?H(x):[e(x)])if(N(v)||!r&&(B(v)||S(v)&&NT.test(v)))n++;}return n;},
IF:a=>{if(A(a,2,3))return VE;const c=o(e(a[0]));if(E(c))return c;return c?e(a[1]):a[2]?e(a[2]):false;},
VLOOKUP:a=>{if(A(a,3,4))return VE;const v=e(a[0]);if(E(v))return v;if(v==null)return NA;const q=a[1];if(!R(q))return VE;const col=T(a[2]);if(E(col))return col;const ap=a[3]?o(e(a[3])):true;if(E(ap))return ap;if(col<1)return VE;if(col>q[3]-q[1]+1)return RE;const k=X(v,H([6,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?NA:l(q[1]+col-1,q[2]+k);},
INDEX:a=>{if(A(a,2,3))return VE;const q=a[0];if(!R(q))return VE;let row=T(a[1]);if(E(row))return row;let col=a[2]?T(a[2]):1;if(E(col))return col;if(a.length<3&&q[2]==q[4]&&q[3]>q[1])col=row,row=1;if(row<1||col<1)return VE;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RE;return l(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{if(A(a,2,3))return VE;const v=e(a[0]);if(E(v))return v;if(v==null)return NA;const q=a[1];if(!R(q))return VE;let t=a[2]?T(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[2]-q[4]&&q[1]-q[3])return NA;const k=X(v,H(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of R(x)?H(x):[e(x)]){const t=g(v);if(E(t))return t;s+=t;}return s;},
LEFT:a=>K(a,1),RIGHT:a=>K(a),
LEN:a=>{if(A(a,1,1))return VE;const t=g(e(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(A(a,3,3))return VE;const p=a.map(T),[y,m,d]=p;for(const v of p)if(E(v))return v;if(y<1900||y>9999)return NE;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?NE:s;},
YEAR:a=>Y(a,0),MONTH:a=>Y(a,1),DAY:a=>Y(a,2),
};
const e=n=>{const k=n[0];if(k>3)return k==4?n[1]:k==5?l(n[1],n[2]):k==6?VE:ME;if(k==1){let v=e(n[2]);return n[1]=='+'?v:(v=u(v),E(v)?v:-v);}if(k==2){const x=u(e(n[1]));return E(x)?x:x/100;}if(k==3)return(F[n[1]]||(()=>ME))(n[2]);const op=n[1],a=e(n[2]),b=e(n[3]);if(E(a))return a;if(E(b))return b;if(op=='&')return g(a)+g(b);if(C[op]!==undefined){const o=Q(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][C[op]];}const x=u(a),y=u(b);if(E(x))return x;if(E(y))return y;if(op==='/')return y===0?DE:z(x/y);if(op==='^'){if(x===0)return y===0?NE:y<0?DE:0;const p=x**y;return p!=p?NE:z(p);}return z(op=='+'?x+y:op=='-'?x-y:x*y);};
const C={'=':0,'<>':1,'<':2,'>':3,'<=':4,'>=':5};
const G=v=>E(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+(v||0);
return fs.map(x=>x[6]+'\t'+G(l(x[4],x[5]))+'\n').join('');
};
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
