/**
 * ============================================================================
 * DERI SISWARA — ECONOMETRICIAN PORTFOLIO INTERACTIVITY
 * Vanilla JS + KaTeX math rendering. Zero framework dependencies.
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    slideIndex: 0,
    slideTimer: null,
    activeFilter: "all",
    activeMethodId: DATA.methods[0].id,
    ciLevel: "95"
  };

  const CI_META = {
    "90": { z: "1.64", alpha: "0.10", bandScale: 0.72 },
    "95": { z: "1.96", alpha: "0.05", bandScale: 1.0 },
    "99": { z: "2.58", alpha: "0.01", bandScale: 1.38 }
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderVisual(src, alt, className = "") {
    if (typeof src === "string" && src.startsWith("svg:")) {
      const key = src.slice(4);
      const inlineSvg = window.PORTFOLIO_ILLUSTRATIONS && window.PORTFOLIO_ILLUSTRATIONS[key];
      if (inlineSvg) return inlineSvg;
    }
    return `<img class="${escapeHtml(className)}" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}">`;
  }

  function renderMath(tex, displayMode = false) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          displayMode,
          throwOnError: false,
          strict: "ignore"
        });
      } catch (_) {
        // Fallback to code text
      }
    }
    return `<code>${escapeHtml(tex)}</code>`;
  }

  function hydrateInlineLatex() {
    $$("[data-latex]").forEach((el) => {
      const tex = el.getAttribute("data-latex");
      if (tex) el.innerHTML = renderMath(tex, false);
    });
  }

  /* ---------- Gender-Neutral Mini Econometric SVG Visualizations ---------- */
  function buildMiniPlotSvg(type, bandScale = 1.0, large = false) {
    const w = large ? 480 : 120;
    const h = large ? 118 : 66;
    const pad = Math.round(14 * bandScale);

    if (type === "did") {
      if (!large) {
        return `<svg width="${w}" height="${h}" viewBox="0 0 120 66" fill="none" aria-hidden="true">
          <line x1="60" y1="6" x2="60" y2="58" stroke="#1E2A24" stroke-width="1.5" stroke-dasharray="3 3"/>
          <path d="M10 48 L60 40 L110 32" stroke="#1E2A24" stroke-width="2.2" stroke-dasharray="4 3"/>
          <path d="M10 44 L60 36 L110 14" stroke="#C95B34" stroke-width="3" stroke-linecap="round"/>
          <circle cx="110" cy="14" r="4" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
        </svg>`;
      }
      const u = Math.max(8, 22 - pad * 0.6);
      const l = Math.min(58, 22 + pad * 0.7);
      return `<svg class="ec-playbook-viz__svg" viewBox="0 0 480 118" fill="none" aria-label="Counterfactual trajectory diagram">
        <line x1="36" y1="98" x2="456" y2="98" stroke="#1E2A24" stroke-width="2"/>
        <line x1="230" y1="12" x2="230" y2="98" stroke="#C95B34" stroke-width="2" stroke-dasharray="5 5"/>
        <text x="236" y="22" font-size="11" font-family="monospace" font-weight="700" fill="#C95B34">Policy onset (t = 0)</text>
        <path d="M230 56 L444 ${u} L444 ${l} L230 56 Z" fill="#9AC4A9" opacity="0.52"/>
        <path d="M46 76 L138 66 L230 56 L336 46 L444 36" stroke="#1E2A24" stroke-width="2.2" stroke-dasharray="6 5"/>
        <path d="M46 70 L138 60 L230 50 L336 34 L444 22" stroke="#C95B34" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M46 86 L138 78 L230 68 L336 60 L444 52" stroke="#1E2A24" stroke-width="2.5" opacity="0.5"/>
        <circle cx="444" cy="22" r="5.5" fill="#F5CA45" stroke="#1E2A24" stroke-width="2.2"/>
        <text x="52" y="112" font-size="10" font-family="monospace" fill="#1E2A24">Pre-treatment fit</text>
        <text x="342" y="112" font-size="10" font-family="monospace" font-weight="700" fill="#1F6E5C">Treatment Gap (+τ)</text>
      </svg>`;
    }

    if (type === "iv") {
      if (!large) {
        return `<svg width="${w}" height="${h}" viewBox="0 0 120 66" fill="none" aria-hidden="true">
          <circle cx="22" cy="34" r="10" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
          <circle cx="62" cy="18" r="10" fill="#9AC4A9" stroke="#1E2A24" stroke-width="2"/>
          <circle cx="98" cy="44" r="10" fill="#C5DFEC" stroke="#1E2A24" stroke-width="2"/>
          <path d="M31 30 L52 22 M71 23 L89 37 M32 37 L87 43" stroke="#1E2A24" stroke-width="2" stroke-linecap="round"/>
        </svg>`;
      }
      return `<svg class="ec-playbook-viz__svg" viewBox="0 0 480 118" fill="none" aria-label="Directed Toda-Yamamoto Granger causality network">
        <rect x="26" y="42" width="104" height="44" rx="14" fill="#F5CA45" stroke="#1E2A24" stroke-width="2.5"/>
        <text x="78" y="69" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="#1E2A24">Macro X_t</text>
        <rect x="190" y="42" width="104" height="44" rx="14" fill="#9AC4A9" stroke="#1E2A24" stroke-width="2.5"/>
        <text x="242" y="69" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="#1E2A24">Prices P_t</text>
        <rect x="352" y="42" width="104" height="44" rx="14" fill="#C5DFEC" stroke="#1E2A24" stroke-width="2.5"/>
        <text x="404" y="69" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="#1E2A24">Output Y_t</text>
        <path d="M130 64 L182 64" stroke="#1E2A24" stroke-width="3" stroke-linecap="round"/>
        <polygon points="180,58 190,64 180,70" fill="#1E2A24"/>
        <path d="M294 64 L344 64" stroke="#C95B34" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="342,58 352,64 342,70" fill="#C95B34"/>
        <path d="M242 40 Q322 6 404 40" stroke="#1F6E5C" stroke-width="2.2" stroke-dasharray="5 5"/>
        <text x="323" y="18" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#1F6E5C">VAR(p + d_max) feedback</text>
        <text x="158" y="106" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#C95B34">MWALD (p lags)</text>
        <text x="323" y="106" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#C95B34">Granger Edge</text>
      </svg>`;
    }

    if (type === "rdd") {
      return `<svg width="${w}" height="${h}" viewBox="0 0 120 66" fill="none" aria-hidden="true">
        <line x1="60" y1="6" x2="60" y2="58" stroke="#C95B34" stroke-width="2" stroke-dasharray="3 3"/>
        <path d="M10 52 L58 42" stroke="#1E2A24" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M62 22 L110 12" stroke="#C95B34" stroke-width="3" stroke-linecap="round"/>
        <circle cx="58" cy="42" r="3.5" fill="#FFFDF8" stroke="#1E2A24" stroke-width="2"/>
        <circle cx="62" cy="22" r="3.5" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
      </svg>`;
    }

    if (type === "svar") {
      if (!large) {
        return `<svg width="${w}" height="${h}" viewBox="0 0 120 66" fill="none" aria-hidden="true">
          <line x1="10" y1="48" x2="112" y2="48" stroke="#1E2A24" stroke-width="1.5" stroke-dasharray="3 3"/>
          <path d="M12 46 Q32 10 54 22 T110 44 L110 52 Q54 44 32 34 L12 48 Z" fill="#9AC4A9" opacity="0.58"/>
          <path d="M12 47 Q32 18 54 28 T110 46" stroke="#C95B34" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
      }
      const spread = Math.round(13 * bandScale);
      return `<svg class="ec-playbook-viz__svg" viewBox="0 0 480 118" fill="none" aria-label="Asymmetric NARDL dynamic multipliers">
        <line x1="36" y1="64" x2="456" y2="64" stroke="#1E2A24" stroke-width="2" stroke-dasharray="5 5"/>
        <path d="M44 64 Q140 ${24 - spread * 0.5} 260 ${26 - spread * 0.4} T446 ${22 - spread * 0.35} L446 ${34 + spread * 0.4} Q260 ${40 + spread * 0.45} 140 ${42 + spread * 0.5} L44 64 Z" fill="#F7DFD5" opacity="0.85"/>
        <path d="M44 64 Q140 28 260 30 T446 28" stroke="#C95B34" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M44 64 Q160 76 280 86 T446 92" stroke="#1F6E5C" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="446" cy="28" r="5" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
        <circle cx="446" cy="92" r="5" fill="#9AC4A9" stroke="#1E2A24" stroke-width="2"/>
        <text x="275" y="18" font-size="10" font-family="monospace" font-weight="700" fill="#C95B34">Positive Shock (+x)</text>
        <text x="275" y="110" font-size="10" font-family="monospace" font-weight="700" fill="#1F6E5C">Negative Shock (−x)</text>
      </svg>`;
    }

    /* Default: Spatial / Panel FE */
    if (!large) {
      return `<svg width="${w}" height="${h}" viewBox="0 0 120 66" fill="none" aria-hidden="true">
        <path d="M12 50 L44 38 L78 42 L110 22" stroke="#1E2A24" stroke-width="2.2" opacity="0.45"/>
        <path d="M12 36 L44 26 L78 28 L110 12" stroke="#1F6E5C" stroke-width="3" stroke-linecap="round"/>
        <circle cx="110" cy="12" r="4" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
      </svg>`;
    }
    return `<svg class="ec-playbook-viz__svg" viewBox="0 0 480 118" fill="none" aria-label="Panel and spatial spillover diagram">
      <line x1="36" y1="98" x2="456" y2="98" stroke="#1E2A24" stroke-width="2"/>
      <path d="M54 84 L172 62" stroke="#1E2A24" stroke-width="3" stroke-linecap="round"/>
      <path d="M174 68 L302 44" stroke="#C95B34" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M306 48 L434 22" stroke="#1F6E5C" stroke-width="3" stroke-linecap="round"/>
      <path d="M54 88 L434 18" stroke="#1F6E5C" stroke-width="2" stroke-dasharray="6 6" opacity="0.6"/>
      <circle cx="112" cy="73" r="4.5" fill="#C5DFEC" stroke="#1E2A24" stroke-width="2"/>
      <circle cx="238" cy="56" r="5" fill="#F5CA45" stroke="#1E2A24" stroke-width="2"/>
      <circle cx="370" cy="35" r="4.5" fill="#9AC4A9" stroke="#1E2A24" stroke-width="2"/>
      <text x="54" y="112" font-size="10" font-family="monospace" fill="#1E2A24">Region 1 (α₁)</text>
      <text x="190" y="112" font-size="10" font-family="monospace" font-weight="700" fill="#C95B34">Direct + W Spillover</text>
      <text x="345" y="112" font-size="10" font-family="monospace" fill="#1E2A24">Region N (α_N)</text>
    </svg>`;
  }

  /* ---------- 1. Hydrate Profile Basics ---------- */
  function initProfile() {
    const p = DATA.profile;
    document.title = `${p.fullName} — ${p.role}`;
    $("#announce-text").textContent = p.availability;

    const brandParts = p.brand.split(".");
    if (brandParts.length === 2) {
      $("#brand-logo").innerHTML = `${escapeHtml(brandParts[0])}<span class="ec-logo__dot">.</span>${escapeHtml(brandParts[1])}`;
    } else {
      $("#brand-logo").textContent = p.brand;
    }

    $("#footer-brand").textContent = p.brand;
    $("#footer-meta").textContent = `© ${new Date().getFullYear()} ${p.fullName} · Economist Who Codes · ${p.location}`;

    // Hero stats chips
    $("#hero-stats").innerHTML = p.stats
      .map(
        (s) => `<div class="ec-stat-chip">
          <div class="ec-stat-chip__val">${escapeHtml(s.value)}</div>
          <div class="ec-stat-chip__lbl">${escapeHtml(s.label)}</div>
        </div>`
      )
      .join("");

    // About section (real photo with seamless fallback to bespoke SVG portrait!)
    const portraitBox = $("#about-portrait");
    if (p.portrait && !p.portrait.startsWith("svg:")) {
      const img = document.createElement("img");
      img.src = p.portrait;
      img.alt = `Photo of ${p.fullName}`;
      img.addEventListener("error", () => {
        portraitBox.innerHTML = renderVisual("svg:portrait", `Portrait of ${p.fullName}`);
      });
      portraitBox.innerHTML = "";
      portraitBox.appendChild(img);
    } else {
      portraitBox.innerHTML = renderVisual(p.portrait || "svg:portrait", `Portrait of ${p.fullName}`);
    }

    $("#about-quote").textContent = `“${p.quote}”`;
    $("#about-bio").innerHTML = p.bio.map((para) => `<p>${escapeHtml(para)}</p>`).join("");
    $("#about-toolkit").innerHTML = p.toolkit
      .map((tool) => `<span class="ec-toolkit__pill">${escapeHtml(tool)}</span>`)
      .join("");

    $("#about-timeline").innerHTML = DATA.experience
      .map(
        (item) => `<div class="ec-timeline__item">
          <div class="ec-timeline__period">${escapeHtml(item.period)}</div>
          <div>
            <div class="ec-timeline__role">${escapeHtml(item.role)}</div>
            <div class="ec-timeline__org">${escapeHtml(item.org)}</div>
            <div class="ec-timeline__note">${escapeHtml(item.note)}</div>
          </div>
        </div>`
      )
      .join("");

    // Teaching & Open Resources grid
    $("#teaching-grid").innerHTML = DATA.teachingResources
      .map(
        (c) => `<a class="ec-course-card" href="${escapeHtml(c.url)}" target="_blank" rel="noopener">
          <div class="ec-course-card__meta">
            <span>${escapeHtml(c.tag)}</span>
            <span>${escapeHtml(c.date)}</span>
          </div>
          <h3 class="ec-course-card__title">${escapeHtml(c.title)}</h3>
          <div class="ec-course-card__org">${escapeHtml(c.org)}</div>
          <div class="ec-course-card__cta">Open Material ↗</div>
        </a>`
      )
      .join("");

    // Services 3-cards
    $("#services-grid").innerHTML = DATA.services
      .map(
        (srv) => `<article class="ec-service-card">
          <div class="ec-service-card__head">
            <span class="ec-service-card__num">${escapeHtml(srv.num)}</span>
            <span class="ec-pill ec-pill--sage">${escapeHtml(srv.tag)}</span>
          </div>
          <h3 class="ec-service-card__title">${escapeHtml(srv.title)}</h3>
          <p class="ec-service-card__desc">${escapeHtml(srv.desc)}</p>
        </article>`
      )
      .join("");

    // Additional publications strip inside Research
    if (DATA.morePublications && DATA.morePublications.length) {
      $("#more-pubs-wrap").innerHTML = `
        <div style="background:var(--ec-cream); border:var(--ec-border); border-radius:20px; box-shadow:var(--ec-shadow-sm); padding:20px 24px;">
          <div style="font-family:var(--ec-font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ec-teal); margin-bottom:10px;">Also Published &amp; Conducted</div>
          <div style="display:grid; gap:10px;">
            ${DATA.morePublications
              .map(
                (pub) => `<div style="display:flex; justify-content:space-between; align-items:baseline; gap:14px; flex-wrap:wrap; border-top:1.5px dashed var(--ec-ink-12); padding-top:10px; font-size:0.9rem;">
                  <span><strong>[${escapeHtml(pub.year)}]</strong> ${escapeHtml(pub.citation)}</span>
                  <a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener" class="ec-link-btn">Open ↗</a>
                </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Contact links
    $("#contact-links").innerHTML = `
      <button type="button" class="ec-contact-row" id="copy-email-btn">
        <span>Email (Click to Copy)</span>
        <span class="ec-contact-row__sub">${escapeHtml(p.email)} ❐</span>
      </button>
      <a class="ec-contact-row" href="${escapeHtml(p.whatsapp)}" target="_blank" rel="noopener">
        <span>WhatsApp</span>
        <span class="ec-contact-row__sub">${escapeHtml(p.whatsappDisplay)} ↗</span>
      </a>
      <a class="ec-contact-row" href="${escapeHtml(p.links.scholar)}" target="_blank" rel="noopener">
        <span>Google Scholar</span>
        <span class="ec-contact-row__sub">Publications &amp; Citations ↗</span>
      </a>
      <a class="ec-contact-row" href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener">
        <span>GitHub (@derisiswara)</span>
        <span class="ec-contact-row__sub">Curated Repos &amp; R Packages ↗</span>
      </a>
      <a class="ec-contact-row" href="${escapeHtml(p.links.linkedin)}" target="_blank" rel="noopener">
        <span>LinkedIn</span>
        <span class="ec-contact-row__sub">/in/derisiswara ↗</span>
      </a>
    `;

    $("#copy-email-btn").addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(p.email).then(() => showToast(`Copied ${p.email} to clipboard!`));
      } else {
        showToast(`Email: ${p.email}`);
      }
    });
  }

  /* ---------- 2. Hero Slideshow ---------- */
  function initHero() {
    const stage = $("#hero-stage");
    const dotsWrap = $("#hero-dots");

    const slidesHtml = DATA.heroSlides
      .map(
        (s, idx) => `<article class="ec-slide ${idx === 0 ? "is-active" : ""}" data-slide="${idx}">
          ${renderVisual(s.image, s.caption, "ec-slide__bg")}
          <div class="ec-slide__scrim"></div>
          <div class="ec-slide__caption">${escapeHtml(s.caption)}</div>
          <div class="ec-slide__content">
            <div class="ec-slide__eyebrow">${escapeHtml(s.eyebrow)}</div>
            <h1 class="ec-slide__title">${escapeHtml(s.headline)}<span>${escapeHtml(s.highlight)}</span></h1>
            <p class="ec-slide__sub">${escapeHtml(s.subcopy)}</p>
            <div class="ec-slide__actions">
              <a href="${escapeHtml(s.ctaPrimary.href)}" class="ec-btn ec-btn--yellow">${escapeHtml(s.ctaPrimary.label)} →</a>
              <a href="${escapeHtml(s.ctaSecondary.href)}" class="ec-btn ec-btn--cream">${escapeHtml(s.ctaSecondary.label)}</a>
            </div>
          </div>
        </article>`
      )
      .join("");

    stage.insertAdjacentHTML("afterbegin", slidesHtml);

    dotsWrap.innerHTML = DATA.heroSlides
      .map(
        (s, idx) => `<button type="button" class="ec-dot ${idx === 0 ? "is-active" : ""}" data-dot="${idx}" aria-label="Go to slide ${idx + 1}"></button>`
      )
      .join("");

    function goToSlide(idx) {
      const total = DATA.heroSlides.length;
      state.slideIndex = (idx + total) % total;
      $$(".ec-slide", stage).forEach((el, i) => el.classList.toggle("is-active", i === state.slideIndex));
      $$(".ec-dot", dotsWrap).forEach((el, i) => el.classList.toggle("is-active", i === state.slideIndex));
    }

    function startAuto() {
      stopAuto();
      state.slideTimer = setInterval(() => goToSlide(state.slideIndex + 1), 6500);
    }

    function stopAuto() {
      if (state.slideTimer) clearInterval(state.slideTimer);
    }

    $("#slide-prev").addEventListener("click", () => {
      goToSlide(state.slideIndex - 1);
      startAuto();
    });
    $("#slide-next").addEventListener("click", () => {
      goToSlide(state.slideIndex + 1);
      startAuto();
    });

    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".ec-dot");
      if (!btn) return;
      goToSlide(Number(btn.dataset.dot));
      startAuto();
    });

    stage.addEventListener("mouseenter", stopAuto);
    stage.addEventListener("mouseleave", startAuto);
    startAuto();
  }

  /* ---------- 3. Research & Projects Grid + Filter + Modal ---------- */
  function renderProjects() {
    const grid = $("#projects-grid");
    const list =
      state.activeFilter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === state.activeFilter);

    grid.innerHTML = list
      .map((proj) => {
        const pillClass =
          proj.accent === "yellow"
            ? "yellow"
            : proj.accent === "blue"
            ? "blue"
            : proj.accent === "terra"
            ? "terra"
            : "sage";

        return `<article class="ec-project-card ec-project-card--${escapeHtml(proj.accent)}">
          <div class="ec-project-card__top">
            <span class="ec-pill ec-pill--${pillClass}">${escapeHtml(proj.method)}</span>
            <span class="ec-project-card__status">${escapeHtml(proj.status)}</span>
          </div>

          <h3 class="ec-project-card__title">${escapeHtml(proj.title)}</h3>
          ${proj.authors ? `<p class="ec-project-card__authors">${escapeHtml(proj.authors)}</p>` : ""}
          <p class="ec-project-card__summary">${escapeHtml(proj.summary)}</p>

          <div class="ec-project-card__viz">
            <div>
              <div class="ec-project-card__metric-lbl">${escapeHtml(proj.metricLabel)}</div>
              <div class="ec-project-card__metric-val">${escapeHtml(proj.metricValue)}</div>
              <div class="ec-project-card__metric-note">${escapeHtml(proj.metricNote)}</div>
            </div>
            <div>${buildMiniPlotSvg(proj.vizType, 1.0, false)}</div>
          </div>

          <div class="ec-project-card__foot">
            <div class="ec-tag-list">
              ${proj.tools.map((t) => `<span class="ec-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <button type="button" class="ec-link-btn" data-open-project="${escapeHtml(proj.id)}">
              Read Details →
            </button>
          </div>
        </article>`;
      })
      .join("");
  }

  function openProjectModal(id) {
    const proj = DATA.projects.find((p) => p.id === id);
    if (!proj) return;

    const isExternalPrimary = proj.links.primaryUrl.startsWith("http");
    const isExternalCode = proj.links.codeUrl.startsWith("http");

    $("#project-modal-body").innerHTML = `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <span class="ec-pill ec-pill--ink">${escapeHtml(proj.categoryLabel)}</span>
        <span class="ec-pill ec-pill--sage">${escapeHtml(proj.method)}</span>
        <span class="ec-pill ec-pill--yellow">${escapeHtml(proj.status)}</span>
      </div>
      <h3 id="pm-title" style="font-size:1.5rem; margin:0 0 6px; line-height:1.25;">${escapeHtml(proj.title)}</h3>
      ${proj.authors ? `<div style="font-size:0.86rem; font-weight:700; color:var(--ec-teal); margin-bottom:12px;">${escapeHtml(proj.authors)}</div>` : ""}
      <p style="margin:0 0 14px; color:var(--ec-ink-80);">${escapeHtml(proj.abstract)}</p>

      <div style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">Estimating Specification</div>
      <div class="ec-modal__code">${renderMath(proj.specification, true)}</div>

      <div style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; margin-top:14px;">Identification &amp; Methodology</div>
      <p style="margin:6px 0 18px; font-size:0.94rem; color:var(--ec-ink-80);">${escapeHtml(proj.identification)}</p>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="${escapeHtml(proj.links.primaryUrl)}" ${isExternalPrimary ? 'target="_blank" rel="noopener"' : 'data-close-modal'} class="ec-btn ec-btn--yellow">${escapeHtml(proj.links.primaryLabel)}</a>
        <a href="${escapeHtml(proj.links.codeUrl)}" ${isExternalCode ? 'target="_blank" rel="noopener"' : 'data-close-modal'} class="ec-btn ec-btn--sage">${escapeHtml(proj.links.codeLabel)}</a>
      </div>
    `;

    $("#project-modal").classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  /* ---------- 4. Interactive Econometric Playbook ---------- */
  function initPlaybook() {
    const tabsWrap = $("#method-tabs");
    tabsWrap.innerHTML = DATA.methods
      .map(
        (m, i) => `<button type="button" class="ec-method-tab ${i === 0 ? "is-active" : ""}" data-method="${escapeHtml(m.id)}" role="tab" aria-selected="${i === 0}">${escapeHtml(m.shortLabel)}</button>`
      )
      .join("");

    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".ec-method-tab");
      if (!btn) return;
      state.activeMethodId = btn.dataset.method;
      $$(".ec-method-tab", tabsWrap).forEach((el) => {
        const active = el.dataset.method === state.activeMethodId;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderPlaybookCard();
    });

    function updateCiLabel() {
      const meta = CI_META[state.ciLevel];
      $("#ci-critical-label").innerHTML = renderMath(`z^* = ${meta.z}\\;(\\alpha = ${meta.alpha})`, false);
    }

    $("#ci-pills").addEventListener("click", (e) => {
      const btn = e.target.closest(".ec-ci-btn");
      if (!btn) return;
      state.ciLevel = btn.dataset.ci;
      $$(".ec-ci-btn").forEach((el) => el.classList.toggle("is-active", el.dataset.ci === state.ciLevel));
      updateCiLabel();
      renderPlaybookCard();
    });

    updateCiLabel();
    renderPlaybookCard();
  }

  function renderPlaybookCard() {
    const m = DATA.methods.find((item) => item.id === state.activeMethodId) || DATA.methods[0];
    const ci = CI_META[state.ciLevel];

    $("#playbook-card").innerHTML = `
      <div class="ec-playbook-card__head">
        <div class="ec-playbook-card__badges">
          <span class="ec-pill ec-pill--ink">${escapeHtml(m.family)}</span>
          <span class="ec-pill ec-pill--sage">${escapeHtml(m.name)}</span>
        </div>
        <div class="ec-playbook-card__meta">at ${state.ciLevel}% CI · ${escapeHtml(m.badgeRight)}</div>
      </div>

      <div class="ec-playbook-boxes">
        <div class="ec-playbook-box">
          <div class="ec-playbook-box__lbl">Core Assumption</div>
          <div class="ec-playbook-box__val">${escapeHtml(m.assumption)}</div>
        </div>
        <div class="ec-playbook-box">
          <div class="ec-playbook-box__lbl">Primary Estimator</div>
          <div class="ec-playbook-box__val">${escapeHtml(m.estimator)}</div>
        </div>
        <div class="ec-playbook-box ec-playbook-box--full">
          <div class="ec-playbook-box__lbl">Canonical Specification</div>
          <div class="ec-playbook-box__formula">${renderMath(m.formula, true)}</div>
        </div>
        <div class="ec-playbook-box">
          <div class="ec-playbook-box__lbl">Inference &amp; Std. Errors</div>
          <div class="ec-playbook-box__val">${escapeHtml(m.se)}</div>
        </div>
        <div class="ec-playbook-box">
          <div class="ec-playbook-box__lbl">Preferred Package</div>
          <div class="ec-playbook-box__val">${escapeHtml(m.pkg)}</div>
        </div>
      </div>

      <div class="ec-playbook-viz">
        ${buildMiniPlotSvg(m.vizType, ci.bandScale, true)}
        <div class="ec-playbook-viz__cap">
          <span>${escapeHtml(m.vizCaption)}</span>
          <strong>${renderMath(`|t| > ${ci.z}`, false)}</strong>
        </div>
      </div>

      <ol class="ec-playbook-steps">
        ${m.steps
          .map(
            (st) => `<li class="ec-playbook-step">
              <span class="ec-playbook-step__num">${escapeHtml(st.code)}</span>
              <span class="ec-playbook-step__lbl">${escapeHtml(st.label)}</span>
              <span class="ec-playbook-step__val">${st.isMath ? renderMath(st.value, false) : escapeHtml(st.value)}</span>
            </li>`
          )
          .join("")}
      </ol>
    `;
  }

  /* ---------- 5. Quick Printable CV Modal ---------- */
  function openCvModal() {
    const p = DATA.profile;
    $("#cv-modal-body").innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
        <div>
          <span class="ec-pill ec-pill--sage">Curriculum Vitae</span>
          <h3 id="cv-title" style="font-family:var(--ec-font-display); font-size:2.2rem; margin:8px 0 2px; line-height:1;">${escapeHtml(p.fullName)}</h3>
          <div style="font-weight:700; color:var(--ec-ink-80);">${escapeHtml(p.role)} · ${escapeHtml(p.location)} · ${escapeHtml(p.email)}</div>
        </div>
      </div>

      <p style="font-size:0.94rem; margin:0 0 16px;">${escapeHtml(p.bio[0])} ${escapeHtml(p.bio[1])}</p>

      <h4 style="font-family:var(--ec-font-mono); font-size:0.8rem; text-transform:uppercase; letter-spacing:0.06em; border-bottom:2px solid var(--ec-ink); padding-bottom:4px; margin:16px 0 10px;">Experience &amp; Education</h4>
      ${DATA.experience
        .map(
          (ex) => `<div style="margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; gap:10px; font-weight:700; flex-wrap:wrap;">
              <span>${escapeHtml(ex.role)} — ${escapeHtml(ex.org)}</span>
              <span style="font-family:var(--ec-font-mono); font-size:0.78rem;">${escapeHtml(ex.period)}</span>
            </div>
            <div style="font-size:0.87rem; color:var(--ec-ink-80);">${escapeHtml(ex.note)}</div>
          </div>`
        )
        .join("")}

      <h4 style="font-family:var(--ec-font-mono); font-size:0.8rem; text-transform:uppercase; letter-spacing:0.06em; border-bottom:2px solid var(--ec-ink); padding-bottom:4px; margin:18px 0 10px;">Selected Publications, Books &amp; Policy Studies</h4>
      <ul style="margin:0 0 18px; padding-left:18px; font-size:0.89rem;">
        ${DATA.projects
          .map((pr) => `<li style="margin-bottom:6px;"><strong>${escapeHtml(pr.title)}</strong> (${escapeHtml(pr.status)}) — ${escapeHtml(pr.method)}.</li>`)
          .join("")}
      </ul>

      <div class="ec-no-print" style="display:flex; gap:10px; flex-wrap:wrap; margin-top:20px;">
        <a href="${escapeHtml(p.cvPdf)}" target="_blank" rel="noopener" class="ec-btn ec-btn--yellow">Concise CV (2p PDF) ↗</a>
        ${p.cvAcademicPdf ? `<a href="${escapeHtml(p.cvAcademicPdf)}" target="_blank" rel="noopener" class="ec-btn ec-btn--sage">Full Academic CV (4p PDF) ↗</a>` : ""}
        <button type="button" class="ec-btn ec-btn--cream" id="print-cv-btn">Print Summary</button>
      </div>
    `;

    $("#cv-modal").classList.add("is-open");
    document.body.style.overflow = "hidden";

    const printBtn = $("#print-cv-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    const copyBtn = $("#cv-copy-email");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(p.email).then(() => showToast(`Copied ${p.email}!`));
        } else {
          showToast(p.email);
        }
      });
    }
  }

  function closeAllModals() {
    $$(".ec-modal.is-open").forEach((m) => m.classList.remove("is-open"));
    document.body.style.overflow = "";
  }

  /* ---------- 6. Event Wiring & Accurate Scroll-Spy ---------- */
  function initInteractions() {
    // Research filters
    $("#project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".ec-filter-btn");
      if (!btn) return;
      state.activeFilter = btn.dataset.filter;
      $$(".ec-filter-btn").forEach((el) => el.classList.toggle("is-active", el.dataset.filter === state.activeFilter));
      renderProjects();
    });

    // Open project modal
    $("#projects-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-project]");
      if (btn) openProjectModal(btn.dataset.openProject);
    });

    // Open / close modals
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-cv]")) {
        openCvModal();
      } else if (e.target.closest("[data-close-modal]") || e.target.classList.contains("ec-modal")) {
        closeAllModals();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });

    // Mobile drawer toggle
    const menuBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.addEventListener("click", (e) => {
      if (e.target.matches("a, button")) {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });

    // Contact form -> opens prefilled mailto link + shows confirmation toast
    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#f-name").value.trim() || "Visitor";
      const email = $("#f-email").value.trim();
      const topic = $("#f-topic").options[$("#f-topic").selectedIndex].text;
      const msg = $("#f-message").value.trim();
      const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Deri,\n\n${msg}\n\nBest regards,\n${name} (${email})`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      showToast(`Opening email draft to ${DATA.profile.email}...`);
    });

    // Accurate scroll-spy for sticky navbar
    const sections = ["home", "research", "about", "playbook", "teaching", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateActiveNav() {
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let activeId = sections[0]?.id || "home";
      if (nearBottom) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (const sec of sections) {
          if (sec.getBoundingClientRect().top <= 160) {
            activeId = sec.id;
          }
        }
      }
      $$(".ec-nav__link[data-nav]").forEach((link) => {
        link.classList.toggle("is-active", link.dataset.nav === activeId);
      });
    }

    let scrollTick = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTick) return;
        scrollTick = true;
        window.requestAnimationFrame(() => {
          updateActiveNav();
          scrollTick = false;
        });
      },
      { passive: true }
    );
    updateActiveNav();
  }

  /* ---------- Boot ---------- */
  function boot() {
    initProfile();
    initHero();
    renderProjects();
    initPlaybook();
    initInteractions();
    hydrateInlineLatex();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
