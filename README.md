# Eylan Restaurant Website

A Next.js App Router starter for a premium restaurant website. It includes responsive layouts, page-level metadata, a basic Restaurant JSON-LD entity, sitemap/robots routes, motion reveals, and an OpenTable outbound reservation integration point.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure OpenTable

1. Ask the restaurant owner or authorized OpenTable account administrator for Eylan's exact public reservation URL or approved widget embed details.
2. Add the verified URL to `.env.local`:

```env
NEXT_PUBLIC_OPENTABLE_URL=https://www.opentable.com/...
NEXT_PUBLIC_SITE_URL=https://eylanrestaurant.com
```

3. Restart the development server.
4. Test the link on desktop and mobile, and confirm it opens the correct Eylan restaurant profile.

Do not guess the OpenTable URL or use another restaurant's booking link.

## Before production launch

This project is a polished technical starting point, not an approved final representation of Eylan. Replace all illustrative stock photography and generic copy with assets and wording approved by the restaurant.

Confirm and add:
- Official address, phone number, email and current service hours.
- Approved menus, dish names, descriptions, prices and dietary/allergen details.
- Official restaurant photography and licensed video.
- Correct OpenTable reservation URL or approved widget.
- Official social links and Google Business Profile.
- Approved privacy/cookie notices and analytics consent configuration, as applicable.
- Correct social preview image at `public/images/og-cover.jpg`.
- Restaurant-approved SEO titles, descriptions and location information.

The current Restaurant structured data intentionally omits unknown address, telephone, opening hours, price range, and cuisine details. Add verified information before launch.

## Production checks

```bash
npm run lint
npm run build
npm run start
```

Test:
- All navigation and reservation links.
- Keyboard navigation and visible focus states.
- Mobile menu at common viewport sizes.
- Images, alt text, and image loading.
- Reduced-motion behavior.
- Page titles, canonical URLs, sitemap and robots.
- Lighthouse performance, accessibility, best practices and SEO.
- OpenTable booking flow end-to-end.

## Deployment

Deploy the repository to a Node.js-compatible host such as Vercel. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_OPENTABLE_URL` in the production environment. Configure the domain only after the owner authorizes the DNS change and the production build has passed testing.

Keep the current live website available until the replacement has been reviewed and launch is approved.
