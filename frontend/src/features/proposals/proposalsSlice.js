import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';import {api} from '../../api/client';import {notify} from '../ui/uiSlice';
const guard=fn=>async(arg,{dispatch,rejectWithValue})=>{try{return await fn(arg,dispatch)}catch(e){dispatch(notify(e.message,true));return rejectWithValue(e.message)}};
export const fetchProposals=createAsyncThunk('proposals/list',guard(()=>api('/proposals')));
export const fetchProposal=createAsyncThunk('proposals/detail',guard(id=>api('/proposals/'+id)));
export const createProposal=createAsyncThunk('proposals/create',guard(b=>api('/proposals',{method:'POST',body:b})));
// Any change to a proposal (submit, approve, add item, ...): call API, show a message, reload the detail.
export const runAction=createAsyncThunk('proposals/action',guard(async({id,path,method='POST',body,msg},dispatch)=>{const r=await api(path,{method,body});dispatch(notify(msg));await dispatch(fetchProposal(id));return r}));
const slice=createSlice({name:'proposals',initialState:{list:[],listStatus:'idle',detail:null,detailStatus:'idle'},reducers:{clearDetail:s=>{s.detail=null;s.detailStatus='idle'}},
extraReducers:b=>{b.addCase(fetchProposals.pending,s=>{s.listStatus='loading'}).addCase(fetchProposals.fulfilled,(s,a)=>{s.list=a.payload;s.listStatus='ready'}).addCase(fetchProposals.rejected,s=>{s.listStatus='error'})
.addCase(fetchProposal.pending,s=>{if(!s.detail)s.detailStatus='loading'}).addCase(fetchProposal.fulfilled,(s,a)=>{s.detail=a.payload;s.detailStatus='ready'}).addCase(fetchProposal.rejected,s=>{s.detailStatus='error'})}});
export const {clearDetail}=slice.actions;export default slice.reducer;
