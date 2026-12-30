import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App, { preload } from './App.jsx';
import { splitOldBooks } from './api/docs.js';
import { startStats } from './stats.js';

splitOldBooks();

// HTML'da sahifa matni tayyor turadi (seo.js). Kod va matn yuklangach, ilova uning o'rnini bir martada egallaydi.
// Yuklash xato bersa ham ilova ochiladi: xabarni sahifaning o'zi ko'rsatadi.
preload(window.location.pathname).catch(() => {}).then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>,
  );
  document.documentElement.classList.remove('kutish');
  startStats();
});
