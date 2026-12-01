import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

if (import.meta.env.DEV) {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((reg) => reg.unregister());
    });
  }
} else {
  import('virtual:pwa-register').then(({registerSW}) => {
    registerSW({immediate: true});
  });
}

createRoot(document.getElementById('root')!).render(<App />);
