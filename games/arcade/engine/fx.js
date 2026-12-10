import {store} from './generator.js';
let enabled=store.get('soa.sound',false), reduced=store.get('soa.reduced',false),audio;
if(typeof document!=='undefined')document.documentElement.classList.toggle('soa-reduced',reduced);
export const soundOn=()=>enabled;
export function setSound(v){enabled=v;store.set('soa.sound',v);if(v)tone(500,.08);}
export const motionOff=()=>reduced||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
export function setReduced(v){reduced=v;store.set('soa.reduced',v);document.documentElement.classList.toggle('soa-reduced',v);}
export function tone(f=440,d=.12){if(!enabled)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.055,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d);}catch{}}
export function feedback(el,ok){tone(ok?750:145,.18);try{navigator.vibrate?.(ok?25:[45,35,45]);}catch{}if(motionOff())return;el.classList.remove('soa-success','soa-shake');void el.offsetWidth;el.classList.add(ok?'soa-success':'soa-shake');if(ok){const p=document.createElement('span');p.className='soa-sparks';for(let i=0;i<12;i++){const d=document.createElement('i');d.style.setProperty('--angle',`${i*30}deg`);p.append(d);}el.append(p);setTimeout(()=>p.remove(),750);}}
