// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import App from './App.tsx';
import './index.css';
import { store } from './store/store.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Provides the Redux state context to the entire application hook lifecycle */}
    <Provider store={store}>
      {/* Renders global notifications with standard dark/light thematic properties */}
      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'font-sans text-sm',
          style: {
            background: '#111E35', // Matches your card background
            color: '#fff',
            border: '1px solid #1f2937'
          },
        }}
      />
      <App />
    </Provider>
  </StrictMode>,
);