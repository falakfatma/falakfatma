# Portfolio site: development notes

A responsive portfolio with an ivory and forest green design, original code-built product illustrations, eleven published projects, category filters, an interactive hero, and email contact.

Run `npm run dev` and open http://127.0.0.1:4321. Run `npm run build` to verify the deployable files. No package installation is needed. `dist/` is the complete static website and can be deployed to any static host.

Edit content in `dist/index.html`, styling in `dist/styles.css`, and interactions in `dist/app.js`. Google Fonts are optional; the site has local system fallbacks. Illustrations are portfolio sketches of product concepts, not captured product interfaces. The hero checkbox and focus switch are local demonstrations.

Project names and descriptions were checked against the published Chrome Web Store listings and [Falak's Apify profile](https://apify.com/aster_data). The profile also supplied the public GitHub and LinkedIn links. Email comes from the Chrome Web Store developer listings.

Original supplied Apify links:

- https://console.apify.com/actors/ZNb1DvfvhnucO3l7n/input
- https://console.apify.com/actors/LvdmpQiS9qTxu1bfx/

Design references: [Marc Lou](https://marclou.com/), [Anas Nadeem](https://www.whoareyouanas.com/), and [Rob Hallam](https://robhallam.com/). Their personal details, metrics, and copy are not used.

The Sites deployment identity is stored in `.openai/hosting.json`. Keep the project ID when updating this Site.
