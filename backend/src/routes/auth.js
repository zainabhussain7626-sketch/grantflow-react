// Register, login, current user, user list
const {db,now,J,hash,check,sign,audit,ROLES,err,wrap,authm,need,express}=require('../core');
const router=express.Router();
router.post('/api/auth/register',wrap((q,s)=>{const{name,email,password,role,department,expertise}=q.body;if(!name||!email||!password||password.length<8)return err(s,400,'Enter a name, email and a password of 8+ characters.');if(!ROLES.includes(role)||role==='admin')return err(s,400,'Choose a valid role.');
if(db.prepare('SELECT 1 FROM users WHERE email=?').get(email))return err(s,409,'That email is already registered.');
const id=db.prepare('INSERT INTO users(name,email,pass,role,department,expertise,history) VALUES(?,?,?,?,?,?,?)').run(name,email.toLowerCase(),hash(password),role,department||'',expertise||'','[]').lastInsertRowid;audit({id,name,role},'register','user',email);s.json({token:sign(id)})}));
router.post('/api/auth/login',wrap((q,s)=>{const u=db.prepare('SELECT * FROM users WHERE email=?').get((q.body.email||'').toLowerCase());if(!u||!check(q.body.password||'',u.pass))return err(s,401,'Email or password is incorrect.');s.json({token:sign(u.id)})}));
router.get('/api/me',authm,(q,s)=>s.json(q.user));
router.get('/api/users',authm,wrap((q,s)=>s.json(db.prepare('SELECT id,name,role,department,expertise FROM users').all())));
module.exports=router;
