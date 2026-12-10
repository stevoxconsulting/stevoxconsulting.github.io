export const TIERS=[{name:'Analyst',mult:1,lanes:1,noise:0},{name:'Lead',mult:1.25,lanes:2,noise:2},{name:'Architect',mult:1.5,lanes:3,noise:4},{name:'Principal',mult:2,lanes:4,noise:7}];
export const tierFor=(round,total=8)=>Math.min(3,total===3?[0,1,3][round]:Math.floor(round/2));
export function monotonic(pars){return pars.every((p,i)=>i===0||p>pars[i-1]);}
