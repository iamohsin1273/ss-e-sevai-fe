# S S E-Sevai Centre

A static, bilingual Astro website for an independent application assistance centre in T. Nagar, Chennai.

## Develop and build

Requires Node.js 20 or newer. Run `npm install`, `npm run dev`, `npm run check`, `npm run build`, and `npm run preview`. The static output is `dist/`.

Set `SITE_URL` to the real production origin in the hosting environment before building. No domain has been assumed. Cloudflare Pages: connect the repository, use `npm run build` as the build command and `dist` as the output directory. Add the custom domain in Pages; follow Cloudflare's DNS and HTTPS instructions. Once the domain is live, verify it in Google Search Console and submit a sitemap after one is configured.

Business information and service categories are in `src/data.ts`; English and Tamil page copy is in `src/pages/[...slug].astro` and shared layout copy in `src/layouts/Base.astro`. Edit both languages together. The WhatsApp message builder is in `src/data.ts`. Styles are in `src/styles/global.css`; the logo is `public/favicon.svg`. Review `OWNER_REVIEW.md` before publication.

The site does not collect documents or personal data, use analytics, or require a backend. Outbound WhatsApp and Maps links open those services. Static security headers for Cloudflare Pages are in `public/_headers`.
