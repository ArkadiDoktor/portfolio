import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/global.css';
import { App } from './App';

const container = document.getElementById('root');
if (!container) throw new Error('#root not found');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The build pre-renders the page into #root; hydrate it. In dev the root is empty, so render.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
