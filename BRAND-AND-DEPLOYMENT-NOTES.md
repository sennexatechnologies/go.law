# G.A. Okumu & Co. Advocates — V2 production source

## Approved identity integration
The client-selected **Editorial Minimal** logo from the branded receipt presentation is now the official site identity.

- `public/gao-logo.png` — official full logo for light backgrounds.
- `public/gao-logo-light.png` — light version for dark backgrounds.
- `public/favicon.png` — browser/app icon derived from the approved GAO monogram.
- `src/components/Layout.tsx` — shared logo component used by site navigation/footer.
- `index.html` — favicon, Apple touch icon, theme colour, metadata and structured logo URL.
- `src/index.css` — palette and typography aligned with the selected Editorial Minimal direction.

Brand direction:
- Black: `#0D0D0D`
- Warm white: `#FAF9F6`
- Graphite: `#2B2B2B`
- Muted brass: `#B89A63`
- Display type: Playfair Display
- Body type: Inter

## Deployment
This is a Vite static frontend. Build with:

```bash
npm ci
npm run build
```

Publish the contents of `dist/` to the domain document root (`public_html`).
The `public/.htaccess` file is copied into `dist/` by Vite and provides React Router fallback for Apache/DirectAdmin.

## Important
The logo assets are raster extractions from the client-selected receipt presentation. They preserve the approved visual design; obtain the original vector artwork from the designer/client if a master SVG/PDF logo is available.
