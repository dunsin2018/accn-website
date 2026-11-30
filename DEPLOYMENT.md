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
The form in contact.html is built for Formspree but is not connected yet.
To activate it:
1. Create a form at https://formspree.io and copy its form ID.
2. In contact.html, replace `YOUR_FORM_ID` in the form action with that ID.
3. Submit a test inquiry and confirm it arrives, and that the sender lands on
   the thank-you page (the `_next` field already points there).

## Before wider promotion
1. Confirm ACCN contact details, board approvals and program wording.
2. Activate and test the Formspree contact form (above).
3. Configure the organizational domain and HTTPS, if a custom domain is adopted.
4. Review photography licenses and credits (IMAGE_SOURCES.md).
5. Test mobile behaviour, accessible navigation, form submissions and images.

This site does not imply incorporation, charity registration or a guaranteed
service capacity, and its wording must keep saying so until those are in place.
