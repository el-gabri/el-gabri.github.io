/* Shared, static project covers and the figures behind them. */
(function () {
  "use strict";

  // Covers are illustrations. The accessible results and units are in the card copy
  // and in the case study figures, so SVG elements don't create extra tab stops.
  function text(x, y, value, size = 16, color = "#f8fafc", anchor = "start") {
    return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${value}</text>`;
  }

  function cover(theme, heading, art) {
    return `<div class="project-cover cover-${theme}" aria-hidden="true">
      <svg viewBox="0 0 336 210" focusable="false" xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="28" r="4" fill="currentColor"/>
        ${text(40, 33, heading, 15, "#e2e8f0")}
        <path d="M22 50H314" stroke="#ffffff30"/>
        ${art}
      </svg>
    </div>`;
  }

  function metric(value, unit, lang) {
    const suffix = unit === "pp" ? (lang === "pt" ? " p.p." : " pp") : unit;
    return value.toLocaleString(lang === "pt" ? "pt-BR" : "en-US") + suffix;
  }

  window.getProjectArtwork = function (project, lang) {
    const t = (en, pt) => lang === "pt" ? pt : en;
    const theme = project.artworkTheme;
    const chart = project.chart;
    switch (theme) {
      case "distillation": {
        // Each tile stands for a tenth of the previous weekly cost.
        const tiles = Array.from({length: 10}, (_, i) =>
          `<rect x="${24 + i * 29}" width="24" height="15" rx="3"/>`).join("");
        return cover(theme, t("Weekly inference cost", "Custo semanal de inferência"), `
          ${text(20, 114, "−90%", 58, "currentColor")}
          ${text(310, 109, t("3.5M items", "3,5 mi de itens"), 15, "#e2e8f0", "end")}
          <g transform="translate(0 136)" fill="#c4b5fd88">${tiles}</g>
          <g transform="translate(0 163)" fill="#ffffff16">${tiles}</g>
          <rect x="24" y="163" width="24" height="15" rx="3" fill="currentColor"/>`);
      }
      case "forecasting":
        return cover(theme, t("STOUT · Fewer stockouts", "STOUT · Menos rupturas"),
          chart.rows.map((row, i) => {
            const y = 86 + i * 63;
            return `${text(24, y, row[lang])}
              ${text(312, y, "−" + metric(row.value, chart.unit, lang), 20, "currentColor", "end")}
              <rect x="24" y="${y + 12}" width="288" height="12" rx="6" fill="#ffffff16"/>
              <rect x="24" y="${y + 12}" width="${288 * row.value / chart.max}" height="12" rx="6" fill="currentColor"/>`;
          }).join(""));
      case "ranking":
        return cover(theme, t("Substitution coverage", "Cobertura de substitutos"),
          chart.rows.map(({value}, i) => {
            const x = 88 + i * 160;
            return `<circle cx="${x}" cy="115" r="46" stroke="#ffffff20" stroke-width="10" fill="none"/>
              <circle cx="${x}" cy="115" r="46" stroke="${i ? "currentColor" : "#a7bfdf"}" stroke-width="10"
                fill="none" pathLength="100" stroke-dasharray="${value} 100" transform="rotate(-90 ${x} 115)"/>
              ${text(x, 124, value + "%", 25, "#fff", "middle")}
              ${text(x, 190, i ? t("After", "Depois") : t("Before", "Antes"), 15, "#e2e8f0", "middle")}`;
          }).join("") + '<path d="M151 115h34m-9-9 9 9-9 9" stroke="currentColor" fill="none" stroke-width="2.5"/>');
      case "rag":
        return cover(theme, "Exit · giveexit.tech", `
          <rect x="41" y="59" width="254" height="145" rx="6" fill="#ffffff42"/>
          <image href="${project.screenshots[0].file}" x="43" y="61" width="250" height="142" preserveAspectRatio="xMidYMid meet"/>`);
      case "causal":
        return cover(theme, t("Regional test · Example", "Teste regional · Exemplo"), `
          <path d="M44 112L292 72" stroke="currentColor" stroke-width="4"/>
          <path d="M44 164L292 146" stroke="#93c5fd" stroke-width="4"/>
          <path d="M44 112L292 94" stroke="#fde68a" stroke-dasharray="6 5" stroke-width="2"/>
          <g fill="currentColor"><circle cx="44" cy="112" r="5"/><circle cx="292" cy="72" r="5"/></g>
          <g fill="#93c5fd"><circle cx="44" cy="164" r="5"/><circle cx="292" cy="146" r="5"/></g>
          ${text(40, 88, t("Test", "Teste"), 16, "currentColor")}
          ${text(294, 133, t("Control", "Controle"), 16, "#93c5fd", "end")}
          ${text(22, 192, t("Before", "Antes"), 15)}
          ${text(314, 192, t("After", "Depois"), 15, "#e2e8f0", "end")}`);
      case "fintech":
        return cover(theme, t("Feature lookup · p99", "Consulta de atributos · p99"), `
          ${text(21, 116, "&lt;200", 58, "currentColor")}
          ${text(176, 116, "ms", 28)}
          <path d="M232 100h18l8-24 12 45 11-31 6 10h25" stroke="#7dd3fc" stroke-width="3" stroke-linejoin="round" fill="none"/>
          ${text(24, 154, t("500 transactions/sec", "500 transações/s"), 18)}
          ${text(24, 182, "Amazon S3 + Redis", 14, "#bfdbfe")}`);
      case "bayesian":
        return cover(theme, t("ROI · Regional test", "ROI · Teste regional"), `
          ${text(19, 138, "+8%", 62, "currentColor")}
          ${text(24, 176, t("30 media channels", "30 canais de mídia"), 16)}
          ${Array.from({length: 30}, (_, i) =>
            `<circle cx="${215 + 18 * (i % 6)}" cy="${84 + 18 * Math.floor(i / 6)}" r="6" fill="#bae6fd"/>`).join("")}`);
      case "math": {
        const sequence = [6079, 378, 168, 48, 32, 6];
        return cover(theme, t("Digit products · Skip zeros", "Produto sem os zeros"),
          sequence.map((n, i) => {
            const x = 64 + (i < 3 ? i : 5 - i) * 104;
            const y = i < 3 ? 91 : 164;
            return `<rect x="${x - 39}" y="${y - 22}" width="78" height="44" rx="10" stroke="${i === 5 ? "currentColor" : "#ffffff44"}" fill="#ffffff0d"/>
              ${text(x, y + 7, n, 21, i === 5 ? "currentColor" : "#f8fafc", "middle")}`;
          }).join("") + `<path d="M109 91h14m-6-6 6 6-6 6M213 91h14m-6-6 6 6-6 6M272 120v15m-6-6 6 6 6-6M227 164h-14m6-6-6 6 6 6M123 164h-14m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2"/>`);
      }
      default:
        return "";
    }
  };

  window.renderCaseChart = function (container, chart, lang) {
    container.hidden = !chart;
    if (!chart) return;
    container.innerHTML = `
      <h3>${chart.title[lang]}</h3>
      ${chart.rows.map(row => `
        <div class="chart-row">
          <span>${row[lang]}</span>
          <span class="chart-track" aria-hidden="true"><span style="width:${100 * row.value / chart.max}%"></span></span>
          <strong>${metric(row.value, chart.unit, lang)}</strong>
        </div>`).join("")}
      <figcaption>${chart.caption[lang]}</figcaption>`;
  };

  window.renderGallery = function (container, project, lang) {
    container.hidden = !project.screenshots;
    if (!project.screenshots) return;
    const labels = window.PORTFOLIO_DATA.ui[lang].caseStudyPage;
    container.innerHTML = `<h2>${labels.product}</h2>
      <div class="case-screens">
        ${project.screenshots.map(screen => `
          <figure>
            <a href="${screen.file}" target="_blank" rel="noopener">
              <img src="${screen.file}" width="${screen.width}" height="${screen.height}" alt="${screen[lang]}" loading="lazy"/>
              <span>${labels.enlarge} ↗</span>
            </a>
            <figcaption>${screen[lang]}</figcaption>
          </figure>`).join("")}
      </div>`;
  };
})();
