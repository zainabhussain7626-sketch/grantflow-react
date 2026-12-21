import React from 'react';import {createRoot} from 'react-dom/client';import {Provider} from 'react-redux';import {BrowserRouter} from 'react-router-dom';
import {store} from './app/store';import App from './App';import {ConfirmProvider} from './components/ConfirmProvider';import './styles.css';
createRoot(document.getElementById('root')).render(<Provider store={store}><BrowserRouter><ConfirmProvider><App/></ConfirmProvider></BrowserRouter></Provider>);
