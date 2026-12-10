import {ALL_GAMES} from './catalog.js';
import {rank,SERVICES} from './profile.js';
export function challengeURL(slug,result){return `https://stevox.ca/games/arcade/${slug}/?seed=${result.seed}${result.mode==='daily'?'&daily=1':''}`;}
export const grid=r=>r.results.map(x=>x.correct?(x.probes<=x.par?'🟦':'🟨'):'⬜').join('');
// Professional, spoiler-free posts. Use observed game outcomes, never professional credentials.
// A round can contain several decisions; use the game-specific aggregate only when every
// round supplies the expected result summary. Older saved runs fall back to round counts.
function postTotals(r,pattern){
  const rows=r.results.map(x=>typeof x.summary==='string'?x.summary.match(pattern):null);
  if(!rows.length||rows.some(x=>!x))return null;
  return rows.reduce((s,x)=>x.slice(1).map((v,i)=>(s[i]||0)+Number(v)),[]);
}
function postContext(r){
  const total=r.total,correct=r.correct,clean=correct===total&&!r.results.some(x=>x.mistakes>0),misses=r.results.filter(x=>!x.correct||x.mistakes>0);
  return {n:`${correct}/${total}`,clean,misses,has:code=>misses.some(x=>x.code===code),points:`${r.score.toLocaleString('en-CA')} points`,grid:grid(r)};
}
const POST_COPY={
 'pipeline-autopsy':(r,s)=>{
  const symptom=s.misses.some(x=>x.nodeCorrect===false),detail=s.clean?'Tracing the first divergence was more useful than inspecting every downstream symptom.':symptom?'I sometimes followed the symptom instead of locating the first point where the data changed.':'Locating the faulty stage was only part of the job. The changed fields also had to support the diagnosis.';
  return [
   `The executive dashboard is wrong. Where would you start looking?\n\nIn Pipeline Autopsy, I diagnosed ${s.n} data incidents using ${r.probes} probes against a reference of ${r.par}. ${s.points}.\n${s.grid}\n\nCan you find the root causes more efficiently?`,
   `A dashboard can be wrong even when the reporting job runs successfully.\n\nPipeline Autopsy at STEVOX put that principle to the test. ${detail}\n\nBefore repairing a report, compare the actual data with its expected behaviour at each stage. That is the value of lineage and observability.\n\nMy run: ${s.n} diagnoses. Try tracing the same incidents.`];
 },
 'estate-scan':(r,s)=>{
  const a=postTotals(r,/(\d+)\/5 risk ranks · (\d+) dependency violations\./),metric=a?`${a[0]}/${5*r.total} risk positions matched the reference; ${a[1]} dependency violations.`:`${s.n} assessment rounds met the objective.`;
  const detail=s.clean?'The evidence and dependencies supported the roadmap, not just the loudest stakeholder.':s.has('dependency')?'My roadmap exposed a sequencing problem: work that looked urgent was not always the work that needed to happen first.':'My risk priorities did not always agree with the underlying assessment evidence.';
  return [
   `You have limited time to assess a client's data estate. Which risks deserve attention first?\n\nEstate Scan challenged me to assess 8 domains, question stakeholder claims and sequence the 5 most important risks. ${metric}\n\n${s.points}. ${s.grid}\nCan you produce a better roadmap from the same evidence?`,
   `An assessment should change the order of investment, not just produce a list of problems.\n\n${detail}\n\nEstate Scan by STEVOX is a useful exercise in separating perceived maturity from verified capability and prioritizing dependencies before modernization.\n\n${metric} Test your own priorities.`];
 },
 '3-am-pager':(r,s)=>{
  const detail=s.clean?'Targeted repairs and validation helped me recover the reporting workload.':s.has('late')?'I spent too much of the recovery window on actions that did not get the report ready in time.':'Restoring jobs was not enough; some of my outputs still lacked verification.';
  return [
   `03:00. The overnight load has failed. Leadership expects the report at 09:00.\n\nI took the on-call challenge in 3 AM Pager and delivered a verified report on time in ${s.n} incident rounds. ${s.points}.\n${s.grid}\n\nWould you recover the batch faster without sacrificing data correctness?`,
   `Getting a pipeline running again is not the same as recovering trustworthy data.\n\nIn STEVOX's 3 AM Pager simulation, ${detail.charAt(0).toLowerCase()+detail.slice(1)}\n\nThe operational lesson: investigate the failure, use a targeted and repeatable recovery, then validate before publishing.\n\n${s.n} incidents met the deadline and correctness objective. Try your own recovery strategy.`];
 },
 'dag-architect':(r,s)=>{
  const detail=s.clean?'Planning around the critical path allowed me to publish without breaking the workflow constraints.':s.has('dependency')?'Some of my jobs started before their prerequisites were ready.':'My schedules did not always fit the available capacity, source windows or retry requirements.';
  return [
   `How would you fit an entire data workflow into a tight delivery window?\n\nI scheduled dependent jobs, reserved retry capacity and placed quality gates in DAG Architect. ${s.n} workflows passed the simulation. ${s.points}.\n${s.grid}\n\nTry scheduling the same workloads with fewer failed attempts.`,
   `Parallel execution only helps when the work is genuinely independent.\n\n${detail}\n\nDAG Architect on STEVOX Data Ops Arcade demonstrates why the critical path, resource limits and quality gates matter more than simply starting every job early.\n\nMy result: ${s.n} valid workflows. How would you schedule them?`];
 },
 'two-dashboards':(r,s)=>{
  const a=postTotals(r,/(\d+)\/(\d+) genuine causes attributed; (\d+) unsupported\./),metric=a?`${a[0]}/${a[1]} actual causes attributed, with ${a[2]} unsupported explanations.`:`${s.n} complete reconciliations.`;
  const detail=s.clean?'The reports reconciled only after the differences were tied to their definitions and records.':s.has('attribution')?'Some of my explanations did not reconcile the actual records.': 'Explaining the difference did not always lead me to the right prevention control.';
  return [
   `Two dashboards. One business metric. Different answers.\n\nIn Two Dashboards, I had to reconstruct the numerical gap rather than choose the report I preferred. ${metric}\n\n${s.points}. ${s.grid}\nCan you reconcile the same reports and prevent the discrepancy from returning?`,
   `Agreement between 2 dashboard totals does not prove that either metric is reliable. Errors can even cancel each other out.\n\n${detail}\n\nSTEVOX's Two Dashboards challenge illustrates why governed metric definitions and reconciliation matter.\n\n${metric} See whether your evidence leads to a stronger explanation.`];
 },
 'access-denied':(r,s)=>{
  const a=postTotals(r,/(\d+)\/(\d+) access decisions followed policy\./),metric=a?`${a[0]}/${a[1]} access decisions followed the fictional policy.`:`${s.n} policy review rounds completed correctly.`;
  const detail=s.clean?'I kept permitted access available while enforcing the policy.':s.has('overgrant')?'Some requests received more access than the policy allowed.':'Some of my decisions missed the controlling rule or restricted legitimate access.';
  return [
   `A colleague requests sensitive data. Do you approve, mask, deny or escalate?\n\nI reviewed access requests in Access Denied, applying the policy to roles, purposes and permitted data. ${metric}\n\n${s.points}. ${s.grid}\nCan you protect the data without blocking legitimate work?`,
   `Good data governance is not a blanket refusal to share information. It is granting the right access for the right purpose.\n\n${detail}\n\nAccess Denied at STEVOX made the balance between least privilege and business usefulness tangible.\n\n${metric} How would you handle the same requests?`];
 },
 'audit-day':(r,s)=>{
  const a=postTotals(r,/(\d+)\/6 audit questions supported or honestly declared · (\d+) invalid proofs\./),metric=a?`${a[0]}/${6*r.total} questions handled with valid evidence or an honest gap; ${a[1]} invalid proofs.`:`${s.n} audit rounds met the objective.`;
  const detail=s.clean?'The key was distinguishing real evidence from a gap that needed to be acknowledged.':s.has('bluff')?'Some documents I attached looked plausible but did not meet the evidence requirements.':'I did not always distinguish a genuine evidence gap from a supportable claim.';
  return [
   `An auditor asks for proof of access, ownership and lineage. What can you actually demonstrate?\n\nI searched the evidence room in Audit Day. ${metric}\n\n${s.points}. ${s.grid}\nCould you build a stronger evidence trail without bluffing?`,
   `Having a document is not the same as having evidence. Its scope, date and approval must support the claim.\n\n${detail}\n\nAudit Day on STEVOX Data Ops Arcade is a reminder that accountability and traceability must exist before an audit begins.\n\n${metric} Test your own evidence judgment.`];
 },
 'hallucination-hunt':(r,s)=>{
  const a=postTotals(r,/(\d+)\/(\d+) defects repaired · (\d+) false flags\./),metric=a?`${a[0]}/${a[1]} planted data defects repaired; ${a[2]} valid claims falsely flagged.`:`${s.n} investigations met the full objective.`;
  const detail=s.clean?'Tracing claims back to their records made it possible to separate genuine defects from valid answers.':s.has('false-positive')?'I flagged some valid claims as defective. Suspicion is not evidence.':'Some data defects or their appropriate fixes escaped my investigation.';
  return [
   `An AI answer sounds convincing. Can you prove that its sources support it?\n\nIn Hallucination Hunt, I traced AI claims to business records and investigated defects rather than judging the wording. ${metric}\n\n${s.points}. ${s.grid}\nCan you catch more defects without falsely flagging valid claims?`,
   `A fluent AI response is not evidence of reliable data. The source can be stale, inconsistent or unauthorized.\n\n${detail}\n\nHallucination Hunt by STEVOX illustrates an AI readiness principle: verify the source, its meaning and access permissions before trusting the answer.\n\n${metric} Investigate the same answers yourself.`];
 },
 'greenlight':(r,s)=>{
  const a=postTotals(r,/(\d+) launched · net value (-?\d+) \/ optimum (-?\d+)\./),metric=a?`${a[0]} simulated launches across ${r.total} rounds; ${a[1]} value units against a reference optimum of ${a[2]}.`:`${s.n} AI portfolio rounds met the objective.`;
  const detail=s.clean?'Shared readiness improvements enabled viable launches without unnecessary remediation.':s.has('premature')?'Some of my proposed launches proceeded before the necessary data controls were ready.':'My remediation choices did not capture all the feasible portfolio value.';
  return [
   `5 AI proposals are competing for limited readiness resources. Which ones should launch?\n\nI tested my portfolio decisions in Greenlight, weighing shared data gaps, remediation and dependencies. ${metric}\n\n${s.points}. ${s.grid}\nCan you launch a stronger portfolio without premature approvals?`,
   `An AI pilot can be promising and still be unready for deployment.\n\n${detail}\n\nSTEVOX's Greenlight shows why data quality, access, privacy and traceability shape launch decisions. A shared fix can unlock several initiatives.\n\n${metric} Try planning the same portfolio.`];
 },
 'roadmap-roulette':(r,s)=>{
  const a=postTotals(r,/Delivered value (-?\d+) \+ risk reduction (-?\d+) = (-?\d+)\. Optimum (-?\d+)\./),metric=a?`${a[2]} simulated value and risk reduction units versus a reference of ${a[3]}.`:`${s.n} roadmap rounds met the objective.`;
  const detail=s.clean?'Sequencing foundations ahead of dependent projects helped preserve value when plans changed.':s.has('dependency')?'Some of my projects were placed ahead of their dependencies or beyond available delivery capacity.':'My early commitments limited the value I could recover when conditions changed.';
  return [
   `A modernization roadmap rarely survives the year exactly as planned.\n\nIn Roadmap Roulette, I sequenced projects across 4 quarters and replanned when unexpected events changed the constraints. ${metric}\n\n${s.points}. ${s.grid}\nCan you deliver a stronger roadmap under the same disruptions?`,
   `A roadmap is not a wish list of technology projects. It is a sequence of decisions that must survive real constraints.\n\n${detail}\n\nRoadmap Roulette at STEVOX highlights the value of dependency awareness, delivery capacity and risk reduction when planning modernization.\n\n${metric} Try your own sequencing strategy.`];
 }
};
export function templates(name,r,p){
  const s=postContext(r),writer=POST_COPY[r.game];
  const bodies=writer?writer(r,s):[`${name}: ${s.points}. ${s.n} rounds completed successfully.\n${s.grid}\nTry the same challenge.`,`${name} prompted me to examine evidence before making decisions.\nMy result: ${s.n} rounds. Explore the challenge.`];
  const link=challengeURL(r.game,r);
  return bodies.map((body,i)=>`${body}\n\n${i===0?'Play on STEVOX Data Ops Arcade:':'Try the same fictional challenge:'}\n${link}`);
}
export async function copyText(text){try{await navigator.clipboard.writeText(text);return true;}catch{try{const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();return ok;}catch{return false;}}}
export function openLinkedIn(url,text,status){const tab=window.open('about:blank','_blank');copyText(text).then(ok=>{status.textContent=ok?'Post copied. Paste it into LinkedIn before publishing.':'Copy the editable post manually before publishing.';if(tab){tab.opener=null;tab.location.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);}else{status.textContent+=' Use the LinkedIn link below.';}});}
function motif(x,id,accent){x.save();x.translate(62,437);x.strokeStyle=accent;x.fillStyle=accent;x.lineWidth=3;const box=(a,b,w,h)=>{x.strokeRect(a,b,w,h);};const line=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();};switch(id){case'access-denied':for(let i=0;i<3;i++)box(24+i*23,6+i*8,90,55);x.font='bold 35px monospace';x.fillText('✓',170,56);break;case'3-am-pager':x.font='bold 40px monospace';x.fillText('03:00',0,45);line(160,40,210,40);line(210,40,230,5);line(230,5,250,58);line(250,58,280,40);break;case'two-dashboards':for(let i=0;i<5;i++){let h=[45,15,28,21,57][i];box(i*56,60-h,39,h);}break;case'hallucination-hunt':box(0,3,120,55);line(120,30,170,30);line(170,30,200,9);line(170,30,200,52);box(200,0,60,18);box(200,42,60,18);break;case'dag-architect':for(let i=0;i<3;i++){line(0,i*23+4,330,i*23+4);box(i*72+8,i*23+6,65,16);}break;case'greenlight':x.beginPath();x.moveTo(40,0);x.lineTo(70,60);x.lineTo(40,48);x.lineTo(10,60);x.closePath();x.stroke();for(let i=0;i<4;i++)box(100+i*47,25,36,35);break;case'roadmap-roulette':for(let i=0;i<4;i++){box(i*70,0,60,65);box(i*70+7,10,46,20);}break;case'estate-scan':for(let rad of [12,25,38]){x.beginPath();x.arc(55,35,rad,0,Math.PI*2);x.stroke();}for(let i=0;i<8;i++)line(55,35,55+Math.sin(i*Math.PI/4)*38,35+Math.cos(i*Math.PI/4)*38);break;case'audit-day':for(let i=0;i<3;i++){box(i*60,0,53,65);line(i*60+8,18,i*60+45,18);line(i*60+8,31,i*60+45,31);}break;default:for(let i=0;i<5;i++){box(i*66,12,42,42);if(i<4)line(i*66+42,33,i*66+66,33);}}x.restore();}
export function drawCard(name,r,p){const m=ALL_GAMES.find(x=>x.id===r.game),c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d');const light=['access-denied','two-dashboards','estate-scan','audit-day'].includes(r.game),bg=m?.bg||'#071923',accent=m?.accent||'#53e8c4',ink=light?'#1c3039':'#effffa',muted=light?'#4b626b':'#b4d6d7';x.fillStyle=bg;x.fillRect(0,0,1200,630);x.fillStyle=accent;x.fillRect(0,0,1200,9);x.fillStyle=accent;x.font='bold 23px monospace';x.fillText('STEVOX / DATA OPS ARCADE',55,65);x.fillStyle=ink;x.font='bold 57px system-ui';x.fillText(name,55,145,1090);x.font='bold 90px system-ui';x.fillText(r.score.toLocaleString(),55,264);x.font='23px system-ui';x.fillStyle=muted;x.fillText(`${r.correct}/${r.total} objectives · ${r.stars}/3 stars · ${rank(p)}`,58,315,715);r.results.forEach((a,i)=>{x.fillStyle=a.correct?(a.probes<=a.par?accent:'#e3b969'):'#77838a';x.fillRect(58+i*55,359,42,42);x.fillStyle=light?'#fff':'#101923';x.font='bold 25px monospace';x.fillText(a.correct?'✓':'×',68+i*55,389);});const pt=(i,rad)=>[960+Math.sin(i*Math.PI/3)*rad,320-Math.cos(i*Math.PI/3)*rad];for(let radius of [40,80,120]){x.strokeStyle=muted;x.globalAlpha=.35;x.beginPath();SERVICES.forEach((_,i)=>{const [a,b]=pt(i,radius);i?x.lineTo(a,b):x.moveTo(a,b);});x.closePath();x.stroke();x.globalAlpha=1;}x.beginPath();p.radar.forEach((v,i)=>{const [a,b]=pt(i,v*1.2);i?x.lineTo(a,b):x.moveTo(a,b);});x.closePath();x.fillStyle=accent;x.globalAlpha=.25;x.fill();x.globalAlpha=1;x.strokeStyle=accent;x.stroke();x.font='18px system-ui';x.textAlign='center';x.fillStyle=ink;SERVICES.forEach((s,i)=>{const [a,b]=pt(i,151);x.fillText(s,a,b);});x.textAlign='left';motif(x,r.game,accent);x.fillStyle=ink;x.font='24px system-ui';x.fillText('Can you beat my score?',55,537);x.font='19px monospace';x.fillStyle=accent;x.fillText('stevox.ca/games/arcade/ · Fictional scenarios',55,583);return c;}
export function downloadCard(name,r,p){const a=document.createElement('a');a.download=`${r.game}-result.png`;a.href=drawCard(name,r,p).toDataURL('image/png');a.click();}
