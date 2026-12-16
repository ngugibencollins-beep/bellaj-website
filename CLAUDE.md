# Bellaj Global Agency website: project notes for Claude Code

Read `docs/HANDOVER.md` first. It has the full history: what the client gave us, everything Bencollins asked for, each section and why it exists, facts and sources, image licences, the change rounds, and open questions.

## The client
Bellaj Global Agency is a **recruitment and career agency** in Nairobi (client's own document, 15 Dec 2026, kept outside the repo in `../client-info/`). It places skilled, semi-skilled and senior staff in Kenya and abroad. Study abroad (from their first poster) is now a second page.
Address: Luther Plaza, Ground Floor, Nyerere Road, Nairobi. Email bellajglobalagency@gmail.com.
Phone: the poster says 0717 741 400, the new document says 0717 641 400. The site uses 0717 741 400 until the client confirms. To change it, replace both `0717 741 400` and `254717741400` in every .html and .js file, then remake images/og-jobs.jpg, which has the number in it.
Tagline: "Connecting talents, building futures." Built by Bencollins; footer credit goes to RyanTech.

## Goal of the site
Two kinds of visitor: people who need work, and employers who are hiring. Each must reach WhatsApp or a call quickly.
Many visitors are not comfortable with the internet: big buttons (44px or more), plain words, high contrast, no hidden tricks.

## Pages (round 5)
- `index.html`: recruitment home. Styles in css/style.css plus css/home.css. Words in js/home-data.js, behaviour in js/home.js.
  - Two doors: `body[data-mode]` is `work` or `hire`; elements with `data-for` show for one of them. `index.html#hiring` opens the employer side.
  - Job picker: 8 areas, roles and Swahili or everyday search words (`also`) are in js/home-data.js. Picks go into one WhatsApp message and into the form.
  - Section order: hero with badge and search, job picker, job scams, 5 steps, executive search, about, study abroad strip, FAQ, contact.
- `study-abroad.html`: the old home page (countries, quiz, checklist). Words in js/data.js. The notes below about flags, quiz and checklist are about this page.
- Roles are kinds of jobs, never "open jobs". Do not name countries they recruit for until the client lists them.

## Layout rules from Bencollins (15 Dec 2026)
- Do not leave the right side of the screen empty on laptops. Content is up to 1400px wide; use the full width, or centre it.
- Home hero: words in the middle, globe and badge on the left, worker on the right (from 1181px up; pictures go under the words on smaller screens). Pictures must never touch the words.
- Contact: heading, four ways in a row, form in the middle, then the three next steps in a row.
- Centre headings and groups such as executive search and the mission. Leave space only where it is needed.
- The two start buttons must invite a tap: the chosen one is gold with a tick, the other is solid white. Anyone in the world should understand the page.

## Stack
Plain HTML, CSS and JavaScript. No build step, no framework.
Open index.html directly, or use the VS Code Live Server extension. Deploy the folder as it is to Cloudflare Pages.
Everything loads locally (fonts, map data, libraries). Nothing is fetched from outside, so it also works offline.

## Files
- index.html: all sections and markup
- css/style.css: all styles. Colour and font variables are at the top in :root
- js/data.js: content you edit most (countries and facts, quiz questions and scoring, document checklist, FAQ, landmark drawings)
- js/script.js: menu, WhatsApp pre-filled links (data-wa attribute), chat helper (data-chat-open opens it; topics in data.js chatTopics), flag bar, country tabs and panel, quiz, checklist (saved in localStorage), FAQ, journey line on scroll, contact dock, Formspree form
- js/globe.js: the hero globe (d3-geo on a canvas, gold land on blue, flight routes from Nairobi, pauses when off screen, static when reduced motion is on)
- vendor/: d3-array, d3-geo, topojson-client and land-110m.js (world map data as a script)
- fonts/: Sora (headings) and Manrope (body) as woff2
- images/: logo pieces (logo.webp, logo-mark.webp, logo-wordmark.webp), graduate.webp (cut out from the client's poster), flags/ (flag-icons, MIT licence), countries/ (Unsplash photos, credits in README.md)

## Design decisions
- Brand colours from the logo: royal blue (#1442c8, deep #0a2786), gold (#e6a91f, light #f7cd5b), silver, ice white (#eef3fd).
- The idea: the logo's globe comes alive. Hero = spinning gold-on-blue globe, an orbit ring like the logo's swoosh, flights from Nairobi to the six cities, and the graduate standing in front.
- The logo itself is never changed. The header and footer use the emblem + wordmark side by side on a white card.
- Section order: hero with a flag bar, then 5 steps (a plane moves along the line as you scroll), compare countries (photo + facts), 4-question quiz, document checklist, trust tips (dark grid band), FAQ, contact (ways to reach + "what happens next" + call-back form), then the footer (flight line, link columns, giant gold BELLAJ, "Designed and created by RyanTech").
- The mobile contact dock (Call + WhatsApp) slides up after the hero buttons scroll out of view.
- Animations: hero load sequence, globe, journey plane, country photo fade-in, quiz and checklist feedback, the dock's shine and pulse. All of them turn off with prefers-reduced-motion.

## Rules
- Do not invent testimonials, statistics, partner universities, licences or prices for Bellaj.
- Country facts in js/data.js were checked in December 2026. Re-check them before going live.
- Do not read or copy API keys or tokens. Bencollins puts keys in place himself (for example the Formspree form ID).
- Keep the site working with no build step unless Bencollins asks to move it to React/Vite.
- After a visual change, check it at 390px (phone), 820px (tablet), 1024px (iPad sideways) and 1440px (desktop).
- Breakpoints in css/style.css: 1180px (menu moves into the menu button), 960px (tablet layout, Call + Chat dock), 760px (checklist stacks), 600px (phone layout, chat opens as a bottom sheet).
- After changing CSS or JS, raise the ?v= number on their links in index.html and study-abroad.html so visitors get the new files.

## Still to do
0. Ask the client: the right phone number, their National Employment Authority (NEA) licence number, which countries they recruit for, what candidates pay, and whether study abroad stays.
1. Formspree: replace YOUR_FORM_ID in index.html (Bencollins does this himself).
2. Confirm with the client: that 0717 741 400 has WhatsApp, office hours, whether the first consultation is free, partner universities, licences, whether they also place people in jobs abroad, a Kiswahili version, and the domain name.
3. Get the high-resolution graduate photo from the client (the cut-out is small).
4. Optional: free student and campus photos for the 5 steps.
5. Before launch: make og:image a full web address once the domain is known; add a sitemap and the Google Business link. (Share image, home-screen icon and structured data are done.)
6. Ask the client for office hours and whether the first consultation is free.

## Styling round, 16 Dec 2026 (Bencollins: "style it better, and easy to use")

- One search box only (under the hero). It filters the job picker live. Do not add a second one.
- Job picker = 8 photo tiles; tapping one opens its jobs right under that row. Picked jobs turn gold with a tick, and the tile shows "2 picked".
- "What we do" = two photo cards, "If you need work" and "If you are hiring". All 7 services from the client's document are there.
- Footer: logo, then the tagline big in white and gold, the plane line, then 4 short columns. The cut-off BELLAJ was removed because he said the footer was badly styled. Same footer on both pages.
- Phones: executive search shows the icon beside the words, so the page stays short.
- Trust (he wants any stranger to trust the site): office address with directions in the hero, scam checks straight after the job picker. Only real facts, never invented reviews or numbers.
- Photos: mostly African people, so visitors trust the site (Bencollins, 16 Dec 2026). No photos that show another company's logo.
