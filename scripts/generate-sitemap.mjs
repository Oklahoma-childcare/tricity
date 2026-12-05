import { writeFileSync } from 'node:fs';
const raw = process.env.SITE_URL?.trim();
if (!raw) {
  console.log('SITE_URL not set; skipping sitemap/canonical URL generation.');
  process.exit(0);
}
let base;
try { base = new URL(raw); } catch { console.error('Invalid SITE_URL'); process.exit(1); }
if (!['http:', 'https:'].includes(base.protocol)) { throw new Error('SITE_URL must use http(s)'); }
const origin = base.origin;
const routes = ['/', '/programs', '/our-center', '/faqs', '/contact'];
const escape = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(p => `  <url><loc>${escape(origin + p)}</loc></url>`).join('\n') + '\n</urlset>\n';
writeFileSync('dist/sitemap.xml', sitemap);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Generated sitemap for ${origin}`);
