# Bellaj Global Agency website: full handover

This file covers everything done on this website so far, so any new session (Claude Code or a person) can continue without asking again. Written 7 December 2026.

---

## 1. Where everything is

- **Live preview (claude.ai artifact):** https://claude.ai/artifact/4SNifMqkbmgm7Vi7rmpbSL. Only Bencollins can open it while signed in, and he can share it with the Share button. Claude Code cannot open this link. This repo is the real source.
- **Code:** this repo. Plain HTML, CSS and JavaScript. No build step.
- **Project rules for Claude Code:** `CLAUDE.md` in the root.
- **Setup notes, photo credits and client questions:** `README.md`.

---

## 2. What the client gave us

The client (Bellaj Global Agency) gave very little information:

1. **A poster** titled "Study Abroad Onboarding Process" (the poster misspells it "On Boarding"). It shows:
   - 6 countries: Canada, UK, USA, Australia, Germany, UAE
   - 5 steps: Documentation → School Application → Secure Funding → Visa Application → Travel
   - Phone 0717 741 400, email bellajglobalagency@gmail.com, office at Luther House, University Way (Nairobi)
   - A smiling Black female graduate in a blue gown with a gold stole. We cut her out of the poster and use her in the hero.
2. **The logo:** a blue globe with gold continents, a gold and silver swoosh ring and a small star. Below it "BELLAJ" in a blue serif, "GLOBAL AGENCY" in gold, and the tagline "Connecting talents, building futures". **Rule: the logo is never changed.**
3. **A script.js** with a mobile menu and a Formspree contact form. Notes about it:
   - Its error message used a different, personal email. We changed this to bellajglobalagency@gmail.com everywhere.
   - A comment in it called the poster "Recruitment Services". With the tagline "Connecting talents", this suggests they may also place people in jobs abroad. To be confirmed.
   - We kept its logic and extended it in `js/script.js`.
4. **A OneDrive link** with "more info". It could not be opened (the site blocked access). Ask Bencollins or the client to send that file directly.

---

## 3. What Bencollins asked for

- A modern, **futuristic, techy** website, not a plain or "boring" HTML/CSS page.
- **Colours from the logo** (blue and gold). Don't change the logo; "play with" the header and logo instead.
- **Reasonable animations.**
- Must look good on **PC and phone** (he was on his phone during a power outage and checked everything through screenshots).
- **Research about 10 of the best websites** in this field first, so we don't build blind. Helper agents were sent, but they were stopped before reporting (see section 9).
- **Images**, chosen by us, that are free to use with no legal risk.
- **Easy to use for people who are not good with the internet.**
- **Helpful for the business**, not just good-looking. Think broadly about the customer.
- **Feedback round 2:** the footer was "too safe", so make it bolder. Centre some headings for variety. Make the forms better. When a country is clicked, show a real photo of that country (e.g. Washington, D.C. for the USA).
- **Feedback round 3:** make the bottom Call/WhatsApp buttons livelier. Make the giant gold "BELLAJ" visible on phones. Use the credit "Designed and created by BENCO". (Changed to "RyanTech" on 8 Dec 2026.)
- **Open idea from Bencollins:** maybe use school or campus photos instead of (or as well as) city photos. Our advice: keep city landmarks in the country section, because they answer "where will I live?". Add student or campus photos to the 5 steps. Use real university photos **only** for schools Bellaj actually works with, otherwise it looks like a false promise.

---

## 4. What was built, top to bottom

