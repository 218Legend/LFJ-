// Used only at build time by scripts/prerender.mjs to turn each page into real HTML.
import { renderToString } from 'react-dom/server';
import App from './App';
import { setServerRoute, type Route } from './utils/router';

export function render(route: Route): string {
  setServerRoute(route);
  return renderToString(<App />);
}
