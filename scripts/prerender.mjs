// Runs after `vite build`. Writes real HTML for "/", "/websites" and "/pricing" so Google and link
// previews see the text, and visitors see the page before the JavaScript has loaded.
// Also writes 404.html, robots.txt, sitemap.xml and llms.txt (a plain summary for AI tools).
//
// Site address: SITE_URL if set, else the live domain.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const site = (
  process.env.SITE_URL || 'https://www.lfjmarketing.com'
).replace(/\/+$/, '');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replaceAll('__SITE_URL__', site);
const {
  render, renderWebsitesStatic,
  COMPANY, PRICING_ADDONS, PRICING_FAQ, PRICING_INTRO, PRICING_PACKAGES, VSL_CASE_PROOFS, VSL_FAQ_ITEMS, REAL_WEBSITE_PLATES,
} = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const EMAIL = COMPANY.email;
const INSTAGRAM = 'https://www.instagram.com/lfj.marketing/';
const homeFaq = VSL_FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }));

// Business facts in the format Google and AI tools read (schema.org).
const orgId = `${site}/#organization`;
const business = {
  '@type': 'ProfessionalService',
  '@id': orgId,
  name: 'LFJ Marketing',
  url: `${site}/`,
  logo: `${site}/images/lfj/logo-512.png`,
  image: `${site}/og-image.jpg`,
  email: EMAIL,
  telephone: COMPANY.phoneHref.replace('tel:', ''),
  identifier: { '@type': 'PropertyValue', propertyID: 'KVK', value: COMPANY.kvk },
  ...(COMPANY.vat ? { vatID: COMPANY.vat } : {}),
  description: 'Two-founder studio in Amsterdam making short-form video and websites for businesses in the Netherlands.',
  address: { '@type': 'PostalAddress', addressLocality: 'Amsterdam', addressCountry: 'NL' },
  areaServed: { '@type': 'Country', name: 'Netherlands' },
  founder: [{ '@type': 'Person', name: 'Legend' }, { '@type': 'Person', name: 'Dylan' }],
  knowsAbout: ['Short-form video', 'TikTok', 'Instagram Reels', 'YouTube Shorts', 'Website design'],
  sameAs: [INSTAGRAM],
};
const website = { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'LFJ Marketing', inLanguage: 'en', publisher: { '@id': orgId } };
const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const service = (name, serviceType, offers) => ({
  '@type': 'Service', name, serviceType, provider: { '@id': orgId }, areaServed: 'Netherlands', ...(offers ? { offers } : {}),
});
const packageOffers = PRICING_PACKAGES.map((p) => {
  const price = p.price.replace(/[^0-9]/g, '');
  return {
    '@type': 'Offer', name: p.name, description: `${p.forWho} ${p.features.join(', ')}.`, url: `${site}/pricing`,
    priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'EUR', unitText: 'month', valueAddedTaxIncluded: false },
  };
});
const structuredData = (nodes) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [business, website, ...nodes] }).replace(/</g, '\\u003c')}</script>`;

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
  {
    route: '/',
    file: 'index.html',
    url: `${site}/`,
    data: [service('Short-form video content', 'Video production'), service('Website design and development', 'Web design'), faqPage(homeFaq)],
  },
  {
    route: '/websites',
    file: 'websites.html',
    url: `${site}/websites`,
    // The animated Websites page only runs in the browser, so its file holds a plain readable
    // version (WebsitesStatic) that the animated one replaces.
    staticOnly: true,
    data: [service('Website design and development', 'Web design')],
    title: 'Websites for local businesses, live in weeks | LFJ Marketing',
    description:
      'Websites we design and build for local businesses, live in weeks. See the work and book a free strategy call.',
  },
  {
    route: '/pricing',
    file: 'pricing.html',
    url: `${site}/pricing`,
    title: 'Pricing: short-form video packages | LFJ Marketing',
    data: [service('Short-form video content packages', 'Video production', packageOffers), faqPage(PRICING_FAQ)],
    description:
      'Content packages from €1,200 a month: scripts, filming, editing and posting. Websites are priced per project. Book a free strategy call.',
  },
  {
    route: '/terms',
    file: 'terms.html',
    url: `${site}/terms`,
    title: 'Terms of service | LFJ Marketing',
    description: 'The terms LFJ Marketing works by: quotes, payment, revisions, cancelling and who owns the work.',
    data: [],
  },
  {
    route: '/privacy',
    file: 'privacy.html',
    url: `${site}/privacy`,
    title: 'Privacy | LFJ Marketing',
    description: 'What LFJ Marketing does with your personal data, how long we keep it and what your rights are.',
    data: [],
  },
];

for (const page of pages) {
  const body = page.staticOnly ? renderWebsitesStatic() : render(page.route);
  if (!body.includes('<')) throw new Error(`Pre-render of ${page.route} came out empty`);
  const html = withHead(template, page)
    .replace('<!--structured-data-->', () => structuredData(page.data))
    .replace('<div id="root"></div>', () => `<div id="root"${page.staticOnly ? ' data-static="1"' : ''}>${body}</div>`);
  fs.writeFileSync(path.join(dist, page.file), html);
  console.log(`prerendered ${page.route} -> ${page.file} (${Math.round(html.length / 1024)} KB)`);
}

// Static 404 page (no app script, so it can't turn into the home page).
const notFound = template
  .replace('<!--structured-data-->', '')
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

const faqText = (items) => items.map(({ q, a }) => `- **${q}** ${a}`).join('\n');
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# LFJ Marketing

> Two-founder studio in Amsterdam (Legend and Dylan) that films, edits and posts short-form video and builds websites for businesses in the Netherlands.

- Website: ${site}/
- Email: ${EMAIL}
- KVK (Dutch business register): ${COMPANY.kvk}
- Instagram: ${INSTAGRAM}
- How to start: a free 30-minute strategy call

## Pages

- [Home](${site}/): video work, how a month works, results and questions
- [Websites](${site}/websites): websites we've built and how we build them
- [Pricing](${site}/pricing): monthly video packages, websites and add-ons
- [Terms of service](${site}/terms)
- [Privacy](${site}/privacy)

## Services

- Short-form video for TikTok, Instagram Reels and YouTube Shorts: planning, one three-hour shoot for a month of content, editing, captions and posting
- Website design and development, priced per project

## Video packages

${PRICING_INTRO}

${PRICING_PACKAGES.map((p) => `- **${p.name}**: ${p.price}${p.per}. ${p.forWho} ${p.features.join('; ')}.`).join('\n')}

Add-ons: ${PRICING_ADDONS.map((a) => `${a.label} (${a.price})`).join('; ')}.

## Client work

${VSL_CASE_PROOFS.map((c) => `- **${c.client}** (${c.project}): ${c.body} ${c.metric}.`).join('\n')}
${REAL_WEBSITE_PLATES.map((w) => `- **${w.client}** (website, https://${w.domain}): ${w.summary}`).join('\n')}

## Questions

${faqText(homeFaq)}
${faqText(PRICING_FAQ.filter((p) => !homeFaq.some((h) => h.q === p.q)))}
`
);
console.log(`404.html, robots.txt, sitemap.xml, llms.txt written for ${site}`);
