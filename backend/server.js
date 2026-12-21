const {PORT}=require('./src/core');
require('./src/app').listen(PORT,()=>console.log('GrantFlow API running on http://localhost:'+PORT));
