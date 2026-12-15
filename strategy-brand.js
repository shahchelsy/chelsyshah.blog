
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

/* INDUSTRY-SPECIFIC SIMULATION ASSUMPTIONS */

const industryProfiles = {

  fashion: {
    basePrice: 120,
    unitCost: 48,
    acquisitionCost: 35,
    growthRate: 0.09,
    volatility: 0.18,
    operatingCost: 6500,
    repeatRate: 0.28
  },

  finance: {
    basePrice: 350,
    unitCost: 90,
    acquisitionCost: 100,
    growthRate: 0.07,
    volatility: 0.15,
    operatingCost: 8500,
    repeatRate: 0.65
  },

  consulting: {
    basePrice: 2500,
    unitCost: 850,
    acquisitionCost: 350,
    growthRate: 0.06,
    volatility: 0.10,
    operatingCost: 6000,
    repeatRate: 0.55
  },

  supplychain: {
    basePrice: 800,
    unitCost: 480,
    acquisitionCost: 180,
    growthRate: 0.06,
    volatility: 0.14,
    operatingCost: 10000,
    repeatRate: 0.70
  },

  technology: {
    basePrice: 150,
    unitCost: 30,
    acquisitionCost: 65,
    growthRate: 0.16,
    volatility: 0.25,
    operatingCost: 12000,
    repeatRate: 0.60
  },

  beauty: {
    basePrice: 65,
    unitCost: 22,
    acquisitionCost: 25,
    growthRate: 0.11,
    volatility: 0.16,
    operatingCost: 5000,
    repeatRate: 0.55
  },

  healthcare: {
    basePrice: 450,
    unitCost: 180,
    acquisitionCost: 120,
    growthRate: 0.08,
    volatility: 0.12,
    operatingCost: 15000,
    repeatRate: 0.65
  },

  media: {
    basePrice: 200,
    unitCost: 55,
    acquisitionCost: 45,
    growthRate: 0.13,
    volatility: 0.24,
    operatingCost: 5500,
    repeatRate: 0.40
  },

  realestate: {
    basePrice: 5000,
    unitCost: 2200,
    acquisitionCost: 700,
    growthRate: 0.05,
    volatility: 0.20,
    operatingCost: 14000,
    repeatRate: 0.15
  },

  hospitality: {
    basePrice: 85,
    unitCost: 38,
    acquisitionCost: 28,
    growthRate: 0.08,
    volatility: 0.19,
    operatingCost: 9000,
    repeatRate: 0.35
  }

};

/* END INDUSTRY PROFILES */
/* TARGET AUDIENCE BEHAVIOR */

const audienceProfiles = {

  genz: {
    title: "Gen Z Consumers",
    priceSensitivity: 1.25,
    purchasingPower: 0.85,
    marketingResponse: 1.35,
    loyalty: 0.85,
    innovationPreference: 1.30,
    qualityPreference: 1.05,
    demandMultiplier: 1.20
  },

  millennials: {
    title: "Millennial Consumers",
    priceSensitivity: 1.05,
    purchasingPower: 1.15,
    marketingResponse: 1.15,
    loyalty: 1.10,
    innovationPreference: 1.15,
    qualityPreference: 1.20,
    demandMultiplier: 1.10
  },

  affluent: {
    title: "Affluent Consumers",
    priceSensitivity: 0.55,
    purchasingPower: 1.65,
    marketingResponse: 0.90,
    loyalty: 1.25,
    innovationPreference: 1.15,
    qualityPreference: 1.50,
    demandMultiplier: 0.80
  },

  everyday: {
    title: "Everyday Consumers",
    priceSensitivity: 1.50,
    purchasingPower: 0.90,
    marketingResponse: 1.10,
    loyalty: 1.05,
    innovationPreference: 0.85,
    qualityPreference: 1.00,
    demandMultiplier: 1.35
  },

  smallbusiness: {
    title: "Small Businesses",
    priceSensitivity: 1.25,
    purchasingPower: 1.10,
    marketingResponse: 0.85,
    loyalty: 1.20,
    innovationPreference: 1.20,
    qualityPreference: 1.15,
    demandMultiplier: 0.90
  },

  enterprise: {
    title: "Large Enterprises",
    priceSensitivity: 0.80,
    purchasingPower: 1.80,
    marketingResponse: 0.65,
    loyalty: 1.45,
    innovationPreference: 1.25,
    qualityPreference: 1.40,
    demandMultiplier: 0.65
  }

};

