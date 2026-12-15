/**
 * ============================================================================
 * DERI SISWARA — PORTFOLIO DATA CONFIGURATION
 * Synced with latest 2026 CV, https://derisiswara.github.io/ & github.com/derisiswara
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "deri.econ",
    fullName: "Deri Siswara",
    role: "Lecturer | Researcher in Economics & Data Science",
    location: "Bogor, Indonesia",
    portrait: "static/img/Picture2.png", // Fallback otomatis ke ilustrasi SVG jika offline
    availability: "Data Research Analyst at Bank Indonesia · Adjunct Lecturer at Perbanas Institute · Instructor at ESPOLEA IPB",
    tagline: "Economist who codes — untangling cause from correlation with econometrics, statistics, and machine learning.",
    quote: "Every dataset is a noisy echo of human choices — my job is listening carefully without fooling myself.",
    bio: [
      "I am a lecturer and researcher in economics and data science (B.Econ. & M.Sc. in Statistics and Data Science, IPB University) with policy-oriented research experience across central banks, ministries, competition regulators, and state-owned enterprises.",
      "Trained in econometric and statistical modelling — including time series, panel & spatial econometrics, synthetic control, microsimulation, and causal inference — alongside interpretable machine learning and deep learning (RNN, LSTM, GRU).",
      "Currently working as a Data Research Analyst at Bank Indonesia (Regional Department), Adjunct Lecturer at Perbanas Institute, and Instructor at ESPOLEA IPB University, building reproducible workflows in R, Stata, Python, Quarto, and GitHub."
    ],
    email: "derisiswarads@gmail.com",
    whatsapp: "https://wa.me/6281384548488",
    whatsappDisplay: "+62 813-8454-8488",
    cvPdf: "https://derisiswara.github.io/cv/cv.pdf?v=202612",
    cvAcademicPdf: "https://derisiswara.github.io/cv/cv_academic_en.pdf?v=202612",
    links: {
      scholar: "https://scholar.google.co.id/citations?user=NNhhI5IAAAAJ&hl=en",
      github: "https://github.com/derisiswara",
      linkedin: "https://www.linkedin.com/in/derisiswara/",
      legacySite: "https://derisiswara.github.io/"
    },
    stats: [
      { value: "6+", label: "Years Empirical Work" },
      { value: "8", label: "Papers, Conf & Books" },
      { value: "33", label: "Curated GitHub Repos" }
    ],
    toolkit: [
      "R (Advanced)",
      "Stata 19",
      "Python",
      "Quarto & Markdown",
      "IRIO & Microsimulation",
      "Panel & Spatial Econ",
      "RNN / LSTM / XGBoost",
      "GitHub & Shiny"
    ]
  },

  heroSlides: [
    {
      id: "desk",
      eyebrow: "ECONOMIST WHO CODES · BOGOR, ID",
      headline: "UNTANGLING CAUSE",
      highlight: "FROM CORRELATION.",
      subcopy: "Applied econometrics, causal inference, and machine learning for policy-oriented research across central banking, fiscal policy, trade, and development.",
      image: "svg:desk",
      caption: "Desk notes & empirical sketches",
      ctaPrimary: { label: "Explore Research", href: "#research" },
      ctaSecondary: { label: "Econometric Playbook", href: "#playbook" }
    },
    {
      id: "field",
      eyebrow: "BANK INDONESIA · PERBANAS · ESPOLEA IPB",
      headline: "EMPIRICAL EVIDENCE",
      highlight: "FOR REAL POLICY.",
      subcopy: "From regional shocks & IRIO modelling to fiscal subsidy stress-testing — turning microdata into reproducible policy insights.",
      image: "svg:city",
      caption: "Regional economy in motion",
      ctaPrimary: { label: "View Policy Work", href: "#research" },
      ctaSecondary: { label: "Teaching & Books", href: "#teaching" }
    }
  ],

  projects: [
    {
      id: "fertilizer-subsidy",
      title: "Fertilizer Subsidy Reform: Stress Test of Commercial Value Scheme",
      authors: "Researcher · Ministry of Finance (DJSEF) & GIZ",
      category: "policy",
      categoryLabel: "Fiscal Policy Study",
      status: "Sep – Dec 2026 · Permentan 6/2026",
      method: "Fiscal Simulation",
      metricLabel: "Scope",
      metricValue: "6 Fertilizers",
      metricNote: "Price & FX budget stress-test",
      tools: ["R", "Excel Simulation", "Fiscal Policy", "Permentan 6/2026"],
      summary: "Built a reproducible R and Excel simulation of national subsidy costs for six fertilizers under Permentan 6/2026 and stress-tested budget exposure to global fertilizer prices and exchange rate shocks.",
      abstract: "Conducted for Indonesia’s Ministry of Finance (DJSEF) and GIZ (Sep–Dec 2026). Models unit-cost pass-through and fiscal budget liabilities across six subsidized fertilizer types under the Permentan 6/2026 commercial value scheme, quantifying fiscal risk under joint international commodity-price and IDR/USD exchange-rate stress scenarios.",
      specification: "B(\\mathbf{p}, e) = \\sum_{k=1}^{6} Q_k \\cdot \\max\\!\\Big(0,\\; c_k(p_k^{\\text{int}}, e) - \\text{HET}_k\\Big)",
      identification: "Deterministic & stochastic scenario grids over global input prices (p_k^int) and exchange rate (e) with fully auditable R + Excel workbook replication.",
      accent: "terra",
      vizType: "svar",
      links: {
        primaryLabel: "Discuss This Study",
        primaryUrl: "#contact",
        codeLabel: "View CV Summary",
        codeUrl: "https://derisiswara.github.io/cv/cv.pdf"
      }
    },
    {
      id: "had-kifayah-2026",
      title: "Household Cigarette & Alcohol Consumption: Had Kifayah & Interpretable ML",
      authors: "D. Siswara & N. B. I. Pratiwi",
      category: "publications",
      categoryLabel: "Journal Publication",
      status: "Halal Studies and Society · 2026",
      method: "Interpretable ML + Econ",
      metricLabel: "Journal",
      metricValue: "Vol. 3(1)",
      metricNote: "DOI: 10.29244/hass.3.1.14-17",
      tools: ["R / Python", "Interpretable ML", "Econometrics", "Household Data"],
      summary: "Combines econometric modelling with interpretable machine learning under the Had Kifayah framework to uncover socio-economic determinants of household cigarette and alcohol spending in Indonesia.",
      abstract: "Published in Halal Studies and Society, 3(1), 14–17 (2026). Bridges Islamic economics welfare thresholds (Had Kifayah) with both parametric econometric specifications and explainable machine learning to identify nonlinear household drivers of non-essential tobacco and alcohol expenditure.",
      specification: "Y_i = f(\\mathbf{X}_i) + \\varepsilon_i, \\qquad \\phi_j(f, x) = \\sum_{S \\subseteq M \\setminus \\{j\\}} \\frac{|S|!\\,(|M|-|S|-1)!}{|M|!}\\,\\big[f(S \\cup \\{j\\}) - f(S)\\big]",
      identification: "Cross-validated econometric estimates triangulated with Shapley-based feature attributions across household expenditure brackets.",
      accent: "sage",
      vizType: "panel",
      links: {
        primaryLabel: "Read Paper (DOI) ↗",
        primaryUrl: "https://doi.org/10.29244/hass.3.1.14-17",
        codeLabel: "Google Scholar ↗",
        codeUrl: "https://scholar.google.co.id/citations?user=NNhhI5IAAAAJ&hl=en"
      }
    },
    {
      id: "iacepa-scm",
      title: "Counterfactual Impact of IA-CEPA on Indonesia’s Trade in Services",
      authors: "Researcher · ITAPS, Ministry of Trade (Kemendag)",
      category: "policy",
      categoryLabel: "Policy Research",
      status: "Aug – Dec 2025",
      method: "Synthetic Control",
      metricLabel: "Design",
      metricValue: "SCM",
      metricNote: "Donor-pool counterfactual",
      tools: ["R", "Synthetic Control", "Trade in Services"],
      summary: "Constructs a data-driven synthetic Indonesia from non-treated donor economies to evaluate the utilization and causal impact of IA-CEPA on trade in services.",
      abstract: "Commissioned through ITAPS for Indonesia’s Ministry of Trade (Kemendag). Implements the Synthetic Control Method to trace post-implementation trajectories of bilateral and sectoral services trade against a convex combination of pre-treatment matched donor economies.",
      specification: "\\hat{\\tau}_{1t} = Y_{1t} - \\sum_{j=2}^{J+1} w_j^* Y_{jt}, \\quad w_j^* \\ge 0, \\; \\sum_{j=2}^{J+1} w_j^* = 1",
      identification: "Pre-treatment MSPE minimization across macro and trade covariates, complemented with in-space placebo permutation tests and leave-one-out donor sensitivity.",
      accent: "yellow",
      vizType: "did",
      links: {
        primaryLabel: "Discuss This Study",
        primaryUrl: "#contact",
        codeLabel: "Full CV Details ↗",
        codeUrl: "https://derisiswara.github.io/cv/cv.pdf"
      }
    },
    {
      id: "asean5-crash",
      title: "Early Crash Detection in ASEAN-5 Stock Markets (RNN, RF & XGBoost)",
      authors: "D. Siswara, A. M. Soleh, & A. H. Wigena",
      category: "publications",
      categoryLabel: "Journal Publication",
      status: "Scientific Journal of Informatics · 2024",
      method: "RNN / LSTM / XGBoost",
      metricLabel: "Markets Covered",
      metricValue: "ASEAN-5",
      metricNote: "ID · MY · PH · SG · TH",
      tools: ["Python", "RNN / LSTM / GRU", "XGBoost", "Imbalanced Data"],
      summary: "Compares recurrent neural networks, Random Forest, and XGBoost under severe class imbalance to build an early warning system for ASEAN-5 equity market crashes.",
      abstract: "Published in Scientific Journal of Informatics, 11(3), 569–582 (2024), drawn from M.Sc. thesis research at IPB University. Evaluates classification modeling under imbalanced crash regimes across Indonesia, Malaysia, Philippines, Singapore, and Thailand stock indices using RNN-based architectures, Random Forest, and XGBoost.",
      specification: "\\hat{p}_t = \\Pr\\!\\left(\\text{Crash}_{t+h} = 1 \\mid \\mathcal{F}_t\\right) = \\sigma\\!\\left(f_{\\theta}(\\mathbf{X}_{t-k:t})\\right)",
      identification: "Time-ordered out-of-sample validation with imbalance-aware resampling and sensitivity/specificity trade-off evaluation across ASEAN-5 markets.",
      accent: "blue",
      vizType: "svar",
      links: {
        primaryLabel: "Read Paper (DOI) ↗",
        primaryUrl: "https://doi.org/10.15294/sji.v11i3.4067",
        codeLabel: "GitHub Notebooks ↗",
        codeUrl: "https://github.com/derisiswara/asean5-stock-crash-early-warning"
      }
    },
    {
      id: "ipb-books",
      title: "Aplikasi Model Ekonometrika & Metode Kuantitatif dengan RStudio",
      authors: "M. Firdaus, H. Siregar, T. Irawan, F. S. Ahmad, F. M. Afendi, D. Siswara, et al.",
      category: "books",
      categoryLabel: "Books · IPB Press",
      status: "3 Published Books · 2020 & 2024",
      method: "RStudio Textbooks",
      metricLabel: "Published Editions",
      metricValue: "3 Books",
      metricNote: "Time-Series · Panel · Spatial",
      tools: ["RStudio", "Quarto", "Panel / Spatial", "IPB Press"],
      summary: "Co-authored three Indonesian quantitative & econometrics textbooks with IPB Press, accompanied by open interactive R code companion websites.",
      abstract: "Includes Aplikasi Model Ekonometrika dengan RStudio (1st ed. 2020 & 2nd ed. 2024) and Metode Kuantitatif dengan RStudio (2024), covering time-series, panel data, spatial econometrics, and multivariate analysis with fully reproducible RStudio scripts online.",
      specification: "y = \\rho W y + X\\beta + W X \\theta + u, \\qquad u = \\lambda W u + \\varepsilon",
      identification: "Hands-on empirical workflows spanning OLS, VAR/VECM, static & dynamic panel data, Spatial Durbin / SAR / SEM models, and multivariate statistics.",
      accent: "sage",
      vizType: "panel",
      links: {
        primaryLabel: "Econometrics Book Site ↗",
        primaryUrl: "https://derisiswara.github.io/econometricsbook/",
        codeLabel: "Multivariate Book Site ↗",
        codeUrl: "https://derisiswara.github.io/multivariatebook/"
      }
    },
    {
      id: "irio-34prov",
      title: "Inter-Regional Input-Output (IRIO) 34-Province Shock & Fiscal Modelling",
      authors: "Deri Siswara · Regional Macroeconomics & Fiscal Research",
      category: "policy",
      categoryLabel: "Macro & Regional",
      status: "2026 · 34 Provinces × 17/52 Sectors",
      method: "Leontief IRIO",
      metricLabel: "Spatial Scope",
      metricValue: "34 Prov",
      metricNote: "17 & 52 sectoral linkages",
      tools: ["R", "Python", "IRIO Matrices", "Regional Shocks"],
      summary: "Constructs 34-province × 17/52-sector Leontief Inter-Regional Input-Output matrices to trace multi-regional cost-push energy shocks and fiscal transfer spillovers across Indonesia.",
      abstract: "Maps domestic inter-provincial production linkages using Indonesia’s 34-province Inter-Regional Input-Output (IRIO) tables to quantify direct, indirect, and inter-regional spillover multipliers from commodity/energy cost-push shocks and subnational fiscal transfers.",
      specification: "\\Delta \\mathbf{x} = (\\mathbf{I} - \\mathbf{A})^{-1}\\,\\Delta \\mathbf{f}, \\qquad \\Delta \\mathbf{p} = (\\mathbf{I} - \\mathbf{A}')^{-1}\\,\\Delta \\mathbf{v}",
      identification: "Quantity-side Leontief demand multipliers paired with price-side cost-push pass-through decomposition across intra-regional and inter-regional spillover blocks.",
      accent: "yellow",
      vizType: "panel",
      links: {
        primaryLabel: "Discuss Methodology",
        primaryUrl: "#contact",
        codeLabel: "Full Academic CV ↗",
        codeUrl: "https://derisiswara.github.io/cv/cv_academic_en.pdf?v=202612"
      }
    },
    {
      id: "gee-ntl-spatial",
      title: "Subnational Economic Activity via Satellite Nighttime Lights (GEE)",
      authors: "Deri Siswara · Remote Sensing & Spatial Econometrics",
      category: "publications",
      categoryLabel: "Working Research",
      status: "2026 · VIIRS Satellite + Spatial Panel",
      method: "GEE NTL + Spatial",
      metricLabel: "Data Source",
      metricValue: "VIIRS NTL",
      metricNote: "Google Earth Engine + BPS",
      tools: ["Google Earth Engine", "R (splm)", "Python", "Spatial Panel"],
      summary: "Combines VIIRS satellite Nighttime Lights imagery from Google Earth Engine with spatial panel econometrics to proxy and nowcast subnational economic activity.",
      abstract: "Integrates high-resolution VIIRS Nighttime Lights radiance extracted via Google Earth Engine with subnational economic accounts to evaluate spatial spillovers and monitor regional growth dynamics where official statistics arrive with a lag.",
      specification: "\\ln Y_{it} = \\alpha_i + \\gamma_t + \\rho W \\ln Y_{it} + \\beta \\ln \\text{NTL}_{it} + \\varepsilon_{it}",
      identification: "Two-way fixed effects Spatial Durbin / SAR panel specifications correcting for inter-district spatial dependence and satellite sensor calibration drift.",
      accent: "blue",
      vizType: "did",
      links: {
        primaryLabel: "Discuss Research",
        primaryUrl: "#contact",
        codeLabel: "Full Academic CV ↗",
        codeUrl: "https://derisiswara.github.io/cv/cv_academic_en.pdf?v=202612"
      }
    },
    {
      id: "grangertdyigraph",
      title: "grangertdyigraph: Toda-Yamamoto Causality Networks in R",
      authors: "Deri Siswara (Author & Maintainer)",
      category: "opensource",
      categoryLabel: "Open Source · R",
      status: "R Package & Bilingual Textbook",
      method: "Toda-Yamamoto VAR",
      metricLabel: "Open Ecosystem",
      metricValue: "R + Quarto",
      metricNote: "toda_yamamoto() · plot_ty_network()",
      tools: ["R Package", "igraph", "VAR(p + d_max)", "Quarto"],
      summary: "R package implementing Toda-Yamamoto Granger causality tests with automated network graph visualization, alongside an open bilingual interactive econometrics textbook.",
      abstract: "grangertdyigraph streamlines lag-augmented VAR(p + d_max) Granger non-causality testing across mixed I(0)/I(1) macroeconomic variables and renders directed causality networks directly via igraph. Paired with an open bilingual (ID/EN) Quarto econometrics site.",
      specification: "Y_t = \\alpha + \\sum_{i=1}^{p} A_i Y_{t-i} + \\sum_{j=p+1}^{p+d_{\\max}} A_j Y_{t-j} + \\varepsilon_t",
      identification: "Modified Wald (MWALD) test restricted strictly to the first p lag matrices so test statistics remain asymptotically χ² even without pre-testing cointegration.",
      accent: "blue",
      vizType: "iv",
      links: {
        primaryLabel: "grangertdyigraph Repo ↗",
        primaryUrl: "https://github.com/derisiswara/grangertdyigraph",
        codeLabel: "Bilingual Econ Book ↗",
        codeUrl: "https://derisiswara.github.io/econometrics/"
      }
    }
  ],

  morePublications: [
    {
      year: "2026",
      citation: "Herath, T., Pratiwi, N., Dinh, T., Siswara, D., Nacar, A. A., & Vandergert, N. A data science framework for assessing village development and Sustainable Development Goals: A case study from West Java, Indonesia. In Integrated Uncertainty in Knowledge Modelling and Decision Making (IUKM 2026).",
      url: "https://scholar.google.co.id/citations?user=NNhhI5IAAAAJ&hl=en"
    },
    {
      year: "2025",
      citation: "Non-Cash Social Assistance Monitoring Survey (Bank Indonesia, 34 provinces / 46 regional offices), East Kalimantan Railway Impact Study (BI Kaltim), Psychology Test Dashboard for 24,000+ students (Telkom Univ.), & APEC Food Safety Study (8 economies).",
      url: "https://derisiswara.github.io/apec-2025/"
    },
    {
      year: "2024",
      citation: "Outlier Detection Study in Banking Report Data (Bank Indonesia, 100K+ records, 7+ methods) & Socio-Economic Impact of Subsidized Fuel Restrictions via SUSENAS Microsimulation (PT Pertamina).",
      url: "https://derisiswara.github.io/bi-banking-outlier-analysis/"
    },
    {
      year: "2023",
      citation: "Food Price Analysis: Asymmetric Price Transmission of 10 Strategic Commodities using NARDL Models (KPPU — Indonesia Competition Commission).",
      url: "https://derisiswara.github.io/projects/kppu/report.pdf"
    },
    {
      year: "2022",
      citation: "Customer Classification & Sectoral Credit Risk Mapping (IPB University & PT Pegadaian — Logistic default model, 85% accuracy on 50K+ records, GARCH & clustering) · Green vs. Conventional Stock Volatility Spillovers · Regional Development Studies (Depok & South Kalimantan).",
      url: "https://derisiswara.github.io/cv/cv_academic_en.pdf?v=202612"
    },
    {
      year: "2022",
      citation: "Siswara, D., Siahaan, D. R. N., Fitrianto, A., Sartono, B., & Oktarina, S. D. Regional Tourism Development in Nusa Tenggara Barat: Maximizing Local Economic Development. EcceS, 9(2), 107–127.",
      url: "https://doi.org/10.24252/ecc.v9i2.32194"
    },
    {
      year: "2021",
      citation: "Warehouse Receipt System (SRG) Feasibility for Chili & Tobacco · YESS Rural Youth Survey (4 West Java Regencies) & Difference-in-Differences Baseline Impact Assessment (East Lombok) · Siswara, D., Effendi, J., & Muthoharroh, M. (2021), Al-Iqtishad, 13(1), 1–16.",
      url: "https://doi.org/10.15408/aiq.v13i1.20820"
    }
  ],

  methods: [
    {
      id: "did",
      shortLabel: "Diff-in-Diff",
      family: "Quasi-Experimental",
      name: "Difference-in-Differences",
      badgeRight: "R (fixest · did) / Stata",
      assumption: "Parallel Trends",
      estimator: "CS-DiD / TWFE",
      formula: "Y_{it} = \\alpha_i + \\lambda_t + \\delta\\,(\\text{Treat}_i \\times \\text{Post}_t) + \\varepsilon_{it}",
      se: "Clustered (Unit)",
      pkg: "fixest · did (R)",
      vizType: "did",
      vizCaption: "Treated vs. counterfactual parallel path after policy onset (t = 0)",
      steps: [
        { code: "01", label: "Event-study pre-trend check", value: "p > 0.10", isMath: true },
        { code: "02", label: "Staggered heterogeneity check", value: "CS / Sun-Abraham" },
        { code: "03", label: "Cluster-robust & wild bootstrap", value: "G \\ge 30\\text{ clusters}", isMath: true },
        { code: "04", label: "Rambachan-Roth sensitivity", value: "\\bar{M} \\le 0.5", isMath: true },
        { code: "05", label: "Placebo timing & unit tests", value: "verified" }
      ]
    },
    {
      id: "scm",
      shortLabel: "Synthetic Control",
      family: "Counterfactual Policy",
      name: "Synthetic Control Method",
      badgeRight: "R (tidysynth · Synth)",
      assumption: "Convex Hull Match",
      estimator: "Min Pre-MSPE Weights",
      formula: "\\hat{\\tau}_{1t} = Y_{1t} - \\sum_{j=2}^{J+1} w_j^* Y_{jt}, \\quad w_j^* \\ge 0, \\; \\sum w_j^* = 1",
      se: "In-Space Placebo",
      pkg: "tidysynth · augsynth",
      vizType: "did",
      vizCaption: "Observed unit diverges from weighted donor-pool synthetic counterfactual",
      steps: [
        { code: "01", label: "Donor pool screening (no spillovers)", value: "clean donors" },
        { code: "02", label: "Pre-treatment RMSPE fit check", value: "\\text{RMSPE} \\approx 0", isMath: true },
        { code: "03", label: "In-space & in-time placebo tests", value: "rank p-value" },
        { code: "04", label: "Leave-one-out donor sensitivity", value: "LOO stable" },
        { code: "05", label: "Post/pre MSPE ratio inference", value: "verified" }
      ]
    },
    {
      id: "nardl",
      shortLabel: "NARDL / ARDL",
      family: "Asymmetric Time Series",
      name: "Nonlinear ARDL Bounds",
      badgeRight: "R / Stata / EViews",
      assumption: "No I(2) Series",
      estimator: "ECM + Partial Sums",
      formula: "\\Delta y_t = \\rho y_{t-1} + \\theta^+ x_{t-1}^+ + \\theta^- x_{t-1}^- + \\sum \\varphi_j \\Delta y_{t-j} + \\varepsilon_t",
      se: "HAC / Bounds F-Stat",
      pkg: "nardl · dynamac",
      vizType: "svar",
      vizCaption: "Dynamic cumulative multipliers separate positive (+) vs. negative (−) shocks",
      steps: [
        { code: "01", label: "Unit root screening (I(0) or I(1))", value: "ADF / PP / KPSS" },
        { code: "02", label: "PSS Bounds cointegration test", value: "F > F_{U}(1\\%)", isMath: true },
        { code: "03", label: "Long-run asymmetry Wald test", value: "L^+ \\neq L^-", isMath: true },
        { code: "04", label: "Serial corr. & stability checks", value: "LM · CUSUMSQ" },
        { code: "05", label: "Cumulative dynamic multipliers", value: "h = 0, \\dots, 12", isMath: true }
      ]
    },
    {
      id: "tyvar",
      shortLabel: "Toda-Yamamoto",
      family: "Multivariate Causality",
      name: "Lag-Augmented VAR",
      badgeRight: "R (grangertdyigraph · vars)",
      assumption: "Known Max Order d_max",
      estimator: "VAR(p + d_max) MWALD",
      formula: "Y_t = \\alpha + \\sum_{i=1}^{p} A_i Y_{t-i} + \\sum_{j=p+1}^{p+d_{\\max}} A_j Y_{t-j} + \\varepsilon_t",
      se: "Modified Wald (χ²)",
      pkg: "grangertdyigraph",
      vizType: "iv",
      vizCaption: "Directed Granger causality network extracted from lag-augmented VAR",
      steps: [
        { code: "01", label: "Determine max integration order", value: "d_{\\max} \\in \\{0,1,2\\}", isMath: true },
        { code: "02", label: "Optimal VAR lag length (p)", value: "AIC / BIC / HQ" },
        { code: "03", label: "Residual autocorrelation & roots", value: "|\\lambda_i| < 1", isMath: true },
        { code: "04", label: "MWALD restriction on first p lags", value: "W \\sim \\chi^2_p", isMath: true },
        { code: "05", label: "Plot directed causality graph", value: "plot_ty_network()" }
      ]
    },
    {
      id: "spatial",
      shortLabel: "Spatial / IRIO",
      family: "Regional Econometrics",
      name: "Spatial Panel & IRIO",
      badgeRight: "R (splm · fixest) / Stata",
      assumption: "Exogenous W Matrix",
      estimator: "SDM / SAR / IRIO",
      formula: "y_{it} = \\rho W y_{it} + X_{it}\\beta + W X_{it}\\theta + \\alpha_i + \\varepsilon_{it}",
      se: "Clustered / Spatial HAC",
      pkg: "splm · spatialreg",
      vizType: "panel",
      vizCaption: "Direct within-region effect plus indirect spatial spillover across neighbors W",
      steps: [
        { code: "01", label: "Spatial autocorrelation test", value: "Moran's I / LISA" },
        { code: "02", label: "Weight matrix specification", value: "Queen / k-NN / Inv-D" },
        { code: "03", label: "Model selection (SAR/SEM/SDM)", value: "LM & LR tests" },
        { code: "04", label: "Panel FE vs. RE specification", value: "Hausman test" },
        { code: "05", label: "Decompose Direct & Indirect", value: "\\text{ATE} = D + I", isMath: true }
      ]
    }
  ],

  experience: [
    {
      period: "Feb 2026 — Jan 2027",
      role: "Data Research Analyst",
      org: "Bank Indonesia · Regional Department",
      note: "Contribute to Laporan Nusantara & KEKD across five regions; model regional shock impacts (forest fires, fuel prices, global shocks) via micro/macro & IRIO models; build PIHPS stale-price QC thresholds and interactive GRDP/inflation dashboards."
    },
    {
      period: "Feb 2025 — Jan 2027",
      role: "Adjunct Lecturer",
      org: "Perbanas Institute · Data Science Program, FIT",
      note: "Teach Machine Learning and Probability & Statistics; designed hands-on lab sessions using Python, R, and Quarto."
    },
    {
      period: "2026 — Present",
      role: "Instructor",
      org: "ESPOLEA (Expert Group in Statistics & Data Science for Policy & Economics), IPB University",
      note: "Deliver applied training in econometrics, statistics, and machine learning for economic and policy analysis."
    },
    {
      period: "2020 — 2025",
      role: "Researcher & Lecturer (Short-term Contracts)",
      org: "IPB University · BRIN · KPPU · Kemendag · Kementan · Bank Indonesia",
      note: "Policy-oriented research on agricultural economics, regional development, international trade, competition policy, plus graduate econometric consulting."
    },
    {
      period: "Sep 2021 — Aug 2024",
      role: "M.Sc. in Statistics & Data Science (+ Assistant Lecturer)",
      org: "IPB University · Jabar Future Leaders Scholar (JFLS)",
      note: "Thesis: Stock Market Early Warning using Deep Learning (ASEAN-5). Assisted 5 courses (Econometrics I & II, Quantitative Methods, Empirical Finance, Doctoral Panel Data)."
    },
    {
      period: "Sep 2016 — Aug 2020",
      role: "B.Econ. in Islamic Economics",
      org: "IPB University · ICIEF 2020 Oral Presenter & 5× 1st Place National Winner",
      note: "Thesis: Stock Market Integration using ARDL. 1st Place awards in Paper Semesta, Paper UMY, Business Plan Unpad, National Essay Book Fair, and SEO."
    }
  ],

  teachingResources: [
    {
      date: "Apr 2026",
      tag: "Workshop",
      title: "ISEI Workshop: Regresi & SEM dengan RStudio",
      org: "Kantor PP ISEI · Hands-on RStudio & Quarto",
      url: "https://derisiswara.github.io/iseiworkshop/"
    },
    {
      date: "2025–2026",
      tag: "University Course",
      title: "Machine Learning & Probabilitas Statistika",
      org: "Perbanas Institute · Python, R & Quarto Labs",
      url: "https://derisiswara.github.io/course-machine-learning/"
    },
    {
      date: "2026",
      tag: "Interactive Book",
      title: "Bilingual Econometrics Textbook (ID / EN)",
      org: "Open Quarto book with reproducible scripts",
      url: "https://derisiswara.github.io/econometrics/"
    },
    {
      date: "2026",
      tag: "Curriculum",
      title: "21-Part Fundamentals: R, Python & STATA",
      org: "Complete step-by-step data workflow curriculum",
      url: "https://derisiswara.github.io/tutorial/"
    },
    {
      date: "2021–2025",
      tag: "Institutional IHT",
      title: "Econometrics & R Training: BI Institute, Kemenkeu DJA & Kemendag",
      org: "In-House Training (VAR/VECM, ARIMA, ARCH-GARCH, Panel & Outliers)",
      url: "https://derisiswara.github.io/bi-banking-outlier-analysis/"
    },
    {
      date: "2025",
      tag: "Blog & Essays",
      title: "Notes on EconML, Stata 19 H2OML & Positron IDE",
      org: "Technical essays on modern econometrics",
      url: "https://derisiswara.github.io/tulisan/"
    }
  ],

  services: [
    {
      num: "01",
      title: "Econometric & Policy Research",
      desc: "Causal impact evaluation (DiD, Synthetic Control), fiscal stress-testing, IRIO shock analysis, regional spatial econometrics, and SUSENAS microsimulation.",
      tag: "Policy & Causal"
    },
    {
      num: "02",
      title: "Predictive & Interpretable ML",
      desc: "Time-series modelling (NARDL, VAR, Early Warning Systems), banking/price anomaly detection, and interpretable ML + deep learning (RNN, LSTM, GRU, XGBoost).",
      tag: "Data & ML"
    },
    {
      num: "03",
      title: "Workshops, Dashboards & Advisory",
      desc: "Interactive Quarto / Shiny regional dashboards, reproducible reporting pipelines, and hands-on R, Python, or Stata training for institutions and universities.",
      tag: "Training & Tools"
    }
  ]
};
