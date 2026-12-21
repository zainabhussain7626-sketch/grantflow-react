// Generic form that adds an item (ethics, expense, milestone, ...) to a proposal.
export default function ItemForm({kind,P,act,button,className,children}){
const go=e=>{e.preventDefault();const f=e.target,fd=new FormData(f),data=Object.fromEntries([...fd.entries()].filter(([,v])=>typeof v==='string'));
const files=[...f.querySelectorAll('input[type=file]')].flatMap(i=>[...i.files].map(x=>x.name));if(files.length)data.consent=files.join(', ');
act(P+'/items',{body:{kind,data}},'Saved').then(r=>{if(!r.error)f.reset()})};
return <form onSubmit={go} className={className}>{children}<button className="btn sm">{button}</button></form>}
