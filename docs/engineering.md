# Engineering Slanted Culture

## From a brand brief to a working site

The first pass led with prints. Feedback put drift and skate culture first, with merchandise as an extension of the community. The homepage now has two paths. Visitors can explore six scenes or browse the first drop. The Journal retains the original print stories. The shop accepts old print links so existing bookmarks still work.

## How a visitor action becomes state

Open src/app/drop.tsx, shop/page.tsx and NavBar.tsx together. A product has a stable ID, category, price and variant list. A URL chooses a view or product. Selecting a variant changes the price. The shopping bag stores an item ID and variant index with a quantity. It derives prices from the current catalog and filters invalid stored keys. Change the storage version if variant ordering changes.

For example, two $12 tags cost $24. Reducing to one, then adding the $55 print, yields $67. That is a useful regression test because it covers two product types, quantity updates and a restored session. Browser storage is user-controlled. A real checkout must calculate trusted prices and stock on a server.

## Why static delivery

Next.js generates HTML and supporting files under out. React attaches event handlers in the browser. The static host serves files without running a Node application. This keeps the operational setup small but requires a new deployment for catalog changes. Forms and checkout stop in the browser. No credentials are needed. The local Python server pins JavaScript MIME types and increases its request backlog for simultaneous test browsers.

The product photographs use two four-cell sheets. CSS selects the correct quarter. That reduces file count but makes image ordering significant. Inspect every product when replacing a sheet. The gallery uses locally bundled fonts and assets. Exported images do not depend on a runtime optimizer.

## CI, release and recovery

1. GitHub Actions installs from the lockfile with npm ci. A manifest mismatch must fail. Regenerate and commit the lockfile locally with an intentional dependency change.
2. ESLint checks source conventions. TypeScript checks contracts. The production build exercises routing and static export. The postbuild helper adds a dotted route file alias if Windows produced nested payloads. tests/export.mjs checks local links and assets.
3. Playwright opens the export at three widths. It checks navigation, catalog filters, image preview, bag math, persistence, checkout, gallery, FAQ and forms. It checks for page overflow, runtime errors and failed HTTP responses. Emulation cannot verify real Safari or device hardware. Capture a real-device pass before a commercial launch.
4. Only a verified main push reaches the publish job. Verification has read-only repository access. The separate publisher has write access and performs no package installation. It checks that main has not moved and that master is an ancestor, then advances master without force. A direct master push bypasses this path. Keep writes to that branch restricted where possible.
5. Netlify builds the production branch with npm run verify and publishes out. Check the actual production URL after deployment. A successful GitHub push is insufficient proof of a successful deploy.

When a browser test fails, download the failure artifact, inspect the screenshot and open trace.zip with `npx playwright show-trace path/to/trace.zip`. During development, HTML and CSS loaded but the slider did nothing. Traces showed refused JavaScript connections during parallel page loads. Increasing the local server backlog fixed that issue. The next run caught missing static route files. A screenshot review then caught swapped product imagery despite passing interaction tests.

If main and master diverge, review the commits, reconcile them on a branch and open a PR. Do not force push. If a workflow change requires a maintainer to advance master, first verify the exact commit and use an authenticated fast-forward. For a bad release, restore the last good Netlify deployment if available and revert the problematic change through a new PR to main.

## Interview practice

- Explain how HTML can render before a click handler works. Show the trace and identify the failed requests.
- Demonstrate an intentionally broken cart price on a disposable branch. Predict which assertion fails, run it, and revert the experiment.
- Explain why server-side price validation would be required for real transactions.
- Describe which work was AI-assisted and which checks you performed yourself. Avoid claiming production sales, uptime or performance results without measurements.
