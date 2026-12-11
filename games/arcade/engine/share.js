import {ALL_GAMES} from './catalog.js';
import {rank,SERVICES} from './profile.js';
export function challengeURL(slug,result){return `https://stevox.ca/games/arcade/${slug}/?seed=${result.seed}${result.mode==='daily'?'&daily=1':''}`;}
export const grid=r=>r.results.map(x=>x.correct?(x.probes<=x.par?'🟦':'🟨'):'⬜').join('');
// Professional LinkedIn posts. Both formats explicitly link to the challenge and the relevant service.
export const SHARE_COPY_VERSION='20261210.4';
const SERVICE_URL='https://stevox.ca/services/';
const POST_COPY={
  "pipeline-autopsy": {
    "hook": "The executive dashboard is wrong. Every pipeline status is green. You have limited evidence and leadership wants an explanation. Where would you investigate first?",
    "scenario": "Pipeline Autopsy puts you inside a simulated data estate. Inspect the lineage, compare incoming and outgoing records and decide where the defect actually originated. A downstream anomaly may be a symptom rather than the cause.",
    "challenge": "Would you spend your probes on the dashboard, the transformation logic or the upstream source? Can you reach a defensible diagnosis with fewer probes?",
    "lesson": "A successful pipeline run tells us that the process executed. It does not establish that the output is correct. Fixing a report at the point where the discrepancy appears can leave every other dependent report exposed.",
    "takeaway": "The useful distinction is between detecting an anomaly and demonstrating its origin. Trace the first divergence against the expected data contract before changing downstream logic.",
    "mistake": "The challenge highlighted the risk of stopping at a symptom or identifying the right stage without proving the fault.",
    "question": "If your executive team challenged a critical KPI tomorrow, how far back could you trace it?",
    "service": "STEVOX’s data platform assessment service examines lineage, data quality, reliability and operational risks before recommending a modernization roadmap."
  },
  "estate-scan": {
    "hook": "Everyone agrees the data estate needs modernization. Finance wants reliable reporting, engineering wants new infrastructure, and leadership wants AI. Which investment should actually come first?",
    "scenario": "Estate Scan gives you limited investigation opportunities across 8 data domains. Stakeholders can be mistaken, and an attractive initiative may depend on capabilities that are not yet in place. Build a risk ranking and a defensible sequence of work.",
    "challenge": "Can you separate urgent requests from foundational risks and produce a better roadmap with the same evidence?",
    "lesson": "A modernization plan can be technically ambitious and still be poorly sequenced. Stakeholder urgency, visible symptoms and the maturity of a platform are not interchangeable measures of risk.",
    "takeaway": "An assessment should establish evidence, dependencies and business impact before recommending platforms or projects. A smaller foundational improvement can unlock more than a highly visible initiative.",
    "mistake": "The exercise highlighted how unverified stakeholder claims and overlooked dependencies can distort priorities.",
    "question": "What evidence would you require before committing your next modernization investment?",
    "service": "STEVOX’s data platform assessment service evaluates architecture, pipelines, models, quality, governance, security, analytics and operations to establish prioritized next steps."
  },
  "3-am-pager": {
    "hook": "It is 03:00. The overnight data load has failed, and the executive report is due at 09:00. Would you rerun everything, isolate the defect or roll back the latest change?",
    "scenario": "3 AM Pager is a simulated incident where each recovery action consumes time. Logs can be misleading, dependencies matter and a completed job is not necessarily a trustworthy job. The objective is to recover and verify the report before the deadline.",
    "challenge": "Can you resolve the same incident faster without sacrificing the correctness of the published data?",
    "lesson": "An incident is not resolved when the alerts stop. It is resolved when the business can safely use the recovered output. Repeatedly restarting a persistent failure may consume the very time needed to investigate it.",
    "takeaway": "Useful observability, targeted recovery, safe reruns and verification at the publication boundary make reliability an engineering practice rather than a response to emergencies.",
    "mistake": "The exercise highlighted how recovery actions can consume the reporting window or leave output insufficiently verified.",
    "question": "Would your team know which recovery action to take if its overnight reporting process failed?",
    "service": "STEVOX’s data engineering modernization service addresses orchestration, testing, observability and reliable data delivery."
  },
  "dag-architect": {
    "hook": "A critical report is due, compute capacity is limited, and several jobs depend on each other. Is buying more capacity the best way to meet the deadline?",
    "scenario": "DAG Architect lets you construct and test a workflow schedule with real dependencies, processing windows and quality gates in a simulated environment. Parallel execution can help, but running the wrong job early or omitting a retry can invalidate the result.",
    "challenge": "Can you beat the same deadline with a more efficient, valid schedule rather than simply adding capacity?",
    "lesson": "A slow workflow is not necessarily a capacity problem. When the critical path is constrained by dependencies or source availability, adding compute can leave the completion time unchanged.",
    "takeaway": "Map dependencies, identify the critical path and reserve capacity for recovery before optimizing individual jobs. A quality gate must protect publication, not merely appear somewhere on the schedule.",
    "mistake": "The simulation highlighted the tradeoffs between dependency order, capacity, availability and retry protection.",
    "question": "Which constraint actually determines when your most important data product becomes available?",
    "service": "STEVOX’s data engineering modernization service focuses on transformation, orchestration, testing, deployment and dependable pipelines."
  },
  "two-dashboards": {
    "hook": "Finance reports one revenue figure. Operations reports another. Both dashboards are credible, both teams defend their logic, and the board expects a single answer. Which number would you trust?",
    "scenario": "Two Dashboards challenges you to reconcile conflicting reports from their underlying records and metric definitions. Refunds, duplicates, reporting cutoffs and other differences can reinforce or cancel one another. Matching totals alone may conceal an error.",
    "challenge": "Can you explain the entire discrepancy and choose a control that prevents it from returning?",
    "lesson": "Agreement between 2 dashboards is not proof of accuracy. Different metric definitions can produce the same total through offsetting errors, and different totals can reflect legitimate differences in business meaning.",
    "takeaway": "Reliable reporting requires explicit definitions, reconciliation to source records and accountability for changes. The goal is not to force numbers to match, but to make them explainable.",
    "mistake": "The exercise highlighted the difference between proposing a plausible explanation and proving a discrepancy from evidence.",
    "question": "Could your organization defend the definition and source of its most important executive metrics?",
    "service": "STEVOX’s analytics modernization service helps organizations build trusted analytical models, reporting and decision support."
  },
  "access-denied": {
    "hook": "A legitimate business request includes sensitive customer information. Granting it could expose more data than necessary. Denying it could prevent useful work. What is the defensible decision?",
    "scenario": "Access Denied asks you to evaluate simulated access requests against a changing fictional policy. Consider the requester, purpose, fields, duration and restrictions before approving, denying, masking or escalating.",
    "challenge": "Can you preserve legitimate access while avoiding unnecessary disclosure under the same rules?",
    "lesson": "Effective data governance is not simply about granting or blocking access. A useful control considers the purpose of the request, the information actually needed and the authority to disclose it.",
    "takeaway": "Least privilege and purpose limitation become practical when teams can restrict the relevant fields, duration and use rather than treating every request as an all or nothing decision.",
    "mistake": "The exercise highlighted how both excessive access and unnecessarily restrictive decisions can undermine the business.",
    "question": "Could your organization explain why each person with access to sensitive data needs that access?",
    "service": "STEVOX’s data governance and quality service addresses access controls, privacy, security, accountability and auditability."
  },
  "audit-day": {
    "hook": "An auditor asks for evidence that a sensitive dataset was accessed appropriately. You have a policy, a data catalogue and a folder full of records. Which documents actually prove your claim?",
    "scenario": "Audit Day puts you in a simulated evidence room with incomplete, conflicting and outdated documentation. Find records that support specific audit questions, or identify a genuine gap instead of attaching an impressive but irrelevant document.",
    "challenge": "Can you support more conclusions with valid evidence while resisting the temptation to bluff?",
    "lesson": "A written policy describes what should happen. It does not prove what happened. A document that looks relevant may fail to establish who accessed a dataset, when an event occurred or how a report was produced.",
    "takeaway": "Auditability is built into ownership, lineage, access records and operational practices before an audit begins. An explicit evidence gap is more useful than an unsupported assurance.",
    "mistake": "The exercise highlighted the danger of treating plausible documentation as sufficient evidence.",
    "question": "If asked to demonstrate the history of a critical data asset, what could your organization actually prove?",
    "service": "STEVOX’s data governance and quality service focuses on lineage, documentation, accountability and auditability."
  },
  "hallucination-hunt": {
    "hook": "Would you authorize a business decision based on an AI response that cites a source for every claim? What if the source itself is outdated, duplicated, inconsistent or not authorized for that purpose?",
    "scenario": "Hallucination Hunt presents simulated business answers and the records behind them. Trace each claim, distinguish genuine defects from valid statements and select a corrective control. The challenge is not to spot suspicious wording. It is to establish whether the evidence supports the answer.",
    "challenge": "Can you find more underlying defects without incorrectly rejecting valid claims? The same investigation is available for comparison.",
    "lesson": "An AI answer can be fluent, factually plausible and extensively cited while still being unfit for a business decision. A correct looking answer can be grounded in the wrong customer record, a superseded policy or information that should not have been retrieved.",
    "takeaway": "Reliable AI adoption requires evaluating the provenance, currency, definitions and authorization of the underlying information alongside model performance. A citation is a starting point for verification, not its conclusion.",
    "mistake": "The investigation highlighted how easily an underlying data defect or an inappropriate corrective action can escape review, even when the response looks convincing.",
    "question": "Before approving an AI initiative, who verifies that the information behind its answers is trustworthy and authorized?",
    "service": "STEVOX’s AI data readiness service helps organizations prepare data, governance, privacy, security and traceability practices for responsible AI adoption."
  },
  "greenlight": {
    "hook": "Leadership has 5 promising AI initiatives, a finite remediation budget and incomplete data capabilities. The demos look impressive. Which initiatives are genuinely ready for deployment?",
    "scenario": "Greenlight lets you evaluate simulated AI proposals, decide which to approve or defer and allocate improvements that may benefit several initiatives at once. The launch simulation reveals whether the necessary data conditions were actually met.",
    "challenge": "Can you unlock more portfolio value under the same constraints without approving a pilot whose prerequisites are missing?",
    "lesson": "An impressive AI demonstration is not a deployment decision. A use case can be valuable while remaining unready because its underlying data lacks quality, traceability, authorization or other necessary controls.",
    "takeaway": "Assess readiness at the use case level, then consider shared improvements across the portfolio. Fixing a common dependency may unlock more value than funding isolated model experiments.",
    "mistake": "The simulation highlighted how premature approvals or poorly allocated remediation effort can reduce portfolio value.",
    "question": "Which of your proposed AI initiatives would survive a review of their data and governance dependencies?",
    "service": "STEVOX’s AI data readiness service helps organizations assess and prepare the data, privacy, security and governance foundations for responsible AI."
  },
  "roadmap-roulette": {
    "hook": "Your data modernization plan has been approved. Then a budget cut, vendor sunset or organizational change disrupts it. Which investments would you protect, defer or redesign?",
    "scenario": "Roadmap Roulette lets you allocate projects across a simulated 4-quarter modernization plan. Dependencies, available teams and delivery capacity determine what can actually be completed. An unexpected event forces you to reconsider earlier commitments.",
    "challenge": "Can you deliver more value and reduce more risk than my result after the same disruption?",
    "lesson": "A modernization roadmap is not merely a list of desirable projects. It is a sequence of decisions that must remain defensible when constraints, dependencies and business priorities change.",
    "takeaway": "Architecture decisions should preserve flexibility, establish critical foundations and connect each investment to measurable outcomes. Replanning around changed constraints matters more than defending an obsolete plan.",
    "mistake": "The exercise highlighted how early sequencing and capacity decisions can limit the options available when circumstances change.",
    "question": "If your modernization budget or platform assumptions changed tomorrow, which parts of your roadmap would still make sense?",
    "service": "STEVOX’s architecture and advisory service supports data strategy, platform selection, modernization priorities, delivery planning and risk reduction."
  }
};
function postTotals(r,pattern){
 const rows=r.results.map(x=>typeof x.summary==='string'?x.summary.match(pattern):null);
 return rows.length&&rows.every(Boolean)?rows.reduce((s,x)=>x.slice(1).map((v,i)=>(s[i]||0)+Number(v)),[]):null;
}
function performance(r){
 let outcome=`${r.correct} of ${r.total} rounds met the full objective`;
 if(r.game==='hallucination-hunt'){
  const a=postTotals(r,/(\d+)\/(\d+) defects repaired · (\d+) false flags\./);
  if(a) outcome+=`; ${a[0]} of ${a[1]} planted defects repaired and ${a[2]} false flags`;
 }else if(r.game==='access-denied'){
  const a=postTotals(r,/(\d+)\/(\d+) access decisions followed policy\./);
  if(a) outcome+=`; ${a[0]} of ${a[1]} decisions followed the fictional policy`;
 }
 return outcome;
}
export function templates(name,r,p){
 const d=POST_COPY[r.game];if(!d)throw new Error('Unknown Arcade game: '+r.game);
 const mode=r.mode==='daily'?'daily challenge':'challenge';
 const result=performance(r),points=r.score.toLocaleString('en-CA');
 const clean=r.correct===r.total&&r.results.every(x=>!x.mistakes);
 const reflection=clean?'Completing every objective reinforced the importance of this practice.':d.mistake;
 const links=`\n\nPlay the same fictional ${mode}:\n${challengeURL(r.game,r)}\n\n${d.service}\nExplore the service: ${SERVICE_URL}`;
 const score=`${d.hook}\n\n${d.scenario}\n\nMy result in ${name} on STEVOX Data Ops Arcade: ${points} points; ${result}.\n\n${d.challenge}${links}`;
 const lesson=`${d.lesson}\n\nI explored this problem in ${name}, a fictional simulation on STEVOX Data Ops Arcade. My run: ${result}. ${reflection}\n\n${d.takeaway}\n\n${d.question}${links}`;
 return [score,lesson];
}
export async function copyText(text){try{await navigator.clipboard.writeText(text);return true;}catch{try{const el=document.createElement('textarea');el.value=text;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();return ok;}catch{return false;}}}
export function openLinkedIn(url,text,status){const tab=window.open('about:blank','_blank');copyText(text).then(ok=>{status.textContent=ok?'Post copied. Paste it into LinkedIn before publishing.':'Copy the editable post manually before publishing.';if(tab){tab.opener=null;tab.location.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);}else{status.textContent+=' Use the LinkedIn link below.';}});}
function motif(x,id,accent){x.save();x.translate(62,437);x.strokeStyle=accent;x.fillStyle=accent;x.lineWidth=3;const box=(a,b,w,h)=>{x.strokeRect(a,b,w,h);};const line=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();};switch(id){case'access-denied':for(let i=0;i<3;i++)box(24+i*23,6+i*8,90,55);x.font='bold 35px monospace';x.fillText('✓',170,56);break;case'3-am-pager':x.font='bold 40px monospace';x.fillText('03:00',0,45);line(160,40,210,40);line(210,40,230,5);line(230,5,250,58);line(250,58,280,40);break;case'two-dashboards':for(let i=0;i<5;i++){let h=[45,15,28,21,57][i];box(i*56,60-h,39,h);}break;case'hallucination-hunt':box(0,3,120,55);line(120,30,170,30);line(170,30,200,9);line(170,30,200,52);box(200,0,60,18);box(200,42,60,18);break;case'dag-architect':for(let i=0;i<3;i++){line(0,i*23+4,330,i*23+4);box(i*72+8,i*23+6,65,16);}break;case'greenlight':x.beginPath();x.moveTo(40,0);x.lineTo(70,60);x.lineTo(40,48);x.lineTo(10,60);x.closePath();x.stroke();for(let i=0;i<4;i++)box(100+i*47,25,36,35);break;case'roadmap-roulette':for(let i=0;i<4;i++){box(i*70,0,60,65);box(i*70+7,10,46,20);}break;case'estate-scan':for(let rad of [12,25,38]){x.beginPath();x.arc(55,35,rad,0,Math.PI*2);x.stroke();}for(let i=0;i<8;i++)line(55,35,55+Math.sin(i*Math.PI/4)*38,35+Math.cos(i*Math.PI/4)*38);break;case'audit-day':for(let i=0;i<3;i++){box(i*60,0,53,65);line(i*60+8,18,i*60+45,18);line(i*60+8,31,i*60+45,31);}break;default:for(let i=0;i<5;i++){box(i*66,12,42,42);if(i<4)line(i*66+42,33,i*66+66,33);}}x.restore();}
export function drawCard(name,r,p){const m=ALL_GAMES.find(x=>x.id===r.game),c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d');const light=['access-denied','two-dashboards','estate-scan','audit-day'].includes(r.game),bg=m?.bg||'#071923',accent=m?.accent||'#53e8c4',ink=light?'#1c3039':'#effffa',muted=light?'#4b626b':'#b4d6d7';x.fillStyle=bg;x.fillRect(0,0,1200,630);x.fillStyle=accent;x.fillRect(0,0,1200,9);x.fillStyle=accent;x.font='bold 23px monospace';x.fillText('STEVOX / DATA OPS ARCADE',55,65);x.fillStyle=ink;x.font='bold 57px system-ui';x.fillText(name,55,145,1090);x.font='bold 90px system-ui';x.fillText(r.score.toLocaleString(),55,264);x.font='23px system-ui';x.fillStyle=muted;x.fillText(`${r.correct}/${r.total} objectives · ${r.stars}/3 stars · ${rank(p)}`,58,315,715);r.results.forEach((a,i)=>{x.fillStyle=a.correct?(a.probes<=a.par?accent:'#e3b969'):'#77838a';x.fillRect(58+i*55,359,42,42);x.fillStyle=light?'#fff':'#101923';x.font='bold 25px monospace';x.fillText(a.correct?'✓':'×',68+i*55,389);});const pt=(i,rad)=>[960+Math.sin(i*Math.PI/3)*rad,320-Math.cos(i*Math.PI/3)*rad];for(let radius of [40,80,120]){x.strokeStyle=muted;x.globalAlpha=.35;x.beginPath();SERVICES.forEach((_,i)=>{const [a,b]=pt(i,radius);i?x.lineTo(a,b):x.moveTo(a,b);});x.closePath();x.stroke();x.globalAlpha=1;}x.beginPath();p.radar.forEach((v,i)=>{const [a,b]=pt(i,v*1.2);i?x.lineTo(a,b):x.moveTo(a,b);});x.closePath();x.fillStyle=accent;x.globalAlpha=.25;x.fill();x.globalAlpha=1;x.strokeStyle=accent;x.stroke();x.font='18px system-ui';x.textAlign='center';x.fillStyle=ink;SERVICES.forEach((s,i)=>{const [a,b]=pt(i,151);x.fillText(s,a,b);});x.textAlign='left';motif(x,r.game,accent);x.fillStyle=ink;x.font='24px system-ui';x.fillText('Can you beat my score?',55,537);x.font='19px monospace';x.fillStyle=accent;x.fillText('stevox.ca/games/arcade/ · Fictional scenarios',55,583);return c;}
export function downloadCard(name,r,p){const a=document.createElement('a');a.download=`${r.game}-result.png`;a.href=drawCard(name,r,p).toDataURL('image/png');a.click();}
