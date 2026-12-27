import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  ROUTE_META,
  LOGO_URL,
  SITE_NAME,
  CREATOR_NAME,
  buildStructuredData,
  type Page,
} from './seo/metadata';

export { ROUTE_META };

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderRouteHtml(page: Page): {
  appHtml: string;
  headSeoHtml: string;
  outFile: string;
} {
  const meta = ROUTE_META[page];
  const appHtml = renderToString(
    <StrictMode>
      <App initialPage={page} />
    </StrictMode>
  );

  const jsonLd = JSON.stringify(buildStructuredData(page));
  const title = escapeHtmlAttr(meta.title);
  const desc = escapeHtmlAttr(meta.description);
  const keywords = escapeHtmlAttr(meta.keywords);
  const canonical = escapeHtmlAttr(meta.canonical);
  const ogType = escapeHtmlAttr(meta.ogType);

  const headSeoHtml = [
    `<title>${meta.title.replace(/</g, '&lt;')}</title>`,
    `<meta name="title" content="${title}" />`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="keywords" content="${keywords}" />`,
    `<meta name="author" content="${CREATOR_NAME}" />`,
    `<meta name="creator" content="${CREATOR_NAME}" />`,
    `<meta name="publisher" content="${CREATOR_NAME}" />`,
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:image" content="${LOGO_URL}" />`,
    `<meta property="og:image:width" content="1254" />`,
    `<meta property="og:image:height" content="1254" />`,
    `<meta property="og:image:alt" content="Prem Dev View (PremDevView) — Localhost Mobile Preview Tool by Prem Sagar Pandey" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${canonical}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${LOGO_URL}" />`,
    `<meta name="twitter:image:alt" content="Prem Dev View (PremDevView) — Localhost Mobile Preview Tool by Prem Sagar Pandey" />`,
    `<script id="premdevview-jsonld" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');

  return {
    appHtml,
    headSeoHtml,
    outFile: meta.outFile,
  };
}
