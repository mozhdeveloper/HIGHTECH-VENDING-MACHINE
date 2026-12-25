# HIGHTECH Vending Machine website

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where to change things

| What | Where |
| --- | --- |
| Machines, specs and photos | `data/machines.ts`, photos in `public/machines` |
| Email, phone, menu, social and legal links | `data/site.ts` |
| Logo in the header, footer and on the large machine pictures | `public/brand/logo-*.svg` |
| Website colors | `tailwind.config.ts` |
| Machine colors in the design tool | `data/colors.ts` |

The catalog photos in `public/machines` have the logo baked in. The large machine
(`public/brand/machine-overlay.webp`) has see-through panels that only carry light and shadow;
`lib/machineArt.ts` places colors, wrap artwork and logos under and over it.

## Contact form

`app/api/contact/route.ts` sends mail and needs `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS`. A design a visitor adds to
their request arrives as a JPEG attachment. Their original files are not uploaded.
