/**
 * Application entry point
 * Wrapped in React.StrictMode to enable additional checks and warnings
 * StrictMode helps identify components with unsafe lifecycles, legacy API usage,
 * and other deprecated features - you may see duplicate console logs in development
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);