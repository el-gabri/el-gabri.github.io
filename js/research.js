/* Standalone examples for the three research pages. No experiment data is fetched. */
(function () {
  "use strict";

  // The plot and its text alternative share the same values. The latter doubles as the legend.
  function plot(yTicks, y, xLabels, marks) {
    return `<svg viewBox="0 0 320 168" aria-hidden="true" focusable="false">
      ${yTicks.map(tick => `
        <path d="M48 ${y(tick)}H304" stroke="currentColor" opacity=".18"/>
        <text x="40" y="${y(tick) + 4}" text-anchor="end">${tick}%</text>`).join("")}
      ${xLabels.map(([x, label]) => `<text x="${x}" y="160" text-anchor="middle">${label}</text>`).join("")}
      ${marks}
    </svg>`;
  }

  function legend(color, label, value) {
    return `<div class="demo-key"><span class="demo-${color}">${label}</span><strong>${value}</strong></div>`;
  }

  function difference(controlAfter, t) {
    const treatedBefore = 79, treatedAfter = 88, controlBefore = 68;
    const expected = treatedBefore + (controlAfter - controlBefore);
    const effect = treatedAfter - expected;
    const y = rate => 136 - (rate - 60) * 3;
    const series = (color, from, to, dashed = false) => `
      <g class="demo-${color}" fill="currentColor">
        <path d="M72 ${y(from)}L275 ${y(to)}" stroke="currentColor" stroke-width="3"
          stroke-dasharray="${dashed ? "6 5" : "none"}"/>
        <circle cx="72" cy="${y(from)}" r="4"/>
        <circle cx="275" cy="${y(to)}" r="4"/>
      </g>`;
    const chart = plot([60, 70, 80, 90, 100], y, [[72, t("Before", "Antes")], [275, t("After", "Depois")]],
      series("blue", treatedBefore, treatedAfter) +
      series("mint", controlBefore, controlAfter) +
      series("gold", treatedBefore, expected, true));
    return `${chart}<div class="demo-readout">
      ${t("Estimated effect", "Efeito estimado")}
      <b>${effect > 0 ? "+" : ""}${effect} ${t("pp", "p.p.")}</b>
      ${legend("blue", t("Test region", "Região de teste"), `${treatedBefore}% → ${treatedAfter}%`)}
      ${legend("mint", t("Control region", "Região de controle"), `${controlBefore}% → ${controlAfter}%`)}
      ${legend("gold", t("Test without rollout", "Teste sem intervenção"), `${treatedBefore}% → ${expected}%`)}
    </div>`;
  }

  function saturation(spend, t) {
    // Hill curve with slope 1 and half saturation at 25 spend units.
    const response = value => 100 * value / (value + 25);
    const x = value => 48 + 2.5 * value;
    const y = rate => 136 - 1.2 * rate;
    const point = value => x(value) + "," + y(response(value)).toFixed(2);
    const line = Array.from({ length: 101 }, (_, i) => point(i)).join(" ");
    const marker = (value, color) => `
      <g class="demo-${color}">
        <path d="M${x(value)} 136L${point(value)}" stroke="currentColor" stroke-dasharray="4 4"/>
        <circle cx="${x(value)}" cy="${y(response(value))}" r="5" fill="currentColor"/>
      </g>`;
    const chart = plot([0, 25, 50, 75, 100], y, [0, 25, 50, 75, 100].map(n => [x(n), n]), `
      <polygon class="demo-blue" points="${line} 298,136" fill="currentColor" opacity=".15"/>
      <polyline class="demo-blue" points="${line}" stroke="currentColor" stroke-width="3" fill="none"/>
      ${marker(spend, "mint")}${marker(spend + 10, "gold")}`);
    const format = n => n.toFixed(1).replace(".", t(".", ","));
    const current = response(spend), next = response(spend + 10);
    return `${chart}<div class="demo-readout">
      ${t("Gain from 10 more units", "Ganho com mais 10 unidades")}
      <b>+${format(next - current)} ${t("pp", "p.p.")}</b>
      ${legend("mint", t("Current response", "Resposta atual"), format(current) + "%")}
      ${legend("gold", t("With 10 more units", "Com mais 10 unidades"), format(next) + "%")}
    </div>`;
  }

  function rangeDemo(root, causal, t) {
    const previous = root.querySelector("input");
    const title = causal
      ? t("How much did the rollout help?", "Qual foi o efeito da intervenção?")
      : t("What does a larger ad budget buy?", "O que se ganha ao investir mais em mídia?");
    const intro = causal
      ? t("On-time deliveries rose from 79% to 88% in the test region. Change the control region’s final rate to see how much of the improvement remains.",
          "As entregas no prazo subiram de 79% para 88% na região de teste. Altere a taxa final da região de controle para ver quanto do ganho permanece.")
      : t("Adjust spending on one channel. The curve shows the share of its maximum response and the gain from spending another 10 units.",
          "Ajuste o investimento em um canal. A curva mostra a parcela da resposta máxima e o ganho ao investir mais 10 unidades.");
    const label = causal
      ? t("Control region after rollout", "Controle após a intervenção")
      : t("Spend in budget units", "Investimento em unidades de orçamento");
    const note = causal
      ? t("Difference-in-differences subtracts the change in the control region from the change in the test region. This example assumes parallel trends and no spillovers between regions.",
          "O método de diferenças em diferenças subtrai a variação do controle da variação da região de teste. O exemplo supõe tendências paralelas e ausência de interferência entre regiões.")
      : t("This Hill curve uses x / (x + 25), where x is spending. At 25 units, the channel reaches half its maximum response.",
          "Esta curva de Hill usa x / (x + 25), em que x é o investimento. Com 25 unidades, o canal atinge metade da resposta máxima.");
    root.innerHTML = `
      <span class="demo-kicker">${t("Interactive example · Simulated data", "Exemplo interativo · Dados simulados")}</span>
      <h2>${title}</h2>
      <p>${intro}</p>
      <div class="demo-slider">
        <label for="demo-range">${label}</label>
        <strong aria-hidden="true"></strong>
        <input id="demo-range" type="range" ${causal ? 'min="60" max="84" value="72"' : 'min="0" max="90" value="25"'}>
      </div>
      <div class="demo-plot" aria-live="polite" aria-atomic="true"></div>
      <p class="demo-note">${note}</p>`;
    const input = root.querySelector("input");
    const value = root.querySelector(".demo-slider strong");
    const result = root.querySelector(".demo-plot");
    if (previous) input.value = previous.value;
    function update() {
      value.textContent = input.value + (causal ? "%" : "");
      input.setAttribute("aria-valuetext", value.textContent);
      result.innerHTML = (causal ? difference : saturation)(input.valueAsNumber, t);
    }
    input.addEventListener("input", update);
    update();
  }

  // Persistence counts steps to the first point on the cycle, not to its first repetition.
  // See section 2 of https://arxiv.org/pdf/2009.01114. With ≤15 digits and t≤1,
  // products never exceed 10^15, safely inside the exact integer range.
  function digitOrbit(start, rule) {
    const steps = [];
    let n = start;
    while (!steps.includes(n)) {
      steps.push(n);
      n = Array.from(String(n), Number).reduce((product, digit) => {
        if (rule === "nonzero" && digit === 0) return product;
        return product * (rule === "shift" ? digit + 1 : digit);
      }, 1);
    }
    return { steps, persistence: steps.indexOf(n) };
  }

  function digitDemo(root, t) {
    const previous = root.querySelector("input");
    const rule = root.querySelector("select");
    root.innerHTML = `
      <span class="demo-kicker">${t("Interactive example · Base 10", "Exemplo interativo · Base 10")}</span>
      <h2>${t("Explore digit persistence", "Explore a persistência dos dígitos")}</h2>
      <p>${t("Choose a number and a rule. Multiply the digits, then repeat with each new result.",
            "Escolha um número e uma regra. Multiplique os dígitos e repita o processo com cada resultado.")}</p>
      <div class="demo-fields">
        <label>${t("Starting number", "Número inicial")}
          <input type="text" inputmode="numeric" value="6079" autocomplete="off">
        </label>
        <label>${t("Multiplication rule", "Regra de multiplicação")}
          <select>
            <option value="nonzero">${t("Ignore zeros", "Ignorar zeros")}</option>
            <option value="classic">${t("Use all digits", "Usar todos os dígitos")}</option>
            <option value="shift">${t("Add 1 to each digit", "Somar 1 a cada dígito")}</option>
          </select>
        </label>
      </div>
      <div class="demo-orbit" aria-live="polite" aria-atomic="true"></div>
      <p class="demo-note">${t("Persistence counts the steps before the sequence reaches a fixed point or enters a cycle. The highlighted numbers repeat.",
        "A persistência conta os passos até a sequência atingir um ponto fixo ou entrar em um ciclo. Os números em destaque se repetem.")}</p>`;
    const input = root.querySelector("input");
    const select = root.querySelector("select");
    const result = root.querySelector(".demo-orbit");
    if (previous) input.value = previous.value;
    if (rule) select.value = rule.value;
    function update() {
      const valid = /^\d{1,15}$/.test(input.value) && Number(input.value) > 0;
      input.setAttribute("aria-invalid", String(!valid));
      if (!valid) {
        result.textContent = t("Enter a positive integer of up to 15 digits.", "Digite um inteiro positivo de até 15 dígitos.");
        return;
      }
      const { steps, persistence } = digitOrbit(Number(input.value), select.value);
      const cycle = steps.length - persistence;
      result.innerHTML = `
        <strong>${t("Persistence", "Persistência")} ${persistence}</strong> ·
        ${cycle === 1 ? t("Fixed point", "Ponto fixo") : t("Cycle length", "Tamanho do ciclo") + " " + cycle}
        <div class="demo-steps">${steps.map((n, i) =>
          `<span${i >= persistence ? ' class="demo-repeat"' : ""}>${n}</span>`).join(' <i aria-hidden="true">→</i> ')}
        </div>`;
    }
    input.addEventListener("input", update);
    select.addEventListener("change", update);
    update();
  }

  window.renderResearchDemo = function (container, project, lang) {
    const t = (en, pt) => lang === "pt" ? pt : en;
    if (container.dataset.project !== project.id) container.replaceChildren();
    container.dataset.project = project.id;
    container.hidden = true;
    if (project.id === "erdos-sloane-persistence") digitDemo(container, t);
    else if (project.id === "causal-experimentation-agent") rangeDemo(container, true, t);
    else if (project.id === "bayesian-mmm-geo-holdout") rangeDemo(container, false, t);
    else return;
    container.hidden = false;
  };
})();