| Section | What it does | Why it helps the business |
|---|---|---|
| **Header** | A floating white glass bar with the logo emblem and wordmark, menu links and a gold "0717 741 400" call button. On phones there's a menu button with big links. | The phone number is always one tap away. |
| **Hero** | A dark royal-blue scene. A **spinning gold-on-blue globe** (the logo come alive) with an orbit ring like the logo swoosh and a twinkling star. **Flight routes** run from Nairobi (pulsing green dot) to Toronto, London, Washington, Sydney, Berlin and Dubai. The **graduate** stands in front, beside a glass "boarding pass" chip (NBO → YYZ LHR IAD SYD BER DXB). Headline: "Study abroad, guided step by step from Nairobi." Buttons: **Chat with us on WhatsApp** (gold) and **Find my best country**, plus a "Prefer to talk? Call…" line. | First impression is premium and international, with clear actions straight away. |
| **Flag bar** | "Where would you like to study?" followed by 6 big flag buttons. Each one opens that country in the comparison section. | One-tap entry for people who already know where they want to go. |
| **5 steps** | "Five steps from Nairobi to your first lecture." Each step shows **We:** (what Bellaj does) and **You bring:** (what the student brings). A line fills and a **plane moves along it as you scroll**, and the icons light up. The layout is horizontal on PC and vertical on phones. Button: "Start step 1 with us". | Turns the poster's process into something a parent can understand and trust. |
| **Compare countries** | Tabs with flags. Each country shows a **photo** with a place label (e.g. "Washington, D.C."), the flag, a short pitch, and facts: classes start, fees per year, work while studying, after you graduate, good to know. Button: "Ask us about [country]", which opens a pre-written WhatsApp message. If a photo is missing, a drawn gold landmark shows instead. | Answers the first questions people ask, then pushes them to WhatsApp. |
| **Find my country quiz** | 4 tap-only questions: study level, yearly budget in KSh, what matters most, when to start. Shows the **2 best-matching countries** with reasons, then "Send my answers on WhatsApp" (the answers are written into the message) and "Start again". | Captures leads that arrive already qualified. |
| **Document checklist** | 9 documents to tick, with a progress ring ("4 of 9"). The phone remembers the ticks. "Send my list on WhatsApp" sends what the student has and what is missing. | Gets students preparing and contacting Bellaj with useful info. |
| **Trust section** | A dark grid band with a glowing gold shield. "Choose an agent you can trust", with 4 tips: visit the office, get official receipts, check your admission with the university, nobody can promise a visa. | Parents fear fake agents. This builds trust honestly. |
| **FAQ** | 7 questions in tap-to-open boxes (KCSE C+ and lower, cost, IELTS, sponsors, how early to start, work while studying, office location). | Answers common worries before they become objections. |
| **Contact** | Four big contact rows (WhatsApp, call, email, visit/map). A "What happens after you contact us" guide in 3 numbered steps. A **call-back form** with a gradient header, fields with icons (name, phone, optional email), **tap chips** for country (with flags) and contact method (Call me / WhatsApp / Email), an optional message, a "Request my call back" button and a privacy line. Friendly checks run before sending. | Easy for non-technical users: no dropdowns, big targets. |
| **Footer** | Deep-blue gradient. A dotted flight line with a moving plane (NBO → The world). A white card with the logo, a short description and a WhatsApp button. Columns: Explore links, Study in (with flags), Visit us (with icons) and a Get directions button. A **giant gold gradient "BELLAJ"**, cropped at the bottom and made brighter and bigger on phones. Bottom bar: © year, "Designed and created by **BENCO**", and a gold back-to-top button. | Bold brand finish that still gives every contact route. |
| **Contact dock** | On phones, a floating glass bar with **Call us now / 0717 741 400** and **Chat with us / WhatsApp**: round icons, a shine sweep, a WhatsApp pulse ring and a wiggling phone icon. It **slides up only after the hero buttons scroll away**. On PC, a floating WhatsApp pill. | Contact is always one tap away without cluttering the hero. |

All WhatsApp buttons open `wa.me/254717741400` with a **pre-written message** that fits where the visitor tapped.

---

## 5. Design system

- **Colours:** royal blue `#1442c8`, mid `#0e33a8`, deep `#0a2786`, ink `#071d68`, gold `#e6a91f`, light gold `#f7cd5b`, deep gold `#a8730a`, silver `#d3d9e3`, ice white `#eef3fd`, text `#0c1a46`, muted text `#475577`.
- **Fonts:** Sora for headings and Manrope for body text, both stored locally in `fonts/`. Body text is 16.5–17px.
- **Section rhythm:** blue hero, white steps (dotted background), royal-blue countries, white quiz (gold-to-blue gradient border), ice-white checklist, deep grid trust band, ice-white FAQ, royal-blue contact, deep-blue footer. Headings are **centred** for steps, quiz, trust and FAQ; the others are left-aligned.
- **Accessibility:** buttons and inputs are 44–60px tall, focus outlines are visible (gold), the language is plain, the contrast is high, and every animation switches off when "reduce motion" is on.
- **Animations:** hero load sequence, spinning globe (pauses off screen), star twinkle, journey plane on scroll, country photo fade and zoom, quiz and checklist transitions, footer plane, and the dock's shine, pulse and wiggle.

---

## 6. Content and facts (checked December 2026)

Everything is in `js/data.js`. Re-check before going live, because these change often.

