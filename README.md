# Ranjithkumar Murugan — Portfolio

An animated, responsive single-page developer portfolio. Designed in **Claude Design**
and exported as a self-contained static site.

**Live site:** https://ranjithkumar.duckdns.org/ (hosted on Oracle Cloud, HTTPS via Let's Encrypt)

## Sections

Home · About · Skills · Projects · Experience · Education · Certifications ·
Achievements · Hobbies · Career Growth · Contact — plus a separate Resume page.

## Tech

- Static HTML + CSS, powered by the Claude Design `dc-runtime` (`support.js`)
- Design-system components and motion graphics (`_ds_bundle.js`, `motion.js`, `fx.js`, `image-slot.js`)
- Content lives in [`portfolio-data.js`](portfolio-data.js) — edit that file to update the site
- React / ReactDOM / Babel are loaded at runtime from the unpkg CDN

## Run locally

```bash
python -m http.server 8080
# then open http://localhost:8080/
```

Any static file server works. The entry point is `index.html` (a copy of `Portfolio.dc.html`).

## Deployment

Served as static files by nginx on an Oracle Cloud compute instance. To update:
push changes, pull on the server, and reload nginx.
