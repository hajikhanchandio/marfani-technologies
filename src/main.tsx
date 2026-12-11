import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
const hasPrerenderedContent = rootEl.hasAttribute('data-prerendered') && rootEl.innerHTML.trim().length > 0;

if (hasPrerenderedContent) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