- **Canada:** intakes Jan, May and Sept. About CA$15k–40k a year. 24 hrs/week work off campus. Post-graduation work permit up to 3 years. Study permits are capped, so apply early.
- **UK:** intakes Sept and Jan. About £12k–38k a year. 20 hrs/week during term. Graduate visa of 2 years, **falling to 18 months for applications from January 2027**. Some universities accept KCSE English instead of IELTS.
- **USA:** intakes Fall and Spring. About US$20k–55k a year. 20 hrs/week on campus. OPT of 12 months, or up to 3 years for science and tech (STEM) degrees. US student visa rules changed in 2026 and some are being challenged in court. Interview at the US Embassy in Nairobi.
- **Australia:** intakes Feb and July. About A$20k–50k a year. 48 hrs per fortnight. Graduate visa of usually 2 years after a bachelor's or master's degree, or 3 years after a PhD.
- **Germany:** intakes Oct and Apr. Most public universities charge no tuition, only a semester fee. **Blocked account €11,904 a year (2026).** 140 full days or 280 half days of work a year. 18 months to look for a job after graduating.
- **UAE:** intakes Sept and Jan. About AED 35k–90k a year. Part-time work with university approval. Can look for work after graduating, and top graduates may get a Golden Visa. About 5 hours' flight from Nairobi.

**Quiz scoring** (in `data.js`): each answer adds points to countries. For example, a budget under KSh 1.5M favours Germany and the UAE, "close to home" favours the UAE, a master's favours Germany and the UK, and "work after graduating" favours Canada and Australia. The top 2 countries are shown, with the note "a quick guide, not an admission decision".

**Checklist:** passport, KCSE certificate or result slip, transcripts, birth certificate, passport photos, two recommendation letters, personal statement, proof of funds, English test results.

**Copy rules:** no invented testimonials, numbers, partner universities, licences or prices. "We do" lines in the steps are our proposal based on the poster, so confirm them with the client.

---

## 7. Images and licences

- `images/graduate.webp`: cut out of the client's poster with background removal (rembg). It's **low resolution**, so ask the client for the original photo.
- `images/logo*.webp`: from the client's logo. The white background was removed and the emblem and wordmark were cropped separately for the header and footer. The logo design is unchanged.
- `images/flags/*.svg`: flag-icons (MIT licence).
- `images/countries/*.jpg`: free **Unsplash licence**, cropped to 16:10 at 1400px. US Capitol by Andy Feliciotti, Toronto by Berkay Gumustekin, Westminster by Jacob Diehl, Sydney by Caleb, Brandenburg Gate by Ricardo Gomez Angel, Dubai by Sirav Talwar.
- `vendor/`: d3-array, d3-geo, topojson-client and the world-atlas land map, all open source.

---

## 8. Change history

1. **Draft 1:** full single page as described above, first version of each section. Facts checked. Screenshots shared.
2. **Round 2 (feedback: "too safe"):** new bold footer; contact form rebuilt with icons, chips and a gradient header; trust section moved to a dark grid band with a shield and gold icon circles; some headings centred; "What happens after you contact us" added; country photo slot with place label; USA city changed from New York to Washington, D.C.
3. **Round 3:** 6 country photos added (downloaded by Bencollins, since this workspace could not download them); livelier contact dock that slides in after the hero; brighter giant BELLAJ that fits phones; credit changed to "Designed and created by BENCO".
4. **Round 4 (7 Dec 2026, review pass, design kept as it was):**
   - **Every screen size fixed.** Tested at 320, 360, 390, 600, 768, 820, 960, 1024, 1180, 1280, 1440 and 1920 px, plus phones held sideways. No sideways scrolling anywhere.
     - Small laptops and iPads held sideways (about 961-1180 px): the menu used to wrap onto two lines. It now goes into the menu button, and the gold call button stays visible.
     - Tablets: all 6 country tabs fit (they were cut off); shorter country photo; steps centred; checklist side by side; contact rows in 2 columns; footer in 3 columns.
     - The Call + Chat dock now shows on tablets and sideways phones too. The footer has room at the bottom, so the dock and the desktop WhatsApp button no longer cover the back-to-top button.
     - iPhone notch and home bar respected (viewport-fit=cover with safe-area padding).
   - **Chat helper (new).** The WhatsApp button (bottom right on PC, "Chat with us" on phones) now opens a small chat panel instead of jumping straight to WhatsApp. It has a greeting, 6 topic buttons (choose a country, fees and budget, documents, visa, book an office visit, parent or sponsor) and a box to type a question. Each choice opens WhatsApp with the message already written. On phones it opens as a sheet from the bottom. Esc, the X or tapping outside closes it. Topics are in `js/data.js` (`chatTopics`). Without JavaScript the buttons are still plain WhatsApp links.
   - **FAQ:** an "Ask us your question" button after the questions (opens the chat with the typing box ready).
   - **Missing information added** (sources checked 7 Dec 2026):
     - "Money to show" for each country: Canada CA$23,448 living costs (from 1 Sept 2026, IRCC); UK £1,203 a month, or £1,570 in London, for up to 9 months, held 28 days (from 30 Nov 2026, UKVI); Australia A$29,710 a year (Home Affairs); USA the I-20 amount; Germany blocked account €11,904 (unchanged); UAE the university arranges the visa.
     - Checklist now has 11 documents: added Certificate of Good Conduct (DCI, eCitizen) and Medical check (some visas need one, e.g. a TB test).
     - 3 new FAQs: scholarships (Chevening, DAAD, Mastercard Foundation and university scholarships), "I don't have a passport yet", "What if my visa is refused?".
   - **Sharing and search:** WhatsApp/Facebook link preview (Open Graph tags + `images/og-cover.jpg` made from the logo), iPhone home-screen icon (`images/apple-touch-icon.png`), and business details for Google (LocalBusiness structured data).
   - **Small polish:** gold text selection colour, themed scrollbar, darker gold for the small "Step 1" and "Question 1 of 4" labels and darker form hints (both now pass contrast), `?v=4` on CSS/JS links so visitors get updates straight away (raise the number after each change).
   - **Not changed:** the logo, the spinning globe and hero, colours, fonts, section order, the footer BELLAJ.

