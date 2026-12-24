// Used only at build time by scripts/prerender.mjs to turn each page into real HTML.
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { WebsitesStatic } from './components/WebsitesStatic';
import { setServerRoute, type Route } from './utils/router';

// The site's own content, so the data for Google and AI tools always matches the pages.
export { PRICING_ADDONS, PRICING_FAQ, PRICING_INTRO, PRICING_PACKAGES } from './data/pricing';
export { COMPANY } from './data/legal';
export { VSL_CASE_PROOFS, VSL_FAQ_ITEMS } from './data/vslData';
export { REAL_WEBSITE_PLATES } from './utils/websitesChoreography';

export function render(route: Route): string {
  setServerRoute(route);
  return renderToString(<App />);
}

export const renderWebsitesStatic = () => renderToStaticMarkup(<WebsitesStatic />);
