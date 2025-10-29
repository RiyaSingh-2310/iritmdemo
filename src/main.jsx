import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'antd/dist/reset.css' 
import { CssBaseline } from '@mui/material'
import 'aos/dist/aos.css';
import AOS from 'aos';
AOS.init({ duration: 1000, once: true });

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CssBaseline />
    <App />
  </React.StrictMode>,
)
