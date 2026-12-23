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

## Contact form (AppDeploy)
All 15 general-inquiry topics use the same public endpoint, without visitor sign-in: https://api-v2.appdeploy.ai/app/accn-education-workforce-intake-3j5vx2/api/inquiries.
Submissions are saved in a private database and the verified ACCN staff mailbox (accnnetwork.ca@gmail.com) receives an email notification with the sender’s supplied name and email, full inquiry message, topic, reference, received timestamp, and reply-to address (if valid). The staff-only Website inquiries view shows the message, sender, notification status, retry control and test cleanup. Email failures do not erase saved inquiries. No general-inquiry acknowledgement email is sent to the visitor; the website confirms the saved reference instead.
Alternate form: https://accn-education-workforce-intake-3j5vx2.v2.appdeploy.ai/#inquiry
The old Formspree endpoint is no longer used by the public website. Any earlier inquiries must be checked separately in the previous Formspree dashboard.

## Before wider promotion
1. Confirm ACCN contact details, board approvals and program wording.
2. Verify a saved inquiry and the ACCN inbox notification.
3. Configure the organizational domain and HTTPS, if a custom domain is adopted.
4. Review photography licenses and credits (IMAGE_SOURCES.md).
5. Test mobile behaviour, accessible navigation, form submissions and images.

ACCN is a registered nonprofit, not a registered charity. The website does not guarantee service capacity or charitable receipting.
