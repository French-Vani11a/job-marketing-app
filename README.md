# ProLink Recruitment — Agency Website

A lightweight, static marketing website for a recruitment agency. Job seekers can submit their
details and CV, employers can submit staffing requests, and visitors can reach the company
directly on WhatsApp. There is no backend, database, or login — form submissions are handled by
a third-party form service (Formspree, Web3Forms, Getform, etc.).

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React icons
- Axios (form submission)

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```env
VITE_JOB_SEEKER_FORM_ENDPOINT=   # e.g. https://formspree.io/f/xxxxxxx
VITE_EMPLOYER_FORM_ENDPOINT=     # e.g. https://formspree.io/f/yyyyyyy
VITE_CONTACT_FORM_ENDPOINT=      # e.g. https://formspree.io/f/zzzzzzz
VITE_WHATSAPP_NUMBER=263XXXXXXXXX   # digits only, with country code, no + or spaces
```

Each form posts a `multipart/form-data` request (so the CV file uploads correctly) to its
configured endpoint. If an endpoint is left blank, the form shows a friendly error asking the
visitor to use WhatsApp instead, rather than failing silently.

Any endpoint that accepts `multipart/form-data` POST requests works, for example:
[Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), [Getform](https://getform.io).

## Branding

- Swap `public/logo.png` with your own logo (used in the top navigation and footer).
- Update the company name in [TopNav.tsx](src/components/TopNav.tsx) and
  [Footer.tsx](src/components/Footer.tsx).
- Colours are defined in [tailwind.config.js](tailwind.config.js) (`royal`, `emerald`, etc.).

## Build & Deploy

```bash
npm run build
```

This outputs a static `dist/` folder that can be deployed to Vercel, Netlify, Cloudflare Pages,
or any static host. Remember to configure the same environment variables in your hosting
provider's dashboard.
