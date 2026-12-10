import {Run} from './run.js';
import {TIERS} from './difficulty.js';
// Same profile, seed, challenge and storage contract as Pipeline Autopsy.
export class OpsRun extends Run {
 start(options){super.start(options);this.state.play=this.spec.init(this.current);this.save();return this.state;}
 next(){super.next();if(this.state.phase==='play'){this.state.play=this.spec.init(this.current);this.save();}}
 submit(outcome){const s=this.state,c=this.current;if(s.phase!=='play'||s.paused)return null;const quality=Math.max(0,Math.min(1,outcome.quality??(outcome.correct?1:0)));const correct=Boolean(outcome.correct);const probes=Math.max(0,Math.round(outcome.effort??c.par));const mistakes=Math.max(0,Math.round(outcome.mistakes??(correct?0:1)));const combo=correct?Math.min(3,1+s.combo*.25):1;const speed=correct?Math.max(0,Math.round(120-s.elapsed/500)):0;const efficiency=correct?Math.max(0,80+20*(c.par-probes))*(c.bonus?2:1):0;const points=Math.round((200*quality+speed+efficiency)*combo*TIERS[c.tier].mult)-35*mistakes;s.score=Math.max(0,s.score+points);s.combo=correct?s.combo+1:0;const r={correct,quality,probes,par:c.par,elapsed:Math.round(s.elapsed/1000),points,tier:c.tier,mistakes,summary:outcome.summary,lesson:outcome.lesson,code:outcome.code||'other'};s.results.push(r);s.phase='feedback';this.save();return r;}
 result(){const r=super.result();const mistakes=r.results.reduce((a,b)=>a+(b.mistakes||0),0);if(r.stars===3&&mistakes>1)r.stars=2;return {...r,mistakes,accuracy:r.results.reduce((a,b)=>a+b.quality,0)/r.total};}
}
