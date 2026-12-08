import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/cinematic.css';
import './styles/living.css';
import './styles/luxury-details.css';
import './styles/beyond-brilliance.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
