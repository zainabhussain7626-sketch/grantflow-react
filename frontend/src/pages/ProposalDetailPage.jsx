import {useEffect,useState} from 'react';import {useParams} from 'react-router-dom';import {useDispatch,useSelector} from 'react-redux';
import {fetchProposal,runAction,clearDetail} from '../features/proposals/proposalsSlice';import {Band,Skeleton,Err} from '../components/ui';import {useConfirm} from '../components/ConfirmProvider';
import OverviewTab from '../features/proposals/tabs/OverviewTab';import BudgetTab from '../features/proposals/tabs/BudgetTab';import ReviewTab from '../features/proposals/tabs/ReviewTab';import EthicsTab from '../features/proposals/tabs/EthicsTab';import FinanceTab from '../features/proposals/tabs/FinanceTab';import DeliveryTab from '../features/proposals/tabs/DeliveryTab';import ComplianceTab from '../features/proposals/tabs/ComplianceTab';
const VIEW={overview:OverviewTab,budget:BudgetTab,review:ReviewTab,ethics:EthicsTab,finance:FinanceTab,delivery:DeliveryTab,compliance:ComplianceTab};
export default function ProposalDetailPage(){const {id}=useParams(),d=useDispatch(),ask=useConfirm(),user=useSelector(s=>s.auth.user),{detail:v,detailStatus:st}=useSelector(s=>s.proposals),[tab,setTab]=useState('overview');
useEffect(()=>{d(clearDetail());setTab('overview');d(fetchProposal(id));return()=>{d(clearDetail())}},[id,d]);
if(st==='error')return <><Band img="proposals" title="Proposal" sub=""/><div className="pad"><Err/></div></>;
if(!v)return <><Band img="proposals" title="Proposal" sub="Loading"/><div className="pad"><Skeleton/></div></>;
const P='/proposals/'+id,aw=['awarded','closed'].includes(v.p.status);
const act=(path,{method='POST',body}={},msg='Saved')=>d(runAction({id,path,method,body,msg}));
const tabs=[['overview','Overview'],['budget','Budget'],['review','Review'],...(aw?[['ethics','Ethics'],['finance','Finance'],['delivery','Delivery']]:[]),...(v.compliance?[['compliance','Compliance']]:[])];
const Tab=VIEW[tabs.some(t=>t[0]===tab)?tab:'overview'];
return <><Band img="proposals" title={v.p.title} sub={v.call.title}/><div className="pad page"><div className="tabs" role="tablist" style={{flexWrap:'wrap'}}>{tabs.map(t=><button key={t[0]} role="tab" className={tab===t[0]?'on':''} onClick={()=>setTab(t[0])}>{t[1]}</button>)}</div><Tab v={v} user={user} P={P} act={act} ask={ask}/></div></>}
