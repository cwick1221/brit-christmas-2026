import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App';

const LogPage = lazy(() => import('./screens/LogPage'));
const isLog = window.location.pathname.replace(/\/+$/, '') === '/log';

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isLog ? <Suspense fallback={null}><LogPage /></Suspense> : <App />}</StrictMode>,
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // The app works without it, just not offline.
    });
  });
}
