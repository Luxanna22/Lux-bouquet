import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const msg = String(event.reason?.message || event.reason || '');
    if (msg.includes('Access to storage is not allowed from this context')) {
      event.preventDefault();
    }
  });

  // Automatically refresh when a new PWA Service Worker takes control so mobile
  // and returning tabs never stay stuck on a previously cached deploy.
  if ('serviceWorker' in navigator) {
    let isRefreshingForSwUpdate = false;
    const hadControllerAtBoot = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadControllerAtBoot || isRefreshingForSwUpdate) return;
      isRefreshingForSwUpdate = true;
      window.location.reload();
    });

    const checkSwUpdate = () => {
      navigator.serviceWorker
        .getRegistration()
        .then((reg) => reg?.update())
        .catch(() => {});
    };

    window.addEventListener('load', checkSwUpdate);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkSwUpdate();
      }
    });
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
