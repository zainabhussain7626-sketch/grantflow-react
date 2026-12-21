import {label,money} from '../utils/format';
export const Pill=({s})=><span className={'pill '+s}>{label(s)}</span>;
export const Stat=({n,l})=><div className="card stat"><b>{n}</b><span>{l}</span></div>;
export const Skeleton=()=><div>{[1,2,3,4,5].map(i=><div key={i} className="skel"/>)}</div>;
export const Empty=({title,text})=><div className="empty"><h3>{title}</h3><p>{text}</p></div>;
export const Band=({img,title,sub})=><header className="band" style={{backgroundImage:`url(/assets/${img}.svg)`}}><div><h1>{title}</h1><p>{sub}</p></div></header>;
export function Bars({rows,fmt=money}){if(!rows.length)return <Empty title="Nothing to show yet" text="Data appears once proposals are awarded."/>;const m=Math.max(...rows.map(r=>r.v),1);
return rows.map(r=><div className="pt" key={r.k}><div className="row"><span>{r.k}</span><b>{fmt(r.v)}</b></div><div className="bar"><i style={{width:Math.min(100,100*r.v/m)+'%'}}/></div></div>)}
export const Err=({text})=><Empty title="That did not load" text={text||'Check that the backend is running, then refresh.'}/>;
