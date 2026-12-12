import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register VitePWA service worker safely without throwing in restricted iframe contexts
try {
  if ('serviceWorker' in navigator) {
    registerSW({
      immediate: true,
      onRegisterError() {
        // Ignore restricted preview contexts gracefully
      },
    });
  }
} catch {
  // Ignore gracefully when service worker registration is blocked
}

createRoot(document.getElementById('root')!).render(<App />);
