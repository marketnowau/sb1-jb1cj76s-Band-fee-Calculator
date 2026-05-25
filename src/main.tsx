import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log('Initializing Band Fee Calculator...');

function findAndMountContainer() {
  const container = document.getElementById('band-fee-calculator-root');
  if (container) {
    console.log('Found container, creating root...');
    const root = createRoot(container);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
    console.log('App mounted successfully');
    return true;
  }
  return false;
}

function mountApp() {
  console.log('Attempting to mount Band Fee Calculator...');
  
  let attempts = 0;
  const maxAttempts = 50; // 5 seconds total (50 * 100ms)
  
  function attemptMount() {
    if (findAndMountContainer()) {
      return;
    }
    
    attempts++;
    if (attempts < maxAttempts) {
      console.log(`Container not found, retry attempt ${attempts}...`);
      setTimeout(attemptMount, 100);
    } else {
      console.error('Failed to find container after maximum attempts');
    }
  }
  
  attemptMount();
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  console.log('Document still loading, waiting for DOMContentLoaded...');
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  console.log('Document already loaded, mounting immediately...');
  mountApp();
}