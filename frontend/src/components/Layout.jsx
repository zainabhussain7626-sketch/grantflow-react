import {NavLink,Outlet} from 'react-router-dom';import {useDispatch,useSelector} from 'react-redux';import {logout} from '../features/auth/authSlice';
const NAV=[['/','Overview'],['/calls','Funding calls'],['/proposals','Proposals'],['/analytics','Analytics',['admin','supervisor','finance','ethics']],['/audit','Audit log',['admin','finance']]];
export default function Layout(){const d=useDispatch(),u=useSelector(s=>s.auth.user);
return <div className="shell"><nav className="side" aria-label="Main"><div className="brand">GrantFlow</div>
{NAV.filter(n=>!n[2]||n[2].includes(u.role)).map(n=><NavLink key={n[0]} to={n[0]} end={n[0]==='/'}>{n[1]}</NavLink>)}
<div className="who">{u.name}<br/>{u.role}<br/><button className="btn alt sm" onClick={()=>d(logout())}>Sign out</button></div></nav><main id="main"><Outlet/></main></div>}
