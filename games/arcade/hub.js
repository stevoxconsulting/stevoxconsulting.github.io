import {profile} from './engine/profile.js';
import {radarSVG,profileHTML} from './engine/ui.js';
import {ALL_GAMES} from './engine/catalog.js';
import {TIERS} from './engine/difficulty.js';
function refreshHub(){
  const p=profile();
  document.querySelector('#soa-profile').innerHTML=profileHTML(p)+radarSVG(p.radar);
  for(const n of document.querySelectorAll('[data-record]')){
    const g=p.games[n.dataset.record];
    n.textContent=g&&g.runs>0?`${'★'.repeat(g.stars)}${'☆'.repeat(3-g.stars)} · Best ${g.best.toLocaleString()} · ${g.tier<0?'New player':TIERS[g.tier]?.name||'Principal'}`:'Not played yet';
  }
  const d=ALL_GAMES[Math.floor(Date.now()/86400000)%ALL_GAMES.length];
  const daily=document.querySelector('#soa-daily');
  daily.href=d.id+'/?daily=1';
  daily.querySelector('div > span').textContent=`${d.name} · 3 rounds`;
}
refreshHub();
window.addEventListener('pageshow',refreshHub);
const buttons=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('.soa-game')];
for(const b of buttons)b.addEventListener('click',()=>{
  const filter=b.dataset.filter;
  for(const other of buttons)other.setAttribute('aria-pressed',String(other===b));
  let count=0;
  for(const card of cards){card.hidden=filter!=='all'&&card.dataset.service!==filter;if(!card.hidden)count++;}
  document.querySelector('#soa-count').textContent=`${count} game${count===1?'':'s'}`;
});
