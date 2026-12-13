/** Complète l'export statique : sitemap.xml, robots.txt et page 404 de Vercel. */
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { LEGAL_PATH, mainNavigation } from '../src/content/navigation';
import { services } from '../src/content/services';
import { absoluteUrl } from '../src/lib/site';

const DIST = join(process.cwd(), 'dist');

const paths = [
  '/',
  ...services.map(({ slug }) => `/${slug}`),
  ...mainNavigation.map(({ href }) => href),
  LEGAL_PATH,
];

const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`;

/** Expo n'applique pas generateMetadata() à la route +not-found : on complète l'en-tête ici. */
function buildNotFoundPage(): string {
  const html = readFileSync(join(DIST, '+not-found.html'), 'utf8');
  const head = '<title>Page introuvable | RKH Industry</title><meta name="robots" content="noindex"/>';
  return html.replace('</head>', `${head}</head>`);
}

writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
writeFileSync(join(DIST, 'robots.txt'), robots);
writeFileSync(join(DIST, '404.html'), buildNotFoundPage());
rmSync(join(DIST, '+not-found.html'), { force: true });
rmSync(join(DIST, '[slug].html'), { force: true });

console.log(`Sitemap généré : ${paths.length} pages.`);
