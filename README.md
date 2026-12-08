# Bellaj Global Agency website (round 4)

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser, or deploy the folder to Cloudflare Pages as it is.

## Files

- `index.html`: the page
- `css/style.css`: all styles (colours at the top)
- `js/data.js`: the content you will edit most: countries, quiz, checklist, FAQ
- `js/script.js`: menu, WhatsApp links, country tabs, quiz, checklist, journey line, contact form
- `js/globe.js`: the spinning gold globe in the hero
- `vendor/`: map libraries and world map data (stored locally, so nothing loads from outside)
- `fonts/`: Sora and Manrope, stored locally
- `images/`: logo pieces, the graduate cut out from the client's poster, and flags

## Before going live

1. Contact form: create a free form on formspree.io and replace `YOUR_FORM_ID` in `index.html`.
2. WhatsApp number: set in `js/script.js` (`WA_NUMBER = "254717741400"`). Confirm that this number uses WhatsApp.
3. Ask the client for the high-resolution graduate photo (the cut-out comes from the poster, so it is small).
4. Re-check the fees and visa facts in `js/data.js` before launch. They change often.
5. Optional photos (free Unsplash licence) found by the image helper:
   - Graduate: https://unsplash.com/photos/a-smiling-graduate-in-cap-and-gown-QfrTfjHzQIU
   - Berlin, Brandenburg Gate: https://unsplash.com/photos/a-large-building-with-brandenburg-gate-in-the-background-Py-J8IIthPs

## Questions for the client (Friday)

- Do you also place people in jobs abroad? (The tagline says "Connecting talents".) That could be a second section.
- Is 0717 741 400 on WhatsApp? Office hours?
- Do you charge for the first consultation?
- Any real student success stories or photos we can use, with permission?
- Partner universities, licences or registrations to show?
- Do you want a Kiswahili version?
- Domain name: do you have one (for example bellajglobal.co.ke)?

## What changed in round 4

See `docs/HANDOVER.md`, section 8. In short: fixed layouts for tablets and iPads, a new chat helper that leads to WhatsApp, "money to show" for each country, 2 more documents, 3 more FAQs, and link-preview and search details.

## Photo credits (free Unsplash licence)

- USA, US Capitol: Andy Feliciotti
- Canada, Toronto: Berkay Gumustekin
- UK, Westminster: Jacob Diehl
- Australia, Sydney: Caleb
- Germany, Brandenburg Gate: Ricardo Gomez Angel
- UAE, Dubai: Sirav Talwar
