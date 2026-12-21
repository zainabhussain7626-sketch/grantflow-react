import {createContext,useContext,useState} from 'react';
const Ctx=createContext();export const useConfirm=()=>useContext(Ctx);
// ask(message, fields) opens a dialog and resolves with the typed values, or null if cancelled.
export function ConfirmProvider({children}){const [s,set]=useState(null);
const ask=(msg,fields=[])=>new Promise(res=>set({msg,fields,res}));const done=v=>{s.res(v);set(null)};
return <Ctx.Provider value={ask}>{children}{s&&<div className="modal-back" onClick={()=>done(null)}>
<form className="modal card" role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()} onKeyDown={e=>e.key==='Escape'&&done(null)} onSubmit={e=>{e.preventDefault();done(Object.fromEntries(new FormData(e.target)))}}>
<h2>Please confirm</h2><p>{s.msg}</p>{s.fields.map(f=><label key={f.name}>{f.label}{f.type==='textarea'?<textarea name={f.name} required={f.required}/>:<input name={f.name} type={f.type||'text'} required={f.required}/>}</label>)}
<div className="row" style={{justifyContent:'flex-end',marginTop:16}}><button type="button" className="btn alt" onClick={()=>done(null)}>Cancel</button><button className="btn" autoFocus>Confirm</button></div></form></div>}</Ctx.Provider>}