/* END TARGET AUDIENCE PROFILES */
  /* BUSINESS MODEL ECONOMICS */

const businessModelProfiles = {

  dtc: {
    title: "Direct-to-Consumer",
    priceMultiplier: 1.00,
    acquisitionMultiplier: 1.10,
    operatingMultiplier: 0.80,
    unitCostMultiplier: 1.00,
    retentionMultiplier: 1.00,
    growthMultiplier: 1.20,
    revenueFrequency: 1,
    scalability: 0.85
  },

  retail: {
    title: "Physical Retail",
    priceMultiplier: 1.10,
    acquisitionMultiplier: 0.85,
    operatingMultiplier: 1.65,
    unitCostMultiplier: 1.15,
    retentionMultiplier: 1.15,
    growthMultiplier: 0.80,
    revenueFrequency: 1,
    scalability: 0.55
  },

  subscription: {
    title: "Subscription",
    priceMultiplier: 0.45,
    acquisitionMultiplier: 1.25,
    operatingMultiplier: 0.90,
    unitCostMultiplier: 0.45,
    retentionMultiplier: 1.45,
    growthMultiplier: 1.25,
    revenueFrequency: 3,
    scalability: 0.90
  },

  b2b: {
    title: "Business-to-Business",
    priceMultiplier: 3.00,
    acquisitionMultiplier: 2.20,
    operatingMultiplier: 1.15,
    unitCostMultiplier: 2.50,
    retentionMultiplier: 1.50,
    growthMultiplier: 0.85,
    revenueFrequency: 1,
    scalability: 0.75
  },

  marketplace: {
    title: "Marketplace",
    priceMultiplier: 0.18,
    acquisitionMultiplier: 1.30,
    operatingMultiplier: 1.20,
    unitCostMultiplier: 0.08,
    retentionMultiplier: 1.20,
    growthMultiplier: 1.50,
    revenueFrequency: 1,
    scalability: 0.95
  },

  hybrid: {
    title: "Hybrid Business",
    priceMultiplier: 1.15,
    acquisitionMultiplier: 1.05,
    operatingMultiplier: 1.40,
    unitCostMultiplier: 1.10,
    retentionMultiplier: 1.25,
    growthMultiplier: 1.15,
    revenueFrequency: 1,
    scalability: 0.80
  }

};

/* END BUSINESS MODEL PROFILES */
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
  sellingPrice: null,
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
  state.sellingPrice = null;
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
        `THE STRATEGY LAB / DECISION ${state.step + 1} OF 6`
      )
    );

    const track = element("div", "bb-progress");
    const fill = element("div", "bb-progress-fill");
   fill.style.width = `${((state.step + 1) / 6) * 100}%`;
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
     state.step === 5? "See my business results →" : "Next decision →",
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

/* INTERACTIVE PRICING DECISION */

