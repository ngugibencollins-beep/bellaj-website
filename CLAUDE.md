# Bellaj Global Agency website: project notes for Claude Code

Read `docs/HANDOVER.md` first. It has the full history: what the client gave us, everything Bencollins asked for, each section and why it exists, facts and sources, image licences, the change rounds, and open questions.

## The client
Bellaj Global Agency, a study-abroad agency at Luther House, University Way, Nairobi.
Phone/WhatsApp 0717 741 400, email bellajglobalagency@gmail.com.
Destinations: Canada, UK, USA, Australia, Germany, UAE.
Their process (from their poster): Documentation, School Application, Secure Funding, Visa Application, Travel.
Tagline: "Connecting talents, building futures."
Built by BENCO (Bencollins, director). This is a concept draft to show the client on Friday, 4 Dec 2026. The client gave very little information, so some content is our proposal and must be confirmed with them.

## Goal of the site
Make Kenyan students and parents trust Bellaj and contact them. Every section ends in a WhatsApp chat or a call.
The audience includes people who are not comfortable with the internet: keep big buttons (44px or more), plain words, high contrast, and no hidden tricks.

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
- After changing CSS or JS, raise the ?v= number on their links in index.html so visitors get the new files.

## Still to do
1. Formspree: replace YOUR_FORM_ID in index.html (Bencollins does this himself).
2. Confirm with the client: that 0717 741 400 has WhatsApp, office hours, whether the first consultation is free, partner universities, licences, whether they also place people in jobs abroad, a Kiswahili version, and the domain name.
3. Get the high-resolution graduate photo from the client (the cut-out is small).
4. Optional: free student and campus photos for the 5 steps.
5. Before launch: make og:image a full web address once the domain is known; add a sitemap and the Google Business link. (Share image, home-screen icon and structured data are done.)
6. Ask the client for office hours and whether the first consultation is free.
