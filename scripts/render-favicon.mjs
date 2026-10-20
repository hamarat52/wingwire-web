// public/favicon.svg'yi src/WingWireIcon.jsx'ten üretir (tek kaynak). Kullanım: npm run icons
import { writeFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
try {
  // Yalnız JSX dönüşümü için Vite; bileşen dış modül içe aktarmıyor.
  const { default: WingWireIcon } = await server.ssrLoadModule('/src/WingWireIcon.jsx');
  const svg = renderToStaticMarkup(createElement(WingWireIcon, { size: 100, id: 'fav', className: undefined, label: 'WingWire' }));
  writeFileSync(new URL('../public/favicon.svg', import.meta.url), `${svg}\n`);
  console.log(`public/favicon.svg yazıldı (${svg.length} bayt)`);
} finally {
  await server.close();
}
