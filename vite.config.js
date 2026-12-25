import { defineConfig, loadEnv } from 'vite';

// Settings (put them in .env.local, see README):
//   VITE_SITE_URL       the live address, for link previews
//   VITE_PUBLIC=1       lets search engines list the site; without it the site asks them not to
//   VITE_WEB3FORMS_KEY  makes the message box send
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const site = (env.VITE_SITE_URL || '').replace(/\/$/, '');
  return {
    base: './',
    oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
    build: { assetsInlineLimit: 0 },
    plugins: [
      {
        name: 'head',
        transformIndexHtml: (html) =>
          html
            .replaceAll('%SITE%', site ? site + '/' : './')
            .replace('<!--robots-->', env.VITE_PUBLIC === '1' ? '' : '<meta name="robots" content="noindex">')
            .replace('<!--canonical-->', site ? `<link rel="canonical" href="${site}/"><meta property="og:url" content="${site}/">` : ''),
      },
    ],
  };
});
