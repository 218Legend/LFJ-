import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;

// Live pages arrive pre-rendered (scripts/prerender.mjs), so React just takes them over.
// In local dev the page starts empty and React renders it from scratch.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
