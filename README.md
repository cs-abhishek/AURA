# AURA Website

Premium, multi-page, production-ready static website for AURA Unisex Beauty Lounge.

## Stack

- Semantic HTML (multi-page)
- Single global stylesheet: assets/css/styles.css
- Reusable JS components + centralized data: assets/js

## Run locally

1. Open this folder in VS Code.
2. Use any static server (for ES modules), for example:
   - VS Code Live Server extension, or
   - `npx serve .`
3. Open index.html through the local server URL.

## Edit business details in one place

Update all business content and placeholders in:

- assets/js/site-data.js

This includes:

- Phone, WhatsApp, email, address, maps URL, social links
- Service categories and pricing
- Package pricing
- Testimonials
- FAQ
- Gallery images

## Important TODO items before launch

- Replace all TODO placeholders with verified Google Maps/business details.
- Add actual Google Maps embed URL in assets/js/site-data.js.
- Replace testimonial placeholders with verified public reviews.
- Replace legal drafts in privacy.html and terms.html with legal-reviewed text.
- Connect contact form to backend/email service.
- Add final production domain in JSON-LD schema on index.html.

## Accessibility and SEO included

- Semantic heading structure
- Keyboard-focus states
- Skip link
- Contrast-safe palette
- Unique title/description per page
- Local business schema starter (index.html)

## Notes

No factual business details were invented where the listing was not provided. Missing listing-derived fields are intentionally marked as TODO.
