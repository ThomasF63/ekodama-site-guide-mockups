/* Ekodama service guide mockup: five variants of one homepage section.
 * ?option=a  Guided finder (three quick questions)
 * ?option=b  Search bar
 * ?option=c  Doors (one click per need)
 * ?option=d  Ask a question
 * ?option=e  Recommended mix: doors + one box that searches and can send a question
 * ?option=off  Homepage as it is today */
(function () {
  const D = window.EKG_DATA;
  const OPTIONS = {
    a: "A // Finder", b: "B // Search", c: "C // Doors", d: "D // Ask", e: "E // Mix", off: "Today"
  };
  const params = new URLSearchParams(location.search);
  const opt = OPTIONS[params.get("option")] ? params.get("option") : "e";

  /* ---------- helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const STOP = new Set("the and for our with that this have need want from into about what your are can how help some looking team une des les pour avec dans sur est".split(" "));
  const tokens = (s) => norm(s).split(/[^a-z0-9²]+/).filter((t) => t.length >= 3 && !STOP.has(t));
  const stem = (t) => t.replace(/(ings?|ions?|ed|es|s)$/, "").slice(0, 6);
  const label = (list, id) => (list.find((x) => x.id === id) || {}).label || "";

  function contactHref(subject, message) {
    const q = new URLSearchParams({ subject, message });
    return "contact.html?" + q.toString();
  }

  function scoreText(qTokens, text) {
    const words = tokens(text).map(stem);
    let s = 0;
    for (const t of qTokens) if (words.includes(stem(t))) s += 1;
    return s;
  }

  function searchAll(q) {
    const qt = tokens(q);
    if (!qt.length) return null;
    const offers = D.offers
      .map((o) => ({ o, s: scoreText(qt, o.title) * 3 + scoreText(qt, o.kw) * 2 + scoreText(qt, o.text) }))
      .filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    const best = offers.length ? offers[0].s : 0;
    const offersKept = offers.filter((x) => x.s >= best * 0.4).map((x) => x.o);
    const deliv = Object.entries(D.deliverables)
      .map(([n, t]) => ({ n, t, s: scoreText(qt, t) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    const proj = Object.entries(D.projects)
      .map(([n, p]) => ({ n, p, s: scoreText(qt, p.t + " " + p.tag) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    const ins = Object.entries(D.insights)
      .map(([slug, t]) => ({ slug, t, s: scoreText(qt, t) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
    return { qt, offers: offersKept, deliv, proj, ins };
  }

  function highlight(text, qt) {
    const stems = new Set(qt.map(stem));
    return String(text).split(/([A-Za-zÀ-ÿ0-9²]+)/).map((w) =>
      w.length >= 3 && stems.has(stem(norm(w))) ? `<mark>${esc(w)}</mark>` : esc(w)).join("");
  }

  function rankOffers({ need, topic, stage }) {
    return D.offers
      .map((o, i) => {
        let s = 0;
        if (need && o.needs.includes(need)) s += 4 + (o.needs[0] === need ? 1 : 0);
        if (topic && topic !== "unsure" && o.topics.includes(topic)) s += 3;
        if (topic === "unsure" && o.topics.includes("unsure")) s += 2;
        if (stage && o.stages.includes(stage)) s += 2;
        return { o, s, i };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.i - b.i)
      .map((x) => x.o);
  }

  /* ---------- shared renderers ---------- */
  function offerCard(o, top) {
    const del = o.deliverables.slice(0, 2).map((n) =>
      `<li><span class="ekg-mono">You receive</span>${esc(D.deliverables[n])}</li>`).join("");
    const pj = o.projects.slice(0, 1).map((n) =>
      `<li><span class="ekg-mono">Past project // ${esc(D.projects[n].tag)}</span>${esc(D.projects[n].t)}</li>`).join("");
    const ins = o.insights.slice(0, 1).map((s) =>
      `<li><span class="ekg-mono">Read first</span><a href="https://www.ekodama.pro/insights/${s}" target="_blank" rel="noopener noreferrer" style="color:inherit">${esc(D.insights[s])}</a></li>`).join("");
    return `<article class="ekg-card${top ? " is-top" : ""}">
      <span class="ekg-mono">${top ? "Best match // " : ""}${esc(o.kind)}</span>
      <h3>${esc(o.title)}</h3>
      <p>${esc(o.text)}</p>
      <ul>${del}${pj}${ins}</ul>
      <a class="more" href="${o.link}">See this service →</a>
    </article>`;
  }

  function cta(subject, message, lead) {
    return `<div class="ekg-cta">
      <div><span class="ekg-mono">Next step</span><p>${lead}</p></div>
      <a class="ekg-btn ekg-btn-primary" href="${esc(contactHref(subject, message))}">Send this to Ekodama →</a>
    </div>`;
  }

  function offersBlock(list, title, subject, message, lead) {
    if (!list.length) return `<p class="ekg-empty">No direct match. A short message is the fastest route.</p>` + cta(subject, message, lead);
    return `<div class="ekg-res-head"><span class="ekg-mono">${esc(title)}</span><span class="ekg-note">${list.length > 3 ? "Showing the three closest of " + list.length : ""}</span></div>
      <div class="ekg-cards">${list.slice(0, 3).map((o, i) => offerCard(o, i === 0)).join("")}</div>` + cta(subject, message, lead);
  }

  function hitsBlock(r, q) {
    const g = (title, items) => items.length ? `<div class="ekg-group"><h4>${title}</h4>${items.join("")}</div>` : "";
    const left = g("Services", r.offers.slice(0, 4).map((o) =>
      `<a class="ekg-hit" href="${o.link}"><b>${highlight(o.title, r.qt)}</b><span>${highlight(o.text, r.qt)}</span></a>`));
    const right =
      g("What you receive", r.deliv.slice(0, 3).map((x) =>
        `<a class="ekg-hit" href="services.html#deliverable-${x.n}"><b>${highlight(x.t, r.qt)}</b></a>`)) +
      g("Past projects", r.proj.slice(0, 3).map((x) =>
        `<a class="ekg-hit" href="https://www.ekodama.pro/projects" target="_blank" rel="noopener noreferrer"><b>${highlight(x.p.t, r.qt)}</b><span>${esc(x.p.tag)}</span></a>`)) +
      g("Articles", r.ins.slice(0, 3).map((x) =>
        `<a class="ekg-hit" href="https://www.ekodama.pro/insights/${x.slug}" target="_blank" rel="noopener noreferrer"><b>${highlight(x.t, r.qt)}</b></a>`));
    const none = !r.offers.length && !r.deliv.length && !r.proj.length && !r.ins.length;
    return `<div class="ekg-res-head"><span class="ekg-mono">Results for “${esc(q)}”</span></div>` +
      (none ? `<p class="ekg-empty">Nothing on the site matches these words yet. Send the question as it is: every enquiry gets a reply.</p>`
            : `<div class="ekg-hits"><div>${left || '<p class="ekg-empty">No service title matches. See the other results.</p>'}</div><div>${right}</div></div>`) +
      cta("Question from the website", q, "Not quite it? Send your words as they are. The contact form opens with your question already filled in.");
  }

  function chips(list, name, current) {
    return `<div class="ekg-chips" role="group">${list.map((x) =>
      `<button type="button" class="ekg-chip" data-${name}="${x.id}" aria-pressed="${x.id === current}">${esc(x.label)}${x.hint ? `<small>${esc(x.hint)}</small>` : ""}</button>`).join("")}</div>`;
  }

  const SEARCH_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`;

  function examples(cls) {
    return `<div class="ekg-examples"><span class="ekg-mono">Try</span>${D.examples.map((e) => `<button type="button" class="${cls}">${esc(e)}</button>`).join("")}</div>`;
  }

  /* ---------- variants ---------- */
  const HEAD = {
    a: ["Service guide // Three questions", "What do you need help with?", "Three quick choices, and the guide points to the right service, a past project like yours, and a contact form already filled in."],
    b: ["Service guide // Search", "What are you working on?", "Type a few words about your site, crop, or question. The search covers our services, deliverables, past projects, and articles."],
    c: ["Service guide // Start here", "What brings you here?", "Pick the closest need. Each door opens onto the services that fit, with an example of past work."],
    d: ["Service guide // Ask", "Ask your question, we point the way", "Describe your situation in a sentence or two. The guide suggests the services that fit, and you can send the question to us as it is."],
    e: ["Service guide // Start here", "What brings you here?", "Pick the closest need, or describe it in your own words. The guide points to the right service, a past project like yours, and the fastest way to reach us."]
  };

  function shell(o, inner) {
    const [eb, t, intro] = HEAD[o];
    return `<div class="ekg-wrap">
      <div class="ekg-head"><div><span class="ekg-mono ekg-eyebrow">${eb}</span><h2 class="ekg-title">${t}</h2></div><p class="ekg-intro">${intro}</p></div>
      ${inner}
    </div>`;
  }

  function mountFinder(root) {
    const st = { need: null, topic: null, stage: null };
    root.innerHTML = shell("a", `
      <div class="ekg-step" data-s="1"><div class="ekg-step-label"><span class="ekg-mono ekg-num">01 / 03</span><strong>I am looking for</strong></div>${chips(D.needs, "need")}</div>
      <div class="ekg-step is-locked" data-s="2"><div class="ekg-step-label"><span class="ekg-mono ekg-num">02 / 03</span><strong>On the topic of</strong></div>${chips(D.topics, "topic")}</div>
      <div class="ekg-step is-locked" data-s="3"><div class="ekg-step-label"><span class="ekg-mono ekg-num">03 / 03</span><strong>Where things stand</strong></div>${chips(D.stages, "stage")}</div>
      <div class="ekg-results" aria-live="polite"></div>`);
    const res = root.querySelector(".ekg-results");
    root.addEventListener("click", (e) => {
      const b = e.target.closest(".ekg-chip"); if (!b) return;
      for (const k of ["need", "topic", "stage"]) if (b.dataset[k]) {
        st[k] = st[k] === b.dataset[k] ? null : b.dataset[k];
        b.parentElement.querySelectorAll(".ekg-chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset[k] === st[k]));
      }
      root.querySelector('[data-s="2"]').classList.toggle("is-locked", !st.need);
      root.querySelector('[data-s="3"]').classList.toggle("is-locked", !st.need);
      if (!st.need) { res.innerHTML = ""; return; }
      const parts = [label(D.needs, st.need), st.topic && label(D.topics, st.topic), st.stage && label(D.stages, st.stage)].filter(Boolean);
      const subject = parts.slice(0, 2).join(" // ");
      const message = `I am looking for: ${label(D.needs, st.need)}\nTopic: ${st.topic ? label(D.topics, st.topic) : "-"}\nWhere things stand: ${st.stage ? label(D.stages, st.stage) : "-"}\n\nAbout the project (site, crop, scale, timeline):\n`;
      res.innerHTML = offersBlock(rankOffers(st), "Suggested for: " + parts.join(" // "), subject, message,
        "The contact form opens with these three answers filled in. Add a line on your site, scale, and timeline.");
    });
  }

  function mountSearch(root) {
    root.innerHTML = shell("b", `
      <div class="ekg-search">${SEARCH_ICON}<input type="search" placeholder="e.g. soil carbon baseline for cocoa farms" aria-label="Search services, projects and articles"></div>
      ${examples("ekg-ex")}
      <div class="ekg-results" aria-live="polite"></div>`);
    const input = root.querySelector("input"), res = root.querySelector(".ekg-results");
    const run = () => { const q = input.value.trim(); const r = searchAll(q); res.innerHTML = r ? hitsBlock(r, q) : ""; };
    input.addEventListener("input", run);
    root.addEventListener("click", (e) => { const b = e.target.closest(".ekg-ex"); if (b) { input.value = b.textContent; run(); } });
  }

  function doorsHtml() {
    return `<div class="ekg-doors" role="group">${D.needs.map((n, i) =>
      `<button type="button" class="ekg-door" data-need="${n.id}" aria-pressed="false"><span class="ekg-mono">${String(i + 1).padStart(2, "0")}</span><b>${esc(n.label)}</b><span class="h">${esc(n.hint)}</span><span class="arrow">SEE WHAT FITS ↓</span></button>`).join("")}</div>`;
  }

  function wireDoors(root, res) {
    root.querySelector(".ekg-doors").addEventListener("click", (e) => {
      const b = e.target.closest(".ekg-door"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      root.querySelectorAll(".ekg-door").forEach((d) => d.setAttribute("aria-pressed", "false"));
      if (!on) { res.innerHTML = ""; return; }
      b.setAttribute("aria-pressed", "true");
      const need = b.dataset.need, l = label(D.needs, need);
      res.innerHTML = offersBlock(rankOffers({ need }), l, l, `I am looking for: ${l}\n\nAbout the project (site, crop, scale, timeline):\n`,
        "Tell us a little about your site, scale, and timeline. The contact form opens with your choice already filled in.");
    });
  }

  function mountDoors(root) {
    root.innerHTML = shell("c", doorsHtml() + `<div class="ekg-results" aria-live="polite"></div>`);
    wireDoors(root, root.querySelector(".ekg-results"));
  }

  function askResult(q) {
    const r = searchAll(q);
    const list = r ? r.offers : [];
    return offersBlock(list, list.length ? "Closest services for your question" : "Your question", "Question from the website", q,
      "Your question goes to the contact form exactly as written. Nothing is sent until you press send there.");
  }

  function mountAsk(root) {
    root.innerHTML = shell("d", `
      <div class="ekg-ask"><textarea placeholder="e.g. We run a regenerative cocoa program in Ghana and need to know whether our provider's soil carbon sampling plan will detect change in five years." aria-label="Your question"></textarea></div>
      <div class="ekg-row"><button type="button" class="ekg-btn ekg-btn-primary ekg-go">Find the right service</button><span class="ekg-note">No account, no chatbot. Your words stay in your browser until you choose to send them.</span></div>
      ${examples("ekg-ex")}
      <div class="ekg-results" aria-live="polite"></div>`);
    const ta = root.querySelector("textarea"), res = root.querySelector(".ekg-results");
    const go = () => { const q = ta.value.trim(); res.innerHTML = q ? askResult(q) : ""; };
    root.querySelector(".ekg-go").addEventListener("click", go);
    root.addEventListener("click", (e) => { const b = e.target.closest(".ekg-ex"); if (b) { ta.value = b.textContent; go(); } });
  }

  function mountMix(root) {
    root.innerHTML = shell("e", doorsHtml() + `
      <div class="ekg-step" style="margin-top:28px"><div class="ekg-step-label"><span class="ekg-mono ekg-num">Or</span><strong>Describe it in your own words</strong></div>
      <div class="ekg-search">${SEARCH_ICON}<input type="search" placeholder="e.g. review a soil carbon sampling plan for cocoa farms" aria-label="Describe what you need"></div>
      ${examples("ekg-ex")}</div>
      <div class="ekg-results" aria-live="polite"></div>`);
    const res = root.querySelector(".ekg-results"), input = root.querySelector("input");
    wireDoors(root, res);
    const run = () => {
      root.querySelectorAll(".ekg-door").forEach((d) => d.setAttribute("aria-pressed", "false"));
      const q = input.value.trim(); const r = searchAll(q); res.innerHTML = r ? hitsBlock(r, q) : "";
    };
    input.addEventListener("input", run);
    root.addEventListener("click", (e) => { const b = e.target.closest(".ekg-ex"); if (b) { input.value = b.textContent; run(); } });
  }

  /* ---------- mount ---------- */
  function switcher() {
    const el = document.createElement("nav");
    el.className = "ekg-switch"; el.setAttribute("aria-label", "Mockup options");
    el.innerHTML = `<span class="lbl">Mockup // Guide option</span><div class="opts">${Object.entries(OPTIONS).map(([k, v]) =>
      `<a href="?option=${k}#ekg-guide" class="${k === opt ? "on" : ""}">${v}</a>`).join("")}<a class="ov" href="../index.html">Overview</a></div>`;
    document.body.appendChild(el);
  }

  document.addEventListener("DOMContentLoaded", () => {
    switcher();
    const root = document.getElementById("ekg-guide");
    if (!root) return;
    if (opt === "off") { root.remove(); return; }
    ({ a: mountFinder, b: mountSearch, c: mountDoors, d: mountAsk, e: mountMix })[opt](root);
    document.querySelectorAll('a[href="index.html"], a[href="services.html"], a[href="contact.html"]').forEach((a) => {
      if (!a.closest(".ekg-switch")) a.href = a.getAttribute("href") + "?option=" + opt;
    });
  });

  window.EKG = { opt };
})();
