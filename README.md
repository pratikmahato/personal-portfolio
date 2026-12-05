# Pratik Mahato — Portfolio

A clean, responsive React + Vite portfolio with a simple dark interface and lime accent.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev` to preview locally.
5. Run `npm run build` to create the production site in `dist/`.

## Cloudflare Pages
Connect this GitHub repository to Cloudflare Pages:
- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

## Personal images
Your supplied logo and portrait are included in `public/`:
- `public/pratik-mahato-logo.png`
- `public/pratik-mahato-photo.jpg`

To replace either later, keep the same filename or update the image path in `src/main.jsx`.

## Content notes
The work section is presented as areas of focus, not invented client projects. No certifications or CV are claimed. Confirm contact details and profile links before publishing.

## Original uploaded assets

The files in `public/` are the original user-uploaded assets copied without editing, filters, cropping, recoloring, or AI replacement:

- `pratik-mahato-logo.png` — original uploaded logo (PNG)
- `pratik-mahato-photo.jpg` — original uploaded portrait (JPEG)

The site references these exact local files in the header, hero portrait, and footer.


### Browser tab icon (favicon)

The original logo is 6945×6945 px (about 800 KB), far larger than anything the site displays, so the pages use small resized copies made from it (the original file stays in `public/` unchanged):
- `favicon-32.png` — browser tab icon
- `apple-touch-icon.png` — 180 px home-screen icon
- `pratik-mahato-logo-192.png` — header, footer and 404 page logo, and large tab icon

If you replace the logo, regenerate these three files from it. After deployment, hard-refresh the site or clear the browser cache if an old icon remains.

### Light and dark theme

`public/theme-init.js` runs before the page draws. It uses the visitor's saved choice, or their system light/dark setting if they have never pressed the theme button, so the page never flashes the wrong theme. It is a separate file (not inline) so it passes the site's Content-Security-Policy.


## SEO and security additions

The `public/` folder contains files that Vite copies to the deployed site root:
- `robots.txt` and `sitemap.xml`
- `_headers` for Cloudflare Pages security headers and asset caching
- `404.html` for a branded not-found page (Cloudflare Pages serves it automatically for unknown paths, so no `_redirects` rule is needed)

The homepage includes a canonical URL, title/description, Open Graph and Twitter metadata, and Person JSON-LD structured data. It also includes a no-JavaScript content fallback. This remains a client-rendered React/Vite site, not full server-side rendering or static prerendering; Google can render JavaScript, but a prerender/SSR step can further improve support for crawlers that do not execute JavaScript.

## After deployment: verify

1. Open `https://pratikmahato.com.np/` and confirm the homepage loads.
2. Open `/robots.txt` and `/sitemap.xml` directly.
3. Visit a made-up path such as `/this-page-should-not-exist` and confirm the branded 404 appears.
4. Check response headers in browser DevTools → Network → select the document → Headers.
5. Check canonical metadata and structured data with Google Search Console URL Inspection and Rich Results Test.
6. Check important assets and links; a successful deployment does not itself prove every URL returns HTTP 200.

The Content Security Policy permits same-origin scripts and images, plus Google Fonts for styles/fonts. If future analytics, embedded media, or third-party services are added, update the policy only for the exact trusted origin required.


## Latest update: social links, location and 404 handling

- Updated Facebook and Instagram profile links in the React UI and Person structured data.
- Updated the displayed location to Bharatpur, Chitwan, Nepal.
- Added `public/_redirects` with `/* /404.html 404` so Cloudflare Pages serves the branded 404 page with an HTTP 404 status for unknown paths, rather than displaying the React homepage.

After pushing to GitHub, wait for the Cloudflare Pages deployment to finish. Test a deliberately invalid path such as `https://pratikmahato.com.np/this-page-does-not-exist`. It should show the custom 404 page and return HTTP 404. Normal homepage and section-anchor navigation should continue to work.
