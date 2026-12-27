# Portfolio site: development notes

A responsive portfolio with eleven published projects. The header works like a browser toolbar: each pinned icon opens that extension's popup in the hero.

Run `npm run dev` and open http://127.0.0.1:4321. Run `npm run build` to verify the deployable files. No package installation is needed. `dist/` is the complete static website and can be deployed to any static host.

Edit content in `dist/index.html`, styling in `dist/styles.css`, and interactions in `dist/app.js`. Google Fonts are optional; the site has local system fallbacks. Product images in `dist/assets/products/` are cropped from the screenshots and icons on the Chrome Web Store listings; replace them there when a listing changes. `dist/assets/social-card.png` is the 1200×630 link preview.

Project names and descriptions were checked against the published Chrome Web Store listings and [Falak's Apify profile](https://apify.com/aster_data). The profile also supplied the public GitHub and LinkedIn links. Email comes from the Chrome Web Store developer listings.



