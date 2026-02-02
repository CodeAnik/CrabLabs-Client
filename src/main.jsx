import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  // Log a helpful error during development if the root element is missing
  // This prevents silent failures resulting in a white screen.
  // eslint-disable-next-line no-console
  console.error('Root element not found: expected <div id="root"></div> in index.html');
}
