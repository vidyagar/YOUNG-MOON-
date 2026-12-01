# Young Moon Travels

A responsive three-page static website for Young Moon Travels. It uses plain HTML, CSS, and JavaScript with no framework, package manager, dependencies, or build step.

Page content and SEO metadata live in the HTML files. Shared responsive styling is in `site.css`; `site.js` handles the mobile menu, trip-date validation, and WhatsApp links and form.

## Pages

- `index.html` — homepage, booking enquiry form, fleet preview, destinations, services, testimonials and FAQ.
- `about-us.html` — introduction, mission, vision, travel philosophy and service coverage.
- `our-fleet.html` — available vehicle information, comparison and WhatsApp recommendation enquiry.

The pages link directly to each other, so they work on Netlify, GitHub Pages, Apache, and other static hosts without SPA route rewrites.

## Run locally

Open `index.html` in a browser, or serve this folder over HTTP. For example, with Python installed:

```powershell
Set-Location D:\PERSONAL\Young-Moon-Travels
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Configure before launch

- `config.js` sets the WhatsApp number to `919994405955` (India +91, local number 9994405955). Update it there if the enquiry number changes.
- Replace the example domain in the canonical links, Open Graph URLs, JSON-LD, `robots.txt`, and `sitemap.xml` with the production domain.
- Replace testimonial placeholders only with real reviews shared with permission.
- Confirm each vehicle's available variant, seating, luggage space and features with the business before publishing precise specifications.
- Add the actual social profile links and review the privacy and terms notes in the footer.
- Confirm that remote photography is licensed and appropriate for production, or replace it with approved Young Moon Travels images.

## Assets and deployment

Shared styling, scripts, phone configuration, SVG icon sprite, and fleet imagery sit beside the HTML pages or in `assets/fleet/`. The logo PNGs use the supplied Young Moon wordmark and emblem with the photographed wall background removed: `logo-horizontal.png` for the header, `logo-white.png` for the dark footer, `ymt-logo.png` for the compact mark, and `favicon.png` for the browser tab. Upload all three HTML pages and all CSS, JavaScript, image, SVG, `robots.txt`, and `sitemap.xml` files to the repository or hosting document root. Relative paths support GitHub Pages project sites such as `/moon/`. No build or dependency installation is needed.

The booking form validates trip details and opens an editable, prefilled WhatsApp message. It does not submit, store, or confirm a booking.

### Fleet card images

The five fleet cards use the vehicle images supplied for this project, stored locally in `assets/fleet/`: `innova-crysta.jpg`, `innova-hycross.jpg`, `urbania.jpg`, `tempo-traveller.jpg`, and `sedan.jpg`.
