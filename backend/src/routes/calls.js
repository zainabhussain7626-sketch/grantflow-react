// Funding calls
const {db,now,J,hash,check,sign,audit,ROLES,err,wrap,authm,need,express}=require('../core');
const router=express.Router();
router.get('/api/calls',authm,wrap((q,s)=>s.json(db.prepare('SELECT * FROM calls ORDER BY id DESC').all())));
router.post('/api/calls',authm,need(),wrap((q,s)=>{const b=q.body;if(!b.title||!(+b.ceiling>0)||!b.deadline)return err(s,400,'A funding call needs a title, a budget ceiling and a deadline.');
const id=db.prepare('INSERT INTO calls(title,area,description,eligibility,ceiling,deadline,docs,criteria,blind) VALUES(?,?,?,?,?,?,?,?,?)').run(b.title,b.area||'',b.description||'',b.eligibility||'',+b.ceiling,b.deadline,b.docs||'',b.criteria||'Novelty,Feasibility,Impact,Value for money',b.blind==='1'?1:0).lastInsertRowid;audit(q.user,'create','call #'+id,b.title);s.json({id})}));
module.exports=router;
