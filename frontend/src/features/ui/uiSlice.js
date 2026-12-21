import {createSlice} from '@reduxjs/toolkit';
const s=createSlice({name:'ui',initialState:{toasts:[]},reducers:{addToast:(st,a)=>{st.toasts.push(a.payload)},removeToast:(st,a)=>{st.toasts=st.toasts.filter(t=>t.id!==a.payload)}}});
export const {addToast,removeToast}=s.actions;
export const notify=(text,bad=false)=>addToast({id:Math.random(),text,bad});
export default s.reducer;
