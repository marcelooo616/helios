import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { App } from './App';

const elementoRaiz = document.getElementById('root');

if (elementoRaiz) {
  createRoot(elementoRaiz).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
