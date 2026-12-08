# Wassim Hardware

A shop front for PC gaming hardware: GeForce graphics cards, processors, motherboards, memory, storage, power supplies, cooling, cases, screens, mice, keyboards and headsets.

Plain HTML, CSS and JavaScript. No framework and nothing to build.

## What it does

- Catalogue with search, filters and sorting
- Product pages with specifications, price source and date
- PC builder that checks socket, memory type and power supply
- Cart saved in the browser, and a checkout form
- Sold-out products stay listed with the price but cannot be added to the cart
- Small, quiet animations (reduced motion is respected)
- Works on phones

## Run it

Double-click `index.html`, or:

    python3 -m http.server 8000

## Managing products

Open `admin.html` (linked in the shop footer) and sign in with a GitHub token.

- The list shows every product with its photo, price, price date, stock and visibility. Change a price right in the list: the price date is set to today. Switch a product to sold out or hidden with one click. Select several rows to change them together.
- Add a product or edit one in the editor. It shows the product card as customers will see it while you type.
- Changes stay in your browser as a draft until you press Publish now. Preview opens the shop with the draft. Discard goes back to the live shop.
- Publish writes `assets/js/products.js` to `main` and `gh-pages` through GitHub. Create a fine-grained token limited to this repository with Contents set to Read and write. The token is held in memory, or in this tab only if you tick the box, and is never saved to disk.
- Without a token, download `products.js` and commit it yourself.
- There is no order list, because the site has no server. Orders arrive by email if you set an order email in the shop settings.
- Anyone can open the admin page, but only the owner of the repository can publish, because GitHub checks the token.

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
