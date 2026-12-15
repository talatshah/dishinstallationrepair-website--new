# Buraydah Satellite Dish Installation Services

Website for https://dishinstallationrepair.online — bilingual (Arabic default / English), built with TanStack Start, React and Tailwind CSS.

## Requirements
- Node.js 20 or newer

## Run locally
```sh
npm install
npm run dev        # http://localhost:3000
```

## Production
```sh
npm install
npm run build
npm run start      # Node server on port 3000 (set PORT to change)
```

To build for another host, set a preset before building, e.g.
`NITRO_PRESET=vercel npm run build`, `NITRO_PRESET=netlify npm run build`,
or `NITRO_PRESET=cloudflare-module npm run build`.

## Pages
Home, Services, Dish & Receiver, CCTV Cameras, About, Contact, Privacy Policy,
Terms of Service, Cookie Policy, Disclaimer, Refund & Warranty Policy.
Arabic is the default language: the root redirects to /ar/, every page has an
/ar/ version, and the English homepage is at /en/.

Sitemap: /sitemap.xml · Robots: /robots.txt

## Deploy to Cloudflare (Workers + static assets)
```sh
npm install
npx wrangler login          # one time, opens browser
npm run deploy              # builds with the Cloudflare preset and deploys
```
Then in the Cloudflare dashboard: Workers & Pages → dishinstallationrepair → Settings → Domains & Routes → add `dishinstallationrepair.online`.

### Or via Git (Workers Builds)
Build command: `npm run build:cf`   Deploy command: `npx wrangler deploy`
