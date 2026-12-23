import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;

if (root.dataset.static) {
  // Websites page: a plain readable version is showing. Swap it for the animated page once
  // that has downloaded, so the screen never goes blank in between.
  import('./components/WebsitesPageView')
    .catch(() => {})
    .then(() => {
      root.replaceChildren();
      createRoot(root).render(<App />);
    });
} else if (root.firstElementChild) {
  // Live pages arrive pre-rendered (scripts/prerender.mjs), so React just takes them over.
  hydrateRoot(root, <App />);
} else {
  // In local dev the page starts empty and React renders it from scratch.
  createRoot(root).render(<App />);
}
