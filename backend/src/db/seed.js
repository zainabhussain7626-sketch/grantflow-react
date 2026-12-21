// Demo users, calls and one sample proposal (runs only on an empty database)
const {db,hash,audit,now}=require('../core');
function seed(){if(db.prepare('SELECT COUNT(*) c FROM users').get().c)return;
const U=(n,e,r,d,x)=>db.prepare('INSERT INTO users(name,email,pass,role,department,expertise,history) VALUES(?,?,?,?,?,?,?)').run(n,e,hash('Passw0rd!'),r,d,x,'[]').lastInsertRowid;
const a=U('Amina Rahman','admin@grantflow.test','admin','Research Office',''),r=U('Dr. Omar Siddiqui','researcher@grantflow.test','researcher','Computer Science','machine learning, remote sensing, climate'),
s=U('Prof. Hana Qureshi','supervisor@grantflow.test','supervisor','Computer Science','data systems'),v=U('Dr. Lena Park','reviewer@grantflow.test','reviewer','Environmental Science','climate, remote sensing, hydrology');
U('Dr. Marcus Webb','ethics@grantflow.test','ethics','Ethics Board',''),U('Sara Iqbal','finance@grantflow.test','finance','Finance Office','');
const c=db.prepare('INSERT INTO calls(title,area,description,eligibility,ceiling,deadline,docs,criteria,blind) VALUES(?,?,?,?,?,?,?,?,?)');
const c1=c.run('Climate Resilience Seed Fund','Environment','Two-year projects that measure and reduce climate risk for communities.','Full-time faculty with a PhD',60000,'2027-03-31','CV, Quotation, Support letter','Novelty,Feasibility,Impact,Value for money',1).lastInsertRowid;
c.run('Digital Health Innovation Grant','Health','Prototype tools that improve primary care access.','Faculty or senior postdocs',45000,'2027-02-15','CV, Ethics statement','Novelty,Feasibility,Impact,Value for money',0);
db.prepare('INSERT INTO proposals(call_id,owner_id,title,abstract,objectives,methodology,timeline,outcomes,budget,docs,team,status,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)').run(c1,r,'Flood Mapping from Satellite Imagery with Small Models','We will build lightweight models that map flood extent from open satellite imagery so district offices can act within hours.','Build a labelled flood dataset; train compact segmentation models; deploy a district dashboard.','Transfer learning on remote sensing radar scenes for climate risk, validated against field surveys in two districts.','Months 1-6 data; 7-14 models; 15-24 deployment and training.','Open dataset, software package, two papers.',JSON.stringify({personnel:28000,equipment:12000,travel:6000,consumables:3000}),JSON.stringify(['CV.pdf','GPU-quotation.pdf']),JSON.stringify([{name:'Dr. Lena Park',role:'co-investigator'}]),'draft',now());
audit(null,'seed','system','Demo data created')}
seed();
