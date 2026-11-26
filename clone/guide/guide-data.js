/* Ekodama service guide: content model.
 * Every title and description below is taken from www.ekodama.pro (snapshot of 26 Nov 2026).
 * Only the routing (needs, topics, stages, keywords) is new. */
window.EKG_DATA = {
  needs: [
    { id: "train", label: "Training for my team", hint: "Workshops, courses, capability-building" },
    { id: "analyze", label: "An analysis or a study", hint: "Soil health, carbon, biomass, farm models" },
    { id: "support", label: "Support on a project", hint: "Design, MRV, an expert alongside your team" },
    { id: "review", label: "An independent opinion", hint: "Review a plan, a provider, a result" },
    { id: "build", label: "A tool or a visual", hint: "Dashboards, calculators, diagrams, websites" }
  ],
  topics: [
    { id: "soils", label: "Soils and soil health" },
    { id: "carbon", label: "Soil carbon and MRV" },
    { id: "trees", label: "Trees and agroforestry" },
    { id: "farm", label: "Farm systems and emissions" },
    { id: "stats", label: "Sampling and statistics" },
    { id: "comm", label: "Science communication" },
    { id: "unsure", label: "Not sure yet" }
  ],
  stages: [
    { id: "explore", label: "Exploring options" },
    { id: "plan", label: "Planning a project" },
    { id: "running", label: "A project is under way" },
    { id: "commit", label: "About to commit to a result or a method" }
  ],

  /* Offers = the 8 practice areas + the 3 expert-review modes. */
  offers: [
    { id: "s1", title: "Soil Health Evaluation", kind: "Practice area",
      text: "We help design and interpret soil health evaluations, from comprehensive studies to focused assessments, combining field, laboratory, and research-grade methods.",
      needs: ["analyze", "support"], topics: ["soils"], stages: ["plan", "explore"],
      kw: "soil health indicator indicators biology microbiome ph fertility nutrient soil quality biofunctool sante sol qualite indicateur",
      link: "services.html#domain-soils", deliverables: [2, 1], projects: [4, 5, 10], insights: ["soil-climate-adaptation", "fire-and-soil"] },
    { id: "s2", title: "Soil Carbon & Biomass Assessment", kind: "Practice area",
      text: "We support credible soil carbon baselines and tree or plant biomass estimation, aligned with the GHG Protocol Land Sector and Removals Standard and with the practical reality of supplier programs.",
      needs: ["analyze", "support"], topics: ["carbon", "trees"], stages: ["plan", "running"],
      kw: "soil carbon baseline stock biomass sequestration removals ghg protocol lsrs bulk density carbon credit insetting scope 3 flag carbone stockage",
      link: "services.html#domain-carbon", deliverables: [3, 4, 11], projects: [1, 6, 3], insights: ["soil-carbon-sample-size", "soil-carbon-removal-rates", "calculating-tree-carbon"] },
    { id: "s4", title: "Farm & System Analysis", kind: "Practice area",
      text: "We build farm-system models, short-term or long-term, that crystallize how different management choices translate into emissions, removals, yields, and system trade-offs.",
      needs: ["analyze"], topics: ["farm", "carbon"], stages: ["explore", "plan"],
      kw: "model modeling modelling farm system scenario footprint emissions cool farm tool lca trade-off yield simulation target modele scenario empreinte",
      link: "services.html#domain-modeling", deliverables: [5, 6], projects: [7, 8, 9], insights: ["modelling-soil-carbon-change", "model-calibration-validation"] },
    { id: "s3", title: "Experimental & Sampling Design", kind: "Practice area",
      text: "Statistically robust field experiments and sampling plans, plus review of plans put forward by your team or another service provider.",
      needs: ["support", "analyze", "review"], topics: ["stats", "soils", "carbon"], stages: ["plan"],
      kw: "sampling design sample size plan protocol experiment trial statistics statistical power detect change plots campaign echantillonnage plan essai statistique",
      link: "services.html#deliverable-1", deliverables: [1, 5], projects: [6, 2], insights: ["soil-carbon-sample-size", "soil-carbon-detection-limits", "signal-vs-noise-soil-carbon"] },
    { id: "s5", title: "Bespoke Tools & Technical Communication", kind: "Practice area",
      text: "We turn complex analysis into things people can use day-to-day: interactive dashboards, decision-support apps, hand-drawn system diagrams, maps, and technical syntheses.",
      needs: ["build"], topics: ["farm", "stats", "comm"], stages: ["running", "plan"],
      kw: "tool dashboard app calculator decision support diagram map visual web outil tableau de bord calculateur carte schema",
      link: "services.html#deliverable-6", deliverables: [6, 7, 12], projects: [], insights: [] },
    { id: "s6", title: "Scientific & Technical Training", kind: "Practice area",
      text: "Tailored training and capability-building. We don't issue professional certifications; we share the working knowledge your teams need to do the job well.",
      needs: ["train"], topics: ["soils", "carbon", "trees", "stats"], stages: ["explore", "plan", "running"],
      kw: "training train course workshop teach team capability learning curriculum webinar field team formation former cours atelier",
      link: "services.html#deliverable-9", deliverables: [9], projects: [], insights: [] },
    { id: "s7", title: "Scientific Literature Review & Decision Briefs", kind: "Practice area",
      text: "When a decision is being made and the literature is vast or contradictory, we compress the relevant science into a clear, sourced, opinionated brief.",
      needs: ["analyze", "review"], topics: ["soils", "carbon", "trees", "farm", "unsure"], stages: ["explore", "commit"],
      kw: "literature review brief memo evidence synthesis state of the art decision claim target biochar bibliographie synthese revue",
      link: "services.html#deliverable-8", deliverables: [8], projects: [], insights: ["biochar-carbon-removals-accounting", "soil-inorganic-carbon-accounting"] },
    { id: "s8", title: "Science Communication & Design", kind: "Practice area",
      text: "Alongside the consulting, we design things that take soil science beyond the technical report, to students, members of scientific societies, and the wider public.",
      needs: ["build", "train"], topics: ["comm"], stages: ["explore", "plan"],
      kw: "communication website platform illustration visual identity game map poster slides video event teaching outreach site web jeu affiche",
      link: "services.html#deliverable-7", deliverables: [7, 12], projects: [], insights: [] },
    { id: "m1", title: "Independent review of the work", kind: "Expert review",
      text: "We examine a service provider's methodology, sampling design, model, or results, and give you a clear read on whether they meet the standard your decision needs.",
      needs: ["review"], topics: ["carbon", "soils", "trees", "stats", "farm"], stages: ["commit", "running", "plan"],
      kw: "review audit check provider vendor methodology results protocol verify quality assurance independent relecture verification prestataire",
      link: "services.html", deliverables: [10, 1], projects: [2, 6], insights: ["model-evaluation-metrics"] },
    { id: "m2", title: "A call, or a second opinion", kind: "Expert review",
      text: "Sometimes you need one question answered well, not a whole engagement. A short call, a second opinion, or written advice on a specific choice you are about to commit to.",
      needs: ["review"], topics: ["unsure", "carbon", "soils", "trees", "farm", "stats"], stages: ["commit", "explore"],
      kw: "question call second opinion advice quick short one question avis appel conseil",
      link: "services.html", deliverables: [], projects: [], insights: [] },
    { id: "m3", title: "A subject-matter expert on hand", kind: "Expert review",
      text: "For a program already under way, we step in on the specific things where deep expertise earns its keep: a protocol to pressure-test, a result that needs interpreting, an assumption worth checking.",
      needs: ["support", "review"], topics: ["carbon", "soils", "trees", "farm", "stats"], stages: ["running"],
      kw: "advisor advisory expert program ongoing support council interpret retainer accompagnement expert conseil scientifique",
      link: "services.html", deliverables: [], projects: [5, 1], insights: [] }
  ],

  deliverables: {
    1: "Sampling design + protocol review", 2: "Soil characterization report", 3: "Soil carbon baseline",
    4: "Biomass & allometry assessment", 5: "Statistical model or scenario analysis", 6: "Decision-support dashboard or app",
    7: "Hand-drawn diagram or spatial map", 8: "Literature review or decision brief", 9: "Training workshop or curriculum",
    10: "Independent peer review", 11: "Custom MRV or methodology document", 12: "Bespoke scientific tool or web build"
  },

  projects: {
    1: { t: "Choosing a soil carbon monitoring provider for a multi-country program", tag: "MRV advisory" },
    2: { t: "A second look at the precision of a tree carbon estimate", tag: "Independent review" },
    3: { t: "A site-specific cocoa biomass equation from destructive sampling", tag: "Allometry" },
    4: { t: "Soil health across a regenerative cocoa chronosequence", tag: "Soil health" },
    5: { t: "Soil specialist on the advisory council of large cocoa farms", tag: "Soil health" },
    6: { t: "Second opinions on soil and biomass carbon monitoring plans", tag: "Independent review" },
    7: { t: "Composting crop residues across a smallholder cocoa landscape", tag: "Modeling & scenarios" },
    8: { t: "A soil carbon sequestration target for a regenerative cereal program", tag: "Modeling & scenarios" },
    9: { t: "The carbon footprint of a large cocoa farm, and a test of the tool behind it", tag: "Modeling & scenarios" },
    10: { t: "Soil health indicators and a monitoring framework for a cocoa program", tag: "Soil health" }
  },

  insights: {
    "model-evaluation-metrics": "What Does a High R² Actually Tell You? Model Evaluation Metrics from Soil Carbon to Tree Biomass",
    "model-calibration-validation": "How Do You Calibrate and Validate a Model? A Field Guide from Soil Carbon to Tree Biomass",
    "soil-carbon-detection-limits": "The Detection Limits of Soil Carbon: What a Measurement Program Can Actually See",
    "soil-carbon-saturation": "Does Soil Carbon Saturate? What the Limit Is, Where It Lies, and What Happens If You Keep Adding",
    "soil-carbon-removal-rates": "How Much Soil Carbon Can a Hectare Gain Per Year? A Benchmark for Removal Rates",
    "tree-carbon-per-year": "How Much Carbon Does a Tree Capture Per Year? A Cross-System Benchmark",
    "fire-and-soil": "After the Fire: How Burning Reshapes Soil, and What Comes Back",
    "representativeness-applicability-domain": "Representative of What? When a New Sample Falls Outside Your Model’s Domain",
    "trees-climate-adaptation": "Adapting Trees and Forests to a Changing Climate: What Is at Risk, and Where Resilience Can Be Designed",
    "climate-tipping-points-france": "France on the Edge of a Climate Precipice: Droughts, Heatwaves, and the Collapse Thresholds of Ecosystems",
    "soil-climate-adaptation": "Adapting Soil Management to a Changing Climate: What Needs to Change, and Where",
    "biochar-agronomy-yield-soil-health": "When Biochar Works: The Soil × Climate × Crop Map of Yield Response",
    "biochar-carbon-removals-accounting": "Biochar: Carbon Removal, Soil Response, and the Accounting Question",
    "signal-vs-noise-soil-carbon": "Signal versus Noise: When a Soil Carbon Change Is Real",
    "soil-inorganic-carbon-accounting": "Is Soil Inorganic Carbon Critical to Include in Your Soil Carbon Accounting?",
    "remnant-trees-cocoa-carbon": "A Few Trees Hold Most of the Carbon: Why Remnants and Giants Matter in Cocoa Agroforestry",
    "soil-carbon-sample-size": "How Large Should Your Soil Carbon Sampling Campaign Be?",
    "calculating-tree-carbon": "How to Calculate the Amount of Carbon in a Tree? Methods, Uncertainty, and Accounting",
    "modelling-soil-carbon-change": "How Do You Model Soil Carbon Change Over Time?"
  },

  /* Example searches shown under the search bar and the question box. */
  examples: [
    "soil carbon baseline", "train our field team", "review a sampling plan",
    "cocoa agroforestry biomass", "farm carbon footprint", "a quick second opinion"
  ]
};
