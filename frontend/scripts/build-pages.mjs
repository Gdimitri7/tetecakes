import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { SITE, PAGES } from './site.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const root = resolve(__dirname, '..');

const base = readFileSync(resolve(root, 'src', 'templates', 'base.html'), 'utf-8');

function replacePlaceholders(template, { id, title, description, canonical, ogImage, main, jsonLd, file }) {
  const fullOgImage = `${SITE.url}${ogImage}`;
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';
  return template
    .replace(/\{\{PAGE_ID\}\}/g, id)
    .replace(/\{\{TITLE\}\}/g, title)
    .replace(/\{\{DESCRIPTION\}\}/g, description)
    .replace(/\{\{CANONICAL\}\}/g, canonical)
    .replace(/\{\{OG_IMAGE\}\}/g, fullOgImage)
    .replace(/\{\{MAIN\}\}/g, main)
    .replace(/\{\{JSONLD\}\}/g, ld)
    .replace(/\{\{WHATSAPP_NUMBER\}\}/g, SITE.whatsapp)
    .replace(/\{\{YEAR\}\}/g, new Date().getFullYear().toString());
}

for (const page of PAGES) {
  const partialPath = resolve(root, 'src', 'pages', `${page.id}.html`);
  if (!existsSync(partialPath)) {
    console.warn(`Missing partial: ${page.id}.html`);
    continue;
  }
  const main = readFileSync(partialPath, 'utf-8');
  const html = replacePlaceholders(base, { ...page, main });
  writeFileSync(resolve(root, page.file), html);
  console.log(`Generated ${page.file}`);
}

// robots.txt
const robots = `User-agent: *
Allow: /
Disallow: /admin
Sitemap: ${SITE.url}/sitemap.xml
`;
writeFileSync(resolve(root, 'public', 'robots.txt'), robots);

// sitemap.xml
const sitemapUrls = PAGES.filter((p) => p.id !== 'admin').map((p) => {
  const loc = p.canonical;
  const lastmod = new Date().toISOString().split('T')[0];
  const priority = p.id === 'home' ? '1.0' : '0.7';
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
writeFileSync(resolve(root, 'public', 'sitemap.xml'), sitemap);

console.log('Build pages complete.');
