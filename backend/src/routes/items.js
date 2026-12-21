// Ethics, finance, milestones, reports, outputs, closure
const {db,now,J,hash,check,sign,audit,ROLES,err,wrap,authm,need,express}=require('../core');
const {total,view,compliance,getP}=require('../services/proposalService');
const router=express.Router();
const KINDS={ethics:['researcher'],expense:['researcher'],transfer:['researcher'],extension:['researcher'],milestone:['researcher'],report:['researcher'],output:['researcher'],release:['finance']};
router.post('/api/proposals/:id/items',authm,wrap((q,s)=>{const p=getP(q,s);if(!p)return;const{kind,data}=q.body;if(!KINDS[kind]||!KINDS[kind].concat('admin').includes(q.user.role))return err(s,403,'Your role cannot add this.');
if(!['awarded'].includes(p.status))return err(s,409,'This is only available after the proposal is awarded.');const d=data||{};
if(['expense','release','transfer'].includes(kind)&&!(+d.amount>0))return err(s,400,'Enter an amount above zero.');if(kind==='expense'&&!(+J(p.budget)[d.head]>=0))return err(s,400,'Choose a budget head.');
if(kind==='milestone'&&(!d.title||!d.due))return err(s,400,'Give the milestone a title and a due date.');if(kind==='ethics'&&!d.risk)return err(s,400,'Choose a risk category.');
const id=db.prepare('INSERT INTO items(kind,proposal_id,user_id,data,status,created) VALUES(?,?,?,?,?,?)').run(kind,p.id,q.user.id,JSON.stringify(d),kind==='milestone'?'open':kind==='report'||kind==='output'?'filed':'pending',now()).lastInsertRowid;audit(q.user,'add '+kind,'proposal #'+p.id,JSON.stringify(d).slice(0,120));s.json({id})}));
const DEC={ethics:['ethics'],expense:['finance'],transfer:['finance'],release:['finance'],extension:['supervisor','finance']};
router.patch('/api/items/:id',authm,wrap((q,s)=>{const it=db.prepare('SELECT * FROM items WHERE id=?').get(q.params.id);if(!it)return err(s,404,'Not found.');const p=db.prepare('SELECT * FROM proposals WHERE id=?').get(it.proposal_id),d=J(it.data),st=q.body.status;
if(it.kind==='milestone'){if(q.user.id!==p.owner_id&&q.user.role!=='admin')return err(s,403,'Not yours.');db.prepare('UPDATE items SET status=? WHERE id=?').run('done',it.id);audit(q.user,'milestone done','proposal #'+p.id,d.title);return s.json({ok:1})}
if(!DEC[it.kind]||!DEC[it.kind].concat('admin').includes(q.user.role))return err(s,403,'Your role cannot decide this.');
const ok=it.kind==='ethics'?['approved','conditional','revision','rejected']:['approved','rejected'];if(!ok.includes(st))return err(s,400,'Invalid decision.');
if(st==='approved'&&it.kind==='expense'){const its=db.prepare("SELECT * FROM items WHERE proposal_id=? AND status='approved'").all(p.id).map(i=>({...i,data:J(i.data)}));const b=J(p.budget);
const spentH=its.filter(i=>i.kind==='expense'&&i.data.head===d.head).reduce((a,i)=>a+ +i.data.amount,0),spent=its.filter(i=>i.kind==='expense').reduce((a,i)=>a+ +i.data.amount,0),rel=its.filter(i=>i.kind==='release').reduce((a,i)=>a+ +i.data.amount,0);
if(spentH+ +d.amount>(+b[d.head]||0))return err(s,422,'This would exceed the approved '+d.head+' budget.');if(spent+ +d.amount>rel)return err(s,422,'Not enough released funds. Release an installment first.')}
if(st==='approved'&&it.kind==='release'){const rel=db.prepare("SELECT data FROM items WHERE kind='release' AND status='approved' AND proposal_id=?").all(p.id).reduce((a,i)=>a+ +J(i.data).amount,0);if(rel+ +d.amount>p.awarded)return err(s,422,'Releases cannot exceed the awarded amount.')}
if(st==='approved'&&it.kind==='transfer'){const b=J(p.budget);if(!(b[d.from]>=+d.amount))return err(s,422,'Source head has too little budget.');b[d.from]-=+d.amount;b[d.to]=(+b[d.to]||0)+ +d.amount;db.prepare('UPDATE proposals SET budget=? WHERE id=?').run(JSON.stringify(b),p.id)}
d.note=q.body.note||'';db.prepare('UPDATE items SET status=?,data=? WHERE id=?').run(st,JSON.stringify(d),it.id);audit(q.user,it.kind+' '+st,'proposal #'+p.id,JSON.stringify(d).slice(0,120));s.json({ok:1})}));
router.post('/api/proposals/:id/close',authm,wrap((q,s)=>{const p=getP(q,s);if(!p)return;if(p.status!=='awarded')return err(s,409,'Only awarded grants can be closed.');if(!(q.body.report||'').trim())return err(s,400,'Write a final report to close the grant.');
const its=db.prepare("SELECT data FROM items WHERE proposal_id=? AND status='approved' AND kind='expense'").all(p.id),sp=its.reduce((a,i)=>a+ +J(i.data).amount,0);
db.prepare("INSERT INTO items(kind,proposal_id,user_id,data,status,created) VALUES('closure',?,?,?,'closed',?)").run(p.id,q.user.id,JSON.stringify({report:q.body.report,spent:sp,unused:p.awarded-sp}),now());db.prepare("UPDATE proposals SET status='closed' WHERE id=?").run(p.id);audit(q.user,'close','proposal #'+p.id,'unused '+(p.awarded-sp));s.json({unused:p.awarded-sp})}));
module.exports=router;
