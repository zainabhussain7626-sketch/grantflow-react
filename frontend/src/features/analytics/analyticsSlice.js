import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';import {api} from '../../api/client';
export const fetchAnalytics=createAsyncThunk('analytics/fetch',(_,{rejectWithValue})=>api('/analytics').catch(e=>rejectWithValue(e.message)));
export const fetchAudit=createAsyncThunk('analytics/audit',(_,{rejectWithValue})=>api('/audit').catch(e=>rejectWithValue(e.message)));
export default createSlice({name:'analytics',initialState:{data:null,audit:[],status:'idle',auditStatus:'idle'},reducers:{},extraReducers:b=>{
b.addCase(fetchAnalytics.pending,s=>{s.status='loading'}).addCase(fetchAnalytics.fulfilled,(s,a)=>{s.data=a.payload;s.status='ready'}).addCase(fetchAnalytics.rejected,s=>{s.status='error'})
.addCase(fetchAudit.pending,s=>{s.auditStatus='loading'}).addCase(fetchAudit.fulfilled,(s,a)=>{s.audit=a.payload;s.auditStatus='ready'}).addCase(fetchAudit.rejected,s=>{s.auditStatus='error'})}}).reducer;
