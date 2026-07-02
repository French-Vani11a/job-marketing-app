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

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

The site works without any env vars set — forms will just show a friendly "not configured yet,
message us on WhatsApp" error instead of submitting. Follow the steps below to make them live.

---

## Setting Up the Forms

There are three forms on the site (Job Seeker, Employer, Contact), each posting to its own
endpoint so submissions land in separate inboxes/tables. All three forms only send text fields —
there's no file upload anywhere on the site anymore (see the CV note below), so any provider
that accepts a plain form POST works, no special file-handling support required.

**Note on CVs:** the Job Seeker form used to have a CV file upload, but Web3Forms' free plan
rejects any submission that includes a file attachment outright ("You are trying to use a Pro
feature") rather than just capping file size — so it was removed. The form now asks job seekers
to send their CV separately via WhatsApp or email after submitting their details (see the
callout on the Job Seekers page, right where the upload field used to be). If you upgrade to
Web3Forms Pro, or switch providers to one with free-tier file support (e.g. Formspree), you can
reintroduce a file field in `JobSeekers.tsx` and re-add file validation to `validation.ts`.

### Option A: Web3Forms (what this project is configured for)

Web3Forms uses **one fixed API endpoint** for everyone
(`https://api.web3forms.com/submit`), and routes each submission to the right inbox using an
**access key** field sent along with the form data instead of a unique URL per form. This
codebase already sends that access key automatically when it's set — see `submitForm.ts`.

1. Go to [web3forms.com](https://web3forms.com) and enter the email address you want
   submissions delivered to. No account/signup is required to get your first key — it's emailed
   to you instantly.
2. **Create three separate access keys** — one per form — so submissions from Job Seekers,
   Employers, and the Contact page can be told apart (and routed to different inboxes later if
   you want). You can request additional keys for other email addresses from the same page, or
   manage keys after creating a free account.
3. Set the endpoint to the same Web3Forms URL for all three forms, and put each access key in
   its matching variable:
   ```env
   VITE_JOB_SEEKER_FORM_ENDPOINT=https://api.web3forms.com/submit
   VITE_EMPLOYER_FORM_ENDPOINT=https://api.web3forms.com/submit
   VITE_CONTACT_FORM_ENDPOINT=https://api.web3forms.com/submit

   VITE_JOB_SEEKER_ACCESS_KEY=your-job-seeker-access-key
   VITE_EMPLOYER_ACCESS_KEY=your-employer-access-key
   VITE_CONTACT_ACCESS_KEY=your-contact-access-key
   ```
4. Each submission arrives by email with a subject line built from the form's own fields (see
   the `subject` field appended in each page's submit handler) — no extra dashboard
   configuration needed.
5. Optional: Web3Forms supports hCaptcha spam protection and custom redirect/auto-response
   emails — configurable from their site if you want them later; neither is required for the
   forms to work.
6. **Do not attach a file field to any form while on the free plan** — Web3Forms rejects the
   entire submission (`400 Bad Request`, "You are trying to use a Pro feature") if a
   `multipart/form-data` request includes a file part, even an empty/unused one in some cases.
   Text-only fields (which is everything the site currently sends) are unaffected.

### Option B: Formspree

1. Create a free account at [formspree.io](https://formspree.io).
2. Create **three separate forms** — e.g. "Job Seeker Applications", "Employer Requests",
   "Contact Enquiries". Using three forms (rather than one shared form) keeps submissions
   organized and lets you set different notification emails per form if needed.
3. Each form gets its own endpoint URL, shaped like `https://formspree.io/f/xxxxxxxx`. Copy each
   one into the matching variable in `.env` (leave the `VITE_*_ACCESS_KEY` vars blank — those are
   Web3Forms-only):
   ```env
   VITE_JOB_SEEKER_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
   VITE_EMPLOYER_FORM_ENDPOINT=https://formspree.io/f/yyyyyyyy
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/zzzzzzzz
   ```
4. In each form's Formspree dashboard settings, confirm the notification email address(es) are
   correct, and consider enabling reCAPTCHA/honeypot spam protection (Formspree has this
   built in under form settings).
5. Submit a test entry from the live site once deployed and confirm it arrives in your inbox
   before considering the form "done." Formspree's free tier does support file attachments if
   you reintroduce the CV upload field later — unlike Web3Forms, it isn't gated behind a paid
   plan, though submission/storage limits still apply.

### Option C: Getform

1. Create an account at [getform.io](https://getform.io) and create a form endpoint per use case.
2. Copy each form's unique endpoint URL into the matching `.env` variable (leave the
   `VITE_*_ACCESS_KEY` vars blank — those are Web3Forms-only).

### Validating your setup locally

After filling in `.env`, restart the dev server (`npm run dev` — Vite only reads `.env` on
startup) and submit each form once. You should see the success message in the UI and the
submission should appear in your form provider's dashboard within a few seconds.

---

## WhatsApp Number

```env
VITE_WHATSAPP_NUMBER=263771234567
```

- Digits only — no `+`, spaces, or dashes.
- Include the country code, and drop the leading `0` from the local number
  (e.g. Zimbabwe `077 123 4567` → `263771234567`).
- This single number powers every WhatsApp button on the site (nav, hero, Job Seekers,
  Employers, Contact, footer), each with a different pre-filled message.

---

## Branding

- Swap `public/logo.png` with your own logo (used in the top navigation and footer).
- Update the company name in [TopNav.tsx](src/components/TopNav.tsx) and
  [Footer.tsx](src/components/Footer.tsx).
- Colours are defined in [tailwind.config.js](tailwind.config.js) (`royal`, `emerald`, etc.).
- Update the contact details (phone, email, address, business hours) hardcoded in
  [Footer.tsx](src/components/Footer.tsx) and [Contact.tsx](src/pages/Contact.tsx).

---

## Deploying to Production

**Important:** Vite bakes environment variables into the JS bundle **at build time**, not at
runtime. If you add or change an env var in your hosting provider's dashboard after the first
deploy, you must trigger a new build/redeploy for the change to take effect — just saving the
variable is not enough.

Build command for all providers: `npm run build`
Output directory for all providers: `dist`

### Vercel

1. Import the repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects the Vite
   framework preset (build command and output directory are filled in automatically).
2. Go to **Project Settings → Environment Variables** and add the variables from
   `.env.example` with your real values (the three `VITE_*_ACCESS_KEY` vars only apply if
   you're using Web3Forms — leave them out otherwise).
3. Redeploy (Vercel does this automatically on the next push, or trigger manually from the
   dashboard) so the build picks up the variables.

### Netlify

1. Import the repo at [app.netlify.com](https://app.netlify.com/start).
2. Set **Build command**: `npm run build`, **Publish directory**: `dist`.
3. Go to **Site configuration → Environment variables** and add the variables from
   `.env.example` (again, the access key vars are Web3Forms-only).
4. Trigger a new deploy ("Trigger deploy → Clear cache and deploy site") after adding variables.

### Cloudflare Pages

1. Create a new Pages project from the repo at the
   [Cloudflare dashboard](https://dash.cloudflare.com).
2. Set **Build command**: `npm run build`, **Build output directory**: `dist`.
3. Go to **Settings → Environment variables** and add the variables from `.env.example` (set
   them for both "Production" and "Preview" environments if you want previews to work too).
4. Retry the deployment after saving variables.

### Any other static host

Run `npm run build` locally (with a `.env` file containing your real values) and upload the
contents of `dist/` — the build output is fully static HTML/CSS/JS with no server required.

---

## Post-Deploy Checklist

- [ ] Submit each of the three forms (Job Seeker, Employer, Contact) on the live site and
      confirm submissions arrive in your form provider's dashboard/inbox.
- [ ] Click every WhatsApp button and confirm it opens WhatsApp with the correct pre-filled
      message and the correct phone number.
- [ ] Check the site on an actual mobile phone, not just a resized browser window.
- [ ] Confirm `public/logo.png` and the company name/contact details reflect the real business,
      not the placeholder content.
- [ ] Re-check environment variables are set in the hosting dashboard and that the **latest**
      deploy was built after they were added (see the build-time note above).
