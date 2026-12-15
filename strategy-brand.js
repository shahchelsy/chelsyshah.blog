
/* ── THE STRATEGY LAB: BUILD YOUR BRAND ── */
(() => {
  "use strict";

  const startButton = document.getElementById("open-brand-game");
  const playArea = document.getElementById("strategy-game-play-area");
  const chooser = document.querySelector("#p-games .strategy-game-grid");

  if (!startButton || !playArea || !chooser) return;

  
const industries = [
  ["fashion", "Fashion & Luxury"],
  ["finance", "Finance & Investment"],
  ["consulting", "Consulting & Corporate Strategy"],
  ["supplychain", "Supply Chain & Logistics"],
  ["technology", "Technology & AI"],
  ["beauty", "Beauty & Consumer Goods"],
  ["healthcare", "Healthcare & Pharmaceuticals"],
  ["media", "Media & Marketing"],
  ["realestate", "Real Estate & Development"],
  ["hospitality", "Food & Hospitality"]
];


const markets = [
  {
    id: "mass",
    title: "Mass Market",
    description: "Large customer base and strong demand potential, but customers are price-sensitive and competition is intense.",
    suitable: ["cost", "best"],
    demand: 1.15
  },
  {
    id: "premium",
    title: "Premium Market",
    description: "Customers value quality, exclusivity, expertise, and differentiated experiences.",
    suitable: ["different", "focusdifferent"],
    demand: 1.04
  },
  {
    id: "niche",
    title: "Underserved Niche",
    description: "Serve a specialized audience with unmet needs and fewer direct competitors.",
    suitable: ["focuscost", "focusdifferent"],
    demand: 0.86
  },
  {
    id: "emerging",
    title: "Emerging Market",
    description: "Enter a rapidly developing market with growth opportunities, but uncertain demand and infrastructure.",
    suitable: ["different", "best"],
    demand: 1.12
  },
  {
    id: "saturated",
    title: "Saturated Market",
    description: "Compete in an established industry where customers have many alternatives and competitors are powerful.",
    suitable: ["cost", "different", "best"],
    demand: 0.95
  },
  {
    id: "innovation",
    title: "Innovation-Driven Market",
    description: "Target customers who actively seek new technology, advanced products, and creative solutions.",
    suitable: ["different", "focusdifferent"],
    demand: 1.08
  },
  {
    id: "enterprise",
    title: "B2B Enterprise Market",
    description: "Sell to businesses through larger contracts and long-term relationships, with demanding procurement processes.",
    suitable: ["focusdifferent", "best"],
    demand: 1.02
  },
  {
    id: "sustainable",
    title: "Sustainability-Focused Market",
    description: "Appeal to customers who prioritize environmental responsibility, transparency, and ethical business practices.",
    suitable: ["different", "focusdifferent"],
    demand: 0.98
  }
];

  const strategies = [
    {
      id: "cost",
      title: "Broad Cost Leadership",
      description: "Win a large customer base by operating efficiently and offering low prices."
    },
    {
      id: "different",
      title: "Broad Differentiation",
      description: "Stand out with distinctive products, quality, and brand identity."
    },
    {
      id: "focuscost",
      title: "Focused Cost Leadership",
      description: "Offer competitive prices to a specific, narrowly defined audience."
    },
    {
      id: "focusdifferent",
      title: "Focused Differentiation",
      description: "Deliver a highly distinctive experience to a specialized customer group."
    },
    {
      id: "best",
      title: "Best-Cost Provider Strategy",
      description: "Balance attractive prices with features and quality customers value."
    }
  ];

  const budgets = [
    {
      id: "product",
      title: "Product-First",
      description: "Invest heavily in quality and differentiation.",
      production: 35000,
      marketing: 15000,
      development: 35000,
      operations: 15000
    },
    {
      id: "growth",
      title: "Growth-First",
      description: "Prioritize customer acquisition and market visibility.",
      production: 30000,
      marketing: 40000,
      development: 15000,
      operations: 15000
    },
    {
      id: "efficient",
      title: "Operational Efficiency",
      description: "Build a scalable supply chain and control operating costs.",
      production: 40000,
      marketing: 15000,
      development: 15000,
      operations: 30000
    },
    {
      id: "balanced",
      title: "Balanced Investment",
      description: "Spread your resources across the major business functions.",
      production: 30000,
      marketing: 25000,
      development: 25000,
      operations: 20000
    }
  ];

  const challenges = [
    {
      id: "discount",
      title: "Cut your prices",
      description: "Compete on affordability, but reduce your profit margin."
    },
    {
      id: "innovate",
      title: "Improve your product",
      description: "Strengthen differentiation, but incur additional development costs."
    },
    {
      id: "community",
      title: "Build customer loyalty",
      description: "Focus on brand relationships rather than a direct price war."
    },
    {
      id: "hold",
      title: "Stay the course",
      description: "Preserve resources and trust the strategy you've already chosen."
    }
  ];

 const state = {
  step: 0,
  name: "",
  industry: null,
  audience: null,
  businessModel: null,
  market: null,
  strategy: null,
  budget: null,
  customBudget: null,
  response: null
};

  const money = amount =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(amount);

  function element(tag, className, content) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content !== undefined) item.textContent = content;
    return item;
  }

  function button(text, callback, secondary = false) {
    const item = element(
      "button",
      "bb-button" + (secondary ? " secondary" : ""),
      text
    );
    item.type = "button";
    item.addEventListener("click", callback);
    return item;
  }

 function reset() {
  state.step = 0;
  state.name = "";
  state.industry = null;
  state.audience = null;
  state.businessModel = null;
  state.market = null;
  state.strategy = null;
  state.budget = null;
  state.customBudget = null;
  state.response = null;
}
  function openGame() {
    reset();
    chooser.style.display = "none";
    playArea.hidden = false;
    render();
  }

  function allGames() {
    playArea.hidden = true;
    playArea.replaceChildren();
    chooser.style.display = "";
  }

  function selectedCard(label, description, selected, callback) {
    const card = element(
      "button",
      "bb-choice" + (selected ? " selected" : "")
    );
    card.type = "button";
    card.setAttribute("aria-pressed", String(selected));

    card.appendChild(element("strong", "bb-choice-title", label));
    card.appendChild(element("span", "bb-choice-desc", description));

    card.addEventListener("click", callback);
    return card;
  }

  function makePanel(title, intro) {
    const panel = element("section", "bb-panel");

    panel.appendChild(
      element(
        "div",
        "bb-kicker",
        `THE STRATEGY LAB / DECISION ${state.step + 1} OF 5`
      )
    );

    const track = element("div", "bb-progress");
    const fill = element("div", "bb-progress-fill");
    fill.style.width = `${(state.step + 1) * 20}%`;
    track.appendChild(fill);
    panel.appendChild(track);

    panel.appendChild(element("h2", "bb-title", title));
    panel.appendChild(element("p", "bb-intro", intro));

    return panel;
  }

  function choiceGrid() {
    return element("div", "bb-choices");
  }

  function controls(panel, canContinue) {
    const row = element("div", "bb-actions");

    row.appendChild(
      button(
        "← Back",
        state.step === 0
          ? allGames
          : () => {
              state.step--;
              render();
            },
        true
      )
    );

    const next = button(
      state.step === 4 ? "See my business results →" : "Next decision →",
      () => {
        if (!canContinue()) return;
        if (state.step === 4) {
          renderResults();
        } else {
          state.step++;
          render();
        }
      }
    );

    next.disabled = !canContinue();
    row.appendChild(next);
    panel.appendChild(row);

    return () => {
      next.disabled = !canContinue();
    };
  }

