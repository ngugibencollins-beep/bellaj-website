// ==========================================
// BELLAJ GLOBAL AGENCY - HOME PAGE
// The two doors (need work / hiring), the job picker and the hero badge.
// Shared parts (menu, chat, FAQ, steps, form) are in js/script.js
// ==========================================
{
  const DATA = window.BELLAJ;
  const WA = "254717741400";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 961px)");
  const picked = [];

  // ------------------------------------------
  // TWO DOORS: the page speaks to job seekers or to employers.
  // index.html#hiring opens the employer side, good for sharing.
  // ------------------------------------------
  const doors = [...document.querySelectorAll("[data-door]")];
  function setMode(mode) {
    document.body.dataset.mode = mode;
    doors.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.door === mode)));
    const topic = document.querySelector(`input[name="topic"][data-mode="${mode}"]`);
    if (topic) topic.checked = true;
    updateTray();
    window.dispatchEvent(new Event("resize")); // the steps line measures itself again
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-door]");
    if (b) {
      document.body.classList.add("switched"); // the entrance plays once, not on every switch
      setMode(b.dataset.door);
    }
    const go = e.target.closest("[data-set-mode]");
    if (go) setMode(go.dataset.setMode);
  });

  // ------------------------------------------
  // JOB PICKER
  // ------------------------------------------
  const list = $("trades"), results = $("roleResults"), search = $("q"), clear = $("roleClear");
  const tray = $("tray"), trayText = $("trayText"), traySend = $("traySend"), trayClear = $("trayClear"), roleField = $("fRole");
  const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const chip = (r) => `<button type="button" class="role" data-role="${esc(r)}" aria-pressed="${picked.includes(r)}"><span class="role-box">${tick}</span>${esc(r)}</button>`;
  const thumb = (id) => `images/trades/${id}.webp?v=2`;

  list.innerHTML = DATA.trades.map((t) => `
    <div class="trade">
      <button type="button" class="trade-btn" id="tb-${t.id}" data-trade="${t.id}" aria-expanded="false" aria-controls="tp-${t.id}">
        <img src="${thumb(t.id)}" alt="" width="1000" height="700" loading="lazy">
        <span class="trade-name">${esc(t.name)}</span><span class="trade-count" hidden></span>
      </button>
      <div class="trade-panel" id="tp-${t.id}" role="region" aria-labelledby="tb-${t.id}" hidden>
        <h3>${esc(t.name)}</h3>
        <div class="roles">${t.roles.map(chip).join("")}</div>
      </div>
    </div>`).join("");

  function openTrade(id, scroll) {
    list.querySelectorAll(".trade-btn").forEach((b) => {
      const on = b.dataset.trade === id;
      b.setAttribute("aria-expanded", String(on));
      $(b.getAttribute("aria-controls")).hidden = !on;
      if (on && scroll) { // keep the photo you tapped, and its jobs, in view
        const y = b.getBoundingClientRect().top;
        const end = $(b.getAttribute("aria-controls")).getBoundingClientRect().bottom;
        const low = innerHeight - (wide.matches ? 24 : 110);
        const move = y < 96 ? y - 106 : Math.min(Math.max(end - low, 0), y - 106);
        if (Math.abs(move) > 4) window.scrollBy({ top: move, behavior: reduce ? "auto" : "smooth" });
      }
    });
  }
  list.addEventListener("click", (e) => {
    const b = e.target.closest(".trade-btn");
    if (!b) return;
    const isOpen = b.getAttribute("aria-expanded") === "true";
    if (isOpen && wide.matches) return; // on big screens one area always stays open
    openTrade(isOpen ? null : b.dataset.trade, true);
  });
  wide.addEventListener("change", () => { if (wide.matches && !list.querySelector('[aria-expanded="true"]')) openTrade(DATA.trades[0].id); });
  openTrade(DATA.trades[0].id);

  // Search: plain role names, plus other words people use (fundi, dereva, nurse...)
  const allRoles = [...new Set(DATA.trades.flatMap((t) => t.roles))];
  function find(q) {
    const words = q.toLowerCase().trim();
    const hits = new Set(allRoles.filter((r) => r.toLowerCase().includes(words)));
    Object.entries(DATA.also).forEach(([w, roles]) => { if (w.startsWith(words) || words.includes(w)) roles.forEach((r) => hits.add(r)); });
    if (!hits.size) {
      DATA.trades.filter((t) => t.name.toLowerCase().includes(words)).forEach((t) => t.roles.forEach((r) => hits.add(r)));
    }
    return [...hits];
  }
  function runSearch() {
    const q = search.value.trim();
    const on = q.length > 1;
    list.hidden = on;
    results.hidden = !on;
    clear.hidden = !q;
    if (!on) return;
    const hits = find(q);
    const hiring = document.body.dataset.mode === "hire";
    const back = `<button type="button" class="role-back" data-all>${hiring ? "Show all areas" : "Show all jobs"}</button>`;
    results.innerHTML = hits.length
      ? `<h3>${hits.length === 1 ? "1 match" : `${hits.length} matches`} for “${esc(q)}”</h3><div class="roles">${hits.map(chip).join("")}</div>${back}`
      : `<h3>“${esc(q)}” is not on our list yet</h3><p>Ask us anyway. Add it to your message and we will tell you if we can help.</p><div class="roles">${chip(q)}</div>${back}`;
    results.setAttribute("aria-label", hiring ? "Matching staff" : "Matching jobs");
  }
  search.addEventListener("input", runSearch);
  clear.addEventListener("click", () => { search.value = ""; runSearch(); search.focus(); });
  results.addEventListener("click", (e) => { if (e.target.closest("[data-all]")) { search.value = ""; runSearch(); $("roles").scrollIntoView(); } });

  // The big search box under the hero hands over to the picker
  const heroForm = $("heroSearch");
  const jump = (q) => {
    search.value = q;
    runSearch();
    // laptops keep the search box in view; phones go straight to the answers
    (wide.matches || results.hidden ? $("roles") : results).scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
  heroForm.addEventListener("submit", (e) => { e.preventDefault(); jump(heroForm.elements.q.value); });
  heroForm.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b) jump(b.dataset.q); });

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".role");
    if (!b) return;
    const r = b.dataset.role, at = picked.indexOf(r);
    if (at < 0) picked.push(r); else picked.splice(at, 1);
    document.querySelectorAll(".role").forEach((x) => x.setAttribute("aria-pressed", String(picked.includes(x.dataset.role))));
    updateTray();
  });
  trayClear.addEventListener("click", () => {
    picked.length = 0;
    document.querySelectorAll(".role").forEach((x) => x.setAttribute("aria-pressed", "false"));
    updateTray();
  });

  function updateTray() {
    // each photo shows how many of its jobs you have picked
    DATA.trades.forEach((t) => {
      const n = t.roles.filter((r) => picked.includes(r)).length, c = list.querySelector(`#tb-${t.id} .trade-count`);
      c.hidden = !n;
      c.textContent = `${n} picked`;
    });
    const hiring = document.body.dataset.mode === "hire";
    tray.classList.toggle("show", picked.length > 0);
    tray.inert = picked.length === 0;
    trayText.textContent = picked.join(", ");
    const msg = hiring
      ? `Hello Bellaj, I am an employer. I need to hire:\n- ${picked.join("\n- ")}\nHow many people, where and when: `
      : `Hello Bellaj, I am looking for work. I can do:\n- ${picked.join("\n- ")}\nMy experience: `;
    traySend.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    if (roleField && !roleField.dataset.typed) roleField.value = picked.join(", ");
  }
  if (roleField) roleField.addEventListener("input", () => { roleField.dataset.typed = roleField.value ? "1" : ""; });

  // ------------------------------------------
  // HERO BADGE: one staff badge, many kinds of work
  // ------------------------------------------
  const badge = $("badge");
  if (badge && !reduce) {
    const img = badge.querySelector("img"), role = badge.querySelector("b");
    const show = [["construction", "Electrician"], ["hospitality", "Baker"], ["drivers", "Truck driver"], ["care", "Care assistant"], ["warehouse", "Warehouse team"], ["farm", "Farm worker"]];
    show.slice(1).forEach(([id]) => { new Image().src = `images/trades/${id}.webp?v=2`; });
    let i = 0;
    setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      i = (i + 1) % show.length;
      badge.classList.add("flip");
      setTimeout(() => {
        img.src = `images/trades/${show[i][0]}.webp?v=2`;
        role.textContent = show[i][1];
        badge.classList.remove("flip");
      }, 260);
    }, 3400);
  }

  // "Your question is not here?" sits beside the last question
  const faqMore = document.querySelector(".faq-more"), faqList = $("faqList");
  if (faqMore && faqList) faqList.append(faqMore);

  setMode(location.hash === "#hiring" ? "hire" : "work");
}
