# Fire-topup — Multi-page Demo Storefront

A mobile-first, static concept for an independent gaming top-up storefront.

## Pages in this demo
- `index.html` — storefront homepage and introduction.
- `catalog.html` — fictional Free Fire sample package catalog.
- `package-details.html` — fictional package detail previews with no real prices or account inputs.
- `account.html` — guest-only account dashboard preview; no real sign-in or credentials.
- `orders.html` — fictional order-history examples.
- `order-details.html` — sample order detail and illustrative status timeline.
- `support.html` — FAQ and support-center concept.

## Status and boundaries
- Branch: `prototype/freefire-demo-storefront`.
- All pages use shared navigation, brand styling, responsive CSS, and static JavaScript.
- Package selection and the order walkthrough are local visual simulations only.
- Account page is a guest preview; it does not create accounts or collect emails, passwords, phone numbers, or personal data.
- Order records and tracking statuses are fictional. No orders, payments, game-account changes, or fulfillment take place.
- No real prices, Free Fire SKUs, supplier API calls, payment processing, authentication, or customer database are connected.

## Important open gates
- The stated in-game region is **Middle East and Africa (MEA)**. Compatibility with Garena's **MENA** top-up catalog remains unconfirmed.
- No authorized Ethiopia/MEA reseller or wholesale supplier has been independently verified.
- No payment provider or production architecture is selected.
- Any future commercial onboarding or handling of funds requires legal review and a legally eligible adult/business representative. Never bypass age or identity requirements.
- This demo must not be deployed as a commercial storefront on GitHub Pages or Vercel Hobby; their published terms restrict commercial/e-commerce use.

## Phase 2A — functional demo interactions
- Catalog sample search and quantity sorting run locally in the browser.
- Guest dashboard expands to show fictional summary cards; no profile is stored.
- Order list filters the three fictional records by illustrative status.
- Order detail page switches between the three sample records and updates its local timeline.
- Support FAQ search filters the static answers locally.
- All interactions are client-side only; no backend, persistence, authentication, payments, customer data, supplier integration, or fulfillment is added.

## Preview
Open `index.html` in a modern browser. The site uses plain HTML, CSS, and JavaScript; no build step is required.

## Phase 2B — package detail experience
- Each fictional sample package links to a dedicated detail page from the homepage and catalog.
- The detail page displays sample-only descriptions and quantities, while clearly marking price, account-region compatibility, and supply as unavailable or unverified.
- Package selection continues into the existing local-only review/confirmation walkthrough.
- No real SKU, price, Player ID, personal data, account, payment, supplier call, order, or fulfillment is connected.