---

## 9. Limits we hit (so nobody repeats them)

- The competitor-research helpers were **stopped before reporting**, so there is no written "top 10 websites" report yet. A fresh research pass is still worth doing.
- The OneDrive file could not be opened.
- Bencollins' `skills.md` file (from his laptop) was not found in the chat workspace.
- The chat workspace cannot download images from photo sites, so photos had to be attached manually.
- Uploading to this GitHub repo from claude.ai was refused until the Claude GitHub App is given access to `bellaj-global-agency`.

---

## 10. Questions for the client

New from round 4:
- Office hours (to show next to the address and in the chat panel).
- Is the first consultation free? If yes, say it in the hero. It is a strong reason to get in touch.
- The "We go through the refusal letter with you" FAQ answer and the chat topics are our proposal. Please confirm.

Write the answers here after the meeting.

- Do you also place people in jobs abroad? ("Connecting talents" and "Recruitment Services" suggest yes.) If so, add a "Work abroad" section.
- Is 0717 741 400 on WhatsApp? What are your office hours?
- Is the first consultation free?
- Which universities or colleges do you work with? (Only these can be named or shown.)
- Any licences, registrations or memberships to show?
- Real student stories and photos, with written permission?
- Do you want a Kiswahili version?
- Do you have a domain name (e.g. bellajglobal.co.ke)?
- Please resend the OneDrive file.
- The high-resolution graduate photo.

---

## 11. Suggested next steps (most useful first)

1. Add the client's answers from the meeting and adjust the content.
2. Connect Formspree. Bencollins puts in the form ID himself and never shares keys.
3. Add free student and campus photos to the 5 steps.
4. Add a "Work abroad" section if the client confirms recruitment.
5. Add student stories once there are real ones, with permission.
6. Add a Kiswahili toggle if wanted.
7. Before launch: change `og:image` in index.html to the full web address once the domain is known, add a sitemap and the Google Business profile link, and re-check the facts. Deploy on Cloudflare Pages and connect the domain. (The share image, home-screen icon and business details were added in round 4.)
8. Optional: move to React/Vite only if Bencollins asks (his other client sites use React/Vite).

---

## 12. Run and deploy

- **Run:** open `index.html` in a browser, or right-click it in VS Code and choose "Open with Live Server".
- **Check:** look at phone (390px), tablet (820px), iPad sideways (1024px) and desktop (1440px) after every visual change.
- **Deploy:** Cloudflare Pages → Create project → upload this folder (no build command, output folder `/`).

---

## Round 5 (15 December 2026): recruitment first

The client sent "Site Contents.docx": Bellaj is a recruitment agency. The home page was rebuilt around jobs and hiring, and the old home page became `study-abroad.html`. The address changed to Luther Plaza, Nyerere Road. See `CLAUDE.md` for how the new page works. Folder moved from Documents/LEWNTA to Documents/Bellaj/website.
