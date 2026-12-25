# MenuMint — Digital Menu Studio
Owner dashboard, restaurant-specific menu drafts and published snapshots, category and item management, available/unavailable controls, photo URL or locally compressed upload, customer-facing menu, real SVG QR. Hosted using a Cloudflare Worker and D1 database. Sites provides ChatGPT identity; every admin API scopes SQL by trusted owner ID. Changes are same-origin and revision-checked. Only published snapshots are read by guest routes. The current Site starts owner-private; a public audience is required before an anonymous customer can scan a published QR. No customer payments/orders or personal customer records. Local synthetic preview uses an in-memory SQLite database and a fake owner that never ships in Worker output.
Build: node scripts/build-worker.mjs. Test: node scripts/test-worker.mjs.
QR generator: Kazuhiko Arase, MIT, bundled from qrcode-terminal; see worker/vendor/LICENSE and source headers.

## Running the source
Node 24 or newer. No npm dependencies are required.
```sh
npm run build
npm test
npm run dev
```
The dev server runs on localhost:4173 with a synthetic owner and in-memory database. It is for local development only, not a production server.

## Hosting
The working admin is deployed at [MenuMint](https://menumint-usman.steelybough.chatgpt.site/) (currently owner-private). GitHub Pages cannot run the Worker or D1 database. For a separate Sites deployment, create your own project and configure its generated project ID in .openai/hosting.json using hosting.example.json as a reference. D1 needs the checked-in SQL migration; production identity is supplied by the hosting gateway. Never trust user-supplied identity headers on another host. Do not expose the local synthetic dev server publicly.
