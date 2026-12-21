// Proposal view model, compliance scoring and access checks
const {db,now,J,err}=require('../core');
const total=b=>Object.values(b||{}).reduce((a,x)=>a+(+x||0),0);
function view(p,user){const call=db.prepare('SELECT * FROM calls WHERE id=?').get(p.call_id)||{};const o=db.prepare('SELECT name,department FROM users WHERE id=?').get(p.owner_id);
const items=db.prepare('SELECT * FROM items WHERE proposal_id=? ORDER BY id').all(p.id).map(i=>({...i,data:J(i.data)}));
p={...p,budget:J(p.budget)||{},docs:J(p.docs)||[],team:J(p.team)||[]};
const blind=user.role==='reviewer'&&call.blind;let visible=items;if(user.role==='reviewer')visible=items.filter(i=>i.kind==='review'&&i.data.reviewer_id===user.id);
const names={};db.prepare('SELECT id,name FROM users').all().forEach(u=>names[u.id]=u.name);visible.forEach(i=>{if(i.kind==='review')i.reviewer=names[i.data.reviewer_id]});
return{p,call,owner:blind?{name:'Hidden (blind review)',department:''}:o,items:visible,compliance:user.role==='reviewer'?null:compliance(p,call,items),total:total(p.budget)}}
function compliance(p,call,items){const ch=[],add=(t,ok,w)=>ch.push({t,ok,w});const aw=p.status==='awarded'||p.status==='closed';
add('Abstract, objectives, methodology and timeline complete',!!(p.abstract&&p.objectives&&p.methodology&&p.timeline&&p.outcomes),2);
add('Budget within the call ceiling ('+(call.ceiling||0)+')',total(p.budget)>0&&total(p.budget)<=call.ceiling,2);
add('Supporting documents uploaded',p.docs.length>0,1);
if(aw){const e=items.filter(i=>i.kind==='ethics'),ok=e.some(i=>['approved','conditional'].includes(i.status));add('Ethics approval granted',ok,3);
add('Ethics consent documents attached',e.some(i=>(i.data.consent||'').length>0),1);
const ex=items.filter(i=>i.kind==='expense'&&i.status==='approved'),sp={};ex.forEach(i=>sp[i.data.head]=(sp[i.data.head]||0)+ +i.data.amount);
add('No budget head overspent',Object.keys(sp).every(h=>sp[h]<=(+p.budget[h]||0)),2);
add('Funds released in installments',items.some(i=>i.kind==='release'&&i.status==='approved'),1);
add('Milestones defined',items.some(i=>i.kind==='milestone'),1);
add('No overdue milestones',!items.some(i=>i.kind==='milestone'&&i.status!=='done'&&i.data.due<now().slice(0,10)),2);
add('Progress report filed',items.some(i=>i.kind==='report'),1);
add('Publication acknowledgement confirmed',items.filter(i=>i.kind==='output').every(i=>i.data.ack==='yes')&&items.some(i=>i.kind==='output'),1)}
const W=ch.reduce((a,x)=>a+x.w,0),G=ch.filter(x=>x.ok).reduce((a,x)=>a+x.w,0);return{score:W?Math.round(100*G/W):0,checks:ch}}
function getP(q,s){const p=db.prepare('SELECT * FROM proposals WHERE id=?').get(q.params.id);if(!p){err(s,404,'Proposal not found.');return null}
const r=q.user.role;if(r==='researcher'&&p.owner_id!==q.user.id){err(s,403,'This is not your proposal.');return null}
if(r==='reviewer'&&!db.prepare("SELECT data FROM items WHERE kind='review' AND proposal_id=?").all(p.id).some(i=>J(i.data).reviewer_id===q.user.id)){err(s,403,'You are not assigned to this proposal.');return null}return p}
module.exports={total,view,compliance,getP};
