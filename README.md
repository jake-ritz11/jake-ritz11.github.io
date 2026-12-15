# jake-ritz11.github.io

My portfolio: four case studies, built with [Keystone](https://github.com/jake-ritz11/keystone),
my design system. Next.js, exported as a static site.

```bash
npm install
npm run build   # static site in out/
npm start       # serves out/ at http://localhost:3200
```

Keystone isn't on npm yet, so its built packages live in `vendor/` as tarballs. To pick up a
new Keystone version:

```bash
cd ../../keystone && npm run build:packages && cd -
npm pack ../../keystone/packages/tokens/dist ../../keystone/packages/ui/dist --pack-destination vendor
npm install
```

`scripts/flatten-segments.mjs` runs after `next build`. Next 16's static export writes route
prefetch files into nested folders while the router asks for one dotted file name, so without it
every prefetch 404s on a static host.