function renderPricing(panel) {

  const industry = industryProfiles[state.industry];

  const audience = audienceProfiles[state.audience];

  const model = businessModelProfiles[state.businessModel];

  const referencePrice = Math.max(
    1,
    Math.round(
      industry.basePrice * model.priceMultiplier
    )
  );

  const unitCost = Math.round(
    industry.unitCost * model.unitCostMultiplier
  );

  const minimumPrice = Math.max(
    1,
    Math.round(referencePrice * 0.30)
  );

  const maximumPrice = Math.round(
    referencePrice * 4
  );

  if (!state.sellingPrice) {

    state.sellingPrice = referencePrice;

  }

  state.sellingPrice = Math.max(
    minimumPrice,
    Math.min(maximumPrice, state.sellingPrice)
  );

  const pricingBox = element(
    "div",
    "bb-result-detail"
  );

  pricingBox.style.background = "#DCE4D4";
  pricingBox.style.padding = "24px";

  pricingBox.append(

    element(
      "h3",
      "",
      "Set your selling price"
    ),

    element(
      "p",
      "",
      "Balance customer affordability, brand positioning and profitability."
    )

  );

  const priceDisplay = element("h2", "", "");

  priceDisplay.style.fontSize = "42px";
  priceDisplay.style.color = "#344537";

  const slider = element("input", "");

  slider.type = "range";
  slider.min = minimumPrice;
  slider.max = maximumPrice;
  slider.step = "1";
  slider.value = state.sellingPrice;

  slider.setAttribute(
    "aria-label",
    "Selling price"
  );

  slider.style.width = "100%";
  slider.style.accentColor = "#46563E";
  slider.style.margin = "24px 0";

  const rangeLabel = element(
    "p",
    "",
    money(minimumPrice) +
    " — " +
    money(maximumPrice)
  );

  pricingBox.append(
    priceDisplay,
    slider,
    rangeLabel
  );

  panel.appendChild(pricingBox);

  /* LIVE PRICING DASHBOARD */

  const metrics = element(
    "div",
    "bb-metrics"
  );

  function metric(label) {

    const box = element(
      "div",
      "bb-metric"
    );

    const value = element("strong", "", "");

    box.append(
      element("span", "", label),
      value
    );

    metrics.appendChild(box);

    return value;

  }

  const benchmarkValue = metric(
    "Reference Selling Price"
  );

  const costValue = metric(
    "Estimated Unit Cost"
  );

  const profitValue = metric(
    "Gross Profit per Sale"
  );

  const marginValue = metric(
    "Gross Profit Margin"
  );

  const demandValue = metric(
    "Relative Demand Index"
  );

  const positioningValue = metric(
    "Price Positioning"
  );

  panel.appendChild(metrics);

  /* PRICING FEEDBACK */

  const feedback = element(
    "div",
    "bb-result-detail"
  );

  feedback.style.background = "#DDD2BF";

  const feedbackTitle = element(
    "h3",
    "",
    "Your Pricing Strategy"
  );

  const feedbackText = element(
    "p",
    "",
    ""
  );

  feedback.append(
    feedbackTitle,
    feedbackText
  );

  panel.appendChild(feedback);

  function updatePricing() {

    const price = state.sellingPrice;

    const grossProfit = price - unitCost;

    const grossMargin =
      grossProfit / price * 100;

    const priceRatio =
      price / referencePrice;

    const demandMultiplier = Math.max(
      0.05,
      Math.min(
        2,
        Math.pow(
          priceRatio / audience.purchasingPower,
          -audience.priceSensitivity
        )
      )
    );

    let positioning;

    if (priceRatio < 0.80) {

      positioning = "Value";

    } else if (priceRatio <= 1.20) {

      positioning = "Mid-Market";

    } else if (priceRatio <= 1.80) {

      positioning = "Premium";

    } else {

      positioning = "Luxury / High-End";

    }

    priceDisplay.textContent = money(price);

    benchmarkValue.textContent =
      money(referencePrice);

    costValue.textContent =
      money(unitCost);

    profitValue.textContent =
      money(grossProfit);

    marginValue.textContent =
      grossMargin.toFixed(1) + "%";

    demandValue.textContent =
      Math.round(demandMultiplier * 100) + "/100 baseline";

    positioningValue.textContent =
      positioning;

    profitValue.style.color =
      grossProfit >= 0
        ? "#344537"
        : "#A83232";

    marginValue.style.color =
      grossMargin >= 0
        ? "#344537"
        : "#A83232";

    if (grossProfit < 0) {

      feedbackText.textContent =
        "You are selling below your estimated unit cost. Every additional sale creates a gross loss.";

    } else if (grossMargin < 25) {

      feedbackText.textContent =
        "Your pricing may attract customers, but your gross margin leaves limited room for marketing, salaries and operating expenses.";

    } else if (demandMultiplier < 0.40) {

      feedbackText.textContent =
        "Your pricing supports strong margins, but your target audience may be unwilling to purchase at this price without meaningful differentiation.";

    } else {

      feedbackText.textContent =
        "Your pricing creates a potentially workable balance between customer demand and gross profitability. Your final performance will also depend on operating expenses and strategic execution.";

    }

  }

  slider.addEventListener("input", () => {

    state.sellingPrice = Number(
      slider.value
    );

    updatePricing();

  });

  panel.appendChild(

    element(
      "p",
      "bb-disclaimer",
      "Pricing benchmarks, unit costs and demand estimates are fictional simulation assumptions."
    )

  );

  controls(
    panel,
    () => state.sellingPrice > 0
  );

  updatePricing();

}

