import {store} from './generator.js';
export const SERVICES=['Assess','Build','Deliver','Govern','Prepare','Advise'];
export const RANKS=[['Spreadsheet Survivor',0],['Pipeline Wrangler',800],['Data Steward',2400],['Platform Engineer',5000],['Principal Architect',10000]];
const KEY='soa.profile.v1';
const empty=()=>({xp:0,streak:0,lastDay:null,freeze:0,days:0,games:{},radar:[0,0,0,0,0,0],badges:[],credited:[]});
export function profile(){const p=store.get(KEY,null);return p&&Array.isArray(p.radar)&&p.games&&Array.isArray(p.credited)?{...empty(),...p}:empty();}
export const rank=p=>RANKS.filter(x=>p.xp>=x[1]).at(-1)[0];
export const nextRank=p=>RANKS.find(x=>x[1]>p.xp);
export function recordRun(result,day=new Date().toISOString().slice(0,10)) {const p=profile();const old=p.games[result.game]||{best:0,stars:0,tier:-1,runs:0};if(p.credited.includes(result.id))return p;const diff=p.lastDay?Math.round((Date.parse(day)-Date.parse(p.lastDay))/86400000):Infinity;if(diff!==0){if(diff===1)p.streak++;else if(diff===2&&p.freeze>0){p.freeze--;p.streak++;}else p.streak=1;p.days++;if(p.days%7===0)p.freeze++;p.lastDay=day;}p.xp+=Math.round(result.score/10)+25;p.games[result.game]={best:Math.max(old.best,result.score),stars:Math.max(old.stars,result.stars),tier:Math.max(old.tier,result.tier),runs:old.runs+1};p.radar[result.service-1]=Math.min(100,p.radar[result.service-1]+Math.round(result.accuracy*12)+result.stars);if(result.accuracy===1&&!p.badges.includes('Root Cause Specialist'))p.badges.push('Root Cause Specialist');if(result.stars===3&&!p.badges.includes('Precision Investigator'))p.badges.push('Precision Investigator');p.credited=[...p.credited,result.id].slice(-100);store.set(KEY,p);return p;}
