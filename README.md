# Mohamed's portfolio

The road (short version, newest first) and the full story, in one page. Vite + Preact, no server.

    npm install
    npm run dev       # work on it
    npm run build     # makes dist/, the folder that goes online
    npm run preview   # look at dist/ locally

## Where things are
- `src/content.js`: all the story and project words, and the "Ask me" answers. The story text is approved wording. The short lines on the road's cards are in `src/View.jsx`.
- `src/View.jsx`, `src/Panel.jsx`, `src/Deep.jsx`: the page, the side panel, and the "How I built it" pages inside it (their words are `DEEP` in `src/content.js`).
- `src/Site.jsx`: the behaviour and all the pixel drawing.
- `src/Card.jsx`: a chapter card in the full story. Its Arabic names are drawn shapes from `scripts/arabic.py`, because iPhones do not join the pixel font's Arabic letters.
- `src/address.js`: shareable links, such as `#contact`, `#cv`, `#siemens`, `#story-graduation`.
- `public/`: the CV PDF, link preview image, icon, 404 page and security headers.

New CV: replace `public/Mohamed_Hossam_CV.pdf` and `src/assets/cv-page.webp` (a picture of the page).

## Going online
Settings are in `.env.production`: the address, the Web3Forms key for the message box, and whether search engines may list the site.

Cloudflare Pages, connected to this repository (choose this from the start, an upload-only project can't be connected later):
https://developers.cloudflare.com/pages/get-started/git-integration/

- Project name: `mohamedhossam` (this becomes the address; if it is taken, change `VITE_SITE_URL` too)
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

Every push to `main` then updates the live site.

After it is up: send yourself one message through the box, download the CV once, and paste the link in a chat to see its preview.
