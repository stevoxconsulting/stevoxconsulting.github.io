export function mulberry32(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
export function freshSeed(){return crypto.getRandomValues(new Uint32Array(1))[0];}
export const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const pick=(r,a)=>a[int(r,0,a.length-1)];
export function shuffle(r,a){a=[...a];for(let i=a.length-1;i>0;i--){let j=int(r,0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
export function weighted(r,a){let x=r()*a.reduce((n,e)=>n+e.weight,0);return a.find(e=>(x-=e.weight)<0)?.value??a.at(-1).value;}
export function hash(s){let h=2166136261;for(const c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
export const dailySeed=(game,date=new Date())=>hash(game+'|'+date.toISOString().slice(0,10));
