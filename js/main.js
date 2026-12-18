/**
 * Main Interactive Controller for Gabriel Lisboa's Portfolio
 * Handles:
 *  - Bilingual live translation (EN <-> PT-BR) with localStorage persistence
 *  - Light / Dark theme toggle with particle redraw
 *  - Grayscale-to-color SVG tech logos & interactive 2-column Skill Modals
 *  - Expandable Experience & Education credential cards
 *  - Segmented sliding pill filter and bilingual project cards
 *  - Scroll-triggered count-up counters & reveal animations
 *  - Contact form (Formspree or pre-filled mailto + clipboard backup)
 */
(function () {
  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var state = {
    lang: getInitialLang(),
    theme: document.documentElement.getAttribute("data-theme") || "light",
    activeFilter: "all",
    showAllProjects: false,
    batchSize: 8,
    activeSkillId: null,
    countersAnimated: false,
    expandedCards: {
      ifood: true,
      usp: true
    }
  };

  function getInitialLang() {
    try {
      var saved = localStorage.getItem("gl_portfolio_lang");
      if (saved === "en" || saved === "pt") return saved;
    } catch (e) {}
    return "en";
  }

  /* ========================================================================
     Vector Icons
     ======================================================================== */
  var SOCIAL_ICONS = {
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zm7.5 0h3.83v1.98h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.13V23h-4v-7.5c0-1.79-.03-4.09-2.49-4.09-2.5 0-2.88 1.95-2.88 3.96V23H8V8.5z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1zm-4.18 5.2a1.07 1.07 0 1 1 0 2.14 1.07 1.07 0 0 1 0-2.14zm-.88 3.35h1.76v8.1H6.94v-8.1zm3.45 0h4.34c3.08 0 4.65 2.02 4.65 4.05 0 2.18-1.64 4.05-4.62 4.05h-4.37v-8.1zm1.76 1.55v5h2.43c1.9 0 2.98-1.03 2.98-2.5 0-1.45-1.02-2.5-2.94-2.5h-2.47z"/></svg>'
  };

  var PILLAR_ICONS = {
    ranking:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><path d="M3 20h18"/></svg>',
    genai:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3.5"/></svg>',
    causal:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.4 11L16.6 7M7.4 13l9.2 4M19 8.6v6.8"/></svg>'
  };

  var COUNTER_ICONS = {
    briefcase:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    database:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
  };

  /* Multi-color Skill SVG Logos (Grayscale -> Full Color on Hover!) */
  var SKILL_LOGOS = {
    python:
      '<svg viewBox="0 0 64 64" fill="none"><path d="M31.6 6C21.2 6 21.9 10.5 21.9 10.5v4.7h9.9v1.5H17.9S11 15.9 11 26.5c0 10.6 6 10.2 6 10.2h3.6v-4.9s-.2-6 5.9-6h10.1s5.7.1 5.7-5.5v-9.2S43.1 6 31.6 6zm-5.6 3.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z" fill="#3776AB"/><path d="M32.4 58c10.4 0 9.7-4.5 9.7-4.5v-4.7h-9.9v-1.5h13.9S53 48.1 53 37.5c0-10.6-6-10.2-6-10.2h-3.6v4.9s.2 6-5.9 6H27.4s-5.7-.1-5.7 5.5v9.2S20.9 58 32.4 58zm5.6-3.3a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8z" fill="#FFD43B"/></svg>',
    xgboost:
      '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="10" width="52" height="44" rx="10" fill="#13294B"/><path d="M15 43L26 27l8 9 15-17" stroke="#00A8E8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="43" r="3.5" fill="#38BDF8"/><circle cx="26" cy="27" r="3.5" fill="#34D399"/><circle cx="34" cy="36" r="3.5" fill="#FBBF24"/><circle cx="49" cy="19" r="4" fill="#F43F5E"/></svg>',
    genai:
      '<svg viewBox="0 0 64 64" fill="none"><defs><linearGradient id="gAi" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse"><stop stop-color="#7C3AED"/><stop offset="0.55" stop-color="#2563EB"/><stop offset="1" stop-color="#10B981"/></linearGradient></defs><rect x="7" y="7" width="50" height="50" rx="14" fill="url(#gAi)"/><path d="M32 16l3.6 10.4L46 30l-10.4 3.6L32 44l-3.6-10.4L18 30l10.4-3.6L32 16z" fill="#FFF"/><circle cx="46" cy="18" r="2.5" fill="#A7F3D0"/><circle cx="19" cy="45" r="2" fill="#DDD6FE"/></svg>',
    causal:
      '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="8" width="52" height="48" rx="12" fill="#1E3A5F"/><path d="M14 44c8-2 14-16 22-18 5-1.2 10 0 14 2" stroke="#93C5FD" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/><path d="M14 44c8-2 14-18 22-24 5-3.8 10-4.5 14-4" stroke="#34D399" stroke-width="3.6" stroke-linecap="round"/><line x1="30" y1="14" x2="30" y2="50" stroke="#F59E0B" stroke-width="2.4" stroke-dasharray="3 3"/></svg>',
    spark:
      '<svg viewBox="0 0 64 64" fill="none"><path d="M34 7l5.2 14.3L54 22.8 42.3 32l4 14.7L33 38.6 19.6 46.5l4.2-14.6L12 22.7l14.8-1.4L34 7z" fill="#E25A1C"/><path d="M34 15l3.1 8.8 9.2.9-7.3 5.7 2.5 9.1-8.3-5-8.2 4.9 2.6-9-7.3-5.7 9.2-.9L34 15z" fill="#FDBA74"/></svg>',
    databricks:
      '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8L8 21.5 32 35l24-13.5L32 8z" fill="#FF3621"/><path d="M8 31.5L32 45l24-13.5v6.2L32 51.2 8 37.7v-6.2z" fill="#E02412"/><path d="M8 42.5L32 56l24-13.5v5.5L32 61.5 8 48v-5.5z" fill="#B91C1C"/></svg>',
    aws:
      '<svg viewBox="0 0 64 64" fill="none"><rect x="6" y="10" width="52" height="44" rx="11" fill="#232F3E"/><path d="M16 39c9.5 6.8 22.5 6.8 32 0" stroke="#FF9900" stroke-width="3.6" stroke-linecap="round"/><path d="M45 35.5l4.8 2.8-1.8 5" stroke="#FF9900" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="32" y="30" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-weight="700" font-size="14">AWS</text></svg>',
    tableau:
      '<svg viewBox="0 0 64 64" fill="none"><g stroke-width="3.6" stroke-linecap="round"><path d="M32 8v12M26 14h12" stroke="#E97627"/><path d="M32 44v12M26 50h12" stroke="#E97627"/><path d="M14 26v12M8 32h12" stroke="#4E79A7"/><path d="M50 26v12M44 32h12" stroke="#59A14F"/><path d="M32 23v18M23 32h18" stroke="#E15759" stroke-width="4.4"/><path d="M19 16v8M15 20h8" stroke="#76B7B2" stroke-width="2.8"/><path d="M45 16v8M41 20h8" stroke="#F28E2B" stroke-width="2.8"/><path d="M19 40v8M15 44h8" stroke="#EDC948" stroke-width="2.8"/><path d="M45 40v8M41 44h8" stroke="#B07AA1" stroke-width="2.8"/></g></svg>'
  };

  /* ========================================================================
     DOM Helpers
     ======================================================================== */
  function setText(id, text) {
    var el = document.getElementById(id);
    if (el && typeof text === "string") el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ========================================================================
     Render Static & Bilingual Sections on index.html
     ======================================================================== */
  function renderSocials() {
    var container = document.getElementById("hero-socials");
    if (!container) return;
    container.innerHTML = DATA.profile.socials
      .map(function (s) {
        var isMail = s.url.indexOf("mailto:") === 0;
        var attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        return (
          '<a href="' +
          escapeHtml(s.url) +
          '" class="social-square-btn" aria-label="' +
          escapeHtml(s.label) +
          '" title="' +
          escapeHtml(s.label) +
          '"' +
          attrs +
          ">" +
          (SOCIAL_ICONS[s.id] || "") +
          "</a>"
        );
      })
      .join("");
  }

  function renderPillars(t) {
    var grid = document.getElementById("pillars-grid");
    if (!grid) return;
    grid.innerHTML = t.pillars
      .map(function (p) {
        return (
          '<article class="pillar-card reveal is-visible">' +
          '<div class="pillar-icon" aria-hidden="true">' +
          (PILLAR_ICONS[p.icon] || PILLAR_ICONS.ranking) +
          "</div>" +
          "<div>" +
          '<h3 class="pillar-title">' +
          escapeHtml(p.title) +
          "</h3>" +
          '<p class="pillar-desc">' +
          escapeHtml(p.description) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderAbout(t) {
    setText("about-title-prefix", t.about.titlePrefix);
    setText("about-title-accent", t.about.titleAccent);

    var prose = document.getElementById("about-paragraphs");
    if (prose) {
      prose.innerHTML = t.about.paragraphs
        .map(function (para) {
          return "<p>" + escapeHtml(para) + "</p>";
        })
        .join("");
    }

    var countersEl = document.getElementById("counters-grid");
    if (countersEl) {
      countersEl.innerHTML = t.counters
        .map(function (c, idx) {
          var finalDisplay = c.displayOverride ? c.displayOverride : c.value + (c.suffix || "");
          var initialDisplay = state.countersAnimated ? finalDisplay : c.displayOverride ? finalDisplay : "0" + (c.suffix || "");
          return (
            '<div class="counter-card">' +
            '<div class="counter-icon" aria-hidden="true">' +
            (COUNTER_ICONS[c.icon] || COUNTER_ICONS.award) +
            "</div>" +
            '<div class="counter-number" data-counter-idx="' +
            idx +
            '">' +
            escapeHtml(initialDisplay) +
            "</div>" +
            '<div class="counter-label">' +
            escapeHtml(c.label) +
            "</div>" +
            "</div>"
          );
        })
        .join("");
    }

    setText("honors-label", t.about.honorsLabel);
    var honorsEl = document.getElementById("honors-pills");
    if (honorsEl) {
      var starSvg =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>';
      honorsEl.innerHTML = t.honors
        .map(function (h) {
          return '<span class="honor-pill">' + starSvg + escapeHtml(h) + "</span>";
        })
        .join("");
    }
  }

  function animateCounters() {
    if (state.countersAnimated) return;
    state.countersAnimated = true;
    var t = DATA.ui[state.lang];
    var nodes = document.querySelectorAll("[data-counter-idx]");
    nodes.forEach(function (node) {
      var idx = parseInt(node.getAttribute("data-counter-idx"), 10);
      var item = t.counters[idx];
      if (!item) return;
      if (item.displayOverride) {
        node.textContent = item.displayOverride;
        return;
      }
      var target = item.value;
      var suffix = item.suffix || "";
      var duration = 1100;
      var startTime = null;

      function step(ts) {
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(eased * target);
        node.textContent = current + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          node.textContent = target + suffix;
        }
      }
      window.requestAnimationFrame(step);
    });
  }

  function renderSkills(t) {
    setText("skills-title-prefix", t.skillsSection.titlePrefix);
    setText("skills-title-accent", t.skillsSection.titleAccent);
    setText("skills-subtitle", t.skillsSection.subtitle);

    var grid = document.getElementById("skills-grid");
    if (!grid) return;

    var pointerSvg =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5"/></svg>';

    grid.innerHTML = DATA.skills
      .map(function (sk) {
        return (
          '<div class="skill-item-wrap" role="listitem">' +
          '<button type="button" class="skill-card" data-skill-id="' +
          escapeHtml(sk.id) +
          '" aria-label="' +
          escapeHtml(sk.name + " — " + t.skillsSection.clickHint) +
          '">' +
          '<span class="skill-click-hint" aria-hidden="true" title="' +
          escapeHtml(t.skillsSection.clickHint) +
          '">' +
          pointerSvg +
          "</span>" +
          '<span class="skill-logo" aria-hidden="true">' +
          (SKILL_LOGOS[sk.icon] || SKILL_LOGOS.python) +
          "</span>" +
          '<span class="skill-pct">' +
          escapeHtml(sk.level) +
          "</span>" +
          "</button>" +
          '<p class="skill-name">' +
          escapeHtml(sk.name) +
          "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  function openSkillModal(skillId) {
    var skill = null;
    for (var i = 0; i < DATA.skills.length; i++) {
      if (DATA.skills[i].id === skillId) {
        skill = DATA.skills[i];
        break;
      }
    }
    if (!skill) return;

    state.activeSkillId = skillId;
    var modal = document.getElementById("skill-modal");
    var t = DATA.ui[state.lang].skillsSection;
    var content = skill[state.lang];

    document.getElementById("skill-modal-icon").innerHTML = SKILL_LOGOS[skill.icon] || "";
    setText("skill-modal-title", content.title);
    setText("skill-modal-badge", skill.level);
    setText("skill-col-left", t.modalColLeft);
    setText("skill-col-right", t.modalColRight);

    var tbody = document.getElementById("skill-modal-tbody");
    tbody.innerHTML = content.rows
      .map(function (row) {
        return "<tr><td>" + escapeHtml(row[0]) + "</td><td>" + escapeHtml(row[1]) + "</td></tr>";
      })
      .join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("skill-modal-close").focus();
  }

  function closeSkillModal() {
    var modal = document.getElementById("skill-modal");
    if (!modal || modal.hidden) return;
    var prevId = state.activeSkillId;
    state.activeSkillId = null;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (prevId) {
      var trigger = document.querySelector('[data-skill-id="' + prevId + '"]');
      if (trigger) trigger.focus();
    }
  }

  function renderCredentials(t) {
    setText("exp-title-prefix", t.experienceSection.expPrefix);
    setText("exp-title-accent", t.experienceSection.expAccent);
    setText("edu-title-prefix", t.experienceSection.eduPrefix);
    setText("edu-title-accent", t.experienceSection.eduAccent);
    setText("exp-expand-hint", t.experienceSection.expandHint);
    setText("edu-expand-hint", t.experienceSection.expandHint);

    var expContainer = document.getElementById("experience-list");
    if (expContainer) {
      expContainer.innerHTML = DATA.experience
        .map(function (item) {
          var isOpen = !!state.expandedCards[item.id];
          var bulletsHtml = item.bullets[state.lang]
            .map(function (b) {
              return "<li>" + escapeHtml(b) + "</li>";
            })
            .join("");

          return (
            '<article class="cred-card" data-cred-id="' +
            escapeHtml(item.id) +
            '" tabindex="0" role="button" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '">' +
            '<div class="cred-card-top">' +
            '<div class="cred-meta">' +
            '<span class="cred-period">' +
            escapeHtml(item.period[state.lang]) +
            "</span>" +
            '<h3 class="cred-role">' +
            escapeHtml(item.role[state.lang]) +
            "</h3>" +
            '<p class="cred-org">' +
            escapeHtml(item.company + " · " + item.location[state.lang]) +
            "</p>" +
            "</div>" +
            '<div class="cred-right">' +
            '<span class="cred-badge' +
            (item.badgeTextDark ? " is-dark-text" : "") +
            '" style="background:' +
            escapeHtml(item.badgeColor) +
            '">' +
            escapeHtml(item.badge) +
            "</span>" +
            '<span class="cred-toggle-icon" aria-hidden="true">' +
            (isOpen ? "−" : "+") +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="cred-details"' +
            (isOpen ? "" : " hidden") +
            ">" +
            '<ul class="cred-bullets">' +
            bulletsHtml +
            "</ul>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    var eduContainer = document.getElementById("education-list");
    if (eduContainer) {
      eduContainer.innerHTML = DATA.education
        .map(function (item) {
          var isOpen = !!state.expandedCards[item.id];
          var bulletsHtml = item.bullets[state.lang]
            .map(function (b) {
              return "<li>" + escapeHtml(b) + "</li>";
            })
            .join("");

          return (
            '<article class="cred-card" data-cred-id="' +
            escapeHtml(item.id) +
            '" tabindex="0" role="button" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '">' +
            '<div class="cred-card-top">' +
            '<div class="cred-meta">' +
            '<span class="cred-period">' +
            escapeHtml(item.period[state.lang]) +
            "</span>" +
            '<h3 class="cred-role">' +
            escapeHtml(item.degree[state.lang]) +
            "</h3>" +
            '<p class="cred-org">' +
            escapeHtml(item.institution + " · " + item.subtitle[state.lang]) +
            "</p>" +
            "</div>" +
            '<div class="cred-right">' +
            '<span class="cred-badge" style="background:' +
            escapeHtml(item.badgeColor) +
            '">' +
            escapeHtml(item.badge) +
            "</span>" +
            '<span class="cred-toggle-icon" aria-hidden="true">' +
            (isOpen ? "−" : "+") +
            "</span>" +
            "</div>" +
            "</div>" +
            '<div class="cred-details"' +
            (isOpen ? "" : " hidden") +
            ">" +
            '<ul class="cred-bullets">' +
            bulletsHtml +
            "</ul>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function toggleCredentialCard(cardId) {
    state.expandedCards[cardId] = !state.expandedCards[cardId];
    renderCredentials(DATA.ui[state.lang]);
  }

  function renderProjects(t) {
    setText("projects-title-prefix", t.projectsSection.titlePrefix);
    setText("projects-title-accent", t.projectsSection.titleAccent);
    setText("projects-subtitle", t.projectsSection.subtitle);
    setText("filter-btn-all", t.projectsSection.filters.all);
    setText("filter-btn-project", t.projectsSection.filters.project);
    setText("filter-btn-research", t.projectsSection.filters.research);

    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    document.getElementById("project-filter").setAttribute("aria-label", t.projectsSection.filterLabel);

    var filtered = DATA.projects.filter(function (item) {
      if (state.activeFilter === "all") return true;
      return item.category === state.activeFilter;
    });

    var visibleItems = state.showAllProjects ? filtered : filtered.slice(0, state.batchSize);

    grid.innerHTML = visibleItems
      .map(function (proj) {
        var copy = proj[state.lang];
        var isResearch = proj.category === "research";
        var tagClass = isResearch ? "tag-research" : "tag-project";
        var tagLabel = isResearch ? t.projectsSection.tagResearch : t.projectsSection.tagProject;
        var detailHref = "project.html?id=" + encodeURIComponent(proj.id);

        var titleId = "title-" + escapeHtml(proj.id);
        return `<article class="project-card" id="project-${escapeHtml(proj.id)}" data-category="${escapeHtml(proj.category)}">
          <a href="${detailHref}" class="project-link" aria-labelledby="${titleId}">
            <div class="project-thumb">${window.getProjectArtwork(proj, state.lang)}</div>
            <div class="project-body">
              <h3 class="project-title-link" id="${titleId}">${escapeHtml(copy.title)}</h3>
              <p class="project-note">${escapeHtml(copy.note)}</p>
              <div class="project-meta-row">
                <span class="project-date">${escapeHtml(proj.date[state.lang])}</span>
                <span class="tag-pill ${tagClass}">${escapeHtml(tagLabel)}</span>
                <span class="tag-pill tag-domain">${escapeHtml(proj.domainTag[state.lang])}</span>
              </div>
              <span class="project-action">${isResearch ? t.projectsSection.viewResearch : t.projectsSection.viewCaseStudy}
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
        </article>`;
      })
      .join("");

    var moreWrap = document.getElementById("projects-more-wrap");
    var moreBtn = document.getElementById("projects-more-btn");
    if (moreWrap && moreBtn) {
      if (filtered.length > state.batchSize) {
        moreWrap.hidden = false;
        moreBtn.textContent = state.showAllProjects
          ? t.projectsSection.showLess
          : t.projectsSection.showMore;
      } else {
        moreWrap.hidden = true;
      }
    }
  }

  function updateFilterUI(filterValue) {
    state.activeFilter = filterValue;
    state.showAllProjects = false;

    var order = ["all", "project", "research"];
    var index = Math.max(0, order.indexOf(filterValue));
    var slider = document.getElementById("filter-slider");
    if (slider) {
      slider.style.transform = "translateX(" + index * 100 + "%)";
    }

    var buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-filter") === filterValue;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    renderProjects(DATA.ui[state.lang]);
  }

  /* ========================================================================
     Full Bilingual Render Pass
     ======================================================================== */
  function applyLanguage(lang) {
    state.lang = lang;
    var t = DATA.ui[lang];
    document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

    try {
      localStorage.setItem("gl_portfolio_lang", lang);
    } catch (e) {}

    var langBtn = document.getElementById("lang-switch");
    if (langBtn) {
      langBtn.setAttribute("data-lang", lang);
      langBtn.setAttribute("aria-label", lang === "pt" ? "Mudar para inglês" : "Switch to Portuguese");
    }
    var themeBtn = document.getElementById("theme-toggle");
    themeBtn.setAttribute("aria-label", lang === "pt" ? "Alternar tema claro ou escuro" : "Toggle dark or light theme");
    themeBtn.title = themeBtn.getAttribute("aria-label");
    document.getElementById("main-nav").setAttribute("aria-label", lang === "pt" ? "Navegação principal" : "Main navigation");
    document.getElementById("mobile-menu-btn").setAttribute("aria-label", lang === "pt" ? "Menu de navegação" : "Navigation menu");
    document.querySelector(".site-header .brand-logo").setAttribute("aria-label", lang === "pt" ? "Gabriel Lisboa · Início" : "Gabriel Lisboa · Home");

    // Navigation links
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var path = el.getAttribute("data-i18n").split(".");
      var val = t;
      for (var i = 0; i < path.length; i++) {
        if (val) val = val[path[i]];
      }
      if (typeof val === "string") el.textContent = val;
    });

    // Hero
    setText("brand-first", DATA.profile.brandFirst);
    setText("brand-last", DATA.profile.brandLast);
    setText("hero-greeting", t.hero.greeting);
    setText("hero-role-primary", t.hero.rolePrimary);
    setText("hero-role-amp", t.hero.roleAmp);
    setText("hero-role-secondary", t.hero.roleSecondary);
    setText("hero-summary", t.hero.summary);
    setText("hero-cv-full", t.hero.downloadCv);
    setText("hero-cv-short", t.hero.downloadCvShort);

    var heroCvBtn = document.getElementById("hero-cv-btn");
    if (heroCvBtn) heroCvBtn.setAttribute("href", DATA.profile.cvUrl);

    var heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto) heroPhoto.setAttribute("src", DATA.profile.photoUrl);

    // Sections
    renderPillars(t);
    renderAbout(t);

    // CTA Banner
    setText("cta-banner-text", t.ctaBanner.text);
    var ctaCv = document.getElementById("cta-cv-link");
    if (ctaCv) {
      ctaCv.setAttribute("href", DATA.profile.cvUrl);
      ctaCv.setAttribute("title", t.ctaBanner.cvTooltip);
    }

    renderSkills(t);
    renderCredentials(t);
    renderProjects(t);

    // Contact
    setText("contact-title-prefix", t.contactSection.titlePrefix);
    setText("contact-title-accent", t.contactSection.titleAccent);
    setText("contact-subtitle", t.contactSection.subtitle);
    setText("contact-submit-btn", t.contactSection.sendBtn);
    setText("contact-phone-label", t.contactSection.phoneLabel);
    setText("contact-phone-value", DATA.profile.phoneDisplay);
    setText("contact-email-label", t.contactSection.emailLabel);
    setText("contact-email-value", DATA.profile.email);
    setText("copy-email-btn", t.contactSection.copyEmail);
    setText("contact-location-label", t.contactSection.locationLabel);
    setText("contact-location-value", DATA.profile.location[lang]);

    var nameIn = document.getElementById("contact-name");
    var emailIn = document.getElementById("contact-email");
    var phoneIn = document.getElementById("contact-phone");
    var msgIn = document.getElementById("contact-message");
    if (nameIn) nameIn.setAttribute("placeholder", t.contactSection.namePlaceholder);
    if (emailIn) emailIn.setAttribute("placeholder", t.contactSection.emailPlaceholder);
    if (phoneIn) phoneIn.setAttribute("placeholder", t.contactSection.phonePlaceholder);
    if (msgIn) msgIn.setAttribute("placeholder", t.contactSection.messagePlaceholder);

    // Footer
    setText("footer-rights", t.footer.rights);

    // If a skill modal is currently open, re-render its translated content live
    if (state.activeSkillId) {
      openSkillModal(state.activeSkillId);
    }
  }

  /* ========================================================================
     Theme Toggle (Light / Dark)
     ======================================================================== */
  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem("gl_portfolio_theme", state.theme);
    } catch (e) {}
    if (typeof window.refreshParticlesTheme === "function") {
      window.refreshParticlesTheme();
    }
  }

  /* ========================================================================
     Event Listeners & Observers
     ======================================================================== */
  function bindEvents() {
    // Preloader dismissal
    var preloader = document.getElementById("preloader");
    function hidePreloader() {
      if (preloader) preloader.classList.add("is-loaded");
    }
    if (document.readyState === "complete") {
      setTimeout(hidePreloader, 180);
    } else {
      window.addEventListener("load", function () {
        setTimeout(hidePreloader, 180);
      });
      setTimeout(hidePreloader, 900);
    }

    // Language Switch
    var langSwitch = document.getElementById("lang-switch");
    if (langSwitch) {
      langSwitch.addEventListener("click", function () {
        // Keep the same project in view when translated sections above it change height.
        var anchor = window.scrollY > 0 && Array.from(document.querySelectorAll(".project-card, .case-block")).find(function (element) {
          var rect = element.getBoundingClientRect();
          return rect.bottom > header.offsetHeight && rect.top < window.innerHeight;
        });
        var top = anchor && anchor.getBoundingClientRect().top;
        var next = state.lang === "en" ? "pt" : "en";
        applyLanguage(next);
        if (typeof window.onPortfolioLanguageChange === "function") {
          window.onPortfolioLanguageChange(next);
        }
        if (anchor) {
          var translated = anchor.id ? document.getElementById(anchor.id) : anchor;
          window.scrollBy({ top: translated.getBoundingClientRect().top - top, behavior: "instant" });
        }
      });
    }

    // Theme Toggle
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    // Mobile Menu Drawer
    var mobileBtn = document.getElementById("mobile-menu-btn");
    var mainNav = document.getElementById("main-nav");
    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", function () {
        var expanded = mobileBtn.getAttribute("aria-expanded") === "true";
        mobileBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        mainNav.classList.toggle("is-open", !expanded);
      });

      mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mobileBtn.setAttribute("aria-expanded", "false");
          mainNav.classList.remove("is-open");
        });
      });
    }

    // Sticky Header, Scroll-Spy & Back-to-Top
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top");
    var sectionIds = ["home", "about", "skills", "experience", "projects", "contact"];

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 420);

      // Active nav link scroll-spy on index.html
      var currentId = "home";
      for (var i = 0; i < sectionIds.length; i++) {
        var sec = document.getElementById(sectionIds[i]);
        if (sec && y + 140 >= sec.offsetTop) {
          currentId = sectionIds[i];
        }
      }
      document.querySelectorAll(".main-nav .nav-link").forEach(function (a) {
        var href = a.getAttribute("href") || "";
        if (href.charAt(0) === "#") {
          a.classList.toggle("active", href === "#" + currentId);
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Skill Card Click -> Modal
    var skillsGrid = document.getElementById("skills-grid");
    if (skillsGrid) {
      skillsGrid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-skill-id]");
        if (btn) openSkillModal(btn.getAttribute("data-skill-id"));
      });
    }

    var modal = document.getElementById("skill-modal");
    var modalClose = document.getElementById("skill-modal-close");
    if (modalClose) modalClose.addEventListener("click", closeSkillModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeSkillModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSkillModal();
    });

    // Credential Cards Accordion Click / Keyboard
    function handleCredEvent(e) {
      var card = e.target.closest("[data-cred-id]");
      if (!card) return;
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      if (e.type === "keydown") e.preventDefault();
      toggleCredentialCard(card.getAttribute("data-cred-id"));
    }
    var expSection = document.getElementById("experience");
    if (expSection) {
      expSection.addEventListener("click", handleCredEvent);
      expSection.addEventListener("keydown", handleCredEvent);
    }

    // Project Filter Buttons
    var filterWrap = document.getElementById("project-filter");
    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (btn) updateFilterUI(btn.getAttribute("data-filter"));
      });
    }

    var moreBtn = document.getElementById("projects-more-btn");
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        state.showAllProjects = !state.showAllProjects;
        renderProjects(DATA.ui[state.lang]);
      });
    }

    // Copy E-mail Chip
    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var t = DATA.ui[state.lang].contactSection;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(DATA.profile.email);
        }
        copyBtn.textContent = t.copiedEmail;
        setTimeout(function () {
          copyBtn.textContent = DATA.ui[state.lang].contactSection.copyEmail;
        }, 1800);
      });
    }

    // Contact Form Submission
    var contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var t = DATA.ui[state.lang].contactSection;
        var name = (document.getElementById("contact-name").value || "").trim();
        var email = (document.getElementById("contact-email").value || "").trim();
        var phone = (document.getElementById("contact-phone").value || "").trim();
        var message = (document.getElementById("contact-message").value || "").trim();

        if (!name || !email || !message) {
          contactForm.reportValidity();
          return;
        }

        var feedback = document.getElementById("contact-feedback");
        var endpoint = DATA.profile.formspreeEndpoint;

        if (endpoint) {
          fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: name, email: email, phone: phone, message: message })
          }).then(function () {
            if (feedback) {
              feedback.hidden = false;
              feedback.textContent = t.successNote;
            }
            contactForm.reset();
          });
          return;
        }

        var subject = "[Portfolio Contact] " + name;
        var bodyLines = [
          "Name: " + name,
          "E-mail: " + email,
          phone ? "Phone: " + phone : null,
          "",
          message
        ]
          .filter(function (line) {
            return line !== null;
          })
          .join("\n");

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(bodyLines).catch(function () {});
        }

        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = t.successNote;
        }

        window.location.href =
          "mailto:" +
          DATA.profile.email +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(bodyLines);
      });
    }

    // Scroll Reveal & Counter Observer
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".reveal").forEach(function (el) {
        revealObserver.observe(el);
      });

      var countersGrid = document.getElementById("counters-grid");
      if (countersGrid) {
        var counterObserver = new IntersectionObserver(
          function (entries) {
            if (entries[0].isIntersecting) {
              animateCounters();
              counterObserver.unobserve(countersGrid);
            }
          },
          { threshold: 0.25 }
        );
        counterObserver.observe(countersGrid);
      }
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      animateCounters();
    }
  }

  // Initialize
  renderSocials();
  applyLanguage(state.lang);
  bindEvents();
})();