/* END INTERACTIVE PRICING DECISION */
  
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
      "Define your brand, industry, target audience and business model.",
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
      "What is your product worth?",
      "Set your selling price and balance profitability against customer demand.",
      renderPricing
    ],

    [
      "You have $100,000. Invest wisely.",
      "Allocate your capital across business functions while maintaining a sufficient cash reserve.",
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

  const industry = industryProfiles[state.industry];
  const audience = audienceProfiles[state.audience];
  const model = businessModelProfiles[state.businessModel];

  const market = markets.find(
    m => m.id === state.market
  );

  const budget = state.customBudget;

  const totalInvestment = Object.values(budget)
    .reduce((sum, value) => sum + value, 0);

  const cashReserve = 100000 - totalInvestment;

  const observations = [];

  /* 01. STRATEGIC ALIGNMENT */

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
      "Your competitive strategy may not align with your target market."
    );

  }

  /* 02. CAPITAL ALLOCATION */

  const idealAllocations = {

    cost: [30, 10, 30, 20, 10],

    different: [25, 25, 10, 10, 30],

    focuscost: [30, 15, 25, 20, 10],

    focusdifferent: [25, 20, 10, 15, 30],

    best: [25, 20, 20, 20, 15]

  };

  const categories = [
    "production",
    "marketing",
    "operations",
    "technology",
    "development"
  ];

  const ideal = idealAllocations[state.strategy];

  const allocationGap = categories.reduce(

    (sum, category, index) =>

      sum + Math.abs(
        budget[category] /
        totalInvestment * 100 -
        ideal[index]
      ),

    0

  );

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

  /* 03. COMPETITIVE RESPONSE */

  const responseFit = {

    discount: ["cost", "focuscost"],

    innovate: ["different", "focusdifferent"],

    community: ["different", "focusdifferent", "best"],

    hold: ["cost", "focuscost", "best"]

  };

  const responseCosts = {

    discount: 3000,

    innovate: 12000,

    community: 7000,

    hold: 0

  };

  const responseCost =
    responseCosts[state.response];

  if (responseFit[state.response].includes(
    state.strategy
  )) {

    score += 15;

    observations.push(
      "Your response to competition reinforces your positioning."
    );

  } else {

    score -= 5;

    observations.push(
      "Your competitive response may weaken your positioning."
    );

  }

  /* 04. PRICING ECONOMICS */

  const referencePrice = Math.max(

    1,

    Math.round(
      industry.basePrice *
      model.priceMultiplier
    )

  );

  const sellingPrice = state.sellingPrice;

  const effectivePrice =

    state.response === "discount"

      ? sellingPrice * 0.85

      : sellingPrice;

  const priceRatio =
    effectivePrice / referencePrice;

  const priceDemand = Math.max(

    0.05,

    Math.min(

      2,

      Math.pow(
        priceRatio /
        audience.purchasingPower,

        -audience.priceSensitivity
      )

    )

  );

  /* 05. PRODUCT QUALITY */

  const qualityIndex =

    1 +

    Math.sqrt(
      budget.production / 100000
    ) * audience.qualityPreference +

    Math.sqrt(
      budget.development / 100000
    ) * audience.innovationPreference * 0.5;

  const innovationBoost =

    state.response === "innovate"

      ? 1.15

      : 1;

  /* 06. CUSTOMER ACQUISITION */

  const technologyEfficiency =

    1 + budget.technology / 100000 * 0.6;

  const acquisitionCost = Math.max(

    1,

    industry.acquisitionCost *

    model.acquisitionMultiplier /

    technologyEfficiency

  );

  const marketingReach =

    budget.marketing /

    acquisitionCost *

    audience.marketingResponse;

  const organicDemand =

    totalInvestment / 100000 *

    60000 / referencePrice *

    qualityIndex * 0.35;

  const strategicMultiplier =

    0.6 + score / 100;

  const potentialCustomers = Math.max(

    0,

    Math.floor(

      (marketingReach + organicDemand) *

      priceDemand *

      market.demand *

      audience.demandMultiplier *

      strategicMultiplier *

      innovationBoost

    )

  );

  /* 07. UNIT ECONOMICS */

  const efficiencyBenefit = Math.min(

    0.25,

    budget.operations / 100000 * 0.40 +

    budget.technology / 100000 * 0.30

  );

  const unitCost =

    industry.unitCost *

    model.unitCostMultiplier *

    (1 - efficiencyBenefit);

  /* 08. RETENTION AND REPEAT SALES */

  const retentionRate = Math.min(

    0.95,

    industry.repeatRate *

    audience.loyalty *

    model.retentionMultiplier *

    (state.response === "community"
      ? 1.15
      : 1)

  );

  const repeatCustomers = Math.floor(

    potentialCustomers * retentionRate

  );

  const expectedSales = Math.floor(

    potentialCustomers *

    model.revenueFrequency +

    (model.revenueFrequency === 1
      ? repeatCustomers
      : 0)

  );

  /* 09. OPERATING CAPACITY */

  const capacityInvestment =

    budget.production +

    budget.operations * 0.60 +

    budget.technology * 0.30;

  const salesCapacity = Math.max(

    0,

    Math.floor(

      capacityInvestment /

      Math.max(1, unitCost) *

      (1 + model.scalability)

    )

  );

  const unitsSold = Math.min(

    expectedSales,

    salesCapacity

  );

  /* 10. REVENUE AND EXPENSES */

  const simulatedRevenue = Math.round(

    unitsSold * effectivePrice

  );

  const simulatedVariableCosts = Math.round(

    unitsSold * unitCost

  );

  const fixedOperatingCosts = Math.round(

    industry.operatingCost *

    model.operatingMultiplier *

    (1 - efficiencyBenefit)

  );

  const grossProfit =

    simulatedRevenue -
    simulatedVariableCosts;

  const grossMargin =

    simulatedRevenue > 0

      ? grossProfit /
        simulatedRevenue * 100

      : 0;

  const simulatedProfit =

    grossProfit -

    totalInvestment -

    fixedOperatingCosts -

    responseCost;

  /* 11. FINANCIAL PERFORMANCE */

  const endingCash =

    100000 + simulatedProfit;

  const profitMargin =

    simulatedRevenue > 0

      ? simulatedProfit /
        simulatedRevenue * 100

      : 0;

  const roi = simulatedProfit / 100000 * 100;

  const fundingShortfall = Math.max(

    0,

    responseCost - cashReserve

  );

  const breakEvenUnits =

    effectivePrice > unitCost

      ? Math.ceil(

          (
            totalInvestment +
            fixedOperatingCosts +
            responseCost
          ) /

          (effectivePrice - unitCost)

        )

      : null;

  /* 12. PRICING FEEDBACK */

  if (effectivePrice <= unitCost) {

    score -= 15;

  }

  if (priceDemand < 0.30) {

    score -= 8;

  }

  if (cashReserve >= 15000) {

    score += 5;

  }

  score = Math.round(

    Math.max(
      0,
      Math.min(100, score)
    )

  );

  /* 13. BUSINESS CLASSIFICATION */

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
    grossProfit,
    grossMargin,
    roi,

    totalInvestment,
    cashReserve,
    endingCash,
    fundingShortfall,

    budgetAlignment,
    responseCost,

    sellingPrice,
    effectivePrice,
    referencePrice,
    unitCost,
    acquisitionCost,

    potentialCustomers,
    repeatCustomers,
    retentionRate,
    expectedSales,
    salesCapacity,
    unitsSold,
    breakEvenUnits,

    fixedOperatingCosts,
    priceDemand,
    qualityIndex,

    industry,
    audience,
    model,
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

  ["Ending Cash Balance", money(result.endingCash)],

  ["Gross Profit", money(result.grossProfit)],

  ["Gross Profit Margin", `${result.grossMargin.toFixed(1)}%`],

  ["Net Profit Margin", `${result.profitMargin.toFixed(1)}%`],

  ["Return on Investment", `${result.roi.toFixed(1)}%`],

  ["Initial Capital", money(100000)],

  ["Capital Invested", money(result.totalInvestment)],

  ["Initial Cash Reserve", money(result.cashReserve)],

  ["Selling Price", money(result.sellingPrice)],

  ["Effective Selling Price", money(result.effectivePrice)],

  ["Unit Cost", money(result.unitCost)],

  ["Gross Profit per Sale",
    money(result.effectivePrice - result.unitCost)],

  ["Customer Acquisition Cost",
    money(result.acquisitionCost)],

  ["Potential Customers",
    result.potentialCustomers.toLocaleString()],

  ["Estimated Repeat Customers",
    result.repeatCustomers.toLocaleString()],

  ["Estimated Retention Rate",
    `${(result.retentionRate * 100).toFixed(1)}%`],

  ["Units Sold",
    result.unitsSold.toLocaleString()],

  ["Maximum Sales Capacity",
    result.salesCapacity.toLocaleString()],

  ["Break-Even Units",
    result.breakEvenUnits === null
      ? "Not achievable at current price"
      : result.breakEvenUnits.toLocaleString()],

  ["Variable Costs",
    money(result.simulatedVariableCosts)],

  ["Fixed Operating Costs",
    money(result.fixedOperatingCosts)],

  ["Competitive Response Cost",
    money(result.responseCost)],

  ["Response Funding Shortfall",
    money(result.fundingShortfall)],

  ["Budget Alignment",
    `${Math.round(result.budgetAlignment)}/100`]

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
/* PERSONALIZED BUSINESS ANALYSIS */

