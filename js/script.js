// ==========================================
// BELLAJ GLOBAL AGENCY - SCRIPT.JS
// ==========================================
{
  const DATA = window.BELLAJ;
  const WA_NUMBER = "254717741400";
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const flagSrc = (code) => `images/flags/${code}.svg`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ==========================================
  // MOBILE MENU
  // ==========================================
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle("active", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  }

  // Header gets more solid after scrolling
  const header = document.getElementById("header");
  const onScrollHeader = () => header && header.classList.toggle("scrolled", window.scrollY > 40);

  // ==========================================
  // WHATSAPP LINKS (pre-filled messages)
  // ==========================================
  const wireWhatsApp = (root = document) => {
    root.querySelectorAll("[data-wa]").forEach((a) => {
      a.href = waLink(a.dataset.wa);
      a.target = "_blank";
      a.rel = "noopener";
    });
  };
  wireWhatsApp();

  // ==========================================
  // CHAT HELPER
  // Pick a topic or type a question; the chat then continues on WhatsApp.
  // Opened by any element with data-chat-open. Without JavaScript those
  // elements are plain WhatsApp links, so nothing breaks.
  // ==========================================
  const chat = document.getElementById("chat");
  const chatScrim = document.getElementById("chatScrim");
  const chatTopics = document.getElementById("chatTopics");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatClose = document.getElementById("chatClose");
  const chatLauncher = document.getElementById("chatLauncher");
  let chatOpener = null;

  const openWhatsApp = (text) => {
    const a = document.createElement("a");
    a.href = waLink(text);
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (chat && chatTopics && chatForm && chatInput) {
    chatTopics.innerHTML = (DATA.chatTopics || []).map((t) =>
      `<li><a class="topic" data-wa="${esc(t.msg)}" href="https://wa.me/${WA_NUMBER}">${esc(t.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.3 5.3 7.9 6.7l5.3 5.3-5.3 5.3 1.4 1.4 6.7-6.7z"/></svg></a></li>`
    ).join("");
    wireWhatsApp(chatTopics);

    const isOpen = () => chat.classList.contains("open");
    const setChat = (open, opener, typeFirst) => {
      chat.classList.toggle("open", open);
      if (chatScrim) chatScrim.classList.toggle("open", open);
      if (chatLauncher) chatLauncher.setAttribute("aria-expanded", String(open));
      if (open) {
        chatOpener = opener || null;
        // Typing first only when asked for it, so phones don't pop the keyboard up uninvited
        (typeFirst ? chatInput : chat).focus({ preventScroll: true });
      } else {
        chatInput.removeAttribute("aria-invalid");
        if (chatOpener && document.activeElement && chat.contains(document.activeElement)) chatOpener.focus({ preventScroll: true });
        chatOpener = null;
      }
    };

    document.querySelectorAll("[data-chat-open]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setChat(!isOpen() || chatOpener !== el, el, el !== chatLauncher);
      });
    });
    chatClose.addEventListener("click", () => setChat(false));
    if (chatScrim) chatScrim.addEventListener("click", () => setChat(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) setChat(false); });
    document.addEventListener("pointerdown", (e) => {
      if (isOpen() && !chat.contains(e.target) && !e.target.closest("[data-chat-open]")) setChat(false);
    });

    // A topic opens WhatsApp in a new tab, so tidy the panel away
    chatTopics.addEventListener("click", (e) => { if (e.target.closest(".topic")) setTimeout(() => setChat(false), 150); });

    // The box grows with the question, up to a few lines
    const placeholder = chatInput.placeholder;
    const calm = () => { chatInput.removeAttribute("aria-invalid"); chatInput.placeholder = placeholder; };
    const grow = () => {
      chatInput.style.height = "auto";
      const h = chatInput.scrollHeight;
      chatInput.style.height = `${Math.min(h, 132)}px`;
      chatInput.style.overflowY = h > 132 ? "auto" : "hidden";
    };
    chatInput.addEventListener("input", () => { calm(); grow(); });
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        chatForm.requestSubmit ? chatForm.requestSubmit() : chatForm.dispatchEvent(new Event("submit", { cancelable: true }));
      }
    });
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) {
        chatInput.setAttribute("aria-invalid", "true");
        chatInput.placeholder = "Type your question first, then tap send";
        chatInput.focus();
        return;
      }
      const greeted = /^(hi|hello|hey|habari|jambo|good (morning|afternoon|evening))\b/i.test(text);
      openWhatsApp(greeted ? text : `Hello Bellaj, ${text}`);
      chatInput.value = "";
      calm();
      grow();
      setChat(false);
    });
  }

  // ==========================================
  // FLAG BAR + COUNTRY TABS
  // ==========================================
  const flagbar = document.getElementById("flagbar");
  const tabsEl = document.getElementById("countryTabs");
  const panel = document.getElementById("countryPanel");

  if (flagbar) {
    flagbar.innerHTML = DATA.countries.map((c) =>
      `<a class="flag-btn" href="#destinations" data-country="${c.id}"><img src="${flagSrc(c.flag)}" alt="" width="34" height="25">${esc(c.short)}</a>`
    ).join("");
    flagbar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-country]");
      if (btn) selectCountry(btn.dataset.country);
    });
  }

  function renderPanel(c) {
    panel.innerHTML = `
      <div class="country-art">
        <div class="country-pic">
          ${DATA.art(c.id)}
          <img class="country-photo" src="images/countries/${c.id}.jpg" alt="${esc(c.photoAlt)}">
          <span class="place"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>${esc(c.place)}</span>
        </div>
        <h3><img src="${flagSrc(c.flag)}" alt="">${esc(c.name)}</h3>
        <p>${esc(c.tagline)}</p>
      </div>
      <div>
        <dl class="facts">
          ${c.facts.map(([k, v]) => `<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
        </dl>
        <a class="btn btn-gold btn-lg" data-wa="Hello Bellaj, I am interested in studying in ${esc(c.name)}. Please advise me on the next steps.">Ask us about ${esc(c.short)}</a>
      </div>`;
    // If the country photo is missing, keep the drawn landmark instead
    const photo = panel.querySelector(".country-photo");
    photo.addEventListener("error", () => photo.remove(), { once: true });
    panel.setAttribute("aria-labelledby", `tab-${c.id}`);
    panel.classList.remove("swap");
    void panel.offsetWidth;
    panel.classList.add("swap");
    wireWhatsApp(panel);
  }

  function selectCountry(id, focusTab) {
    const c = DATA.countries.find((x) => x.id === id) || DATA.countries[0];
    tabsEl.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.id === c.id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
      if (on) tabsEl.scrollTo({ left: t.offsetLeft - tabsEl.offsetLeft - 12, behavior: "smooth" });
    });
    renderPanel(c);
  }

  if (tabsEl && panel) {
    tabsEl.innerHTML = DATA.countries.map((c) =>
      `<button class="tab" role="tab" id="tab-${c.id}" data-id="${c.id}" aria-controls="countryPanel" aria-selected="false" tabindex="-1"><img src="${flagSrc(c.flag)}" alt="">${esc(c.short)}</button>`
    ).join("");
    tabsEl.addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (t) selectCountry(t.dataset.id);
    });
    tabsEl.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      const ids = DATA.countries.map((c) => c.id);
      const cur = ids.indexOf(tabsEl.querySelector('[aria-selected="true"]').dataset.id);
      let next = cur;
      if (e.key === "ArrowRight") next = (cur + 1) % ids.length;
      if (e.key === "ArrowLeft") next = (cur - 1 + ids.length) % ids.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = ids.length - 1;
      e.preventDefault();
      selectCountry(ids[next], true);
    });
    selectCountry(DATA.countries[0].id);
  }

  // ==========================================
  // "FIND MY COUNTRY" QUIZ
  // ==========================================
  const quizBody = document.getElementById("quizBody");
  const quizBar = document.getElementById("quizBar");
  const quizCount = document.getElementById("quizCount");
  const answers = [];

  function showQuestion(i) {
    const q = DATA.quiz[i];
    quizBar.style.width = `${(i / DATA.quiz.length) * 100}%`;
    quizCount.textContent = `Question ${i + 1} of ${DATA.quiz.length}`;
    quizBody.innerHTML = `
      <div class="quiz-step">
        <h3 class="quiz-q" tabindex="-1">${esc(q.q)}</h3>
        <div class="opts">
          ${q.options.map((o, j) => `<button class="opt" type="button" data-i="${j}"><span class="o-ico">${String.fromCharCode(65 + j)}</span>${esc(o.label)}</button>`).join("")}
        </div>
        ${i > 0 ? '<button class="quiz-back" type="button">Go back</button>' : ""}
      </div>`;
    quizBody.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => {
      answers[i] = Number(b.dataset.i);
      if (i + 1 < DATA.quiz.length) showQuestion(i + 1);
      else showResult();
      quizBody.querySelector("h3").focus({ preventScroll: true });
    }));
    const back = quizBody.querySelector(".quiz-back");
    if (back) back.addEventListener("click", () => showQuestion(i - 1));
  }

  function showResult() {
    const score = {};
    DATA.countries.forEach((c) => (score[c.id] = 0));
    DATA.quiz.forEach((q, i) => {
      const pts = q.options[answers[i]].pts || {};
      Object.entries(pts).forEach(([id, p]) => (score[id] += p));
    });
    const ranked = [...DATA.countries].sort((a, b) => score[b.id] - score[a.id]).slice(0, 2);
    const summary = DATA.quiz.map((q, i) => `${q.short}: ${q.options[answers[i]].label}`).join("\n");
    const msg = `Hello Bellaj, I used the quiz on your website.\n${summary}\nSuggested: ${ranked.map((c) => c.name).join(" and ")}.\nPlease advise me.`;

    quizBar.style.width = "100%";
    quizCount.textContent = "Your result";
    quizBody.innerHTML = `
      <div class="quiz-step">
        <h3 class="result-title" tabindex="-1">These countries could suit you best</h3>
        <p class="result-sub">Based on your answers. Talk to us and we will check the schools and courses that fit you.</p>
        <div class="picks">
          ${ranked.map((c, k) => `
            <div class="pick">
              <img src="${flagSrc(c.flag)}" alt="">
              <div><h4>${esc(c.name)}${k === 0 ? "<span>Best match</span>" : ""}</h4><p>${esc(c.why)}</p></div>
            </div>`).join("")}
        </div>
        <div class="result-actions">
          <a class="btn btn-gold btn-lg" data-wa="${esc(msg)}">Send my answers on WhatsApp</a>
          <button class="btn btn-blue btn-lg" type="button" id="quizAgain">Start again</button>
        </div>
        <p class="result-note">This is a quick guide, not an admission decision.</p>
      </div>`;
    wireWhatsApp(quizBody);
    document.getElementById("quizAgain").addEventListener("click", () => {
      answers.length = 0;
      showQuestion(0);
    });
  }

  if (quizBody) showQuestion(0);

  // ==========================================
  // DOCUMENT CHECKLIST (remembered on this phone)
  // ==========================================
  const checksEl = document.getElementById("checks");
  const ringFill = document.getElementById("ringFill");
  const ringText = document.getElementById("ringText");
  const ringLabel = document.getElementById("ringLabel");
  const sendChecklist = document.getElementById("sendChecklist");
  const STORE = "bellaj-checklist";
  let ticked = [];
  try { ticked = JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { ticked = []; }

  function updateChecklist() {
    const total = DATA.checklist.length;
    const have = DATA.checklist.filter((d) => ticked.includes(d.id));
    const missing = DATA.checklist.filter((d) => !ticked.includes(d.id));
    const C = 2 * Math.PI * 52;
    ringFill.style.strokeDashoffset = String(C - (have.length / total) * C);
    ringText.textContent = `${have.length} of ${total}`;
    ringFill.closest(".ring").classList.toggle("done", have.length === total);
    ringLabel.textContent =
      have.length === 0 ? "Let's begin. Tick the first document you have." :
      have.length === total ? "Everything is ready. Come and see us to start your application." :
      `${missing.length} still to go. We can help you get ${missing.length === 1 ? "it" : "them"}.`;
    const msg = `Hello Bellaj, here is my document checklist.\nI have: ${have.map((d) => d.name).join(", ") || "nothing yet"}.\nStill missing: ${missing.map((d) => d.name).join(", ") || "nothing"}.\nWhat should I do next?`;
    sendChecklist.href = waLink(msg);
    sendChecklist.target = "_blank";
    sendChecklist.rel = "noopener";
    try { localStorage.setItem(STORE, JSON.stringify(ticked)); } catch (e) { /* private mode */ }
  }

  if (checksEl) {
    checksEl.innerHTML = DATA.checklist.map((d) => `
      <li class="check">
        <input type="checkbox" id="doc-${d.id}" value="${d.id}" ${ticked.includes(d.id) ? "checked" : ""}>
        <label for="doc-${d.id}">
          <span class="box"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
          <span><b>${esc(d.name)}</b><small>${esc(d.hint)}</small></span>
        </label>
      </li>`).join("");
    checksEl.addEventListener("change", (e) => {
      const id = e.target.value;
      ticked = e.target.checked ? [...new Set([...ticked, id])] : ticked.filter((x) => x !== id);
      updateChecklist();
    });
    updateChecklist();
  }

  // ==========================================
  // FAQ + FOOTER LISTS
  // ==========================================
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = DATA.faq.map(([q, a]) =>
      `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`
    ).join("");
  }
  const footerCountries = document.getElementById("footerCountries");
  if (footerCountries) {
    footerCountries.innerHTML = DATA.countries.map((c) => `<li><a href="#destinations" data-country="${c.id}"><img src="${flagSrc(c.flag)}" alt="">${esc(c.name)}</a></li>`).join("");
    footerCountries.addEventListener("click", (e) => {
      const a = e.target.closest("[data-country]");
      if (a) selectCountry(a.dataset.country);
    });
  }

  // Country choices in the contact form
  const countryChips = document.getElementById("countryChips");
  if (countryChips) {
    countryChips.innerHTML = DATA.countries.map((c) =>
      `<label class="chip"><input type="radio" name="country" value="${esc(c.name)}"><span><img src="${flagSrc(c.flag)}" alt="">${esc(c.short)}</span></label>`
    ).join("") + '<label class="chip"><input type="radio" name="country" value="Not sure yet" checked><span>Not sure yet</span></label>';
  }

  // ==========================================
  // JOURNEY LINE: the plane flies as you scroll
  // ==========================================
  const route = document.getElementById("route");
  const steps = route ? [...route.querySelectorAll(".step")] : [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateRoute() {
    if (!route) return;
    const r = route.getBoundingClientRect();
    const vh = window.innerHeight;
    let p = (vh * 0.7 - r.top) / (r.height * 0.85);
    if (window.innerWidth > 960) p = (vh * 0.85 - r.top) / (vh * 0.6);
    if (reduceMotion) p = 1;
    p = Math.max(0, Math.min(1, p));
    route.style.setProperty("--p", p.toFixed(3));
    steps.forEach((s, i) => s.classList.toggle("on", p >= i / (steps.length - 1) - 0.02));
  }

  // Quick contact dock slides in once the hero buttons are out of view
  const quickbar = document.getElementById("quickbar");
  const heroEl = document.querySelector(".hero-call"); // always visible, whichever buttons are showing
  const updateDock = () => {
    if (!quickbar || !heroEl) return;
    quickbar.classList.toggle("show", heroEl.getBoundingClientRect().bottom < 0);
  };

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollHeader();
      updateRoute();
      updateDock();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateRoute);
  onScrollHeader();
  updateRoute();
  updateDock();

  // ==========================================
  // CONTACT FORM - FORMSPREE
  // ==========================================
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  const say = (text, ok) => {
    formMessage.textContent = text;
    formMessage.style.color = ok ? "#1f8a52" : "#c53030";
  };

  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Friendly checks before sending
      const name = contactForm.elements.name;
      const phone = contactForm.elements.phone;
      [name, phone].forEach((f) => f.classList.remove("bad"));
      if (!name.value.trim()) { name.classList.add("bad"); name.focus(); return say("Please type your name.", false); }
      if (phone.value.replace(/\D/g, "").length < 9) { phone.classList.add("bad"); phone.focus(); return say("Please type a phone number we can call, for example 0712 345 678.", false); }

      // Form not connected yet (set your Formspree ID in index.html)
      if (contactForm.action.includes("YOUR_FORM_ID")) {
        return say("This form is not connected yet. Please WhatsApp or call us on 0717 741 400.", false);
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      formMessage.textContent = "";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          say("Thank you. Your call back request is sent.", true);
          contactForm.reset();
        } else {
          let data = {};
          try { data = await response.json(); } catch (err) { data = {}; }
          say(data.errors ? data.errors.map((er) => er.message).join(", ") : "Your details were not sent. Please try again, or WhatsApp us on 0717 741 400.", false);
        }
      } catch (error) {
        say("No internet connection. Please try again, or email us at bellajglobalagency@gmail.com", false);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}
