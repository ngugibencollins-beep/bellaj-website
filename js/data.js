// ==========================================
// BELLAJ GLOBAL AGENCY - SITE CONTENT
// Edit countries, quiz, checklist and FAQ here.
// Facts last checked: 7 December 2026 (money-to-show figures: IRCC, UKVI, Home Affairs, German Foreign Office).
// ==========================================
window.BELLAJ = {
  countries: [
    {
      id: "canada", name: "Canada", short: "Canada", flag: "ca", city: "Toronto", coords: [-79.38, 43.65], place: "Toronto", photoAlt: "Toronto skyline with the CN Tower",
      tagline: "Friendly cities, strong colleges and a clear path to work after you graduate.",
      why: "Good colleges for diplomas and degrees, and you can work after you graduate.",
      facts: [
        ["Classes start", "January, May and September"],
        ["Fees per year", "About CA$15,000 to 40,000. Colleges usually cost less than universities."],
        ["Money to show", "CA$23,448 for your first year of living costs, plus your first year's fees and travel"],
        ["Work while studying", "Up to 24 hours a week off campus during classes"],
        ["After you graduate", "A work permit of up to 3 years, depending on your course"],
        ["Good to know", "Study permits are limited each year, so apply early."],
      ],
    },
    {
      id: "uk", name: "United Kingdom", short: "UK", flag: "gb", city: "London", coords: [-0.13, 51.51], place: "London", photoAlt: "Big Ben and the Houses of Parliament in London",
      tagline: "Shorter courses: most bachelor's degrees take 3 years and many master's degrees take 1 year.",
      why: "Short, respected degrees, so you finish sooner and spend less on living costs.",
      facts: [
        ["Classes start", "September (main intake) and January"],
        ["Fees per year", "About £12,000 to 38,000, depending on the university and course"],
        ["Money to show", "£1,203 a month for living costs (£1,570 in London) for up to 9 months, plus unpaid fees. It must stay in the bank for 28 days."],
        ["Work while studying", "Up to 20 hours a week during term, for degree students"],
        ["After you graduate", "Graduate visa of 2 years. It falls to 18 months for applications from January 2027."],
        ["Good to know", "Some universities accept a good KCSE English grade instead of IELTS."],
      ],
    },
    {
      id: "usa", name: "United States", short: "USA", flag: "us", city: "Washington", coords: [-77.04, 38.9], place: "Washington, D.C.", photoAlt: "The US Capitol in Washington, D.C.",
      tagline: "World-famous universities, flexible courses and scholarships for strong students.",
      why: "Top universities and scholarships for students with strong grades.",
      facts: [
        ["Classes start", "August or September (Fall) and January (Spring)"],
        ["Fees per year", "About US$20,000 to 55,000. Scholarships can lower this."],
        ["Money to show", "The full first-year cost written on the I-20 form your university sends you"],
        ["Work while studying", "Up to 20 hours a week on campus during term"],
        ["After you graduate", "OPT lets you work for 12 months, or up to 3 years after a science or tech degree"],
        ["Good to know", "US student visa rules changed in 2026 and some are being challenged in court. We help you prepare for your interview at the US Embassy in Nairobi."],
      ],
    },
    {
      id: "australia", name: "Australia", short: "Australia", flag: "au", city: "Sydney", coords: [151.21, -33.87], place: "Sydney", photoAlt: "The Sydney Opera House by the harbour",
      tagline: "Sunny, safe cities with strong universities and practical vocational courses.",
      why: "Strong universities and practical courses, with work rights after you graduate.",
      facts: [
        ["Classes start", "February and July"],
        ["Fees per year", "About A$20,000 to 50,000, depending on the course"],
        ["Money to show", "A$29,710 for a year of living costs, plus your fees and travel"],
        ["Work while studying", "Up to 48 hours every two weeks during term"],
        ["After you graduate", "A graduate visa of usually 2 years after a bachelor's or master's degree, or 3 years after a PhD"],
        ["Good to know", "Visa rules check that you are a genuine student, so your study plan matters."],
      ],
    },
    {
      id: "germany", name: "Germany", short: "Germany", flag: "de", city: "Berlin", coords: [13.4, 52.52], place: "Berlin", photoAlt: "The Brandenburg Gate in Berlin",
      tagline: "Little or no tuition at public universities. Best for master's students and those ready to learn German.",
      why: "Public universities charge little or no tuition, especially for master's degrees.",
      facts: [
        ["Classes start", "October (winter) and April (summer)"],
        ["Fees per year", "Most public universities charge no tuition, only a small semester fee"],
        ["Money you must show", "A blocked bank account of €11,904 a year (the 2026 amount) for living costs"],
        ["Work while studying", "Up to 140 full days or 280 half days a year"],
        ["After you graduate", "Up to 18 months to look for a job"],
      ],
    },
    {
      id: "uae", name: "United Arab Emirates", short: "UAE", flag: "ae", city: "Dubai", coords: [55.27, 25.2], place: "Dubai", photoAlt: "Dubai skyline with the Burj Khalifa",
      tagline: "Close to home, safe and modern, with branch campuses of UK, Australian and other universities.",
      why: "About 5 hours from Nairobi, with international degrees at lower cost.",
      facts: [
        ["Classes start", "September and January. Some schools have more intakes."],
        ["Fees per year", "About AED 35,000 to 90,000, depending on the university"],
        ["Money to show", "Your university usually arranges your student visa. Ask us what proof of money it needs."],
        ["Work while studying", "Part-time work is possible with your university's approval"],
        ["After you graduate", "You can look for work there. Top graduates may get a long-term Golden Visa."],
        ["Good to know", "Flights from Nairobi take about 5 hours."],
      ],
    },
  ],

  quiz: [
    {
      q: "What do you want to study?", short: "Level",
      options: [
        { label: "Diploma or certificate", pts: { canada: 3, australia: 3, uae: 1 } },
        { label: "Bachelor's degree", pts: { usa: 2, uk: 2, canada: 1, australia: 1, uae: 2 } },
        { label: "Master's degree", pts: { germany: 3, uk: 3, canada: 1, australia: 1, usa: 1 } },
        { label: "I'm not sure yet", pts: {} },
      ],
    },
    {
      q: "How much can you spend on school fees each year?", short: "Budget",
      options: [
        { label: "Under KSh 1.5 million", pts: { germany: 4, uae: 2 } },
        { label: "KSh 1.5 to 3 million", pts: { uae: 3, canada: 2, germany: 2, australia: 1 } },
        { label: "KSh 3 to 5 million", pts: { uk: 2, canada: 2, australia: 2, usa: 1 } },
        { label: "Over KSh 5 million", pts: { usa: 3, uk: 2, australia: 2 } },
      ],
    },
    {
      q: "What matters most to you?", short: "Priority",
      options: [
        { label: "Low fees", pts: { germany: 3, uae: 2 } },
        { label: "Working after I graduate", pts: { canada: 3, australia: 3, uk: 1, germany: 1 } },
        { label: "Staying close to home", pts: { uae: 4 } },
        { label: "A famous university", pts: { usa: 3, uk: 3 } },
      ],
    },
    {
      q: "When do you want to start?", short: "Start",
      options: [
        { label: "In the next 6 months", pts: { uae: 1, uk: 1 } },
        { label: "In 6 to 12 months", pts: {} },
        { label: "In more than a year", pts: { germany: 1, usa: 1 } },
        { label: "I'm not sure yet", pts: {} },
      ],
    },
  ],

  checklist: [
    { id: "passport", name: "Valid passport", hint: "No passport yet? Apply early on eCitizen." },
    { id: "kcse", name: "KCSE certificate or result slip", hint: "Your original and a copy" },
    { id: "transcripts", name: "Transcripts", hint: "From college or university, if you studied after high school" },
    { id: "birth", name: "Birth certificate", hint: "Original and a copy" },
    { id: "photos", name: "Passport photos", hint: "Recent passport-size photos" },
    { id: "letters", name: "Two recommendation letters", hint: "From a teacher, lecturer or employer" },
    { id: "statement", name: "Personal statement", hint: "A short essay about you and your goals. We help you write it." },
    { id: "funds", name: "Proof of funds", hint: "Bank statements or a letter from your sponsor" },
    { id: "english", name: "English test results", hint: "IELTS, TOEFL or PTE, if your school asks for one" },
    { id: "goodconduct", name: "Certificate of Good Conduct", hint: "Police clearance from the DCI, applied for on eCitizen. Some schools and visas ask for it." },
    { id: "medical", name: "Medical check", hint: "Some visas need a medical exam or TB test at an approved clinic. We tell you if yours does." },
  ],

  faq: [
    ["Can I study abroad with a C+ or lower in KCSE?", "Often, yes. Many countries offer diploma, foundation or pathway courses that lead to a degree. Bring your result slip to our office and we will show you the options that fit your grade."],
    ["How much does it cost to study abroad?", "It depends on the country, the school and the course. Public universities in Germany charge little or no tuition, while some US universities cost over KSh 5 million a year. Living costs come on top. We help you plan a budget before you apply."],
    ["Do I need IELTS?", "Most schools and visas ask for an English test such as IELTS, TOEFL or PTE. Some schools accept a good KCSE English grade instead. We will tell you what your chosen school accepts."],
    ["Can my parents or a sponsor pay my fees?", "Yes. A parent, relative or sponsor can support you. The embassy will want to see bank statements and a letter showing they can pay. We help you prepare these."],
    ["How early should I start?", "Start 6 to 12 months before your classes begin. Applications, funding and visa appointments all take time, and popular courses fill up."],
    ["Can I work while I study?", "In most of these countries, yes, for a limited number of hours. See the country guide above for each country's rules."],
    ["Are there scholarships for Kenyan students?", "Yes, but places are limited, so apply early. Well-known ones include Chevening in the UK (for master's), DAAD in Germany and the Mastercard Foundation Scholars Program, plus scholarships from the universities themselves. We help you find the ones you qualify for."],
    ["I don't have a passport yet. Can I still start?", "Yes. Come and see us and we will start with your plan and your school choices. Apply for your passport on eCitizen as soon as you can, because you need it for applications and the visa."],
    ["What happens if my visa is refused?", "Don't panic. The refusal letter says why. Bring it to us: we go through the reasons with you and help you decide whether to fix the gaps and apply again."],
    ["Where is your office?", "We are at Luther Plaza, Ground Floor, Nyerere Road, Nairobi. Call 0717 741 400 before you come and we will be ready to meet you."],
  ],

  // Topics in the chat helper (bottom-right on PC, "Chat with us" on phones)
  chatTopics: [
    { label: "Help me choose a country", msg: "Hello Bellaj, I need help choosing the best country to study in." },
    { label: "Fees and my budget", msg: "Hello Bellaj, I would like to know what studying abroad costs. My budget per year is about: " },
    { label: "Which documents do I need?", msg: "Hello Bellaj, please tell me which documents I need to start my application." },
    { label: "Help with my student visa", msg: "Hello Bellaj, I need help with my student visa." },
    { label: "Book a visit to your office", msg: "Hello Bellaj, I would like to visit your office at Luther Plaza. When can I come?" },
    { label: "I am a parent or sponsor", msg: "Hello Bellaj, I am a parent or sponsor. I would like to understand how you help students study abroad." },
  ],

  // Landmark line art for each country panel
  art(id) {
    const g = `<defs><linearGradient id="lm-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cd5b" stop-opacity=".55"/><stop offset="1" stop-color="#f7cd5b" stop-opacity=".05"/></linearGradient></defs>`;
    const back = `<g fill="rgba(160,190,255,.12)"><rect x="10" y="130" width="34" height="70"/><rect x="50" y="110" width="26" height="90"/><rect x="300" y="120" width="30" height="80"/><rect x="336" y="140" width="40" height="60"/><rect x="380" y="105" width="22" height="95"/></g>`;
    const s = `fill="url(#lm-${id})" stroke="#f7cd5b" stroke-width="2" stroke-linejoin="round"`;
    const shapes = {
      canada: `<path ${s} d="M195 200 L198 70 L202 70 L205 200 Z"/><ellipse ${s} cx="200" cy="78" rx="16" ry="8"/><ellipse ${s} cx="200" cy="52" rx="7" ry="4"/><path stroke="#f7cd5b" stroke-width="2" d="M200 48 V8"/><path ${s} d="M120 200 V140 h26 v60 M240 200 V150 h30 v50"/>`,
      uk: `<path ${s} d="M60 200 V158 h120 v42 M70 158 v-10 M95 158 v-10 M120 158 v-10 M145 158 v-10 M170 158 v-10"/><path ${s} d="M188 200 V70 h28 v130 Z"/><circle ${s} cx="202" cy="88" r="9"/><path ${s} d="M186 70 L202 26 L218 70 Z"/><path stroke="#f7cd5b" stroke-width="2" d="M202 26 V10"/>`,
      usa: `<path ${s} d="M184 200 V84 h36 v116 Z M190 84 V62 h24 v22 M195 62 V46 h14 v16"/><path stroke="#f7cd5b" stroke-width="2" d="M202 46 V8"/><path ${s} d="M120 200 V120 h30 v80 M250 200 V100 l14 -14 l14 14 v100"/>`,
      australia: `<path ${s} d="M110 200 Q140 120 196 104 Q170 150 178 200 Z"/><path ${s} d="M160 200 Q196 100 256 86 Q226 140 232 200 Z"/><path ${s} d="M214 200 Q250 120 300 118 Q276 160 282 200 Z"/><path stroke="#f7cd5b" stroke-width="2" fill="none" d="M96 200 H310"/>`,
      germany: `<path ${s} d="M120 200 V120 h160 v80"/><path ${s} d="M112 120 h176 v-18 H112 Z M140 102 V86 h120 v16"/><path stroke="#f7cd5b" stroke-width="3" d="M140 200 V122 M166 200 V122 M192 200 V122 M218 200 V122 M244 200 V122 M262 200 V122"/><path ${s} d="M188 86 q12 -26 24 0 Z"/>`,
      uae: `<path ${s} d="M186 200 V150 L190 150 V110 L194 110 V70 L197 70 V36 L200 8 L203 36 V70 L206 70 V110 L210 110 V150 L214 150 V200 Z"/><path ${s} d="M110 200 V138 h30 v62 M260 200 V128 q16 -20 32 0 v72"/>`,
    };
    return `<svg class="land" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${g}${back}${shapes[id] || ""}</svg>`;
  },
};