resultDetail(
  panel,
  "Your Business Identity",
  `You launched a business in the ${
    industries.find(i => i[0] === state.industry)[1]
  } industry, targeting ${result.audience.title.toLowerCase()} ` +
  `through a ${result.model.title.toLowerCase()} business model. ` +
  `Your financial performance reflects the simulated economics ` +
  `of these choices and their interaction with your competitive strategy.`
);

/* PRICING ANALYSIS */

const pricingAnalysis =

  result.effectivePrice <= result.unitCost

    ? "Your effective selling price does not cover your unit cost. Increasing sales alone will not solve this problem. Consider raising prices or reducing production costs."

    : result.grossMargin < 25

      ? "Your gross profit margin is relatively thin. Although your pricing may attract customers, your business has limited room to absorb operating expenses and unexpected costs."

      : result.priceDemand < 0.40

        ? "Your pricing generates attractive margins per sale, but significantly restricts simulated customer demand. Consider strengthening differentiation or adjusting your price."

        : "Your pricing supports positive unit economics and maintains a potentially workable level of customer demand. Continue monitoring the relationship between pricing, volume and profitability.";

resultDetail(
  panel,
  "Pricing & Profitability Analysis",
  pricingAnalysis
);

/* CUSTOMER PERFORMANCE */

const customerAnalysis =

  result.potentialCustomers === 0

    ? "Your current investment and pricing decisions generated no potential customers in this simulation. Reconsider your marketing allocation and customer proposition."

    : result.retentionRate >= 0.60

      ? "Your business benefits from relatively strong modeled customer retention. This could support repeat purchases and reduce dependence on acquiring new customers."

      : result.retentionRate >= 0.30

        ? "Your customer retention provides a reasonable foundation, but strengthening customer experience and loyalty could improve long-term performance."

        : "Your business is heavily dependent on attracting new customers. Investing in customer relationships and product experience could help improve retention.";

