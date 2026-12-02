import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

async function mount() {
  const { default: App } = await (import.meta.env.VITE_TEXTBOOK_READ_ONLY === 'true'
    ? import('./components/TextbookApp.jsx')
    : import('./App.jsx'));

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

mount();
