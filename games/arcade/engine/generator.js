import {mulberry32,hash} from './rng.js';
export const store={get(k,fallback){try{const v=localStorage.getItem(k);return v===null?fallback:JSON.parse(v);}catch{return fallback;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}},remove(k){try{localStorage.removeItem(k);}catch{}}};
export function fingerprint(value){return hash(JSON.stringify(value)).toString(16).padStart(8,'0');}
export function generateVerified({seed,round,tier,build,verify,reject=[]}){for(let attempt=0;attempt<250;attempt++){const r=mulberry32(hash(`${seed}/${round}/${tier}/${attempt}`));const s=build(r,tier,round);const check=verify(s);if(check.unique&&check.reachable&&!reject.includes(s.fingerprint))return {...s,par:check.par};}throw Error('No verified scenario generated');}
export function history(game){return store.get('soa.history.'+game,[]);}
export function remember(game,ids){store.set('soa.history.'+game,[...history(game),...ids].slice(-50));}
