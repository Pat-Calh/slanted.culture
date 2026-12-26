# Slanted Culture

A drift and skate community site with a gallery, an automotive journal and a preview shop for stickers, car accessories, motorcycle gear, apparel and prints.

[Visit Slanted Culture](https://slantedculture.netlify.app/) · [Engineering guide](docs/engineering.md)

## Run locally

Use Node.js 22, npm and Python 3. On Windows use npm.cmd if script execution is restricted.

```sh
npm ci
npm run dev
```

For the production preview, run `npm run verify` and then `npm start`. Visit http://127.0.0.1:3100. Run `npm test` after building. Playwright uses installed Edge on Windows, preinstalled Chrome on GitHub runners and Chromium elsewhere. On Linux install it with `npx playwright install --with-deps chromium`.

## Publishing

Start a short-lived branch from main. Open a PR into main. Inspect the build, static assets and desktop and mobile browser results. Review the imagery before merging. A successful main push advances the Netlify production branch, master, only if it is a fast-forward. Never push feature work directly to master. See the guide for recovery steps.

## Scope

Product prices, artwork and brand scenes are illustrative. The shop, newsletter and pitch form simulate interactions locally. No orders, payments, subscriptions or submissions are transmitted. The catalog uses AI-generated concept imagery and the existing Slanted Culture logo. Replace product mockups with verified photos and connect a reviewed backend before selling.
