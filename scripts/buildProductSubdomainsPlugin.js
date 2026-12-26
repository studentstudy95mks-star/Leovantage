/**
 * Vite Build + Dev Plugin for LeoVantage Standalone Product Subdomains:
 *   - dist/apps/wakeupbell/   -> https://wakeupbell.leovantagewebstudio.com
 *   - dist/apps/whyuse/       -> https://whyuse.leovantagewebstudio.com
 *   - dist/apps/consistency/  -> https://consistency.leovantagewebstudio.com
 *
 * Production build writes standalone static HTML, CSS, JS, robots.txt, sitemap.xml,
 * llms.txt, and site.webmanifest alongside the app icons copied from public/apps/{slug}/.
 * Local Vite dev server serves live previews at http://localhost:5173/apps/{slug}/.
 */

import fs from 'node:fs';
import path from 'node:path';
import { PRODUCT_SITES, PRODUCT_SITE_LIST } from '../src/data/productSitesData.js';
import {
  buildProductLlmsTxt,
  buildProductManifest,
  buildProductRobotsTxt,
  buildProductSitemapXml
} from '../src/product-sites/shared/seoHead.js';
import {
  renderWakeUpBellHome,
  renderWakeUpBellLegal
} from '../src/product-sites/wakeupbell/template.js';
import {
  renderWhyUseHome,
  renderWhyUseLegal
} from '../src/product-sites/whyuse/template.js';
import {
  renderConsistencyHome,
  renderConsistencyLegal
} from '../src/product-sites/consistency/template.js';

const RENDERERS = {
  wakeupbell: {
    home: renderWakeUpBellHome,
    legal: renderWakeUpBellLegal
  },
  whyuse: {
    home: renderWhyUseHome,
    legal: renderWhyUseLegal
  },
  consistency: {
    home: renderConsistencyHome,
    legal: renderConsistencyLegal
  }
};

function readAppAsset(rootDir, slug, filename) {
  const filePath = path.join(rootDir, 'src', 'product-sites', slug, filename);
  return fs.readFileSync(filePath, 'utf8');
}

function renderSiteFiles(rootDir, app, basePath = '') {
  const renderer = RENDERERS[app.slug];
  if (!renderer) {
    throw new Error(`[Product Subdomains] Missing renderer for slug: ${app.slug}`);
  }

  return {
    'index.html': renderer.home(app, basePath),
    'privacy.html': renderer.legal(app, 'privacy', basePath),
    'terms.html': renderer.legal(app, 'terms', basePath),
    'styles.css': readAppAsset(rootDir, app.slug, 'styles.css'),
    'app.js': readAppAsset(rootDir, app.slug, 'client.js'),
    'robots.txt': buildProductRobotsTxt(app),
    'sitemap.xml': buildProductSitemapXml(app),
    'llms.txt': buildProductLlmsTxt(app),
    'site.webmanifest': buildProductManifest(app)
  };
}

export function buildProductSubdomainsPlugin() {
  let rootDir = process.cwd();
  let outDir = 'dist';

  return {
    name: 'leovantage-product-subdomains',

    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir || 'dist';
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '/';
        const [pathname] = rawUrl.split('?');
        const match = pathname.match(/^\/apps\/(wakeupbell|whyuse|consistency)(?:\/(.*))?$/);
        if (!match) {
          return next();
        }

        const slug = match[1];
        const subPath = (match[2] || '').replace(/\/+$/, '');
        const app = PRODUCT_SITES[slug];
        if (!app) {
          return next();
        }

        // Redirect bare /apps/{slug} to /apps/{slug}/ for clean anchor links in dev
        if (pathname === `/apps/${slug}`) {
          res.statusCode = 302;
          res.setHeader('Location', `/apps/${slug}/`);
          res.end();
          return;
        }

        const basePath = `/apps/${slug}`;
        const send = (contentType, body) => {
          res.statusCode = 200;
          res.setHeader('Content-Type', contentType);
          res.end(body);
        };

        try {
          const renderer = RENDERERS[slug];
          if (subPath === '' || subPath === 'index.html') {
            return send('text/html; charset=utf-8', renderer.home(app, basePath));
          }
          if (subPath === 'privacy' || subPath === 'privacy.html' || subPath === 'privacy-policy') {
            return send('text/html; charset=utf-8', renderer.legal(app, 'privacy', basePath));
          }
          if (
            subPath === 'terms' ||
            subPath === 'terms.html' ||
            subPath === 'terms-and-conditions' ||
            subPath === 'terms-of-service'
          ) {
            return send('text/html; charset=utf-8', renderer.legal(app, 'terms', basePath));
          }
          if (subPath === 'styles.css') {
            return send('text/css; charset=utf-8', readAppAsset(rootDir, slug, 'styles.css'));
          }
          if (subPath === 'app.js') {
            return send('application/javascript; charset=utf-8', readAppAsset(rootDir, slug, 'client.js'));
          }
          if (subPath === 'robots.txt') {
            return send('text/plain; charset=utf-8', buildProductRobotsTxt(app));
          }
          if (subPath === 'sitemap.xml') {
            return send('application/xml; charset=utf-8', buildProductSitemapXml(app));
          }
          if (subPath === 'llms.txt') {
            return send('text/markdown; charset=utf-8', buildProductLlmsTxt(app));
          }
          if (subPath === 'site.webmanifest') {
            return send('application/manifest+json; charset=utf-8', buildProductManifest(app));
          }
        } catch (err) {
          return next(err);
        }

        // Fall through to Vite static serving for icons under public/apps/{slug}/
        return next();
      });
    },

    closeBundle() {
      const distRoot = path.resolve(rootDir, outDir);
      let totalFiles = 0;

      for (const app of PRODUCT_SITE_LIST) {
        const targetDir = path.join(distRoot, 'apps', app.slug);
        fs.mkdirSync(targetDir, { recursive: true });

        const files = renderSiteFiles(rootDir, app, '');
        for (const [filename, content] of Object.entries(files)) {
          fs.writeFileSync(path.join(targetDir, filename), content, 'utf8');
          totalFiles += 1;
        }
      }

      console.log(
        `[Product Subdomains] Built ${PRODUCT_SITE_LIST.length} standalone product sites (${totalFiles} generated files) in dist/apps/{wakeupbell,whyuse,consistency}/.`
      );
    }
  };
}
