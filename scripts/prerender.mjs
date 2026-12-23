// Runs after `vite build`. Writes real HTML for "/", "/websites" and "/pricing" so Google and link
// previews see the text, and visitors see the page before the JavaScript has loaded.
// Also writes 404.html, robots.txt and sitemap.xml.
//
// Site address: SITE_URL if set, else the Vercel production domain, else lfjmarketing.com.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (
  process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : 'https://www.lfjmarketing.com')
).replace(/\/+$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replaceAll('__SITE_URL__', site);
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const setMeta = (html, attr, key, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${value}$2`);

function withHead(html, { title, description, url }) {
  if (title) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'name', 'twitter:title', title);
  }
  if (description) {
    html = setMeta(html, 'name', 'description', description);
    html = setMeta(html, 'property', 'og:description', description);
    html = setMeta(html, 'name', 'twitter:description', description);
  }
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  return setMeta(html, 'property', 'og:url', url);
}

const pages = [
  { route: '/', file: 'index.html', url: `${site}/` },
  {
    route: '/websites',
    file: 'websites.html',
    url: `${site}/websites`,
    // The Websites page loads on its own and only renders in the browser, so it gets its own
    // title and description here but an empty body (React then renders it from scratch).
    clientOnly: true,
    title: 'Websites | LFJ Marketing',
    description:
      'Websites we design and build for local businesses, live in weeks. See the work and book a free strategy call.',
  },
  {
    route: '/pricing',
    file: 'pricing.html',
    url: `${site}/pricing`,
    title: 'Pricing | LFJ Marketing',
    description:
      'Content packages from €1,200 a month: scripts, filming, editing and posting. Websites and ads are priced per project. Book a free strategy call.',
  },
];

for (const page of pages) {
  const body = page.clientOnly ? '' : render(page.route);
  if (!page.clientOnly && !body.includes('<')) throw new Error(`Pre-render of ${page.route} came out empty`);
  const html = withHead(template, page).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  fs.writeFileSync(path.join(dist, page.file), html);
  console.log(`prerendered ${page.route} -> ${page.file} (${Math.round(html.length / 1024)} KB)`);
}

// Static 404 page (no app script, so it can't turn into the home page).
const notFound = template
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found | LFJ Marketing</title>')
  .replace(/<link rel="canonical"[^>]*>\s*/, '')
  .replace(/<script type="module"[^>]*><\/script>\s*/g, '')
  .replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
  .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')
  .replace(
    '<div id="root"></div>',
    `<main style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;text-align:center;font-family:'Space Grotesk',system-ui,sans-serif">
      <p style="margin:0;color:#b3aa9c;letter-spacing:.2em;text-transform:uppercase;font-size:12px">404</p>
      <h1 style="margin:0;font-size:clamp(28px,5vw,48px);font-weight:600">This page doesn't exist.</h1>
      <a href="/" style="background:#ff7a1a;color:#1f1b16;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:600">Back to LFJ Marketing</a>
    </main>`
  );
fs.writeFileSync(path.join(dist, '404.html'), notFound);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${p.url}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
);
console.log(`404.html, robots.txt, sitemap.xml written for ${site}`);
