const path=require('path'),fs=require('fs');
const {express}=require('./core');require('./db/seed');
const app=express();app.use(express.json({limit:'2mb'}));
for(const r of['auth','calls','proposals','items','reports'])app.use(require('./routes/'+r));
// Serve the built React app when frontend/dist exists (production). In development Vite serves it.
const dist=path.join(__dirname,'..','..','frontend','dist');
if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(q,s)=>s.sendFile(path.join(dist,'index.html')))}
module.exports=app;
