# Azile Mhlophe – School of Legal Mastery

Information website for https://www.legalmastery.co.za (React + Vite, hosted on Netlify).

## Run locally
    npm install
    npm run dev

## Edit content
All principal website copy, tutorial options, modules and contact details live in `src/siteData.js`. Tutorial availability and fees are confirmed through enquiries.

## Deploy
Pushing to `main` on GitHub auto-deploys on Netlify. The `registration` form is configured and verified to email submissions to `azilemhlophe@gmail.com`. Form notification recipients are managed by Netlify and cannot be set in this site's source files.

## SEO
Page titles, descriptions, canonical URLs and social metadata are managed in `src/components/Seo.jsx`. The sitemap and crawler directives are in `public/sitemap.xml` and `public/robots.txt`; update their canonical domain if the site URL changes.
