import {profile} from './engine/profile.js';import {radarSVG,profileHTML,esc} from './engine/ui.js';import {ALL_GAMES} from './engine/catalog.js';import {TIERS} from './engine/difficulty.js';
const p=profile();document.querySelector('#soa-profile').innerHTML=profileHTML(p)+radarSVG(p.radar);
for(const n of document.querySelectorAll('[data-record]')){const g=p.games[n.dataset.record]||{best:0,stars:0,tier:-1};n.textContent=`${'★'.repeat(g.stars)}${'☆'.repeat(3-g.stars)} · Best ${g.best.toLocaleString()} · ${g.tier<0?'New player':TIERS[g.tier]?.name||'Principal'}`;}
const d=ALL_GAMES[Math.floor(Date.now()/86400000)%ALL_GAMES.length];const daily=document.querySelector('#soa-daily');daily.href=d.id+'/?daily=1';daily.querySelector('span').textContent=`Today's 3-round case · ${d.name}`;
