import {configureStore} from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';import ui from '../features/ui/uiSlice';import calls from '../features/calls/callsSlice';import proposals from '../features/proposals/proposalsSlice';import analytics from '../features/analytics/analyticsSlice';
export const store=configureStore({reducer:{auth,ui,calls,proposals,analytics}});
