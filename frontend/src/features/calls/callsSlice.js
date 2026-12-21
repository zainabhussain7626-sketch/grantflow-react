import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';import {api} from '../../api/client';import {notify} from '../ui/uiSlice';
export const fetchCalls=createAsyncThunk('calls/fetch',()=>api('/calls'));
export const createCall=createAsyncThunk('calls/create',async(body,{dispatch,rejectWithValue})=>{try{await api('/calls',{method:'POST',body});dispatch(notify('Funding call published'));dispatch(fetchCalls())}catch(e){dispatch(notify(e.message,true));return rejectWithValue(e.message)}});
export default createSlice({name:'calls',initialState:{items:[],status:'idle'},reducers:{},extraReducers:b=>{b.addCase(fetchCalls.pending,s=>{s.status='loading'}).addCase(fetchCalls.fulfilled,(s,a)=>{s.items=a.payload;s.status='ready'}).addCase(fetchCalls.rejected,s=>{s.status='error'})}}).reducer;
