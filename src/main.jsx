// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Bootstrap Icons CDN is loaded via index.html <link>
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
