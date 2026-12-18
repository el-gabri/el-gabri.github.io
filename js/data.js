/**
 * Centralized Bilingual Portfolio Configuration (EN & PT-BR)
 * Gabriel Bonuccelli Heringer Lisboa
 *
 * Edit this single file to update your bio, links, photo, metrics,
 * skills, work experience, education, or projects/research case studies.
 */
window.PORTFOLIO_DATA = {
  profile: {
    brandFirst: "GABRIEL",
    brandLast: "LISBOA",
    fullName: "Gabriel Bonuccelli Heringer Lisboa",
    initials: "GL",
    // Drop a real headshot at assets/images/profile.jpg and update photoUrl below:
    photoUrl: "assets/images/profile.jpeg",
    cvUrl: "cv.html",
    email: "gabrielbhl@gmail.com",
    phoneDisplay: "+55 11 98154-2612",
    phoneHref: "tel:+5511981542612",
    location: {
      en: "Sao Paulo, SP — Brazil",
      pt: "São Paulo, SP — Brasil"
    },
    // Optional Formspree endpoint (e.g., "https://formspree.io/f/xxxxxx").
    // Leave empty to use instant mailto + clipboard fallback on GitHub Pages.
    formspreeEndpoint: "",
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/gabrielbhl"
      },
      {
        id: "email",
        label: "E-mail",
        url: "mailto:gabrielbhl@gmail.com"
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/el-gabri"
      },
      {
        id: "orcid",
        label: "ORCID",
        url: "https://orcid.org/0000-0002-7899-248X"
      }
    ]
  },

  ui: {
    en: {
      nav: {
        home: "Home",
        about: "About",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects & Research",
        contact: "Contact"
      },
      hero: {
        greeting: "I am Gabriel",
        rolePrimary: "Staff Data Scientist",
        roleAmp: "&",
        roleSecondary: "ML Engineer",
        summary:
          "8+ years building production Machine Learning, Causal Experimentation, and Generative AI systems across fintech, e-commerce, and marketplaces — delivering measurable commercial impact from millions of SKUs to billions of monthly transactions.",
        downloadCv: "DOWNLOAD CV",
        downloadCvShort: "CV",
        badge: "Available for Staff / Principal ML & AI Roles"
      },
      pillars: [
        {
          icon: "ranking",
          title: "Production ML & Ranking",
          description:
            "End-to-end fraud & credit-risk scoring, LambdaRank product substitution, demand/rupture forecasting, and sub-200ms dual-tier feature stores."
        },
        {
          icon: "genai",
          title: "Generative AI, LLMs & Agents",
          description:
            "Teacher-student QLoRA distillation, high-throughput vLLM inference, RAG pipelines, LLM-as-a-judge labeling, and autonomous AI workflows."
        },
        {
          icon: "causal",
          title: "Causal Inference & Experimentation",
          description:
            "Enterprise experimentation frameworks (Diff-in-Diff, Synthetic Control, SDID, sequential testing) and Bayesian Marketing Mix Modeling."
        }
      ],
      about: {
        titlePrefix: "About",
        titleAccent: "Me",
        paragraphs: [
          "Data Scientist, Machine Learning Engineer, and Forward Deployed Engineer with 8+ years of experience designing, deploying, and scaling high-impact ML and AI platforms across Latin America's largest tech ecosystems, including iFood and Mercado Libre.",
          "Trained as a pure & applied mathematician at the University of São Paulo (B.Sc. & M.Sc. at IME-USP, Erdős number 3) with an academic exchange at the Technical University of Munich (TUM). I bridge mathematical rigor with pragmatic engineering to ship low-latency ranking systems, causal experimentation engines, and cost-efficient distilled LLMs while mentoring data science teams."
        ],
        honorsLabel: "International Honors & Scientific Fellowships"
      },
      counters: [
        {
          value: 8,
          suffix: "+",
          icon: "briefcase",
          label: "Years of Experience"
        },
        {
          value: 100,
          suffix: "+",
          icon: "layers",
          label: "Models Tracked & Shipped"
        },
        {
          value: 35,
          displayOverride: "3.5M+",
          suffix: "",
          icon: "database",
          label: "SKUs & 1.7B Monthly Txns"
        },
        {
          value: 3,
          suffix: "",
          icon: "award",
          label: "Erdős Number (IME-USP)"
        }
      ],
      honors: [
        "Heidelberg Laureate Forum — Selected Expositor (2020)",
        "Millennium Youth Camp — Helsinki, Finland (2013)",
        "Weizmann Institute ISSI — Rehovot, Israel (2012)",
        "World Physics Olympiad — Indonesia (2011)"
      ],
      ctaBanner: {
        text: "I connect mathematical rigor to production AI systems that drive measurable commercial impact.",
        cvTooltip: "View / Download CV",
        githubTooltip: "GitHub Profile",
        linkedinTooltip: "LinkedIn Profile"
      },
      skillsSection: {
        titlePrefix: "My",
        titleAccent: "Skills",
        subtitle:
          "Click any technology card below to inspect production applications, scale metrics, and methods used.",
        clickHint: "Click for details",
        modalColLeft: "Production Usability & Applications",
        modalColRight: "Frameworks, Methods & Resources Used",
        modalClose: "Close"
      },
      experienceSection: {
        expPrefix: "Professional",
        expAccent: "Experience",
        eduPrefix: "Education &",
        eduAccent: "Credentials",
        expandHint: "Click card to toggle details",
        showBullets: "Impact highlights",
        hideBullets: "Hide details"
      },
      projectsSection: {
        titlePrefix: "Projects and",
        titleAccent: "Research",
        subtitle:
          "Explore production ML, field experiments and interactive research demos.",
        filters: {
          all: "All",
          project: "Projects",
          research: "Research"
        },
        filterLabel: "Filter projects and research",
        tagProject: "Project",
        tagResearch: "Research",
        viewCaseStudy: "Read case study",
        viewResearch: "Explore research",
        showMore: "Show More",
        showLess: "Show Less"
      },
      contactSection: {
        titlePrefix: "Contact",
        titleAccent: "Me",
        subtitle:
          "Interested in discussing Staff/Principal ML challenges, Generative AI systems, causal inference, or advisory collaborations? Send a message below.",
        namePlaceholder: "Your Name",
        emailPlaceholder: "E-mail Address",
        phonePlaceholder: "Phone / WhatsApp (optional)",
        messagePlaceholder: "Your Message",
        sendBtn: "Send Message",
        sendingBtn: "Opening E-mail Client...",
        successNote:
          "Your message draft is ready in your e-mail client (and copied to clipboard as backup).",
        copyEmail: "Copy e-mail",
        copiedEmail: "Copied!",
        directTitle: "Direct Channels",
        phoneLabel: "Phone / WhatsApp",
        emailLabel: "Direct E-mail",
        locationLabel: "Base Location"
      },
      footer: {
        rights: "All Rights Reserved.",
        builtWith: "Engineered for GitHub Pages"
      },
      caseStudyPage: {
        backHome: "Back to Portfolio",
        overview: "Executive Summary",
        challenge: "Problem & Scale Context",
        architecture: "Methodology & Architecture",
        impact: "Measured Business & Scientific Impact",
        stack: "Technologies & Methods",
        demo: "Try the example",
        visit: "Visit Exit",
        paper: "Read the paper",
        product: "A look inside Exit",
        enlarge: "View full size"
      }
    },

    pt: {
      nav: {
        home: "Início",
        about: "Sobre",
        skills: "Habilidades",
        experience: "Experiência",
        projects: "Projetos & Pesquisa",
        contact: "Contato"
      },
      hero: {
        greeting: "Olá, sou o Gabriel",
        rolePrimary: "Staff Data Scientist",
        roleAmp: "&",
        roleSecondary: "Engenheiro de ML",
        summary:
          "Mais de 8 anos construindo sistemas de Machine Learning, Experimentação Causal e IA Generativa em produção para fintechs, e-commerce e marketplaces — gerando impacto comercial mensurável de milhões de SKUs a bilhões de transações mensais.",
        downloadCv: "BAIXAR CV",
        downloadCvShort: "CV",
        badge: "Staff Data Science · Engenharia de ML · IA Generativa"
      },
      pillars: [
        {
          icon: "ranking",
          title: "ML em Produção & Ranking",
          description:
            "Modelos ponta a ponta de fraude e risco de crédito, substituição de produtos com LambdaRank, previsão de ruptura e feature stores sub-200ms."
        },
        {
          icon: "genai",
          title: "IA Generativa, LLMs & Agentes",
          description:
            "Destilação teacher-student via QLoRA, inferência distribuída com vLLM, pipelines RAG, rotulagem com LLM-as-a-judge e agentes autônomos."
        },
        {
          icon: "causal",
          title: "Inferência Causal & Experimentação",
          description:
            "Frameworks corporativos de experimentação (Diff-in-Diff, Controle Sintético, SDID, testes sequenciais) e Marketing Mix Modeling Bayesiano."
        }
      ],
      about: {
        titlePrefix: "Sobre",
        titleAccent: "Mim",
        paragraphs: [
          "Cientista de Dados, Engenheiro de Machine Learning e ex-Forward Deployed Engineer com mais de 8 anos de experiência projetando, implantando e escalando plataformas de ML e IA nos maiores ecossistemas de tecnologia da América Latina, incluindo iFood e Mercado Livre.",
          "Formado em Matemática Pura e Aplicada pela Universidade de São Paulo (Bacharelado e Mestrado no IME-USP, número de Erdős 3) com intercâmbio acadêmico na Universidade Técnica de Munique (TUM). Conecto rigor matemático e engenharia pragmática para entregar sistemas de ranking de baixa latência, motores de inferência causal e LLMs destilados de alta eficiência, além de mentorar times de ciência de dados."
        ],
        honorsLabel: "Premiações Internacionais & Fellowships Científicos"
      },
      counters: [
        {
          value: 8,
          suffix: "+",
          icon: "briefcase",
          label: "Anos de Experiência"
        },
        {
          value: 100,
          suffix: "+",
          icon: "layers",
          label: "Modelos Monitorados & Entregues"
        },
        {
          value: 35,
          displayOverride: "3,5M+",
          suffix: "",
          icon: "database",
          label: "SKUs & 1,7 Bi Transações/Mês"
        },
        {
          value: 3,
          suffix: "",
          icon: "award",
          label: "Número de Erdős (IME-USP)"
        }
      ],
      honors: [
        "Heidelberg Laureate Forum — Expositor Selecionado (2020)",
        "Millennium Youth Camp — Helsinque, Finlândia (2013)",
        "Weizmann Institute ISSI — Rehovot, Israel (2012)",
        "World Physics Olympiad — Indonésia (2011)"
      ],
      ctaBanner: {
        text: "Conecto rigor matemático a sistemas de IA em produção que geram impacto comercial mensurável.",
        cvTooltip: "Visualizar / Baixar CV",
        githubTooltip: "Perfil no GitHub",
        linkedinTooltip: "Perfil no LinkedIn"
      },
      skillsSection: {
        titlePrefix: "Minhas",
        titleAccent: "Habilidades",
        subtitle:
          "Clique em qualquer card abaixo para explorar aplicações reais em produção, métricas de escala e recursos utilizados.",
        clickHint: "Clique para detalhes",
        modalColLeft: "Usabilidade & Aplicações em Produção",
        modalColRight: "Frameworks, Métodos & Recursos Utilizados",
        modalClose: "Fechar"
      },
      experienceSection: {
        expPrefix: "Experiência",
        expAccent: "Profissional",
        eduPrefix: "Formação &",
        eduAccent: "Credenciais",
        expandHint: "Clique no card para expandir detalhes",
        showBullets: "Destaques de impacto",
        hideBullets: "Ocultar detalhes"
      },
      projectsSection: {
        titlePrefix: "Projetos e",
        titleAccent: "Pesquisa",
        subtitle:
          "Explore modelos em produção, experimentos de campo e pesquisas interativas.",
        filters: {
          all: "Todos",
          project: "Projetos",
          research: "Pesquisa"
        },
        filterLabel: "Filtrar projetos e pesquisas",
        tagProject: "Projeto",
        tagResearch: "Pesquisa",
        viewCaseStudy: "Ver estudo de caso",
        viewResearch: "Explorar pesquisa",
        showMore: "Mostrar Mais",
        showLess: "Mostrar Menos"
      },
      contactSection: {
        titlePrefix: "Fale",
        titleAccent: "Comigo",
        subtitle:
          "Quer conversar sobre desafios Staff/Principal em ML, sistemas de IA Generativa, inferência causal ou projetos estratégicos? Envie uma mensagem.",
        namePlaceholder: "Seu Nome",
        emailPlaceholder: "Seu E-mail",
        phonePlaceholder: "Telefone / WhatsApp (opcional)",
        messagePlaceholder: "Sua Mensagem",
        sendBtn: "Enviar Mensagem",
        sendingBtn: "Abrindo Cliente de E-mail...",
        successNote:
          "Seu rascunho foi aberto no cliente de e-mail (e copiado para a área de transferência como backup).",
        copyEmail: "Copiar e-mail",
        copiedEmail: "Copiado!",
        directTitle: "Canais Diretos",
        phoneLabel: "Telefone / WhatsApp",
        emailLabel: "E-mail Direto",
        locationLabel: "Localização"
      },
      footer: {
        rights: "Todos os direitos reservados.",
        builtWith: "Otimizado para GitHub Pages"
      },
      caseStudyPage: {
        backHome: "Voltar ao Portfólio",
        overview: "Resumo Executivo",
        challenge: "Problema & Contexto de Escala",
        architecture: "Metodologia & Arquitetura",
        impact: "Impacto Comercial & Científico Mensurado",
        stack: "Tecnologias & Métodos",
        demo: "Testar o exemplo",
        visit: "Acessar o Exit",
        paper: "Ler o artigo",
        product: "Por dentro do Exit",
        enlarge: "Ampliar imagem"
      }
    }
  },

  skills: [
    {
      id: "python",
      name: "Python & ML Core",
      level: "99%",
      icon: "python",
      en: {
        title: "Python & Production ML Engineering",
        rows: [
          [
            "Reusable production deployment, CI/CD & automated retraining frameworks for 100+ ML models",
            "Python 3, Kedro, modular packaging, pytest, GitHub Actions / CI pipelines"
          ],
          [
            "Large-scale tabular & feature engineering pipelines processing tens of millions of records",
            "pandas, NumPy, Polars, scikit-learn, SciPy, custom transformers"
          ],
          [
            "Deep learning fine-tuning, representation learning & custom NLP pipelines",
            "PyTorch, Hugging Face Transformers, PEFT, tokenizers, sentence-transformers"
          ],
          [
            "Low-latency microservice inference & RAG backend integration",
            "FastAPI, async Python, Pydantic JSON schemas, REST APIs"
          ]
        ]
      },
      pt: {
        title: "Python & Engenharia de ML em Produção",
        rows: [
          [
            "Frameworks reutilizáveis de deploy, CI/CD e retreinamento automático para mais de 100 modelos",
            "Python 3, Kedro, empacotamento modular, pytest, pipelines de CI/CD"
          ],
          [
            "Engenharia de atributos e processamento tabular em dezenas de milhões de registros",
            "pandas, NumPy, Polars, scikit-learn, SciPy, transformadores customizados"
          ],
          [
            "Fine-tuning de modelos profundos, aprendizado de representação e NLP",
            "PyTorch, Hugging Face Transformers, PEFT, tokenizers, sentence-transformers"
          ],
          [
            "Serviços de inferência de baixa latência e backends RAG",
            "FastAPI, Python assíncrono, Pydantic JSON schemas, APIs REST"
          ]
        ]
      }
    },
    {
      id: "ml-ranking",
      name: "XGBoost & Ranking",
      level: "98%",
      icon: "xgboost",
      en: {
        title: "Gradient Boosting, Learning-to-Rank & Anomaly Detection",
        rows: [
          [
            "Product substitution ranking across 2M+ SKUs & 26M records at sub-200ms latency",
            "LightGBM LambdaRank, NDCG optimization, brand-loyalty probability calibration"
          ],
          [
            "Inventory-rupture prediction (STOUT) across 10M+ SKU-level records recovering ~3% GMV",
            "XGBoost, custom loss weighting, calibrated probability thresholds, SHAP"
          ],
          [
            "Credit-risk underwriting (+4 pp ROC-AUC, +15% secure origination) & chargeback prevention",
            "Gradient Boosted Trees, Open Finance & crypto behavioral features, KS/AUC optimization"
          ],
          [
            "Unsupervised POS merchant fraud detection across 1.73B monthly card + PIX transactions",
            "Isolation Forest, terminal velocity anomalies, precision@K ranking"
          ]
        ]
      },
      pt: {
        title: "Gradient Boosting, Learning-to-Rank & Detecção de Anomalias",
        rows: [
          [
            "Ranking de substituição de produtos em 2M+ SKUs e 26M registros com latência <200ms",
            "LightGBM LambdaRank, otimização de NDCG, calibração de lealdade à marca"
          ],
          [
            "Predição de ruptura de estoque (STOUT) em 10M+ registros recuperando ~3% de GMV",
            "XGBoost, ponderação customizada, calibração de limiares, SHAP"
          ],
          [
            "Score de crédito (+4 pp ROC-AUC, +15% originação segura) e prevenção a chargeback",
            "Árvores de Gradient Boosting, sinais de Open Finance e cripto, otimização KS/AUC"
          ],
          [
            "Detecção não supervisionada de fraude em maquininhas em 1,73 bilhão de transações/mês",
            "Isolation Forest, anomalias transacionais POS (cartão + PIX), precision@100"
          ]
        ]
      }
    },
    {
      id: "genai",
      name: "LLMs & GenAI",
      level: "96%",
      icon: "genai",
      en: {
        title: "LLM Distillation, RAG Pipelines & Autonomous AI Agents",
        rows: [
          [
            "Teacher-student LLM distillation extracting attributes for 3.5M items across 500 JSON schemas",
            "Claude Opus 4.5 teacher, QLoRA fine-tuning into Mistral NeMo 12B (92% unseen micro-F1)"
          ],
          [
            "High-throughput distributed GPU serving (3.45M items backfilled in 48h at 10x lower cost)",
            "vLLM on Databricks, structured JSON constrained decoding, batch throughput tuning"
          ],
          [
            "Automated golden-set labeling (71% -> 96% precision for US$2k vs. US$25k vendor quote)",
            "Multi-model LLM jury (LLM-as-a-judge), prompt-optimization AI agent"
          ],
          [
            "Entity deduplication (1M EANs -> 900k SKUs) & Brazilian CDC legal-assistant RAG (giveexit.tech)",
            "Dense vector embeddings, semantic retrieval, citation grounding, LangChain, AI agents"
          ]
        ]
      },
      pt: {
        title: "Destilação de LLMs, Pipelines RAG & Agentes Autônomos",
        rows: [
          [
            "Destilação teacher-student extraindo atributos de 3,5M itens em 500 schemas JSON",
            "Claude Opus 4.5 como teacher, QLoRA no Mistral NeMo 12B (92% micro-F1 em subcategorias novas)"
          ],
          [
            "Inferência distribuída em GPU de alta vazão (3,45M itens em 48h com custo 10x menor)",
            "vLLM no Databricks, decodificação estruturada JSON, otimização de batch"
          ],
          [
            "Rotulagem automatizada de 50k itens (precisão 71% -> 96% por US$2k vs. orçamento de US$25k)",
            "Júri de LLMs (LLM-as-a-judge) e agente autônomo de otimização de prompts"
          ],
          [
            "Consolidação de catálogo (1M EANs -> 900k SKUs) e assistente jurídico RAG do CDC (giveexit.tech)",
            "Embeddings vetoriais, busca semântica, citação fundamentada de artigos, LangChain"
          ]
        ]
      }
    },
    {
      id: "causal",
      name: "Causal Inference",
      level: "97%",
      icon: "causal",
      en: {
        title: "Causal Experimentation, Quasi-Experiments & Bayesian Modeling",
        rows: [
          [
            "Company-wide supply-side experimentation framework + AI agent automating design & analysis",
            "Difference-in-Differences (Diff-in-Diff), Synthetic Control (SCM, ASCM), Synthetic Diff-in-Diff (SDID)"
          ],
          [
            "Geographic causal validation of marketplace & inventory interventions with placebo tests",
            "Cluster-level geo-experiments, pre-trend diagnostics, sequential testing, A/B testing"
          ],
          [
            "Multi-channel media attribution achieving +8% ROI uplift on multi-million-Real ad budgets",
            "Bayesian Marketing Mix Modeling (MMM), Adstock/Hill saturation priors, geo-holdout validation"
          ],
          [
            "Cross-elasticity & pricing studies across 200k SKUs and 3,400 retail stores",
            "Panel econometrics, hierarchical demand estimation, macroeconomic time-series (~R$20M treasury savings)"
          ]
        ]
      },
      pt: {
        title: "Experimentação Causal, Quase-Experimentos & Modelagem Bayesiana",
        rows: [
          [
            "Framework corporativo de experimentação supply-side + agente de IA para desenho e análise",
            "Difference-in-Differences (Diff-in-Diff), Controle Sintético (SCM, ASCM), SDID"
          ],
          [
            "Validação causal geográfica de intervenções de estoque e marketplace com testes placebo",
            "Geo-experimentos clusterizados, diagnósticos de tendência prévia, testes sequenciais e A/B"
          ],
          [
            "Atribuição de mídia em 30 canais gerando +8% de ROI em orçamento multimilionário",
            "Marketing Mix Modeling (MMM) Bayesiano, saturação Adstock/Hill, validação geo-holdout"
          ],
          [
            "Estudos de elasticidade de preço em 200k SKUs e 3.400 lojas físicas",
            "Econometria em painel, séries temporais cambiais e commodities (~R$20M em economia de tesouraria)"
          ]
        ]
      }
    },
    {
      id: "spark-sql",
      name: "PySpark & SQL",
      level: "98%",
      icon: "spark",
      en: {
        title: "Apache Spark (PySpark) & Analytical SQL at Petabyte Scale",
        rows: [
          [
            "Distributed feature engineering over billions of monthly payment events & 26M+ ranking pairs",
            "PySpark DataFrames, Spark SQL, partition pruning, broadcast joins, UDF vectorization"
          ],
          [
            "Point-in-time accurate historical backfills eliminating training/serving skew",
            "As-of temporal window joins, immutable event logs, Delta Lake time travel"
          ],
          [
            "Marketplace funnel, cohort LTV, churn & merchant risk analytics",
            "Advanced SQL CTEs, window functions, statistical aggregations across data warehouses"
          ]
        ]
      },
      pt: {
        title: "Apache Spark (PySpark) & SQL Analítico em Larga Escala",
        rows: [
          [
            "Engenharia de features distribuída sobre bilhões de transações/mês e 26M+ pares de ranking",
            "PySpark DataFrames, Spark SQL, particionamento inteligente, broadcast joins"
          ],
          [
            "Backfills históricos point-in-time eliminando skew entre treino e inferência online",
            "Joins temporais as-of, logs imutáveis de eventos, Delta Lake time travel"
          ],
          [
            "Análises de funil, LTV de coortes, churn e risco de vendedores/lojistas",
            "SQL avançado, CTEs, window functions e agregações estatísticas em lakehouses"
          ]
        ]
      }
    },
    {
      id: "databricks",
      name: "Databricks",
      level: "95%",
      icon: "databricks",
      en: {
        title: "Databricks Lakehouse, Distributed Training & GPU Serving",
        rows: [
          [
            "Large-scale QLoRA distillation & vLLM multi-GPU batch inference across 3.5M grocery items",
            "Databricks GPU clusters, vLLM engine, Unity Catalog, Delta tables"
          ],
          [
            "End-to-end experiment tracking, model registry & scheduled weekly inference pipelines",
            "MLflow Tracking & Registry, Databricks Workflows, automated lineage & cost optimization"
          ],
          [
            "Collaborative data science & feature engineering workflows across cross-functional squads",
            "Delta Lake medallion architectures, Spark optimization, automated data quality checks"
          ]
        ]
      },
      pt: {
        title: "Databricks Lakehouse, Treinamento Distribuído & GPU Serving",
        rows: [
          [
            "Destilação QLoRA e inferência batch multi-GPU com vLLM para 3,5 milhões de itens",
            "Clusters GPU Databricks, motor vLLM, Unity Catalog, tabelas Delta"
          ],
          [
            "Rastreamento de experimentos, registro de modelos e pipelines semanais automatizados",
            "MLflow Tracking & Registry, Databricks Workflows, otimização de custo computacional (10x)"
          ],
          [
            "Arquitetura Lakehouse colaborativa para times multidisciplinares de dados e engenharia",
            "Arquitetura medalhão Delta Lake, tuning de Spark, validações automáticas de qualidade"
          ]
        ]
      }
    },
    {
      id: "aws-mlops",
      name: "AWS & Feature Store",
      level: "94%",
      icon: "aws",
      en: {
        title: "AWS Cloud, Dual-Tier Feature Store & Production MLOps",
        rows: [
          [
            "Co-built dual-tier feature store serving 500 TPS fraud models at p99 latency < 200ms",
            "AWS S3 offline batch tier + Redis low-latency streaming tier with point-in-time correctness"
          ],
          [
            "Cloud model training, serverless orchestration & containerized ML deployments",
            "AWS SageMaker, AWS Lambda, Docker, Apache Airflow, Git-based CI/CD"
          ],
          [
            "Shadow-model validation & automated retraining pipelines in high-throughput fintech",
            "Canary/shadow scoring, reproducible Kedro pipelines, automated rollback safeguards"
          ]
        ]
      },
      pt: {
        title: "Cloud AWS, Feature Store Dual-Tier & MLOps em Produção",
        rows: [
          [
            "Co-construção de feature store dual-tier atendendo modelos de fraude a 500 TPS com p99 < 200ms",
            "Camada batch em AWS S3 + streaming em Redis com consistência temporal point-in-time"
          ],
          [
            "Treinamento em nuvem, orquestração de workflows e deploy containerizado",
            "AWS SageMaker, AWS Lambda, Docker, Apache Airflow, CI/CD com Git"
          ],
          [
            "Validação em modo shadow e pipelines de retreinamento automático em fintech de alta escala",
            "Shadow scoring, pipelines reprodutíveis em Kedro, governança de versão"
          ]
        ]
      }
    },
    {
      id: "monitoring",
      name: "Tableau & Drift Ops",
      level: "92%",
      icon: "tableau",
      en: {
        title: "Model Observability, Statistical Drift Alerting & Executive BI",
        rows: [
          [
            "Production observability dashboards tracking 100+ live credit & fraud models",
            "Tableau Server, automated data pipelines, executive & technical KPI views"
          ],
          [
            "Automated statistical distribution-shift & concept-drift alerting",
            "Population Stability Index (PSI), Characteristic Stability Index (CSI), Page-Hinkley sequential test"
          ],
          [
            "Commercial impact storytelling for executive stakeholders across retail & fintech",
            "Causal lift reporting, cohort retention curves, credit KS/ROC monitoring"
          ]
        ]
      },
      pt: {
        title: "Observabilidade de Modelos, Alertas de Drift & BI Executivo",
        rows: [
          [
            "Dashboards de observabilidade em produção monitorando mais de 100 modelos de crédito e fraude",
            "Tableau, pipelines automatizados de métricas, visões executivas e técnicas"
          ],
          [
            "Alertas estatísticos automáticos de mudança de distribuição e concept drift",
            "Population Stability Index (PSI), Characteristic Stability Index (CSI), teste sequencial de Page-Hinkley"
          ],
          [
            "Comunicação executiva de impacto comercial e financeiro",
            "Relatórios de lift causal, curvas de retenção/LTV, monitoramento de KS e ROC-AUC"
          ]
        ]
      }
    }
  ],

  experience: [
    {
      id: "ifood",
      company: "iFood",
      badge: "iF",
      badgeColor: "#ea1d2c",
      period: {
        en: "Jul 2025 – Present",
        pt: "Jul 2025 – Atual"
      },
      role: {
        en: "Staff Data Science Specialist & Machine Learning Engineer",
        pt: "Staff Data Science Specialist & Machine Learning Engineer"
      },
      location: {
        en: "São Paulo, Brazil",
        pt: "São Paulo, Brasil"
      },
      bullets: {
        en: [
          "Reduced stockouts by 3.9 pp per order and 0.8 pp per item with STOUT (XGBoost on 10M+ SKU records), recovering ~3% of order GMV; proved causal lift via geographic Diff-in-Diff with placebo tests.",
          "Architected a reusable supply-side experimentation framework (Diff-in-Diff, SCM, ASCM, SDID, sequential testing) and built an AI agent automating experiment design and analysis company-wide.",
          "Built a sub-200ms ML product substitution system across 2M+ SKUs (+2.2 pp recovered GMV, +18% acceptance, coverage 51% -> 86%) using LightGBM LambdaRank on 26M records.",
          "Led ML on the Catalog Attribute Engine across 3.5M grocery items and 500 JSON schemas; labeled 50k items with Claude Opus 4.5 + LLM jury + prompt-optimization agent (precision 71% -> 96%) for US$2k vs. US$25k quote.",
          "Distilled teacher into Mistral NeMo 12B via QLoRA (92% micro-F1 on unseen subcategories), served via vLLM on Databricks (3.45M items in 48h, 10x lower cost), plus RAG deduplicating 1M EANs into 900k SKUs."
        ],
        pt: [
          "Reduziu rupturas de estoque em 3,9 pp por pedido e 0,8 pp por item com o STOUT (XGBoost em 10M+ registros), recuperando ~3% do GMV; impacto causal comprovado via Diff-in-Diff geográfico com testes placebo.",
          "Arquitetou framework reutilizável de experimentação supply-side (Diff-in-Diff, SCM, ASCM, SDID, testes sequenciais) e construiu agente de IA para automatizar desenho e análise de experimentos na empresa.",
          "Construiu sistema de substituição de produtos em 2M+ SKUs com latência <200ms (+2,2 pp de GMV recuperado, +18% aceitação, cobertura de 51% para 86%) com LightGBM LambdaRank em 26M registros.",
          "Liderou ML no Catalog Attribute Engine para 3,5M itens de mercado em 500 schemas JSON; rotulou 50k itens com Claude Opus 4.5 + júri de LLMs + agente otimizador (precisão 71% -> 96%) por US$2k vs. cotação de US$25k.",
          "Destilou o modelo teacher para Mistral NeMo 12B via QLoRA (92% micro-F1 em subcategorias inéditas) servido com vLLM no Databricks (3,45M itens em 48h, custo 10x menor) + pipeline RAG consolidando 1M EANs em 900k SKUs."
        ]
      }
    },
    {
      id: "meli",
      company: "Mercado Libre",
      badge: "ML",
      badgeColor: "#ffe600",
      badgeTextDark: true,
      period: {
        en: "Aug 2023 – Jul 2025",
        pt: "Ago 2023 – Jul 2025"
      },
      role: {
        en: "Senior Data Scientist & Machine Learning Engineer",
        pt: "Senior Data Scientist & Machine Learning Engineer"
      },
      location: {
        en: "São Paulo, Brazil",
        pt: "São Paulo, Brasil"
      },
      bullets: {
        en: [
          "Improved credit-scoring ROC-AUC by 4 pp and expanded secure origination by 15% for SMB and Longtail merchant segments, integrating Open Finance and cryptocurrency signals (20% predictive power).",
          "Lifted fraud precision@100 by 2.3 pp and shut down 50 fraudulent merchant accounts via an unsupervised Isolation Forest model over POS terminal activity in a 1.73B monthly transaction ecosystem (card + PIX).",
          "Co-built a dual-tier feature store (AWS S3 batch + Redis streaming) with p99 latency < 200ms and point-in-time correctness, eliminating training/serving skew for 500 TPS fraud models.",
          "Designed Tableau drift dashboards with automated PSI/CSI/Page-Hinkley alerts and shadow-model validation across 100+ production models; built reusable Python CI/CD and retraining frameworks."
        ],
        pt: [
          "Elevou o ROC-AUC de credit scoring em 4 pp e expandiu a originação segura em 15% para segmentos SMB e Longtail, integrando sinais de Open Finance e criptoativos (20% de poder preditivo).",
          "Aumentou a precision@100 de fraude em 2,3 pp e bloqueou 50 contas mercantis fraudulentas com Isolation Forest não supervisionado em terminais POS num ecossistema de 1,73 bilhão de transações/mês (cartão + PIX).",
          "Co-construiu feature store dual-tier (AWS S3 batch + Redis streaming) com latência p99 < 200ms e consistência point-in-time, eliminando skew treino/serviço para modelos de fraude a 500 TPS.",
          "Projetou dashboards de drift no Tableau com alertas automáticos PSI/CSI/Page-Hinkley e validação shadow para 100+ modelos, além de frameworks Python reutilizáveis de deploy, CI/CD e retreinamento."
        ]
      }
    },
    {
      id: "elogroup",
      company: "EloGroup",
      badge: "EG",
      badgeColor: "#00a3e0",
      period: {
        en: "Aug 2021 – Jul 2023",
        pt: "Ago 2021 – Jul 2023"
      },
      role: {
        en: "Forward Deployed Engineer",
        pt: "Forward Deployed Engineer"
      },
      location: {
        en: "São Paulo, Brazil",
        pt: "São Paulo, Brasil"
      },
      bullets: {
        en: [
          "Achieved 8% ROI uplift on a multi-million-Real media budget across 30 channels using a Bayesian Marketing Mix Model informed by Google research and validated via a geo-holdout experiment.",
          "Cut fraud costs by ~R$1M across 1,000 pharmacy stores with real-time chargeback-prediction models while reducing credit-bureau lookups by 20%.",
          "Led price-elasticity studies across 200k SKUs and 3,400 stores validated via Diff-in-Diff and A/B tests, and identified ~R$20M in annual treasury savings via FX and commodity time-series modeling.",
          "Reduced shipping demurrage costs by 10% with a 7-day-ahead LightGBM risk model across 450 annual container shipments; trained 30+ data scientists in ML, NLP, and Kedro productization."
        ],
        pt: [
          "Alcançou +8% de ROI em orçamento multimilionário de mídia em 30 canais com Marketing Mix Model Bayesiano baseado em pesquisa do Google e validado por experimento geo-holdout.",
          "Reduziu custos de fraude em ~R$1M em 1.000 lojas de grande rede farmacêutica com modelos em tempo real de predição de chargeback, reduzindo consultas a birôs em 20%.",
          "Liderou estudos de elasticidade de preços em 200k SKUs e 3.400 lojas validados com Diff-in-Diff e testes A/B, e identificou ~R$20M em economia anual de tesouraria com séries temporais de câmbio e commodities.",
          "Reduziu custos de demurrage marítima em 10% com modelo LightGBM de 7 dias de antecedência em 450 embarques anuais; treinou 30+ cientistas de dados em ML avançado, NLP e Kedro."
        ]
      }
    },
    {
      id: "viavarejo",
      company: "Via Varejo SA",
      badge: "VV",
      badgeColor: "#0057b8",
      period: {
        en: "Apr 2019 – Jul 2021",
        pt: "Abr 2019 – Jul 2021"
      },
      role: {
        en: "Data Scientist",
        pt: "Cientista de Dados"
      },
      location: {
        en: "São Paulo, Brazil",
        pt: "São Paulo, Brasil"
      },
      bullets: {
        en: [
          "Increased credit-scoring KS from 0.29 to 0.40 and generated ~US$1M in incremental annual revenue by refining ML credit policies for new customers (SAS), owning monitoring and retraining.",
          "Reduced customer churn by 4% through LTV predictive models powering targeted retention campaigns.",
          "Developed a market-basket recommendation engine from historical retail transactions, validated through controlled A/B testing."
        ],
        pt: [
          "Aumentou o KS de credit scoring de 0,29 para 0,40 e gerou ~US$1M em receita anual incremental refinando políticas de crédito ML para novos clientes (SAS), liderando monitoramento e retreinamento.",
          "Reduziu o churn de clientes em 4% com modelos preditivos de LTV aplicados a campanhas direcionadas de retenção.",
          "Desenvolveu motor de recomendação de cesta de compras a partir de transações históricas, validado via teste A/B."
        ]
      }
    },
    {
      id: "earlier",
      company: "Kora Management & Poliedro",
      badge: "KP",
      badgeColor: "#475569",
      period: {
        en: "2014 – 2019",
        pt: "2014 – 2019"
      },
      role: {
        en: "Equity Research & Olympiad STEM Educator",
        pt: "Equity Research & Professor de Olimpíadas Científicas"
      },
      location: {
        en: "São Paulo, Brazil",
        pt: "São Paulo, Brasil"
      },
      bullets: {
        en: [
          "Conducted fundamental equity research and forensic accounting analysis at Kora Management LP.",
          "Taught advanced mathematics, physics, and chemistry to university-entrance and scientific Olympiad students at Poliedro Educação."
        ],
        pt: [
          "Realizou pesquisa fundamentalista de ações (equity research) e contabilidade forense na Kora Management LP.",
          "Lecionou matemática, física e química avançadas para turmas de vestibular de alta performance e olimpíadas científicas no Poliedro Educação."
        ]
      }
    }
  ],

  education: [
    {
      id: "usp",
      institution: "University of São Paulo (IME-USP)",
      badge: "USP",
      badgeColor: "#1d4ed8",
      period: {
        en: "2014 – 2021",
        pt: "2014 – 2021"
      },
      degree: {
        en: "M.Sc. & B.Sc. in Mathematics (Erdős Number: 3)",
        pt: "Mestrado & Bacharelado em Matemática (Número de Erdős: 3)"
      },
      subtitle: {
        en: "São Paulo, Brazil · Advisor: Prof. Edson de Faria",
        pt: "São Paulo, Brasil · Orientador: Prof. Edson de Faria"
      },
      bullets: {
        en: [
          "M.Sc. dissertation in Ergodic Theory of Expanding Maps at the Institute of Mathematics and Statistics (IME-USP).",
          "Published peer-reviewed number theory research in the Journal of Integer Sequences (Vol. 23, 2020), establishing Erdős number 3."
        ],
        pt: [
          "Dissertação de Mestrado em Teoria Ergódica de Aplicações Expansoras no Instituto de Matemática e Estatística (IME-USP).",
          "Artigo publicado com revisão por pares no Journal of Integer Sequences (Vol. 23, 2020), estabelecendo número de Erdős 3."
        ]
      }
    },
    {
      id: "tum",
      institution: "Technical University of Munich (TUM)",
      badge: "TUM",
      badgeColor: "#3070b3",
      period: {
        en: "2015 – 2016",
        pt: "2015 – 2016"
      },
      degree: {
        en: "Academic Exchange — Mathematics & Computer Science",
        pt: "Intercâmbio Acadêmico — Matemática & Ciência da Computação"
      },
      subtitle: {
        en: "Munich, Germany",
        pt: "Munique, Alemanha"
      },
      bullets: {
        en: [
          "Selected for international undergraduate exchange studying advanced mathematics, algorithms, and computer science in Munich."
        ],
        pt: [
          "Selecionado para programa internacional de intercâmbio cursando matemática avançada, algoritmos e ciência da computação em Munique."
        ]
      }
    },
    {
      id: "exit-founder",
      institution: "Exit (giveexit.tech)",
      badge: "EX",
      badgeColor: "#10b981",
      period: {
        en: "2026 – Present",
        pt: "2026 – Atual"
      },
      degree: {
        en: "Founder — Independent LegalTech AI Venture",
        pt: "Fundador — Projeto Independente de IA LegalTech"
      },
      subtitle: {
        en: "São Paulo, Brazil · giveexit.tech",
        pt: "São Paulo, Brasil · giveexit.tech"
      },
      bullets: {
        en: [
          "Launched giveexit.tech, an AI consumer-rights assistant drafting extrajudicial notices and estimating settlement ranges grounded in the Brazilian Consumer Defense Code (CDC).",
          "Engineered the Python RAG retrieval and statutory citation pipeline alongside a Java / Spring Boot web platform (JWT, PostgreSQL)."
        ],
        pt: [
          "Lançou o giveexit.tech, assistente jurídico de direito do consumidor que redige notificações extrajudiciais e sugere valores de acordo com base no Código de Defesa do Consumidor (CDC).",
          "Construiu o pipeline RAG em Python para recuperação e citação de artigos do CDC integrado à aplicação web Java / Spring Boot (JWT, PostgreSQL)."
        ]
      }
    },
    {
      id: "honors-languages",
      institution: "Scientific Honors & Languages",
      badge: "★",
      badgeColor: "#7c3aed",
      defaultExpanded: false,
      period: {
        en: "2011 – 2020 · Global",
        pt: "2011 – 2020 · Internacional"
      },
      degree: {
        en: "International Fellowships, Olympiads & 4 Languages",
        pt: "Fellowships Internacionais, Olimpíadas & 4 Idiomas"
      },
      subtitle: {
        en: "Click to expand awards & language proficiency",
        pt: "Clique para expandir premiações e idiomas"
      },
      bullets: {
        en: [
          "Heidelberg Laureate Forum (2020) — Selected Young Researcher / Expositor interacting with Abel, Fields, and Turing laureates.",
          "Millennium Youth Camp, Helsinki, Finland (2013) — Global STEM innovation fellowship.",
          "International Summer Science Institute, Weizmann Institute of Science, Israel (2012).",
          "World Physics Olympiad (WoPhO), Indonesia (2011).",
          "Languages: Portuguese (Native) · English (Full Professional) · Spanish (Intermediate) · German (Basic)."
        ],
        pt: [
          "Heidelberg Laureate Forum (2020) — Jovem Pesquisador / Expositor selecionado junto a laureados dos prêmios Abel, Fields e Turing.",
          "Millennium Youth Camp, Helsinque, Finlândia (2013) — Fellowship internacional de ciência e tecnologia.",
          "International Summer Science Institute, Instituto Weizmann de Ciência, Israel (2012).",
          "World Physics Olympiad (WoPhO), Indonésia (2011).",
          "Idiomas: Português (Nativo) · Inglês (Fluente Profissional) · Espanhol (Intermediário) · Alemão (Básico)."
        ]
      }
    }
  ],

  projects: [
    {
      id: "llm-catalog-distillation",
      category: "project",
      date: { en: "2025", pt: "2025" },
      domainTag: { en: "LLM / QLoRA", pt: "LLM / QLoRA" },
      artworkTheme: "distillation",
      chart: {
        title: { en: "Labeling precision", pt: "Precisão da rotulagem" },
        unit: "%", max: 100,
        rows: [
          { en: "Initial labels", pt: "Rótulos iniciais", value: 71 },
          { en: "After prompt tuning", pt: "Após o ajuste dos prompts", value: 96 }
        ],
        caption: {
          en: "The team spent US$2,000 to label 50,000 items. An outside vendor had quoted US$25,000 for the same volume.",
          pt: "A equipe gastou US$ 2 mil para rotular 50 mil itens. Um fornecedor externo havia orçado US$ 25 mil para o mesmo volume."
        }
      },
      externalUrl: "",
      en: {
        title: "LLM inference at a tenth of the cost",
        note: "A smaller model extracts attributes for 3.5 million grocery items at iFood.",
        subtitle: "iFood · Generative AI, Structured Extraction & Entity Resolution",
        overview:
          "Led the Machine Learning architecture of a large-scale grocery catalog enrichment engine extracting structured attributes across 3.5 million items and 500 dynamically generated JSON schemas, paired with a companion RAG deduplication pipeline.",
        challenge:
          "Grocery catalogs suffer from noisy, sparse merchant descriptions across hundreds of heterogeneous categories. Vendor quotes for human annotation of a 50,000-item golden dataset reached US$25,000, while running frontier proprietary LLMs directly across 3.5M items every week was cost-prohibitive.",
        architecture: [
          "Automated Schema & Teacher Labeling: Generated 500 category-specific JSON schemas and built an automated labeling pipeline using Claude Opus 4.5 as teacher, audited by a multi-LLM jury and an autonomous prompt-optimization agent — lifting precision from 71% to 96% for just US$2,000.",
          "QLoRA Teacher–Student Distillation: Fine-tuned Mistral NeMo 12B via QLoRA on the curated teacher labels, reaching 92% micro-F1 even on held-out, unseen grocery subcategories.",
          "Distributed vLLM Serving & RAG Deduplication: Deployed the student model with vLLM on Databricks GPU clusters, backfilling 3.45M items in 48 hours. Built a companion embedding + RAG consolidation pipeline over 1M EANs."
        ],
        impact: [
          "92% micro-F1 on unseen product subcategories with strict JSON schema adherence.",
          "92% labeling cost reduction (US$2k actual spend vs. US$25k external annotation quote) while raising precision from 71% to 96%.",
          "3.45M items backfilled in 48 hours and 10x lower recurring weekly inference cost via vLLM.",
          "Consolidated 1,000,000 EANs into 900,000 canonical SKUs, eliminating 100,000 duplicate products."
        ],
        stack: ["Claude Opus 4.5", "Mistral NeMo 12B", "QLoRA / PEFT", "vLLM", "Databricks", "LLM-as-a-Judge", "RAG / Embeddings", "Python"]
      },
      pt: {
        title: "Inferência com LLM por um décimo do custo",
        note: "Um modelo menor extrai atributos de 3,5 milhões de produtos de mercado no iFood.",
        subtitle: "iFood · IA Generativa, Extração Estruturada & Resolução de Entidades",
        overview:
          "Liderança da arquitetura de Machine Learning do motor de enriquecimento de catálogo de mercado, extraindo atributos estruturados para 3,5 milhões de itens em 500 schemas JSON, aliado a um pipeline RAG de deduplicação de produtos.",
        challenge:
          "Catálogos de supermercados apresentam descrições curtas e ruidosas em centenas de subcategorias distintas. Orçamentos externos para rotular 50 mil itens chegavam a US$25 mil, e executar LLMs proprietários de fronteira semanalmente em 3,5 milhões de produtos tinha custo inviável.",
        architecture: [
          "Rotulagem Automatizada com Teacher & Júri de LLMs: Geração de 500 schemas JSON e rotulagem de 50k itens usando Claude Opus 4.5 como teacher, auditado por um júri de LLMs e um agente de otimização de prompts — elevando a precisão de 71% para 96% por apenas US$2 mil.",
          "Destilação QLoRA Teacher–Student: Fine-tuning do Mistral NeMo 12B via QLoRA nos rótulos curados, atingindo 92% de micro-F1 mesmo em subcategorias inéditas.",
          "Serving Distribuído com vLLM & RAG: Deploy com vLLM em clusters Databricks, processando 3,45M itens em 48h, além de pipeline RAG consolidando 1M de EANs."
        ],
        impact: [
          "92% de micro-F1 em subcategorias não vistas no treinamento.",
          "Redução de 92% no custo de rotulagem (US$2k vs. US$25k orçados), elevando a precisão de 71% para 96%.",
          "Backfill de 3,45 milhões de itens em 48 horas e redução de 10x no custo recorrente semanal.",
          "Consolidação de 1.000.000 EANs em 900.000 SKUs únicos, removendo 100.000 duplicatas."
        ],
        stack: ["Claude Opus 4.5", "Mistral NeMo 12B", "QLoRA / PEFT", "vLLM", "Databricks", "LLM-as-a-Judge", "RAG / Embeddings", "Python"]
      }
    },
    {
      id: "stout-stockout-prediction",
      category: "project",
      date: { en: "2025", pt: "2025" },
      domainTag: { en: "Stockouts", pt: "Estoque" },
      artworkTheme: "forecasting",
      chart: {
        title: { en: "Drop in stockout rates", pt: "Queda nas taxas de ruptura" },
        unit: "pp", max: 4,
        rows: [
          { en: "Per order", pt: "Por pedido", value: 3.9 },
          { en: "Per item", pt: "Por item", value: 0.8 }
        ],
        caption: {
          en: "The regional rollout recovered about 3% of order GMV in the treated regions. The bars show aggregate reductions in percentage points, estimated using difference-in-differences.",
          pt: "A intervenção recuperou cerca de 3% do GMV dos pedidos nas regiões tratadas. As barras mostram as quedas agregadas em pontos percentuais, estimadas por diferenças em diferenças."
        }
      },
      externalUrl: "",
      en: {
        title: "Order stockouts fell by 3.9 percentage points",
        note: "STOUT predicts which groceries are out of stock. Test regions recovered about 3% of order value.",
        subtitle: "iFood · Marketplace Supply Reliability & Causal Econometrics",
        overview:
          "Designed and deployed STOUT, a large-scale inventory-rupture prediction engine flagging out-of-stock grocery items prior to checkout failure across millions of marketplace SKUs.",
        challenge:
          "Physical grocery stores lack real-time ERP sync with delivery marketplaces, causing frustrating post-order stockouts and lost GMV. Furthermore, naive A/B testing across shared store inventories suffers from severe network interference.",
        architecture: [
          "High-Scale Tabular Modeling: Engineered velocity, temporal depletion, replenishment cycle, and store-reliability features across 10M+ SKU-level records using PySpark and XGBoost.",
          "Actionable Policy Calibration: Tuned decision thresholds balancing false-unavailable opportunity cost against order cancellation losses.",
          "Quasi-Experimental Causal Proof: Designed a geographic Difference-in-Differences rollout paired with systematic spatio-temporal placebo tests to isolate true net GMV recovery."
        ],
        impact: [
          "Reduced stockouts by 3.9 percentage points per order and 0.8 percentage points per item.",
          "Recovered ~3% of total order GMV across treated regions.",
          "Rigorous causal sign-off backed by placebo falsification tests."
        ],
        stack: ["XGBoost", "PySpark", "Difference-in-Differences", "Placebo Tests", "Databricks", "Python"]
      },
      pt: {
        title: "Rupturas por pedido caíram 3,9 pontos percentuais",
        note: "O STOUT prevê a falta de itens no mercado. As regiões de teste recuperaram cerca de 3% do valor dos pedidos.",
        subtitle: "iFood · Confiabilidade de Oferta & Econometria Causal",
        overview:
          "Desenvolvimento e deploy do STOUT, sistema preditivo de ruptura de estoque em larga escala capaz de antecipar indisponibilidade de itens de supermercado antes da frustração do pedido.",
        challenge:
          "Lojas físicas possuem defasagem de sincronização de estoque em tempo real, gerando cancelamentos e perda de GMV. Além disso, testes A/B tradicionais por usuário sofrem interferência direta quando múltiplos pedidos disputam a mesma gôndola.",
        architecture: [
          "Modelagem em Larga Escala: Engenharia de sinais de velocidade de venda, ciclo de reposição e confiabilidade histórica da loja em mais de 10M de registros SKU com PySpark e XGBoost.",
          "Calibração Econômica de Decisão: Otimização de limiares equilibrando custo de oportunidade de bloqueio vs. custo de ruptura.",
          "Prova Causal Quase-Experimental: Desenho de rollout com Difference-in-Differences geográfico e bateria de testes placebo."
        ],
        impact: [
          "Redução de rupturas em 3,9 pontos percentuais por pedido e 0,8 pp por item.",
          "Recuperação de aproximadamente 3% do GMV de pedidos.",
          "Impacto causal comprovado estatisticamente sem viés de interferência entre usuários."
        ],
        stack: ["XGBoost", "PySpark", "Difference-in-Differences", "Testes Placebo", "Databricks", "Python"]
      }
    },
    {
      id: "lambdarank-substitution",
      category: "project",
      date: { en: "2025", pt: "2025" },
      domainTag: { en: "Ranking", pt: "Ranking" },
      artworkTheme: "ranking",
      chart: {
        title: { en: "Items with a suggested substitute", pt: "Itens com sugestão de substituto" },
        unit: "%", max: 100,
        rows: [
          { en: "Previous rules", pt: "Regras anteriores", value: 51 },
          { en: "Ranking model", pt: "Modelo de ranking", value: 86 }
        ],
        caption: {
          en: "Coverage grew by 35 percentage points. The ranking system suggested alternatives in under 200 ms.",
          pt: "A cobertura aumentou 35 pontos percentuais. O sistema de ranking sugeriu alternativas em menos de 200 ms."
        }
      },
      externalUrl: "",
      en: {
        title: "Substitution coverage rose from 51% to 86%",
        note: "Acceptance of suggested replacements rose 18% across a catalog of over 2 million products.",
        subtitle: "iFood · Learning-to-Rank, Low-Latency Serving & LLM Taxonomies",
        overview:
          "Built an end-to-end Learning-to-Rank product substitution recommender serving real-time replacement candidates within 200ms whenever an ordered grocery item is unavailable.",
        challenge:
          "Heuristic rules covered only 51% of out-of-stock SKUs and often proposed poor brand or pack-size substitutes, leading customers to reject replacements and cancel baskets.",
        architecture: [
          "Candidate Generation via LLM Taxonomies: Leveraged structured LLM-generated product taxonomies and semantic attributes to expand valid substitute pools across 2M+ SKUs.",
          "Pairwise Learning-to-Rank: Trained LightGBM LambdaRank over 26 million historical substitution impression/acceptance records.",
          "Brand-Loyalty Calibration & Low-Latency Serving: Incorporated category-specific brand-loyalty elasticity and price-ratio constraints under a strict sub-200ms SLA."
        ],
        impact: [
          "Expanded substitution coverage from 51% to 86% across 2M+ active SKUs.",
          "Increased customer substitution acceptance by +18% and delivered +2.2 pp recovered GMV.",
          "Served online predictions consistently under 200ms latency."
        ],
        stack: ["LightGBM LambdaRank", "Learning to Rank", "LLM Taxonomies", "Probability Calibration", "PySpark", "Low-Latency Serving"]
      },
      pt: {
        title: "Cobertura de substitutos passou de 51% para 86%",
        note: "A aceitação das sugestões cresceu 18% em um catálogo com mais de 2 milhões de produtos.",
        subtitle: "iFood · Learning-to-Rank, Baixa Latência & Taxonomias com LLMs",
        overview:
          "Construção ponta a ponta do motor de recomendação de substitutos baseado em Learning-to-Rank, sugerindo alternativas equivalentes em menos de 200ms quando um item entra em ruptura.",
        challenge:
          "Regras heurísticas cobriam apenas 51% do catálogo e frequentemente sugeriam tamanhos ou marcas incompatíveis, gerando rejeição e perda do carrinho.",
        architecture: [
          "Geração de Candidatos com Taxonomias LLM: Uso de atributos estruturados e taxonomias geradas por LLMs para expandir candidatos válidos em 2M+ SKUs.",
          "Learning-to-Rank: Treinamento de LightGBM LambdaRank sobre 26 milhões de registros históricos de interação.",
          "Calibração de Lealdade à Marca: Ajuste fino de elasticidade de marca e razão de preço operando abaixo de 200ms."
        ],
        impact: [
          "Expansão de cobertura de 51% para 86% em mais de 2 milhões de SKUs.",
          "Aumento de +18% na taxa de aceitação pelo consumidor e +2,2 pp de GMV recuperado.",
          "Inferência em produção cumprindo SLA estrito sub-200ms."
        ],
        stack: ["LightGBM LambdaRank", "Learning to Rank", "Taxonomias LLM", "Calibração", "PySpark", "Baixa Latência"]
      }
    },
    {
      id: "giveexit-legal-rag",
      category: "project",
      date: { en: "2026", pt: "2026" },
      domainTag: { en: "Legal AI", pt: "IA jurídica" },
      artworkTheme: "rag",
      externalUrl: "https://giveexit.tech",
      screenshots: [
        {
          file: "assets/images/exit-home.jpg", width: 1265, height: 720,
          en: "Exit’s homepage shows example cases in review, sent and still in draft. The interface is in Portuguese.",
          pt: "A página inicial do Exit mostra exemplos de casos em análise, enviados e em rascunho."
        },
        {
          file: "assets/images/exit-workflow.jpg", width: 1136, height: 543,
          en: "The three steps are to describe the dispute, attach evidence and follow the case with AI assistance.",
          pt: "As três etapas são descrever o conflito, anexar as provas e acompanhar o caso com apoio da IA."
        }
      ],
      en: {
        title: "Exit helps consumers draft legal notices",
        note: "Consumers can draft a formal notice with citations from Brazil’s consumer protection code.",
        subtitle: "Independent Venture · Founder & AI Architect",
        overview:
          "Founded and launched giveexit.tech, an accessible consumer-rights legal assistant that transforms user-submitted dispute evidence into formal extrajudicial notices and grounded settlement estimates under Brazilian law.",
        challenge:
          "Consumers facing service failures or abusive charges rarely know which specific articles of the Brazilian Consumer Defense Code (CDC) protect them, while unconstrained LLMs risk hallucinating statutory citations.",
        architecture: [
          "Statutory RAG & Citation Pipeline: Built a Python Retrieval-Augmented Generation pipeline indexing CDC statutes, jurisprudence patterns, and damage frameworks so every legal claim cites exact statutory articles.",
          "Evidence Synthesis & Settlement Calibration: Structured multi-step prompts that parse user timelines/receipts and output formal extrajudicial notifications plus realistic settlement value bands.",
          "Full-Stack Production Platform: Integrated the Python AI service with a secure Java / Spring Boot web backend (JWT authentication, PostgreSQL)."
        ],
        impact: [
          "Live consumer-facing product deployed at giveexit.tech.",
          "Zero-hallucination statutory grounding via strict article retrieval before drafting.",
          "End-to-end automated drafting reducing hours of legal research to minutes."
        ],
        stack: ["Python", "RAG", "Vector Embeddings", "LLMs", "Java / Spring Boot", "PostgreSQL", "JWT"]
      },
      pt: {
        title: "Exit ajuda consumidores a redigir notificações",
        note: "O consumidor pode redigir uma notificação extrajudicial com citações do Código de Defesa do Consumidor.",
        subtitle: "Projeto Independente · Fundador & Arquiteto de IA",
        overview:
          "Criação e lançamento do giveexit.tech, assistente inteligente de direito do consumidor que converte evidências submetidas pelo usuário em notificações extrajudiciais fundamentadas e estimativas de acordo sob o Código de Defesa do Consumidor (CDC).",
        challenge:
          "Consumidores lesados raramente conhecem o enquadramento técnico do CDC para negociar soluções rápidas, enquanto LLMs genéricos sem ancoragem correm risco de alucinar dispositivos legais.",
        architecture: [
          "Pipeline RAG Jurídico com Citação Exata: Pipeline em Python indexando dispositivos do CDC e precedentes para garantir citação fiel dos artigos aplicáveis ao caso.",
          "Síntese de Evidências & Estimativa de Acordo: Fluxo estruturado que interpreta relatos e comprovantes para redigir notificações extrajudiciais formais e sugerir faixas de acordo.",
          "Arquitetura Web Completa: Integração do motor Python RAG com aplicação web em Java / Spring Boot (autenticação JWT e PostgreSQL)."
        ],
        impact: [
          "Produto em produção acessível em giveexit.tech.",
          "Fundamentação normativa ancorada em recuperação vetorial antes da geração textual.",
          "Automação ponta a ponta reduzindo horas de redação para poucos minutos."
        ],
        stack: ["Python", "RAG", "Embeddings Vetoriais", "LLMs", "Java / Spring Boot", "PostgreSQL", "JWT"]
      }
    },
    {
      id: "causal-experimentation-agent",
      category: "research",
      date: { en: "2025", pt: "2025" },
      domainTag: { en: "Causal inference", pt: "Inferência causal" },
      artworkTheme: "causal",
      externalUrl: "",
      en: {
        title: "Experiment design in minutes instead of days",
        note: "Change the control region’s trend to see how it affects the estimate of a rollout’s impact.",
        subtitle: "iFood · Applied Causal Inference, Econometrics & Agentic Workflows",
        overview:
          "Architected a standardized Python causal inference library and companion AI agent enabling product and data teams company-wide to design, power-check, and analyze complex supply-side and geographic experiments.",
        challenge:
          "Supply-side interventions (couriers, restaurants, grocery stores, pricing zones) violate SUTVA in user-level A/B splits. Teams previously built ad-hoc notebooks with inconsistent pre-trend checks, power calculations, and variance estimators.",
        architecture: [
          "Unified Quasi-Experimental Engine: Implemented standardized estimators for Difference-in-Differences (Diff-in-Diff), Synthetic Control (SCM), Augmented SCM (ASCM), Synthetic Diff-in-Diff (SDID), and sequential testing.",
          "Automated Diagnostics: Built placebo permutation suites, pre-treatment parallel-trend tests, minimum detectable effect (MDE) simulations, and donor-pool weighting diagnostics.",
          "Autonomous Experimentation AI Agent: Created an LLM agent guiding scientists and PMs from hypothesis framing to unit selection, power simulation, and executive readout generation."
        ],
        impact: [
          "Adopted across teams as the standardized company-wide supply-side experimentation backbone.",
          "Compressed experiment design and post-analysis turnaround from days to minutes via the AI agent.",
          "Prevented false-positive rollouts through mandatory placebo and pre-trend validation gates."
        ],
        stack: ["Diff-in-Diff", "Synthetic Control (SCM / ASCM)", "SDID", "Sequential Testing", "AI Agents", "Python", "Econometrics"]
      },
      pt: {
        title: "Experimentos planejados em minutos em vez de dias",
        note: "Altere a tendência da região de controle e veja como muda a estimativa do efeito da intervenção.",
        subtitle: "iFood · Inferência Causal Aplicada, Econometria & Agentes de IA",
        overview:
          "Arquitetura de uma plataforma padronizada de inferência causal em Python acompanhada de um agente de IA que automatiza o desenho amostral, cálculo de poder e análise estatística de experimentos supply-side em toda a empresa.",
        challenge:
          "Intervenções no lado da oferta (lojas, entregadores, regiões) violam a hipótese de não-interferência (SUTVA) de testes A/B clássicos. Análises manuais geravam inconsistência metodológica e alto tempo de ciclo.",
        architecture: [
          "Motor Quase-Experimental Unificado: Implementação padronizada de Diff-in-Diff, Controle Sintético (SCM), Augmented SCM (ASCM), Synthetic Diff-in-Diff (SDID) e testes sequenciais.",
          "Diagnósticos Automatizados: Suítes de permutação placebo, testes de tendências paralelas e simulação de efeito mínimo detectável (MDE).",
          "Agente de IA para Experimentação: Agente autônomo que conduz desde a formulação da hipótese e escolha do estimador até a leitura executiva dos resultados."
        ],
        impact: [
          "Padronização metodológica adotada em escala corporativa para experimentos de oferta.",
          "Redução drástica do tempo de desenho e análise experimental de dias para minutos.",
          "Maior rigor decisório com bloqueio automático de falsos positivos via testes placebo."
        ],
        stack: ["Diff-in-Diff", "Controle Sintético (SCM / ASCM)", "SDID", "Testes Sequenciais", "Agentes de IA", "Python", "Econometria"]
      }
    },
    {
      id: "fintech-feature-store-fraud",
      category: "project",
      date: { en: "2024", pt: "2024" },
      domainTag: { en: "Fraud", pt: "Antifraude" },
      artworkTheme: "fintech",
      chart: {
        title: { en: "Gains in model performance", pt: "Ganhos de desempenho dos modelos" },
        unit: "pp", max: 4,
        rows: [
          { en: "Fraud · precision@100", pt: "Fraude · precisão@100", value: 2.3 },
          { en: "Credit · ROC-AUC", pt: "Crédito · ROC-AUC", value: 4 }
        ],
        caption: {
          en: "Each bar measures the gain over that model’s own baseline in percentage points. The fraud model helped identify 50 fraudulent merchant accounts.",
          pt: "Cada barra mede o ganho em pontos percentuais sobre a referência do próprio modelo. O modelo antifraude ajudou a identificar 50 contas de lojistas envolvidos em fraudes."
        }
      },
      externalUrl: "",
      en: {
        title: "Fraud signals in under 200 ms at p99",
        note: "Two data stores keep training and live predictions consistent at 500 transactions per second.",
        subtitle: "Mercado Libre · Fintech Risk, Streaming MLOps & Credit Scoring",
        overview:
          "Co-engineered a low-latency dual-tier feature store and deployed unsupervised merchant fraud models and Open Finance credit-risk models across one of Latin America's largest payment ecosystems.",
        challenge:
          "Serving complex velocity and behavioral aggregations at 500 transactions per second (1.73 billion monthly card + PIX events) without training/serving skew is critical when sophisticated POS scammers adapt rapidly.",
        architecture: [
          "Dual-Tier Feature Store: Combined an AWS S3 point-in-time batch historical store with a Redis streaming online tier delivering p99 latency under 200ms at 500 TPS.",
          "Unsupervised POS Fraud Isolation Forest: Modeled terminal-level transaction bursts, ticket anomalies, and PIX/card patterns to surface emerging scam rings without waiting for delayed chargeback labels.",
          "Open Finance & Crypto Credit Underwriting + Drift Ops: Integrated Open Finance and crypto signals (20% predictive share) for SMB/Longtail credit, monitored by Tableau PSI/CSI/Page-Hinkley drift alerts across 100+ models."
        ],
        impact: [
          "p99 feature retrieval latency < 200ms at 500 TPS with zero training/serving skew.",
          "Lifted fraud precision@100 by +2.3 pp and shut down 50 high-damage fraudulent merchant accounts.",
          "Improved SMB/Longtail credit ROC-AUC by +4 pp and expanded secure origination by +15%."
        ],
        stack: ["AWS S3", "Redis", "Feature Store", "Isolation Forest", "Gradient Boosting", "Open Finance", "Tableau PSI/CSI", "Python"]
      },
      pt: {
        title: "Dados para antifraude em menos de 200 ms no p99",
        note: "Duas bases mantêm a consistência entre treino e produção a 500 transações por segundo.",
        subtitle: "Mercado Livre · Risco Fintech, MLOps de Baixa Latência & Crédito",
        overview:
          "Co-construção de feature store dual-tier de baixa latência e modelagem não supervisionada de fraude em maquininhas POS e crédito Open Finance em um ecossistema de 1,73 bilhão de transações mensais.",
        challenge:
          "Servir agregações comportamentais a 500 transações por segundo sem divergência entre treino offline e inferência online é essencial contra fraudadores de POS antes que ocorra o chargeback.",
        architecture: [
          "Feature Store Dual-Tier: Camada histórica point-in-time no AWS S3 integrada à camada online em Redis operando com p99 < 200ms a 500 TPS.",
          "Isolation Forest em Terminais POS: Detecção não supervisionada de anomalias transacionais em cartão + PIX para identificar contas golpistas precocemente.",
          "Crédito Open Finance & Observabilidade: Modelos de crédito SMB/Longtail com sinais de Open Finance e cripto (20% de importância), monitorados por alertas PSI/CSI/Page-Hinkley em 100+ modelos."
        ],
        impact: [
          "Latência p99 < 200ms a 500 TPS eliminando skew entre treinamento e produção.",
          "+2,3 pp em precision@100 de fraude e desligamento de 50 contas mercantis fraudulentas.",
          "+4 pp de ROC-AUC em crédito e +15% de expansão segura na originação."
        ],
        stack: ["AWS S3", "Redis", "Feature Store", "Isolation Forest", "Gradient Boosting", "Open Finance", "Tableau PSI/CSI", "Python"]
      }
    },
    {
      id: "bayesian-mmm-geo-holdout",
      category: "research",
      date: { en: "2023", pt: "2023" },
      domainTag: { en: "Marketing", pt: "Marketing" },
      artworkTheme: "bayesian",
      chart: {
        title: { en: "Marketing ROI index", pt: "Índice de ROI de mídia" },
        unit: "", max: 120,
        rows: [
          { en: "Reference", pt: "Referência", value: 100 },
          { en: "New allocation", pt: "Nova alocação", value: 108 }
        ],
        caption: {
          en: "A geographic holdout test measured an 8% increase in ROI. The index sets the reference ROI to 100 to show the relative change without revealing the client’s financial figures.",
          pt: "Um teste com regiões de controle mediu alta de 8% no ROI. O índice fixa o ROI de referência em 100 para mostrar a variação relativa sem divulgar valores financeiros do cliente."
        }
      },
      externalUrl: "",
      en: {
        title: "Raising marketing ROI by 8% across 30 channels",
        note: "A regional test measured the return on ad spend. Explore diminishing returns with simulated data.",
        subtitle: "EloGroup · Bayesian Econometrics & Experimental Validation",
        overview:
          "Developed a Bayesian Marketing Mix Model grounded in Google causal MMM research to optimize budget allocation across 30 online and offline advertising channels, empirically validated via a live geographic holdout test.",
        challenge:
          "Last-click digital attribution ignores offline media, carryover decay, and diminishing marginal returns, while pure observational regression models often suffer from multicollinearity across simultaneous campaigns.",
        architecture: [
          "Bayesian Carryover & Saturation Specification: Modeled channel-specific Adstock geometric/delayed decay and Hill saturation curves with informative priors calibrated to business constraints.",
          "Budget Optimization Solver: Derived marginal ROI curves across all 30 channels to reallocate spend toward high-marginal-return media.",
          "Live Geo-Holdout Experimental Validation: Executed a controlled regional geo-holdout test to verify predicted incremental lift out-of-sample."
        ],
        impact: [
          "Delivered +8% verified ROI uplift on a multi-million-Real marketing budget.",
          "Quantified true saturation curves across 30 simultaneous media channels.",
          "Bridged Bayesian observational modeling with causal geo-experimentation."
        ],
        stack: ["Bayesian Modeling", "Marketing Mix Modeling", "Geo-Holdout Experiment", "Time-Series", "Python"]
      },
      pt: {
        title: "Ganho de 8% no ROI de mídia em 30 canais",
        note: "Um teste regional mediu o retorno da verba de mídia. Explore os retornos decrescentes com dados simulados.",
        subtitle: "EloGroup · Econometria Bayesiana & Validação Experimental",
        overview:
          "Desenvolvimento de modelo Bayesiano de Marketing Mix baseado na literatura causal do Google para otimizar alocação multimilionária em 30 canais de mídia, validado empiricamente por experimento geo-holdout.",
        challenge:
          "Atribuição last-click ignora canais offline, efeito memória (carryover) e saturação marginal, enquanto regressões clássicas sofrem alta multicolinearidade em campanhas simultâneas.",
        architecture: [
          "Modelagem Bayesiana de Adstock & Saturação: Parametrização de decaimento temporal e curvas de Hill com priores informativas por canal.",
          "Otimizador de Portfólio de Mídia: Cálculo de curvas de ROI marginal nos 30 canais para realocação ótima de verba.",
          "Validação Experimental Geo-Holdout: Teste regional controlado em campo comprovando o lift incremental previsto pelo modelo."
        ],
        impact: [
          "Ganho comprovado de +8% em ROI sobre orçamento multimilionário de mídia.",
          "Mensuração robusta de saturação e carryover em 30 canais online e offline.",
          "Integração entre inferência Bayesiana observacional e experimentação geográfica."
        ],
        stack: ["Modelagem Bayesiana", "Marketing Mix Modeling", "Geo-Holdout", "Séries Temporais", "Python"]
      }
    },
    {
      id: "erdos-sloane-persistence",
      category: "research",
      date: { en: "Dec 2020", pt: "Dez 2020" },
      domainTag: { en: "Number theory", pt: "Teoria dos números" },
      artworkTheme: "math",
      externalUrl: "https://arxiv.org/abs/2009.01114",
      en: {
        title: "What happens when you keep multiplying digits?",
        note: "Try three rules and see when a number settles into a fixed point or a cycle.",
        subtitle: "Journal of Integer Sequences · G. B. H. Lisboa, L. Colucci & E. de Faria (IME-USP)",
        overview:
          "In “On the Erdős–Sloane and Shifted Sloane Persistence Problems” (Journal of Integer Sequences, 2020), we studied how ignoring zeros or shifting each digit before multiplication changes the number of steps needed to reach a cycle.",
        challenge:
          "Neil Sloane's 1973 persistence conjecture asks whether repeated multiplication of base-10 digits has uniformly bounded persistence (conjectured <= 11). Both Paul Erdős's nonzero-digit variant and Wagstaff's shifted-digit variant pose deep open questions in analytic and dynamical number theory.",
        architecture: [
          "Shifted & Nonzero Digit Maps: Analyzed the iterative dynamical behavior of the Erdős–Sloane map (multiplying nonzero base-b digits) and Wagstaff's t-shifted digit product map.",
          "Connection to Ergodic Equidistribution: Established rigorous links between boundedness of shifted/nonzero persistence and the de Faria–Tresser conjecture on asymptotic equidistribution of digits in prime-product sequences.",
          "Combinatorial & Diophantine Bounds: Proved structural results constraining digit distributions of high-persistence integer orbits."
        ],
        impact: [
          "Published in Journal of Integer Sequences, Vol. 23 (2020), Article 20.10.7 (arXiv:2009.01114 [math.NT]).",
          "Selected for presentation at the Heidelberg Laureate Forum (2020).",
          "Establishes Erdős number 3 (via co-author lineage to Paul Erdős)."
        ],
        stack: ["Number Theory", "Ergodic Theory", "Dynamical Systems", "Digit Equidistribution", "IME-USP", "arXiv:2009.01114"]
      },
      pt: {
        title: "O que acontece ao multiplicar dígitos repetidamente?",
        note: "Teste três regras e veja quando um número chega a um ponto fixo ou entra em um ciclo.",
        subtitle: "Journal of Integer Sequences · G. B. H. Lisboa, L. Colucci & E. de Faria (IME-USP)",
        overview:
          "No artigo “On the Erdős–Sloane and Shifted Sloane Persistence Problems” (Journal of Integer Sequences, 2020), estudamos como ignorar zeros ou somar uma constante a cada dígito antes da multiplicação altera o número de passos até chegar a um ciclo.",
        challenge:
          "A conjectura de Sloane (1973) pergunta se o número de passos multiplicando os dígitos de um inteiro até atingir um único dígito é uniformemente limitado. As variantes de Paul Erdős (ignorando dígitos zero) e de Wagstaff (dígitos deslocados por t) constituem problemas profundos na fronteira entre teoria dos números e sistemas dinâmicos.",
        architecture: [
          "Dinâmica de Mapas de Dígitos: Análise assintótica e combinatória da versão Erdős–Sloane e da versão deslocada (shifted Sloane).",
          "Conexão com Equidistribuição Ergódica: Demonstração de relações rigorosas entre persistência limitada e a conjectura de de Faria–Tresser sobre equidistribuição assintótica de dígitos em produtos de potências de primos.",
          "Limites Estruturais: Resultados teóricos restringindo a frequência de dígitos em órbitas numéricas de alta persistência."
        ],
        impact: [
          "Publicado no Journal of Integer Sequences, Vol. 23 (2020), Art. 20.10.7 (arXiv:2009.01114 [math.NT]).",
          "Selecionado como Expositor no Heidelberg Laureate Forum (2020).",
          "Estabelece Número de Erdős 3."
        ],
        stack: ["Teoria dos Números", "Teoria Ergódica", "Sistemas Dinâmicos", "Equidistribuição", "IME-USP", "arXiv:2009.01114"]
      }
    }
  ]
};
