// Puts the first screen's words into dist/index.html and preloads what it needs
import { readFile, writeFile, readdir, rm } from 'node:fs/promises';
import { html } from '../.ssr/prerender.js';

const files = await readdir('dist/assets');
const find = (start) => {
  const f = files.find((n) => n.startsWith(start));
  if (!f) throw new Error('missing ' + start);
  return './assets/' + f;
};
const font = (f) => `<link rel="preload" as="font" type="font/woff2" href="${find(f)}" crossorigin>`;
const head = font('handjet-latin-wght') + font('readex-pro-latin-wght') + `<link rel="preload" as="image" href="${find('road-people')}">`;
const page = await readFile('dist/index.html', 'utf8');
if (!page.includes('<div id="site"></div>') || !page.includes('<!--preload-->')) throw new Error('index.html changed shape');
await writeFile(
  'dist/index.html',
  page.replace('<!--preload-->', () => head).replace('<div id="site"></div>', () => `<div id="site">${html()}</div>`),
);
await rm('.ssr', { recursive: true });
