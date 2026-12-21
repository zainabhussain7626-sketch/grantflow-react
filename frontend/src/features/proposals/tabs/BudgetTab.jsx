import {useState} from 'react';import {money} from '../../../utils/format';
export const HEADS=['personnel','equipment','travel','consumables'];
export default function BudgetTab({v,user,P,act}){const {p,call}=v,edit=(user.role==='researcher'||user.role==='admin')&&['draft','revision'].includes(p.status);
const [b,setB]=useState(Object.fromEntries(HEADS.map(h=>[h,p.budget[h]||0])));const t=HEADS.reduce((a,h)=>a+(+b[h]||0),0);
const save=e=>{e.preventDefault();act(P,{method:'PUT',body:{budget:Object.fromEntries(HEADS.map(h=>[h,+b[h]||0]))}},'Budget saved')};
return <div className="card"><h3>Budget builder</h3>{edit?<form onSubmit={save}>{HEADS.map(h=><label key={h}>{h[0].toUpperCase()+h.slice(1)} ($)<input type="number" min="0" value={b[h]} onChange={e=>setB({...b,[h]:e.target.value})}/></label>)}
<p>Total <b>{money(t)}</b> of {money(call.ceiling)} ceiling {t>call.ceiling&&<b style={{color:'var(--brick)'}}>over the ceiling</b>}</p><button className="btn">Save budget</button></form>
:<table><tbody>{HEADS.map(h=><tr key={h}><td>{h}</td><td>{money(p.budget[h])}</td></tr>)}<tr><td><b>Total</b></td><td><b>{money(v.total)}</b></td></tr></tbody></table>}</div>}
