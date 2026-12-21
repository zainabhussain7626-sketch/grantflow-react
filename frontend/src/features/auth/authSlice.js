import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';import {api} from '../../api/client';import {notify} from '../ui/uiSlice';
const sign=(name,path)=>createAsyncThunk('auth/'+name,async(body,{dispatch,rejectWithValue})=>{try{const r=await api(path,{method:'POST',body});localStorage.setItem('gf',r.token);return await api('/me')}catch(e){dispatch(notify(e.message,true));return rejectWithValue(e.message)}});
export const login=sign('login','/auth/login'),register=sign('register','/auth/register');
export const fetchMe=createAsyncThunk('auth/me',async(_,{rejectWithValue})=>{if(!localStorage.getItem('gf'))return rejectWithValue('none');try{return await api('/me')}catch(e){return rejectWithValue(e.message)}});
const s=createSlice({name:'auth',initialState:{user:null,status:'loading'},reducers:{logout:st=>{localStorage.removeItem('gf');st.user=null;st.status='ready'}},
extraReducers:b=>{[login,register,fetchMe].forEach(t=>b.addCase(t.fulfilled,(st,a)=>{st.user=a.payload;st.status='ready'}));b.addCase(fetchMe.rejected,st=>{st.status='ready'})}});
export const {logout}=s.actions;export default s.reducer;
