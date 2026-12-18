/* Conceptual flows for the individual case studies. Each row is a separate path. */
(function () {
  "use strict";

  function step(icon, title, detail, titulo, detalhe) {
    return { icon, en: [title, detail], pt: [titulo, detalhe] };
  }

  const flows = {
    "llm-catalog-distillation": [[
      step("schema", "Catalog", "500 JSON schemas",
        "Catálogo", "500 esquemas JSON"),
      step("tag", "Claude Opus 4.5", "50,000 labels audited by other LLMs",
        "Claude Opus 4.5", "50 mil rótulos revisados por outros LLMs"),
      step("model", "Mistral NeMo", "12B model fine-tuned with QLoRA",
        "Mistral NeMo", "Modelo de 12B ajustado com QLoRA"),
      step("server", "vLLM", "Attribute extraction on Databricks",
        "vLLM", "Extração de atributos no Databricks")
    ]],
    "stout-stockout-prediction": [[
      step("store", "Store data", "Sales velocity and restocking cycles",
        "Dados da loja", "Ritmo de vendas e ciclos de reposição"),
      step("model", "XGBoost", "Stockout risk for each item",
        "XGBoost", "Risco de ruptura por item"),
      step("sliders", "Threshold", "Weigh lost sales against cancellations",
        "Limiar", "Equilíbrio entre vendas perdidas e cancelamentos"),
      step("map", "Regional test", "Difference-in-differences and placebo tests",
        "Teste regional", "Diferenças em diferenças e testes placebo")
    ]],
    "lambdarank-substitution": [[
      step("schema", "Catalog", "LLM-generated product taxonomy",
        "Catálogo", "Taxonomia de produtos gerada por LLM"),
      step("layers", "Candidates", "Similar items from 2M+ products",
        "Candidatos", "Itens similares entre mais de 2 milhões de produtos"),
      step("rank", "LambdaRank", "Ranking with brand and price constraints",
        "LambdaRank", "Ordenação com restrições de marca e preço"),
      step("swap", "Substitutes", "Suggestions in under 200 ms",
        "Substitutos", "Sugestões em menos de 200 ms")
    ]],
    "giveexit-legal-rag": [[
      step("file", "Evidence", "Receipts and timeline of events",
        "Evidências", "Comprovantes e sequência dos fatos"),
      step("search", "Retrieval", "Relevant articles of Brazil’s consumer code",
        "Busca", "Artigos pertinentes do Código de Defesa do Consumidor"),
      step("model", "LLM", "Case facts paired with legal citations",
        "LLM", "Fatos do caso associados aos artigos da lei"),
      step("pen", "Draft", "Notice and estimated settlement range",
        "Minuta", "Notificação e estimativa da faixa de acordo")
    ]],
    "fintech-feature-store-fraud": [
      [
        step("layers", "Batch data", "Historical payment records",
          "Dados em lote", "Histórico de pagamentos"),
        step("database", "Amazon S3", "Features as of each transaction",
          "Amazon S3", "Atributos disponíveis na data de cada transação"),
        step("model", "Training", "Learn patterns of terminal activity",
          "Treino", "Padrões de uso das maquininhas")
      ],
      [
        step("pulse", "Live events", "Card and Pix transactions",
          "Tempo real", "Transações com cartão e Pix"),
        step("server", "Redis", "Feature lookup under 200 ms at p99",
          "Redis", "Consulta de atributos em menos de 200 ms no p99"),
        step("shield", "Fraud scoring", "Flag unusual terminal activity",
          "Antifraude", "Detecção de uso atípico das maquininhas")
      ]
    ],
    "causal-experimentation-agent": [[
      step("map", "Design", "AI agent helps select experimental units",
        "Desenho", "Agente de IA auxilia na escolha das unidades experimentais"),
      step("sliders", "Power", "Simulate minimum detectable effects",
        "Poder estatístico", "Simulação do efeito mínimo detectável"),
      step("model", "Estimation", "DiD or synthetic control",
        "Estimação", "DiD ou controle sintético"),
      step("check", "Checks", "Pre-trends and placebo tests",
        "Validação", "Tendências prévias e testes placebo")
    ]],
    "bayesian-mmm-geo-holdout": [[
      step("layers", "Media spend", "30 online and offline channels",
        "Investimento", "30 canais de mídia online e offline"),
      step("model", "Bayesian model", "Carryover and saturation by channel",
        "Modelo bayesiano", "Efeito residual e saturação por canal"),
      step("sliders", "Allocation", "Shift budget based on marginal ROI",
        "Alocação", "Redistribuição da verba pelo ROI marginal"),
      step("map", "Geo holdout", "Test predicted lift against control regions",
        "Teste regional", "Validação do ganho previsto com regiões de controle")
    ]]
  };

  // All icons use the same 24-unit drawing grid. The adjacent text names each node.
  const paths = {
    schema: "M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4M6 16v-4h12v4",
    tag: "M3 3h9l10 10-9 9L3 12z M8.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
    model: "M8 4h8q4 0 4 4v8q0 4-4 4H8q-4 0-4-4V8q0-4 4-4Z M9 9h6v6H9z M9 2v2m6-2v2M9 20v2m6-2v2M2 9h2m-2 6h2m16-6h2m-2 6h2",
    server: "M3 4h18v6H3z M3 14h18v6H3z M7 7h1m-1 10h1",
    store: "M3 10l2-7h14l2 7q-3 4-6 0-3 4-6 0-3 4-6 0Z M5 12v9h14v-9M10 21v-6h4v6",
    sliders: "M3 7h5m4 0h9M3 17h9m4 0h5 M8 5h4v4H8z M12 15h4v4h-4z",
    map: "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15M15 6v15",
    layers: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5",
    rank: "M4 5h16M4 12h11M4 19h6M4 3v4M4 10v4M4 17v4",
    swap: "M3 7h18l-4-4M21 17H3l4 4",
    file: "M5 2h9l5 5v15H5z M14 2v5h5M9 12h6M9 16h4",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z M15 15l6 6",
    pen: "M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4M13 21h8",
    database: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0Z M4 6v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0",
    pulse: "M2 12h5l3-9 4 18 3-9h5",
    shield: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M12 8v4m0 4v.1",
    check: "M5 2h14v20H5z M9 9l2 2 4-5 M9 16h6"
  };

  window.renderArchitecture = function (container, project, lang) {
    const rows = flows[project.id];
    container.replaceChildren();
    container.hidden = !rows;
    if (!rows) return;

    const diagram = document.createElement("div");
    diagram.className = "architecture-flow";
    rows.forEach(function (row) {
      const list = document.createElement("ol");
      list.setAttribute("role", "list");
      row.forEach(function (node) {
        const [title, detail] = node[lang];
        const item = document.createElement("li");
        item.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
          paths[node.icon] + '"/></svg>';
        const label = document.createElement("strong");
        label.textContent = title;
        const description = document.createElement("span");
        description.textContent = detail;
        item.append(label, description);
        list.append(item);
      });
      diagram.append(list);
    });
    container.append(diagram);
  };
})();
