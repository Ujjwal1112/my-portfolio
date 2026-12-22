# Ujjwal Shrestha — Personal Portfolio

A fast, static, single-page portfolio for **Ujjwal Shrestha** — Cargo Sales & Operations Manager based in Kathmandu, Nepal. Built with plain HTML, CSS and vanilla JavaScript: no build step, no frameworks, no backend.

**Live domain:** [shrestha-ujjwal.com.np](https://shrestha-ujjwal.com.np)

## Highlights

- **Editorial air-cargo design** — navy, lime and coral palette with warm paper light theme, Manrope + Instrument Serif + DM Mono typography.
- **Light / dark theme** — toggle in the header, remembers your choice, respects system preference on first visit.
- **Interactive cargo workflow** — five-step "How I move cargo" tabs that update a live-style air waybill card (illustrative, not real operational data).
- **Experience role tabs** — switch between current and past roles without leaving the page.
- **Capabilities bento** — pointer-reactive spotlight cards on desktop.
- **Filterable credentials** — filter education, training and certifications; live item count.
- **Live Kathmandu clock** (NPT) and animated stats.
- **Command palette** — press `Ctrl/Cmd + K` to jump to sections, copy the email, open LinkedIn, switch theme or print.
- **Contact form → email draft** — validates on the client and opens the visitor's email app with a pre-filled message. Nothing is sent or stored on a server.
- **Print / save as PDF** — a dedicated print stylesheet expands every tab and credential card so the page prints as a clean résumé.
- **Accessible & responsive** — keyboard-operable tabs and palette, focus states, reduced-motion support, full-screen mobile menu, custom 404 page.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The full single-page site (sections, metadata, JSON-LD Person schema, OG/Twitter tags). |
| `style.css` | All styles: design tokens, light/dark themes, responsive breakpoints, print styles. |
| `script.js` | All interactions: theme, clock, tabs, filters, palette, form validation, reveals, parallax. |
| `assets/ujjwal-photo.jpg` | Portrait photo used in the hero card (4:5 crop recommended). |
| `assets/favicon.svg` | "US" monogram favicon. |
| `404.html` | Custom "page not found" page served by GitHub Pages. |
| `site.webmanifest` | Web app manifest (name, theme color, icon). |
| `robots.txt`, `sitemap.xml` | Search engine directives for the custom domain. |
| `CNAME` | Custom domain for GitHub Pages (`shrestha-ujjwal.com.np`). |
| `.nojekyll` | Tells GitHub Pages to serve files as-is without Jekyll processing. |

## Deploy on GitHub Pages

1. Push the contents of this folder to the root of the `main` branch of the repository.
2. In **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Make sure the custom domain `shrestha-ujjwal.com.np` is set under **Custom domain** and DNS points to GitHub Pages.
4. Commit and push — GitHub Pages redeploys automatically within a minute or two.

No build command or workflow is needed. Everything is static.

## Editing content

- **Text, links, sections:** edit `index.html`. Key IDs are `#about`, `#approach`, `#experience`, `#capabilities`, `#credentials` and `#contact`.
- **Email and LinkedIn:** the address `ujjwalshrestha317@gmail.com` and profile URL appear in `index.html` (links, contact section) and in `script.js` (the `EMAIL` and `LINKEDIN` constants at the top).
- **Photo:** replace `assets/ujjwal-photo.jpg` (keep the same filename).
- **Fonts and colors:** Google Fonts are loaded in `<head>`; color tokens live at the top of `style.css`.
- **Analytics or extras:** none are included by default; add any snippet before `</body>` if needed.

## Notes

- The contact form is client-side only and opens a `mailto:` draft. GitHub Pages cannot process forms server-side; to collect messages directly, connect a third-party form service later.
- The "waybill" and route details in the cargo workflow are clearly labelled illustrative and are not real shipment data.
- Check education dates, certification titles and role details before sharing the page as a formal CV.
- Fonts load from Google Fonts when online; system fallbacks are defined in CSS.
