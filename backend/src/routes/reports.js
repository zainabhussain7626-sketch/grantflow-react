// Analytics and audit log
const {db,now,J,hash,check,sign,audit,ROLES,err,wrap,authm,need,express}=require('../core');
const {total,view,compliance,getP}=require('../services/proposalService');
const router=express.Router();
router.get('/api/analytics',authm,need('supervisor','finance','ethics'),wrap((q,s)=>{const P=db.prepare('SELECT p.*,u.department dep,c.area,c.title ctitle FROM proposals p LEFT JOIN users u ON u.id=p.owner_id LEFT JOIN calls c ON c.id=p.call_id').all(),I=db.prepare('SELECT * FROM items').all().map(i=>({...i,data:J(i.data)}));
const by=(arr,f)=>arr.reduce((m,x)=>{const k=f(x)||'Other';m[k]=m[k]||[];m[k].push(x);return m},{});const decided=x=>['awarded','closed','rejected'].includes(x.status),won=x=>['awarded','closed'].includes(x.status);
const aw=P.filter(won),spent=i=>I.filter(x=>x.kind==='expense'&&x.status==='approved'&&x.proposal_id===i).reduce((a,x)=>a+ +x.data.amount,0);
const rv=by(I.filter(i=>i.kind==='review'),i=>i.data.reviewer_id),nm={};db.prepare('SELECT id,name FROM users').all().forEach(u=>nm[u.id]=u.name);
const today=now().slice(0,10);
s.json({calls:db.prepare("SELECT COUNT(*) c FROM calls WHERE status='open'").get().c,submitted:P.filter(x=>x.status!=='draft').length,pendingReviews:I.filter(i=>i.kind==='review'&&i.status==='assigned').length,
awardedTotal:aw.reduce((a,x)=>a+x.awarded,0),
fundingByDept:Object.entries(by(aw,x=>x.dep)).map(([k,v])=>({k,v:v.reduce((a,x)=>a+x.awarded,0)})),fundingByArea:Object.entries(by(aw,x=>x.area)).map(([k,v])=>({k,v:v.reduce((a,x)=>a+x.awarded,0)})),
utilization:aw.map(x=>({id:x.id,title:x.title,awarded:x.awarded,spent:spent(x.id),remaining:x.awarded-spent(x.id)})),
success:Object.entries(by(P.filter(decided),x=>x.dep)).map(([k,v])=>({k,rate:Math.round(100*v.filter(won).length/v.length),n:v.length})),
successByCall:Object.entries(by(P.filter(decided),x=>x.ctitle)).map(([k,v])=>({k,rate:Math.round(100*v.filter(won).length/v.length),n:v.length})),
reviewers:Object.entries(rv).map(([k,v])=>({name:nm[k],assigned:v.length,done:v.filter(x=>x.status!=='assigned').length,days:+(v.filter(x=>x.status!=='assigned').reduce((a,x)=>a+(Date.now()-new Date(x.created))/864e5,0)/(v.filter(x=>x.status!=='assigned').length||1)).toFixed(1)})),
alerts:I.filter(i=>i.kind==='milestone'&&i.status!=='done'&&i.data.due<today).map(i=>({proposal:i.proposal_id,text:'Milestone overdue: '+i.data.title+' (due '+i.data.due+')'})),
outputs:Object.entries(by(I.filter(i=>i.kind==='output'),i=>i.data.type)).map(([k,v])=>({k,v:v.length})),
portfolio:aw.map(x=>({id:x.id,title:x.title,outputs:I.filter(i=>i.kind==='output'&&i.proposal_id===x.id).map(i=>i.data)}))})}));
router.get('/api/audit',authm,need('finance'),wrap((q,s)=>s.json(db.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 200').all())));
module.exports=router;
