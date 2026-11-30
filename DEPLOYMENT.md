# ACCN Website - Deployment Guide

## Hosting
The site is hosted on GitHub Pages from the `main` branch of this repository:
https://dunsin2018.github.io/accn-website/

Pushing to `main` updates the live site automatically. There is no build step —
the site is plain HTML, CSS and JavaScript, with all images stored locally in `assets/`.

## Structure
- index.html: Homepage
- about.html, programs.html, leadership.html, get-involved.html, contact.html: Pages
- privacy.html, photo-credits.html, thank-you.html, 404.html: Supporting pages
- css/site.css: Styling
- js/site.js: Interactive behaviour
- assets/: ACCN branding and locally stored photographs
- IMAGE_SOURCES.md: Photography sources and licensing notes

## Contact form (Formspree)
The form in contact.html is connected to Formspree and live.
- Form name: "ACCN Website Inquiries"
- Form ID: `xbgovqkq` (endpoint https://formspree.io/f/xbgovqkq)
- Submissions are delivered to the ACCN inbox, accnnetwork.ca@gmail.com.
- The account is on Formspree's free plan (50 submissions per month).
- After submitting, senders land on the thank-you page (the `_next` field
  points there).
If the form is ever replaced, update the form action in contact.html with the
new form ID and submit a test inquiry to confirm delivery.

## Before wider promotion
1. Confirm ACCN contact details, board approvals and program wording.
2. ~~Activate and test the Formspree contact form~~ — done 30 November 2026.
3. Configure the organizational domain and HTTPS, if a custom domain is adopted.
4. Review photography licenses and credits (IMAGE_SOURCES.md).
5. Test mobile behaviour, accessible navigation, form submissions and images.

This site does not imply incorporation, charity registration or a guaranteed
service capacity, and its wording must keep saying so until those are in place.
