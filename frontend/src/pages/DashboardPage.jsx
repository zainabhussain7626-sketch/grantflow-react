import {useEffect} from 'react';import {useDispatch,useSelector} from 'react-redux';import {Link} from 'react-router-dom';
import {fetchProposals} from '../features/proposals/proposalsSlice';import {fetchAnalytics} from '../features/analytics/analyticsSlice';import {Band,Stat,Skeleton} from '../components/ui';import ProposalTable from '../features/proposals/ProposalTable';import {money} from '../utils/format';
export default function DashboardPage(){const d=useDispatch(),u=useSelector(s=>s.auth.user),{list,listStatus}=useSelector(s=>s.proposals),{data:a}=useSelector(s=>s.analytics);
const canA=['admin','supervisor','finance','ethics'].includes(u.role);useEffect(()=>{d(fetchProposals());if(canA)d(fetchAnalytics())},[d,canA]);
const n=s=>list.filter(p=>p.status===s).length;
return <><Band img="hero" title={'Good to see you, '+u.name.split(' ')[0]} sub="Where your grants stand today"/><div className="pad page">
{canA&&a?<><div className="grid"><Stat n={a.calls} l="Active calls"/><Stat n={a.submitted} l="Submitted proposals"/><Stat n={a.pendingReviews} l="Pending reviews"/><Stat n={money(a.awardedTotal)} l="Funding awarded"/></div>
{a.alerts.length>0&&<div className="card"><h2>Needs attention</h2>{a.alerts.map((x,i)=><div className="ck no" key={i}>{x.text} <Link to={'/proposals/'+x.proposal}>Open</Link></div>)}</div>}</>
:<div className="grid"><Stat n={list.length} l="Proposals"/><Stat n={n('in_review')+n('pending_approval')} l="In review"/><Stat n={n('awarded')} l="Awarded"/><Stat n={n('revision')} l="Need revision"/></div>}
<div className="card"><div className="row"><h2>Recent proposals</h2><Link to="/proposals">See all</Link></div>{listStatus==='loading'?<Skeleton/>:<ProposalTable rows={list.slice(0,5)}/>}</div></div></>}
