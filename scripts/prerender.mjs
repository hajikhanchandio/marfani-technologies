import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SSR_ENTRY = path.resolve(ROOT_DIR, 'dist-ssr/entry-server.js');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(seo, origin) {
  const canonicalUrl = `${origin}${seo.canonicalPath === '/' ? '' : seo.canonicalPath}` || origin;
  const ogImageUrl = `${origin}/og-image.png`;

  const jsonLdBlocks = seo.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json">${JSON.stringify(schema)}</script>`,
    )
    .join('\n');

  const canonicalTag =
    seo.robots === 'index, follow'
      ? `\n    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
      : '';

  return `<title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="robots" content="${escapeHtml(seo.robots)}" />${canonicalTag}
    <meta name="author" content="Haji Khan Chandio" />
    <meta name="theme-color" content="#171526" />
    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />
    <meta property="og:site_name" content="Marfani Technologies" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
${jsonLdBlocks}`;
}

function buildSitemapXml(routes, origin, lastmod) {
  const urls = routes
    .map((route) => {
      const loc = `${origin}${route === '/' ? '' : route}` || origin;
      const priority =
        route === '/'
          ? '1.0'
          : route === '/projects' || route === '/services' || route === '/founder' || route === '/about'
            ? '0.9'
            : route.startsWith('/projects/')
              ? '0.85'
              : route === '/contact'
                ? '0.8'
                : '0.5';
      const changefreq = route === '/privacy-policy' || route === '/terms' ? 'yearly' : 'weekly';
      return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt(origin) {
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
}

async function main() {
  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const {renderRouteHtml, getPageSeo, PUBLIC_ROUTES, resolveSiteOrigin} = ssrModule;

  const templateHtml = await fs.readFile(path.resolve(DIST_DIR, 'index.html'), 'utf8');
  const origin = resolveSiteOrigin();
  const today = new Date().toISOString().split('T')[0];

  const routesToRender = [...PUBLIC_ROUTES, '/404'];

  for (const route of routesToRender) {
    const seo = getPageSeo(route, origin);
    const appHtml = renderRouteHtml(route);
    const headHtml = buildHeadTags(seo, origin);

    let pageHtml = templateHtml.replace(
      /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
      `<!--SEO_HEAD_START-->\n    ${headHtml}\n    <!--SEO_HEAD_END-->`,
    );
    pageHtml = pageHtml.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered="true">${appHtml}</div>`,
    );

    if (route === '/') {
      await fs.writeFile(path.resolve(DIST_DIR, 'index.html'), pageHtml, 'utf8');
    } else if (route === '/404') {
      await fs.writeFile(path.resolve(DIST_DIR, '404.html'), pageHtml, 'utf8');
    } else {
      const targetDir = path.resolve(DIST_DIR, route.replace(/^\//, ''));
      await fs.mkdir(targetDir, {recursive: true});
      await fs.writeFile(path.resolve(targetDir, 'index.html'), pageHtml, 'utf8');
    }
  }

  const sitemapXml = buildSitemapXml(PUBLIC_ROUTES, origin, today);
  const robotsTxt = buildRobotsTxt(origin);

  await fs.writeFile(path.resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.resolve(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  await fs.writeFile(path.resolve(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.resolve(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `Prerendered ${routesToRender.length} HTML files + sitemap.xml + robots.txt for origin ${origin}`,
  );
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
