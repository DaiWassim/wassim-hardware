# Wassim Hardware

A shop front for PC gaming hardware: GeForce graphics cards, processors, motherboards, memory, storage, power supplies, cooling, cases, screens, mice, keyboards and headsets.

Plain HTML, CSS and JavaScript. No framework and nothing to build.

## What it does

- Catalogue with search, filters and sorting
- Product pages with specifications, price source and date
- PC builder that checks socket, memory type and power supply
- Cart saved in the browser, and a checkout form
- Works on phones

## Run it

Double-click `index.html`, or:

    python3 -m http.server 8000

## Admin page

Open `admin.html` (linked in the shop footer). Add, edit, copy, hide and delete products, change shop settings, preview your draft in the shop, then publish.

- The admin page edits a draft that stays in your browser. Visitors never see it.
- It cannot change the live shop without a GitHub token. Create a fine-grained token limited to this repository with Contents set to Read and write, paste it in the Publish box, and the page writes `assets/js/products.js` to `main` and `gh-pages`. The token is used once and never stored.
- Without a token, use Download products.js and commit the file yourself.
- There is no login and no order list: the site has no server. Orders arrive by email if you set an order email.

## Change products or prices by hand

Everything is in `assets/js/products.js`. When you change a price, update its `source` too.

To use your own photo, put it in `assets/img/` and set:

    photo: { src: "assets/img/my-card.jpg", exact: true }

## Orders

The shop is in demo mode: no order is sent and no payment is taken. To receive orders by email, set `orderEmail` at the top of `assets/js/products.js`. The customer then sends the order from their own mail app.

Before selling for real you need a payment provider, legal notices, terms of sale, a privacy policy and a returns policy.

## Prices and photos

Prices were collected from French shops and price trackers (mostly on 5 December 2026) and are a snapshot. Used graphics cards show a median asking price.

Photos load from Wikimedia Commons. Products with no suitable free photo show a "Photo coming" tile. Many photos are stand-ins for the exact model and are labelled as such. Replace them with your own product photos before selling.

## Publish

- **GitHub Pages:** live at https://daiwassim.github.io/wassim-hardware/ and published from the `gh-pages` branch. To publish changes from `main`, run `git push origin main:gh-pages`.
- **Vercel:** import the repository. No build settings are needed.

The Archivo font is included under the SIL Open Font License (`assets/fonts/OFL.txt`).