function renderBrand(panel) {

  /* BRAND NAME */

  const label = element(
    "label",
    "bb-field-label",
    "YOUR BRAND NAME"
  );

  label.setAttribute("for", "bb-brand-name");
  panel.appendChild(label);

  const input = element("input", "bb-input");

  input.id = "bb-brand-name";
  input.type = "text";
  input.maxLength = 40;
  input.placeholder = "e.g. Maison Edit";
  input.value = state.name;

  panel.appendChild(input);

  /* INDUSTRY SELECTION */

  panel.appendChild(
    element(
      "h3",
      "bb-section-heading",
      "01. Choose your industry"
    )
  );

  const industryDescriptions = {
    fashion:
      "Clothing, accessories and luxury products.",

    finance:
      "Financial products and investment services.",

    consulting:
      "Business advisory and strategic solutions.",

    supplychain:
      "Distribution, sourcing and logistics.",

    technology:
      "Digital products, software and AI solutions.",

    beauty:
      "Beauty, wellness and consumer products.",

    healthcare:
      "Healthcare products and medical services.",

    media:
      "Media, advertising and creative services.",

    realestate:
      "Property-related products and services.",

    hospitality:
      "Food, travel and hospitality experiences."
  };

  const industryGrid = choiceGrid();

  for (const [id, title] of industries) {

    industryGrid.appendChild(

      selectedCard(
        title,
        industryDescriptions[id],
        state.industry === id,
        () => {
          state.industry = id;
          render();
        }
      )

    );

  }

  panel.appendChild(industryGrid);

  /* TARGET AUDIENCE */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "02. Who is your customer?"
    )

  );

  const audiences = [

    {
      id: "genz",
      title: "Gen Z Consumers",
      description:
        "Digitally connected, trend-aware and community-driven customers."
    },

    {
      id: "millennials",
      title: "Millennial Consumers",
      description:
        "Customers balancing quality, convenience and lifestyle preferences."
    },

    {
      id: "affluent",
      title: "Affluent Consumers",
      description:
        "Customers willing to pay for exclusivity, quality and expertise."
    },

    {
      id: "everyday",
      title: "Everyday Consumers",
      description:
        "Customers prioritizing affordability, accessibility and reliability."
    },

    {
      id: "smallbusiness",
      title: "Small Businesses",
      description:
        "Businesses seeking affordable growth and efficiency solutions."
    },

    {
      id: "enterprise",
      title: "Large Enterprises",
      description:
        "Organizations requiring reliability, measurable value and long-term support."
    }

  ];

  const audienceGrid = choiceGrid();

  audiences.forEach(audience => {

    audienceGrid.appendChild(

      selectedCard(
        audience.title,
        audience.description,
        state.audience === audience.id,
        () => {
          state.audience = audience.id;
          render();
        }
      )

    );

  });

  panel.appendChild(audienceGrid);

  /* BUSINESS MODEL */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "03. How will you make money?"
    )

  );

  const models = [

    {
      id: "dtc",
      title: "Direct-to-Consumer",
      description:
        "Sell directly through your own digital channels."
    },

    {
      id: "retail",
      title: "Physical Retail",
      description:
        "Sell through physical locations with associated operating costs."
    },

    {
      id: "subscription",
      title: "Subscription",
      description:
        "Generate recurring revenue through memberships or services."
    },

    {
      id: "b2b",
      title: "Business-to-Business",
      description:
        "Sell products or services directly to other businesses."
    },

    {
      id: "marketplace",
      title: "Marketplace",
      description:
        "Connect buyers and sellers and earn transaction fees."
    },

    {
      id: "hybrid",
      title: "Hybrid Business",
      description:
        "Combine multiple revenue channels with greater operational complexity."
    }

  ];

  const modelGrid = choiceGrid();

  models.forEach(model => {

    modelGrid.appendChild(

      selectedCard(
        model.title,
        model.description,
        state.businessModel === model.id,
        () => {
          state.businessModel = model.id;
          render();
        }
      )

    );

  });

  panel.appendChild(modelGrid);

  /* STARTING CAPITAL */

  const capital = element(
    "div",
    "bb-budget-total",
    "YOUR STARTING CAPITAL: " + money(100000)
  );

  panel.appendChild(capital);

  /* CONTINUE BUTTON */

  const refresh = controls(
    panel,
    () =>
      state.name.trim().length > 0 &&
      !!state.industry &&
      !!state.audience &&
      !!state.businessModel
  );

  input.addEventListener("input", () => {

    state.name = input.value;
    refresh();

  });

}

  function renderMarket(panel) {
    panel.appendChild(
      element(
        "p",
        "bb-insight",
        "Market insight: A larger audience can mean more demand, " +
          "but it often brings stronger competitive pressure."
      )
    );

    const grid = choiceGrid();

    for (const market of markets) {
      grid.appendChild(
        selectedCard(
          market.title,
          market.description,
          state.market === market.id,
          () => {
            state.market = market.id;
            render();
          }
        )
      );
    }

    panel.appendChild(grid);
    controls(panel, () => !!state.market);
  }

  function renderStrategy(panel) {
    const grid = choiceGrid();

    for (const strategy of strategies) {
      grid.appendChild(
        selectedCard(
          strategy.title,
          strategy.description,
          state.strategy === strategy.id,
          () => {
            state.strategy = strategy.id;
            render();
          }
        )
      );
    }

    panel.appendChild(grid);
    controls(panel, () => !!state.strategy);
  }

 function renderBudget(panel) {

  const capital = 100000;

  if (!state.customBudget) {

    state.customBudget = {
      production: 25000,
      marketing: 20000,
      operations: 15000,
      technology: 10000,
      development: 10000
    };

  }

  const categories = [

    {
      id: "production",
      title: "Product & Production",
      description:
        "Product quality, materials, inventory and manufacturing.",
      color: "#46563E"
    },

    {
      id: "marketing",
      title: "Marketing & Growth",
      description:
        "Advertising, customer acquisition and brand awareness.",
      color: "#80545D"
    },

    {
      id: "operations",
      title: "Operations",
      description:
        "Logistics, staffing, distribution and business infrastructure.",
      color: "#738C9E"
    },

    {
      id: "technology",
      title: "Technology",
      description:
        "Digital tools, automation, software and technical infrastructure.",
      color: "#B7A487"
    },

    {
      id: "development",
      title: "Research & Development",
      description:
        "Innovation, product testing and future development.",
      color: "#8E9F78"
    }

  ];

  const dashboard = element(
    "div",
    "bb-budget-total"
  );

  const capitalLabel = element(
    "h3",
    "",
    "Starting Capital: " + money(capital)
  );

  const remainingLabel = element("p", "", "");

  dashboard.append(
    capitalLabel,
    remainingLabel
  );

  panel.appendChild(dashboard);

  /* CAPITAL ALLOCATION GRAPH */

  const chart = element("div", "");

  chart.style.display = "flex";
  chart.style.height = "20px";
  chart.style.background = "#DCE4D4";
  chart.style.borderRadius = "6px";
  chart.style.overflow = "hidden";
  chart.style.margin = "20px 0";

  panel.appendChild(chart);

  const rows = element("div", "");

  panel.appendChild(rows);

  function totalSpent() {

    return Object.values(
      state.customBudget
    ).reduce((sum, value) => sum + value, 0);

  }

  let refresh = () => {};

  function updateBudget() {

    const spent = totalSpent();
    const remaining = capital - spent;

    remainingLabel.textContent =
      remaining >= 0
        ? "Cash Reserve: " + money(remaining)
        : "Over Budget: " + money(-remaining);

    remainingLabel.style.color =
      remaining >= 0 ? "#46563E" : "#A83232";

    chart.replaceChildren();

    categories.forEach(category => {

      const segment = element("div", "");

      segment.style.width =
        (state.customBudget[category.id] /
          Math.max(capital, spent) * 100) + "%";

      segment.style.background = category.color;

      chart.appendChild(segment);

    });

    refresh();

  }

  categories.forEach(category => {

    const row = element(
      "div",
      "bb-result-detail"
    );

    row.style.background = "#E5EADD";
    row.style.marginBottom = "16px";

    const title = element(
      "h3",
      "",
      category.title
    );

    const description = element(
      "p",
      "",
      category.description
    );

    const amount = element(
      "strong",
      "",
      money(state.customBudget[category.id])
    );

    const slider = element("input", "");

    slider.type = "range";
    slider.min = "0";
    slider.max = "100000";
    slider.step = "5000";
    slider.value = state.customBudget[category.id];

    slider.setAttribute(
      "aria-label",
      category.title
    );

    slider.style.width = "100%";
    slider.style.accentColor = category.color;
    slider.style.margin = "18px 0";

    slider.addEventListener("input", () => {

      state.customBudget[category.id] =
        Number(slider.value);

      amount.textContent = money(
        state.customBudget[category.id]
      );

      updateBudget();

    });

    row.append(
      title,
      description,
      amount,
      slider
    );

    rows.appendChild(row);

  });

  refresh = controls(
    panel,
    () => totalSpent() <= capital &&
          totalSpent() > 0
  );

  updateBudget();

}
  function renderChallenge(panel) {
    panel.appendChild(
      element(
        "div",
        "bb-alert",
        "MARKET SHOCK: A major competitor has just launched " +
          "a rival product with a 20% lower advertised price."
      )
    );

    panel.appendChild(
      element(
        "p",
        "bb-insight",
        "Your customers are comparing alternatives. " +
          "How will your brand respond?"
      )
    );

    const grid = choiceGrid();

    for (const challenge of challenges) {
      grid.appendChild(
        selectedCard(
          challenge.title,
          challenge.description,
          state.response === challenge.id,
          () => {
            state.response = challenge.id;
            render();
          }
        )
      );
    }

    panel.appendChild(grid);
    controls(panel, () => !!state.response);
  }

  function render() {
    const stages = [
      [
        "Every brand starts somewhere.",
        "Give your brand a name and choose the industry you want to enter.",
        renderBrand
      ],
      [
        "Which market will you compete in?",
        "Your target market determines what customers value and who you'll compete against.",
        renderMarket
      ],
      [
        "Choose your competitive advantage.",
        "How will your brand win customers and stand apart from its competitors?",
        renderStrategy
      ],
      [
        "You have $100,000. Invest wisely.",
        "Every allocation creates trade-offs. Choose how your startup will spend its initial capital.",
        renderBudget
      ],
      [
        "Your competitor just made a move.",
        "A business plan is only useful if it can survive a changing market.",
        renderChallenge
      ]
    ];

    playArea.replaceChildren();

    const [title, intro, show] = stages[state.step];
    const panel = makePanel(title, intro);

    show(panel);
    playArea.appendChild(panel);
  }

 function calculateResults() {

  const market = markets.find(
    m => m.id === state.market
  );

  const budget = state.customBudget;

  const totalInvestment = Object.values(budget)
    .reduce((sum, value) => sum + value, 0);

  const cashReserve = 100000 - totalInvestment;

  const observations = [];

  /* STRATEGIC ALIGNMENT */

  let score = 45;

  const marketFit = market.suitable.includes(
    state.strategy
  );

  if (marketFit) {

    score += 20;

    observations.push(
      "Your competitive strategy aligns with your target market."
    );

  } else {

    score -= 10;

    observations.push(
      "Your competitive positioning may not align with what your target market values."
    );

  }

  /* INVESTMENT ALIGNMENT */

  const idealAllocations = {

    cost: {
      production: 30,
      marketing: 10,
      operations: 30,
      technology: 20,
      development: 10
    },

    different: {
      production: 25,
      marketing: 25,
      operations: 10,
      technology: 10,
      development: 30
    },

    focuscost: {
      production: 30,
      marketing: 15,
      operations: 25,
      technology: 20,
      development: 10
    },

    focusdifferent: {
      production: 25,
      marketing: 20,
      operations: 10,
      technology: 15,
      development: 30
    },

    best: {
      production: 25,
      marketing: 20,
      operations: 20,
      technology: 20,
      development: 15
    }

  };

  const ideal = idealAllocations[state.strategy];

  let allocationGap = 0;

  Object.keys(budget).forEach(category => {

    const actualPercentage =
      budget[category] / totalInvestment * 100;

    allocationGap += Math.abs(
      actualPercentage - ideal[category]
    );

  });

  const budgetAlignment = Math.max(
    0,
    100 - allocationGap / 2
  );

  score += budgetAlignment * 0.20;

  observations.push(
    "Your capital allocation has a strategic alignment score of " +
    Math.round(budgetAlignment) +
    "/100."
  );

  /* COMPETITIVE RESPONSE */

  const responseFit = {

    discount: ["cost", "focuscost"],

    innovate: ["different", "focusdifferent"],

    community: [
      "different",
      "focusdifferent",
      "best"
    ],

    hold: ["cost", "focuscost", "best"]

  };

  if (responseFit[state.response].includes(
    state.strategy
  )) {

    score += 15;

    observations.push(
      "Your response to competition reinforces your strategic positioning."
    );

  } else {

    score -= 5;

    observations.push(
      "Your response to competition may weaken your original positioning."
    );

  }

  score = Math.round(
    Math.max(0, Math.min(100, score))
  );

  /* COMPETITIVE RESPONSE COSTS */

  const responseCosts = {

    discount: 3000,
    innovate: 12000,
    community: 7000,
    hold: 0

  };

  const responseCost =
    responseCosts[state.response];

  /* REVENUE DRIVERS */

  const marketingImpact =
    Math.sqrt(budget.marketing / 100000) * 0.8;

  const productImpact =
    Math.sqrt(budget.production / 100000) * 0.7;

  const innovationImpact =
    Math.sqrt(budget.development / 100000) * 0.5;

  const technologyImpact =
    Math.sqrt(budget.technology / 100000) * 0.3;

  const strategyMultiplier =
    0.6 + score / 100;

  const investmentMultiplier =
    totalInvestment / 100000;

  const priceMultiplier =
    state.response === "discount" ? 0.92 : 1;

  const simulatedRevenue = Math.round(

    110000 *
    investmentMultiplier *
    (
      1 +
      marketingImpact +
      productImpact +
      innovationImpact +
      technologyImpact
    ) *
    strategyMultiplier *
    market.demand *
    priceMultiplier

  );

  /* OPERATING EFFICIENCY */

  let variableCostRate =

    state.strategy === "cost" ||
    state.strategy === "focuscost"

      ? 0.38

      : state.strategy === "best"

        ? 0.44

        : 0.48;

  const efficiencyBenefit = Math.min(

    0.12,

    budget.operations / 100000 * 0.15 +
    budget.technology / 100000 * 0.10

  );

  variableCostRate -= efficiencyBenefit;

  const simulatedVariableCosts = Math.round(

    simulatedRevenue * variableCostRate

  );

  /* PROFIT AND CASH POSITION */

  const simulatedProfit =

    simulatedRevenue -
    simulatedVariableCosts -
    totalInvestment -
    responseCost;

  const endingCash =

    100000 + simulatedProfit;

  const profitMargin =

    simulatedRevenue > 0

      ? simulatedProfit /
        simulatedRevenue * 100

      : 0;

  const roi =

    simulatedProfit / 100000 * 100;

  const fundingShortfall = Math.max(

    0,

    responseCost - cashReserve

  );

  /* PERFORMANCE CLASSIFICATION */

  const resultLabel =

    endingCash < 0

      ? "Financial Distress"

      : simulatedProfit < 0

        ? "High-Risk Business"

        : score >= 85

          ? "Strategic Advantage"

          : score >= 65

            ? "Promising Potential"

            : "Time to Rethink";

  return {

    score,

    resultLabel,

    simulatedRevenue,

    simulatedVariableCosts,

    simulatedProfit,

    profitMargin,

    roi,

    totalInvestment,

    cashReserve,

    endingCash,

    fundingShortfall,

    budgetAlignment,

    responseCost,

    market,

    budget,

    observations

  };

}

  function resultDetail(parent, heading, body) {
    const block = element("div", "bb-result-detail");
    block.appendChild(element("h3", "", heading));
    block.appendChild(element("p", "", body));
    parent.appendChild(block);
  }

  function renderResults() {
    playArea.replaceChildren();

    const result = calculateResults();
    const panel = element("section", "bb-panel bb-result");

    panel.appendChild(
      element("div", "bb-kicker", "YOUR BRAND PERFORMANCE REPORT")
    );

    panel.appendChild(
      element("h2", "bb-result-title", state.name.trim())
    );

    panel.appendChild(
      element("p", "bb-result-subtitle", result.resultLabel)
    );

    const metrics = element("div", "bb-metrics");

   const values = [
  ["Strategy Score", `${result.score}/100`],

  ["Total Revenue", money(result.simulatedRevenue)],

  ["Net Profit / Loss", money(result.simulatedProfit)],

  ["Profit Margin", `${result.profitMargin.toFixed(1)}%`],

  ["Return on Investment", `${result.roi.toFixed(1)}%`],

  ["Initial Capital", money(100000)],

  ["Capital Invested", money(result.totalInvestment)],

  ["Initial Cash Reserve", money(result.cashReserve)],

  ["Ending Cash Balance", money(result.endingCash)],

  ["Variable Costs", money(result.simulatedVariableCosts)],

  ["Competitive Response Cost", money(result.responseCost)],

  ["Budget Alignment", `${Math.round(result.budgetAlignment)}/100`]
];

    for (const [name, value] of values) {
      const metric = element("div", "bb-metric");
      metric.appendChild(element("span", "", name));
      metric.appendChild(element("strong", "", value));
      metrics.appendChild(metric);
    }

    panel.appendChild(metrics);

    const chosenStrategy = strategies.find(
      s => s.id === state.strategy
    );

    resultDetail(
      panel,
      "Your competitive positioning",
      `${chosenStrategy.title} in ${result.market.title}. ` +
        result.observations[0]
    );

    resultDetail(
  panel,
  "Your investment decisions",
  `You invested ${money(result.totalInvestment)} ` +
  `of your initial ${money(100000)} capital, ` +
  `retaining ${money(result.cashReserve)} as a cash reserve. ` +
  result.observations[1]
);

    resultDetail(
      panel,
      "How you responded to competition",
      challenges.find(c => c.id === state.response).title +
        ". " + result.observations[2]
    );

    resultDetail(
      panel,
      "The strategic takeaway",
      result.score >= 85
        ? "Your choices form a coherent competitive strategy. " +
          "The next challenge would be validating customer demand with real data."
        : result.score >= 65
          ? "Your business has some promising strategic foundations. " +
            "Aligning your market, spending, and competitive response could make it stronger."
          : "Your choices reveal important trade-offs. " +
            "Reconsider who you serve, why customers would choose you, " +
            "and whether your investments reinforce that advantage."
    );

    panel.appendChild(
      element(
        "p",
        "bb-disclaimer",
        "Educational simulation only. Revenue and profit use an illustrative " +
          "single-period formula, not real market data or financial projections. " +
          "Only allocated capital is treated as startup spending; " +
          "additional competitive-response costs are included in simulated profit."
      )
    );

    const actions = element("div", "bb-actions");

    actions.appendChild(button("Build another brand ↻", openGame));
    actions.appendChild(button("All games ←", allGames, true));

    panel.appendChild(actions);
    playArea.appendChild(panel);
  }

  startButton.addEventListener("click", openGame);
})();

