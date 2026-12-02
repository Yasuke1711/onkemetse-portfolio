# Onkemetse Khavara · Portfolio

A personal developer portfolio and web-development showcase for Onkemetse Khavara. The project uses the clean section-led structure of the JavaScript Mastery portfolio tutorial as a reference, with an independently implemented Next.js application.

## Stack

- Next.js 16.4.6 (App Router)
- React 19.3.1
- TypeScript
- Tailwind CSS 4.3.5 (PostCSS integration)
- Motion for React

## Getting started

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Available scripts

```bash
npm run dev       # local development
npm run build     # production build
npm run start     # run production build
npm run lint      # ESLint
npm run typecheck # TypeScript check
```

## Project structure

```text
src/
  app/
    api/rates/route.ts
    contact/page.tsx
    portfolio/page.tsx
    services/page.tsx
    terms/page.tsx
    work/[slug]/page.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    contact-form.tsx
    contact-sidebar.tsx
    currency-provider.tsx
    portfolio.tsx
    pricing-cards.tsx
    project-showcase.tsx
  data/
    projects.ts
    services.ts
```

## Notes before publishing

- The project and demo catalogue deliberately distinguishes **Selected work** from **Concept demos**. Do not present concept websites as commissioned client work.
- Some portfolio entries are initial records and need approved screenshots, precise project descriptions and live URLs before launch.
- Replace or curate the remote Unsplash photographs with properly licensed assets for the final demos. The current images are visual placeholders.
- The global currency selector is shared across the site and remembers the visitor’s choice. Indicative exchange rates come from `/api/rates`, backed by ExchangeRate-API Open Access (`open.er-api.com`); the server caches the source response for 24 hours. Converted website package prices are rounded to sensible commercial increments. BWP remains the base price currency, and each proposal confirms the actual quotation currency and amount. Provider attribution is retained in the pricing section. Zimbabwe Gold (ZiG / ZWG) may not be available from the rate provider and can be quoted on request.
- Zimbabwe Gold (ZiG / ZWG) may not be available from the exchange-rate provider. USD remains available as an alternative display currency.
- The homepage keeps a compact selected-work preview and links to the dedicated `/portfolio` collection. The `/contact` route remains a separate multi-step project enquiry page. The multi-section form uses the official `@formspree/react` integration with Form ID `mbgoekge`. Set the form's notification recipient to `darynnparker@gmail.com` in the Formspree dashboard. No custom domain or Vercel email secrets are required. Submissions are retained in the Formspree dashboard, subject to the account plan.
- Canonical and social-sharing metadata currently use `https://onkemetse-portfolio.vercel.app`. Update this when a custom production domain is selected.
- Do not reuse the original tutorial author's Sanity project ID, dataset or credentials. A separate Sanity project can be configured later if a CMS becomes useful.

## Design direction

The portfolio includes Home, About, Portfolio, Services, Skills, Contact and Project Terms routes. The homepage shows a compact selection of featured projects, while `/portfolio` contains the full filtered collection and individual case-study links. The Services page carries service descriptions, website starting prices, the project process and payment overview; the Contact route remains a separate multi-step project enquiry. Currency preference is shared across routes and persisted between visits.

## Phase two additions

- The full project collection lives at `/portfolio`; individual case studies live at `/work/mckay-plant-hire`, `/work/the-grand-house` and `/work/little-acacia`.
- A print-ready CV is available at `/cv`, with a browser print/save-to-PDF action.
- The contact form uses the official `@formspree/react` integration with Form ID `mbgoekge`. Set the form's notification recipient to `darynnparker@gmail.com` in the Formspree dashboard. No custom domain or Vercel email secrets are required. Submissions are retained in the Formspree dashboard, subject to the account plan.
- Canonical metadata, social-sharing metadata, structured person data, robots rules and a sitemap are included.
- Website concepts remain explicitly labelled as concepts. Their sample rates, inventory, room details and enquiry interactions are not represented as live booking services.
