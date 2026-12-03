import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './styles/global.css';

// __ON_VERCEL__ is set at build time (see vite.config.js). The analytics
// script only exists on Vercel, so it is skipped on GitHub Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <App />
        {__ON_VERCEL__ && <Analytics />}
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);