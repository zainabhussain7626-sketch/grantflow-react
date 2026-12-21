import {useEffect} from 'react';import {useDispatch,useSelector} from 'react-redux';import {removeToast} from '../features/ui/uiSlice';
function T({t}){const d=useDispatch();useEffect(()=>{const x=setTimeout(()=>d(removeToast(t.id)),4500);return()=>clearTimeout(x)},[t.id,d]);return <div className={'toast'+(t.bad?' bad':'')}>{t.text}</div>}
export default function Toasts(){const ts=useSelector(s=>s.ui.toasts);return <div id="toasts" aria-live="polite">{ts.map(t=><T key={t.id} t={t}/>)}</div>}