resultDetail(
  panel,
  "Customer Acquisition & Loyalty",
  `Your strategy generated an estimated ${
    result.potentialCustomers.toLocaleString()
  } potential customers, with a modeled retention rate of ${
    (result.retentionRate * 100).toFixed(1)
  }%. ` + customerAnalysis
);

/* OPERATIONAL PERFORMANCE */

const capacityAnalysis =

  result.salesCapacity === 0

    ? "Your business lacks sufficient operating capacity to fulfill sales. Redirect some capital toward production, operations or technology."

    : result.expectedSales > result.salesCapacity

      ? "Estimated demand exceeds your production capacity. Your business may be losing potential revenue because it cannot fulfill enough orders."

      : result.unitsSold < result.salesCapacity * 0.50

        ? "Your business is utilizing less than half of its modeled sales capacity. You may benefit from improving customer demand before expanding infrastructure."

        : "Your operating capacity is reasonably aligned with simulated customer demand.";

resultDetail(
  panel,
  "Operations & Scalability",
  `Your business fulfilled ${
    result.unitsSold.toLocaleString()
  } sales against a maximum modeled capacity of ${
    result.salesCapacity.toLocaleString()
  }. ` + capacityAnalysis
);

/* FINANCIAL RISK */

const financialAnalysis =

  result.endingCash < 0

    ? "Your business has exhausted its starting capital and requires additional financing. Immediate cost restructuring and cash management would be necessary."

    : result.simulatedProfit < 0

      ? "Your business generated a net loss during this simulation period. Review whether your gross profit can support startup investment and recurring operating expenses."

      : "Your business generated a positive net profit during this simulation period. Future growth should balance reinvestment with sufficient cash reserves.";

const reserveAnalysis =

  result.fundingShortfall > 0

    ? ` Your competitive response exceeds your initial cash reserve by ${money(result.fundingShortfall)}, creating a potential short-term funding gap.`

    : result.cashReserve < 10000

      ? " Your limited initial cash reserve may leave the business vulnerable to unexpected expenses."

      : " Your initial cash reserve provides some flexibility to respond to unexpected expenses.";

resultDetail(
  panel,
  "Financial Health & Risk Management",
  financialAnalysis + reserveAnalysis
);

/* BREAK-EVEN ANALYSIS */

const breakEvenAnalysis =

  result.breakEvenUnits === null

    ? "Break-even is not achievable at your current effective selling price because your contribution per sale is zero or negative."

    : result.unitsSold >= result.breakEvenUnits

      ? `You exceeded your simulated break-even requirement of ${result.breakEvenUnits.toLocaleString()} sales.`

      : `You need approximately ${(result.breakEvenUnits - result.unitsSold).toLocaleString()} additional sales to break even, assuming unchanged prices, unit costs and fixed expenses.`;

resultDetail(
  panel,
  "Break-Even Performance",
  breakEvenAnalysis
);

/* END PERSONALIZED BUSINESS ANALYSIS */
    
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

