import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROPERTIES } from './src/data/properties.js';
import { ROUTE_SEO, DEFAULT_SEO, getLocalBusinessSchema, getPropertySchema, getBreadcrumbSchema } from './src/config/seo.js';
import { BUSINESS_CONFIG } from './src/config/business.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const toAbsolute = (p) => path.resolve(__dirname, p);

async function prerender() {
  console.log('⚡ Starting Dhami Real Estate HTML Pre-rendering...');

  const templatePath = toAbsolute('dist/index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run client build first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  
  // Import the SSR bundle built by Vite
  const { render } = await import('./dist-ssr/entry-server.js');

  // Define all static routes
  const routesToPrerender = [
    '/',
    '/about',
    '/services',
    '/services/buy-property',
    '/services/sell-property',
    '/services/rental-properties',
    '/properties',
    '/areas',
    '/contact',
    '/privacy-policy',
    // Dynamic property detail routes
    ...PROPERTIES.map((p) => `/properties/${p.slug}`)
  ];

  console.log(`📑 Pre-rendering ${routesToPrerender.length} public routes...`);

  for (const url of routesToPrerender) {
    let appHtml = '';
    try {
      appHtml = render(url);
    } catch (err) {
      console.error(`❌ Failed to render ${url}:`, err);
      continue;
    }

    // Determine Route-Specific SEO Metadata
    let title = DEFAULT_SEO.defaultTitle;
    let description = DEFAULT_SEO.defaultDescription;
    let canonical = `${BUSINESS_CONFIG.domain}${url === '/' ? '/' : url}`;
    let schemas = [getLocalBusinessSchema()];

    if (ROUTE_SEO[url]) {
      title = ROUTE_SEO[url].title;
      description = ROUTE_SEO[url].description;
      canonical = ROUTE_SEO[url].canonical;
    } else if (url.startsWith('/properties/')) {
      const slug = url.replace('/properties/', '');
      const prop = PROPERTIES.find((p) => p.slug === slug);
      if (prop) {
        title = `${prop.title} | Dhami Real Estate Noida`;
        description = prop.description.slice(0, 155);
        canonical = `${BUSINESS_CONFIG.domain}/properties/${prop.slug}`;
        schemas.push(getPropertySchema(prop));
        schemas.push(getBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Properties", url: "/properties" },
          { name: prop.title, url: `/properties/${prop.slug}` }
        ]));
      }
    }

    // Inject SEO metadata into template
    let html = template
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${description}" />`)
      .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonical}" />`)
      .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${title}" />`)
      .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${description}" />`)
      .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonical}" />`)
      .replace('<!--app-html-->', appHtml);

    // Inject Schema JSON-LD before </head>
    const schemaScript = `\n    <script id="dhami-json-ld" type="application/ld+json">${JSON.stringify(schemas)}</script>\n  `;
    html = html.replace('</head>', `${schemaScript}</head>`);

    // Determine output file path
    const filePath = url === '/'
      ? 'dist/index.html'
      : `dist${url}/index.html`;

    const dir = path.dirname(toAbsolute(filePath));
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(toAbsolute(filePath), html);
    console.log(`  ✓ Generated: ${filePath}`);
  }

  // Also generate 404.html
  try {
    const notFoundHtml = render('/404');
    let html404 = template
      .replace(/<title>.*?<\/title>/, `<title>Page Not Found (404) | Dhami Real Estate & Construction</title>`)
      .replace('<!--app-html-->', notFoundHtml);
    fs.writeFileSync(toAbsolute('dist/404.html'), html404);
    console.log(`  ✓ Generated: dist/404.html`);
  } catch (err) {
    console.warn('Could not generate 404.html:', err);
  }

  // Remove temporary dist-ssr directory
  try {
    fs.rmSync(toAbsolute('dist-ssr'), { recursive: true, force: true });
    console.log('🧹 Cleaned up temporary SSR build artifacts.');
  } catch (e) {
    // Ignore cleanup error
  }

  console.log('✅ HTML Pre-rendering complete! All routes contain search-engine-readable HTML.');
}

prerender().catch((err) => {
  console.error('Fatal Prerender Error:', err);
  process.exit(1);
});
