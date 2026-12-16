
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

/* RANDOMIZED BUSINESS MARKET EVENTS */

const marketEventBank = [

  {
    id: "viral",
    title: "Your brand goes viral",
    description:
      "A popular creator features your business, generating unexpected customer interest.",
    demandImpact: 1.45,
    costImpact: 1.00,
    satisfactionImpact: 5,
    awarenessImpact: 15
  },

  {
    id: "competitor",
    title: "A powerful competitor enters the market",
    description:
      "A well-funded competitor launches a similar offering at a lower price.",
    demandImpact: 0.75,
    costImpact: 1.00,
    satisfactionImpact: -3,
    awarenessImpact: -5
  },

  {
    id: "inflation",
    title: "Inflation increases operating costs",
    description:
      "Rising material, labor and transportation expenses put pressure on your profit margins.",
    demandImpact: 0.90,
    costImpact: 1.20,
    satisfactionImpact: -2,
    awarenessImpact: 0
  },

  {
    id: "partnership",
    title: "A major partnership opportunity",
    description:
      "An established company expresses interest in collaborating with your business.",
    demandImpact: 1.25,
    costImpact: 1.05,
    satisfactionImpact: 4,
    awarenessImpact: 10
  },

  {
    id: "recession",
    title: "Consumer spending slows",
    description:
      "Economic uncertainty causes customers to reduce discretionary spending.",
    demandImpact: 0.70,
    costImpact: 1.05,
    satisfactionImpact: 0,
    awarenessImpact: -2
  },

  {
    id: "supplydisruption",
    title: "Your supply chain faces disruption",
    description:
      "A key supplier experiences delays, increasing costs and affecting delivery reliability.",
    demandImpact: 0.85,
    costImpact: 1.30,
    satisfactionImpact: -12,
    awarenessImpact: -3
  },

  {
    id: "technology",
    title: "A technological breakthrough",
    description:
      "New technology creates an opportunity to improve efficiency and strengthen your customer experience.",
    demandImpact: 1.15,
    costImpact: 0.90,
    satisfactionImpact: 5,
    awarenessImpact: 4
  },

  {
    id: "negativepublicity",
    title: "Negative customer reviews gain attention",
    description:
      "Several customer complaints attract public attention and create concerns about your brand.",
    demandImpact: 0.75,
    costImpact: 1.05,
    satisfactionImpact: -15,
    awarenessImpact: 5
  },

  {
    id: "seasonal",
    title: "Seasonal demand surges",
    description:
      "Changing customer needs create a temporary increase in demand for your offering.",
    demandImpact: 1.40,
    costImpact: 1.10,
    satisfactionImpact: 0,
    awarenessImpact: 6
  },

  {
    id: "regulation",
    title: "New regulatory requirements",
    description:
      "Additional compliance requirements increase the cost of operating your business.",
    demandImpact: 0.95,
    costImpact: 1.25,
    satisfactionImpact: 0,
    awarenessImpact: 0
  },

  {
    id: "loyalty",
    title: "Your customer community grows",
    description:
      "Satisfied customers begin recommending your business through word of mouth.",
    demandImpact: 1.20,
    costImpact: 1.00,
    satisfactionImpact: 10,
    awarenessImpact: 8
  },

  {
    id: "saturation",
    title: "Your market becomes overcrowded",
    description:
      "New businesses enter your industry, making customer acquisition and differentiation more difficult.",
    demandImpact: 0.80,
    costImpact: 1.10,
    satisfactionImpact: -2,
    awarenessImpact: -5
  }

];

/* RANDOM EVENT SELECTION */

function generateMarketEvents() {

  const available = [...marketEventBank];

  for (let i = available.length - 1; i > 0; i--) {

    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [available[i], available[j]] =
      [available[j], available[i]];

  }

  return available.slice(0, 4);

}

/* END RANDOMIZED MARKET EVENTS */

/* QUARTERLY STRATEGIC DECISIONS */

const quarterlyDecisions = [

  {
    id: "marketing",
    title: "Accelerate Growth",
    description:
      "Launch an aggressive marketing campaign to attract new customers and increase brand visibility.",
    cost: 8000,
    demandMultiplier: 1.30,
    priceMultiplier: 1.00,
    costMultiplier: 1.00,
    satisfactionChange: 2,
    awarenessChange: 15,
    capacityMultiplier: 1.00
  },

  {
    id: "quality",
    title: "Invest in Product Quality",
    description:
      "Improve your offering to strengthen differentiation, customer satisfaction and loyalty.",
    cost: 10000,
    demandMultiplier: 1.15,
    priceMultiplier: 1.00,
    costMultiplier: 1.05,
    satisfactionChange: 12,
    awarenessChange: 5,
    capacityMultiplier: 1.00
  },

  {
    id: "discount",
    title: "Launch a Promotional Campaign",
    description:
      "Reduce selling prices by 15% to stimulate demand, sacrificing profit per sale.",
    cost: 2000,
    demandMultiplier: 1.10,
    priceMultiplier: 0.85,
    costMultiplier: 1.00,
    satisfactionChange: 3,
    awarenessChange: 5,
    capacityMultiplier: 1.00
  },

  {
    id: "efficiency",
    title: "Optimize Business Operations",
    description:
      "Invest in automation and process improvements to reduce costs and improve operational capacity.",
    cost: 7000,
    demandMultiplier: 1.00,
    priceMultiplier: 1.00,
    costMultiplier: 0.85,
    satisfactionChange: 2,
    awarenessChange: 0,
    capacityMultiplier: 1.15
  },

  {
    id: "loyalty",
    title: "Strengthen Customer Relationships",
    description:
      "Improve customer service, introduce loyalty initiatives and encourage repeat purchases.",
    cost: 5000,
    demandMultiplier: 1.10,
    priceMultiplier: 1.00,
    costMultiplier: 1.00,
    satisfactionChange: 15,
    awarenessChange: 4,
    capacityMultiplier: 1.00
  },

  {
    id: "expansion",
    title: "Expand Business Capacity",
    description:
      "Increase production, staffing or infrastructure to accommodate growing customer demand.",
    cost: 15000,
    demandMultiplier: 1.05,
    priceMultiplier: 1.00,
    costMultiplier: 1.05,
    satisfactionChange: 3,
    awarenessChange: 5,
    capacityMultiplier: 1.40
  },

  {
    id: "premium",
    title: "Increase Selling Prices",
    description:
      "Raise prices by 10% to improve revenue per sale, accepting the possibility of lower customer demand.",
    cost: 0,
    demandMultiplier: 1.00,
    priceMultiplier: 1.10,
    costMultiplier: 1.00,
    satisfactionChange: -4,
    awarenessChange: 0,
    capacityMultiplier: 1.00
  },

  {
    id: "preserve",
    title: "Preserve Cash Reserves",
    description:
      "Avoid additional spending and maintain your existing strategy while protecting available capital.",
    cost: 0,
    demandMultiplier: 1.00,
    priceMultiplier: 1.00,
    costMultiplier: 1.00,
    satisfactionChange: 0,
    awarenessChange: 0,
    capacityMultiplier: 1.00
  }

];

/* END QUARTERLY STRATEGIC DECISIONS */
  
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
  response: null,

  /* FOUR-QUARTER SIMULATION */

  currentQuarter: 1,
  quarterResults: [],
  quarterDecisions: [],
  cashBalance: 100000,
  cumulativeRevenue: 0,
  cumulativeExpenses: 0,
  cumulativeProfit: 0,
  activeCustomers: 0,
  brandAwareness: 0,
  customerSatisfaction: 70,
  marketEvents: [],
  simulationStarted: false,
  simulationCompleted: false,
savedAttempt: null
    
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

  /* RESET BUSINESS SIMULATION */

  state.currentQuarter = 1;
  state.quarterResults = [];
  state.quarterDecisions = [];
  state.cashBalance = 100000;
  state.cumulativeRevenue = 0;
  state.cumulativeExpenses = 0;
  state.cumulativeProfit = 0;
  state.activeCustomers = 0;
  state.brandAwareness = 0;
  state.customerSatisfaction = 70;
  state.marketEvents = [];
  state.simulationStarted = false;
  state.simulationCompleted = false;
  state.savedAttempt = null;

}
  
  function openGame() {

  reset();

  chooser.style.display = "none";

  playArea.hidden = false;

  renderFounderDashboard();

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

  const row = element(
    "div",
    "bb-actions"
  );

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

    state.step === 5

      ? "Launch my business →"

      : "Next decision →",

    () => {

      if (!canContinue()) return;

      if (state.step === 5) {

        startSimulation();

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
  /* INITIALIZE FOUR-QUARTER SIMULATION */

function startSimulation() {

  if (state.simulationStarted) return;

  state.currentQuarter = 1;

  state.quarterResults = [];

  state.quarterDecisions = [];

  state.cashBalance = 100000;

  state.cumulativeRevenue = 0;

  state.cumulativeExpenses = 0;

  state.cumulativeProfit = 0;

  state.activeCustomers = 0;

  state.brandAwareness = 0;

  state.customerSatisfaction = 70;

  state.marketEvents = generateMarketEvents();

  state.simulationStarted = true;

  state.simulationCompleted = false;

  renderQuarterDashboard();

}

/* END INITIALIZE SIMULATION */
  /* FOUR-QUARTER FINANCIAL SIMULATION ENGINE */

function simulateQuarter(decisionId) {

  if (
    state.simulationCompleted ||
    state.currentQuarter > 4
  ) {
    return null;
  }

  const quarter = state.currentQuarter;

  const existing = state.quarterResults.find(
    item => item.quarter === quarter
  );

  if (existing) return existing;

  const industry = industryProfiles[state.industry];

  const audience = audienceProfiles[state.audience];

  const model = businessModelProfiles[state.businessModel];

  const budget = state.customBudget;

  const event = state.marketEvents[quarter - 1];

  const decision = quarterlyDecisions.find(
    d => d.id === decisionId
  );

  if (!event || !decision) return null;

  const baseline = calculateResults();

  const totalInvestment = baseline.totalInvestment;

  const startupExpense =
    quarter === 1 ? totalInvestment : 0;

  const launchResponseExpense =
    quarter === 1 ? baseline.responseCost : 0;

  const openingCash = state.cashBalance;

  const availableCash =
    openingCash -
    startupExpense -
    launchResponseExpense;

  if (
    decision.cost > 0 &&
    decision.cost > availableCash
  ) {
    return null;
  }

  /* 01. MARKET GROWTH */

  const growthMultiplier = Math.pow(

    1 +
    industry.growthRate *
    model.growthMultiplier,

    quarter - 1

  );

  const volatilityMultiplier =

    1 +
    (Math.random() * 2 - 1) *
    industry.volatility;

  /* 02. BRAND AWARENESS */

  const awarenessGrowth =

    5 +
    budget.marketing / 100000 * 15;

  state.brandAwareness = Math.round(

    Math.max(

      0,

      Math.min(

        100,

        state.brandAwareness +
        awarenessGrowth +
        event.awarenessImpact +
        decision.awarenessChange

      )

    )

  );

  /* 03. CUSTOMER SATISFACTION */

  state.customerSatisfaction = Math.round(

    Math.max(

      0,

      Math.min(

        100,

        state.customerSatisfaction +

        event.satisfactionImpact +

        decision.satisfactionChange +

        budget.development / 100000 * 8

      )

    )

  );

  /* 04. QUARTERLY PRICING */

  const quarterlyPrice =

    baseline.effectivePrice *

    decision.priceMultiplier;

  const priceDemand = Math.max(

    0.05,

    Math.min(

      2,

      Math.pow(

        quarterlyPrice /
        baseline.referencePrice /
        audience.purchasingPower,

        -audience.priceSensitivity

      )

    )

  );

  /* 05. CUSTOMER DEMAND */

  const awarenessMultiplier =

    1 + state.brandAwareness / 200;

  const satisfactionMultiplier =

    0.50 + state.customerSatisfaction / 100;

  const demandAdjustment =

    priceDemand /
    Math.max(0.05, baseline.priceDemand);

  const newCustomerDemand = Math.max(

    0,

    Math.floor(

      baseline.potentialCustomers *

      growthMultiplier *

      volatilityMultiplier *

      event.demandImpact *

      decision.demandMultiplier *

      awarenessMultiplier *

      satisfactionMultiplier *

      demandAdjustment

    )

  );

  /* 06. CUSTOMER RETENTION */

  const retentionRate = Math.min(

    0.95,

    baseline.retentionRate *

    (0.60 + state.customerSatisfaction / 100)

  );

  const retainedCustomerDemand = Math.floor(

    state.activeCustomers * retentionRate

  );

  const totalCustomerDemand =

    newCustomerDemand +

    retainedCustomerDemand;

  /* 07. OPERATING CAPACITY */

  const capacity = Math.max(

    0,

    Math.floor(

      baseline.salesCapacity *

      Math.pow(

        1 + model.scalability * 0.10,

        quarter - 1

      ) *

      decision.capacityMultiplier

    )

  );

  const frequency = model.revenueFrequency;

  const customerCapacity = Math.floor(

    capacity / frequency

  );

  const retainedCustomers = Math.min(

    retainedCustomerDemand,

    customerCapacity

  );

  const newCustomers = Math.min(

    newCustomerDemand,

    Math.max(

      0,

      customerCapacity - retainedCustomers

    )

  );

  const customersServed =

    newCustomers + retainedCustomers;

  const unitsSold =

    customersServed * frequency;

  /* 08. QUARTERLY REVENUE */

  const revenue = Math.round(

    unitsSold * quarterlyPrice

  );

  /* 09. QUARTERLY EXPENSES */

  const unitCost =

    baseline.unitCost *

    event.costImpact *

    decision.costMultiplier;

  const variableCosts = Math.round(

    unitsSold * unitCost

  );

  const fixedCosts = Math.round(

    baseline.fixedOperatingCosts *

    event.costImpact *

    decision.costMultiplier

  );

  const ongoingMarketing = Math.round(

    budget.marketing * 0.15

  );

  const strategicExpense = decision.cost;

  const totalExpenses =

    variableCosts +

    fixedCosts +

    ongoingMarketing +

    strategicExpense +

    startupExpense +

    launchResponseExpense;

  /* 10. PROFIT AND CASH FLOW */

  const grossProfit = revenue - variableCosts;

  const netProfit = revenue - totalExpenses;

  const profitMargin =

    revenue > 0

      ? netProfit / revenue * 100

      : 0;

  const closingCash = openingCash + netProfit;

  /* 11. UPDATE BUSINESS PERFORMANCE */

  state.cashBalance = closingCash;

  state.cumulativeRevenue += revenue;

  state.cumulativeExpenses += totalExpenses;

  state.cumulativeProfit += netProfit;

  state.activeCustomers = customersServed;

  /* 12. QUARTERLY PERFORMANCE RECORD */

  const quarterResult = {

    quarter,

    eventId: event.id,

    eventTitle: event.title,

    decisionId: decision.id,

    decisionTitle: decision.title,

    openingCash,

    revenue,

    variableCosts,

    fixedCosts,

    ongoingMarketing,

    strategicExpense,

    startupExpense,

    launchResponseExpense,

    totalExpenses,

    grossProfit,

    netProfit,

    profitMargin,

    closingCash,

    quarterlyPrice,

    unitCost,

    newCustomers,

    retainedCustomers,

    activeCustomers: state.activeCustomers,

    retentionRate,

    totalCustomerDemand,

    unitsSold,

    capacity,

    unfulfilledDemand: Math.max(

      0,

      totalCustomerDemand * frequency -
      unitsSold

    ),

    brandAwareness: state.brandAwareness,

    customerSatisfaction:
      state.customerSatisfaction,

    financialDistress: closingCash < 0

  };

  state.quarterResults.push(quarterResult);

  state.quarterDecisions.push({

    quarter,

    decisionId: decision.id,

    decisionTitle: decision.title,

    cost: decision.cost

  });

  if (

    quarter === 4 ||

    closingCash < 0

  ) {

    state.simulationCompleted = true;

  } else {

    state.currentQuarter++;

  }

  return quarterResult;

}

/* END FOUR-QUARTER FINANCIAL ENGINE */
  /* INTERACTIVE QUARTERLY DASHBOARD */

function renderQuarterDashboard() {

  playArea.replaceChildren();

  const quarter = state.currentQuarter;

  const event = state.marketEvents[quarter - 1];

  const baseline = calculateResults();

  const panel = element(
    "section",
    "bb-panel bb-quarter-panel"
  );

  panel.appendChild(

    element(
      "div",
      "bb-kicker",
      `THE STRATEGY LAB / QUARTER ${quarter} OF 4`
    )

  );

  /* QUARTER PROGRESS */

  const quarterTrack = element(
    "div",
    "bb-quarter-track"
  );

  quarterTrack.style.display = "grid";

  quarterTrack.style.gridTemplateColumns =
    "repeat(4, minmax(0, 1fr))";

  quarterTrack.style.gap = "8px";

  quarterTrack.style.margin = "20px 0";

  for (let q = 1; q <= 4; q++) {

    const stage = element(
      "div",
      "",
      `Q${q} — ${
        q < quarter
          ? "Completed"
          : q === quarter
            ? "Active"
            : "Upcoming"
      }`
    );

    stage.style.background =
      q === quarter ? "#344537" : "#DCE4D4";

    stage.style.color =
      q === quarter ? "#FFFFFF" : "#344537";

    stage.style.padding = "14px 6px";

    stage.style.borderRadius = "6px";

    stage.style.textAlign = "center";

    stage.style.fontSize = "12px";

    quarterTrack.appendChild(stage);

  }

  panel.appendChild(quarterTrack);

  /* QUARTER TITLE */

  const quarterTitles = [

    "The Launch",

    "The Growth Phase",

    "The Test of Resilience",

    "The Final Quarter"

  ];

  panel.append(

    element(
      "h2",
      "bb-title",
      state.name + " — " + quarterTitles[quarter - 1]
    ),

    element(
      "p",
      "bb-intro",
      "Review your business performance and decide how to navigate the next three months."
    )

  );

  /* AVAILABLE CAPITAL */

  const launchExpenses =

    quarter === 1

      ? baseline.totalInvestment +
        baseline.responseCost

      : 0;

  const availableCash =

    state.cashBalance - launchExpenses;

  /* LIVE BUSINESS METRICS */

  const metrics = element(
    "div",
    "bb-metrics"
  );

  const values = [

    ["Opening Cash",
      money(state.cashBalance)],

    ["Available Decision Budget",
      money(Math.max(0, availableCash))],

    ["Cumulative Revenue",
      money(state.cumulativeRevenue)],

    ["Cumulative Profit / Loss",
      money(state.cumulativeProfit)],

    ["Active Customers",
      state.activeCustomers.toLocaleString()],

    ["Brand Awareness",
      `${state.brandAwareness}/100`],

    ["Customer Satisfaction",
      `${state.customerSatisfaction}/100`],

    ["Quarter",
      `${quarter}/4`]

  ];

  values.forEach(([label, value]) => {

    const card = element(
      "div",
      "bb-metric"
    );

    card.append(

      element("span", "", label),

      element("strong", "", value)

    );

    metrics.appendChild(card);

  });

  panel.appendChild(metrics);

  /* LAUNCH EXPENSE NOTICE */

  if (quarter === 1) {

    panel.appendChild(

      element(
        "p",
        "bb-insight",
        `Your initial investment and launch response require ${money(launchExpenses)}. These expenses will be recorded in Quarter 1.`
      )

    );

  }

  /* MARKET EVENT */

  const eventBox = element(
    "div",
    "bb-result-detail"
  );

  eventBox.style.background = "#DDD2BF";

  eventBox.style.margin = "24px 0";

  const demandChange = Math.round(
    (event.demandImpact - 1) * 100
  );

  const costChange = Math.round(
    (event.costImpact - 1) * 100
  );

  eventBox.append(

    element(
      "div",
      "bb-kicker",
      "BREAKING MARKET UPDATE"
    ),

    element(
      "h3",
      "",
      event.title
    ),

    element(
      "p",
      "",
      event.description
    ),

    element(
      "p",
      "",
      `Demand impact: ${
        demandChange > 0 ? "+" : ""
      }${demandChange}%`
    ),

    element(
      "p",
      "",
      `Cost impact: ${
        costChange > 0 ? "+" : ""
      }${costChange}%`
    )

  );

  panel.appendChild(eventBox);

  /* STRATEGIC RESPONSE OPTIONS */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "How will you respond?"
    )

  );

  const decisionGrid = choiceGrid();

  let selectedDecision = null;

  const decisionStatus = element(
    "p",
    "bb-insight",
    "Choose a strategic response to continue."
  );

  quarterlyDecisions.forEach(decision => {

    const affordable =

      decision.cost === 0 ||

      decision.cost <= availableCash;

    const card = selectedCard(

      decision.title,

      decision.description +
      ` Investment: ${money(decision.cost)}.` +
      (
        affordable
          ? ""
          : " Insufficient available cash."
      ),

      false,

      () => {

        if (!affordable) return;

        selectedDecision = decision.id;

        Array.from(
          decisionGrid.children
        ).forEach(item => {

          item.classList.remove("selected");

          item.setAttribute(
            "aria-pressed",
            "false"
          );

        });

        card.classList.add("selected");

        card.setAttribute(
          "aria-pressed",
          "true"
        );

        decisionStatus.textContent =

          `Selected: ${decision.title}. ` +

          `Investment required: ${money(decision.cost)}.`;

        runQuarter.disabled = false;

      }

    );

    if (!affordable) {

      card.disabled = true;

      card.style.opacity = "0.45";

      card.style.cursor = "not-allowed";

    }

    decisionGrid.appendChild(card);

  });

  panel.append(

    decisionGrid,

    decisionStatus

  );

  /* RUN QUARTER BUTTON */

  const actions = element(
    "div",
    "bb-actions"
  );

  const runQuarter = button(

    `Run Quarter ${quarter} →`,

    () => {

      if (!selectedDecision) return;

      runQuarter.disabled = true;

      const result = simulateQuarter(
        selectedDecision
      );

      if (!result) {

        decisionStatus.textContent =
          "This decision could not be completed. Review your available capital.";

        runQuarter.disabled = false;

        return;

      }

      renderQuarterResults(result);

    }

  );

  runQuarter.disabled = true;

  actions.appendChild(runQuarter);

  panel.appendChild(actions);

  playArea.appendChild(panel);

  panel.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}

/* END INTERACTIVE QUARTERLY DASHBOARD */
  /* QUARTERLY PERFORMANCE REPORT */

function renderQuarterResults(result) {

  playArea.replaceChildren();

  const panel = element(
    "section",
    "bb-panel bb-quarter-result"
  );

  panel.append(

    element(
      "div",
      "bb-kicker",
      `THE STRATEGY LAB / QUARTER ${result.quarter} RESULTS`
    ),

    element(
      "h2",
      "bb-title",
      state.name + " — Performance Report"
    ),

    element(
      "p",
      "bb-intro",
      result.netProfit >= 0
        ? "Your business generated a profit this quarter."
        : "Your business recorded a loss this quarter. Review your performance before making your next decision."
    )

  );

  /* FINANCIAL PERFORMANCE */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "01. Financial Performance"
    )

  );

  const financialMetrics = element(
    "div",
    "bb-metrics"
  );

  const financialValues = [

    ["Quarterly Revenue",
      money(result.revenue)],

    ["Total Expenses",
      money(result.totalExpenses)],

    ["Gross Profit",
      money(result.grossProfit)],

    ["Net Profit / Loss",
      money(result.netProfit)],

    ["Net Profit Margin",
      result.revenue > 0
        ? `${result.profitMargin.toFixed(1)}%`
        : "N/A"],

    ["Opening Cash",
      money(result.openingCash)],

    ["Closing Cash",
      money(result.closingCash)],

    ["Cumulative Profit / Loss",
      money(state.cumulativeProfit)]

  ];

  financialValues.forEach(([label, value]) => {

    const card = element(
      "div",
      "bb-metric"
    );

    card.append(

      element("span", "", label),

      element("strong", "", value)

    );

    financialMetrics.appendChild(card);

  });

  panel.appendChild(financialMetrics);

  /* REVENUE VS EXPENSES CHART */

  const chart = element(
    "div",
    "bb-result-detail"
  );

  chart.style.background = "#DCE4D4";

  chart.appendChild(

    element(
      "h3",
      "",
      "Revenue vs. Expenses"
    )

  );

  const chartValues = [

    {
      label: "Revenue",
      value: result.revenue,
      color: "#46563E"
    },

    {
      label: "Expenses",
      value: result.totalExpenses,
      color: "#80545D"
    }

  ];

  const chartMaximum = Math.max(

    1,

    result.revenue,

    result.totalExpenses

  );

  chartValues.forEach(item => {

    const label = element(
      "p",
      "",
      item.label + " — " + money(item.value)
    );

    const track = element("div", "");

    track.style.background = "#C3CBB9";

    track.style.height = "18px";

    track.style.borderRadius = "4px";

    track.style.overflow = "hidden";

    track.style.marginBottom = "18px";

    const bar = element("div", "");

    bar.style.background = item.color;

    bar.style.height = "100%";

    bar.style.width =

      (item.value / chartMaximum * 100) + "%";

    track.appendChild(bar);

    chart.append(label, track);

  });

  panel.appendChild(chart);

  /* CUSTOMER PERFORMANCE */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "02. Customer & Brand Performance"
    )

  );

  const customerMetrics = element(
    "div",
    "bb-metrics"
  );

  const customerValues = [

    ["New Customers",
      result.newCustomers.toLocaleString()],

    ["Retained Customers",
      result.retainedCustomers.toLocaleString()],

    ["Active Customers",
      result.activeCustomers.toLocaleString()],

    ["Customer Retention",
      `${(result.retentionRate * 100).toFixed(1)}%`],

    ["Brand Awareness",
      `${result.brandAwareness}/100`],

    ["Customer Satisfaction",
      `${result.customerSatisfaction}/100`]

  ];

  customerValues.forEach(([label, value]) => {

    const card = element(
      "div",
      "bb-metric"
    );

    card.append(

      element("span", "", label),

      element("strong", "", value)

    );

    customerMetrics.appendChild(card);

  });

  panel.appendChild(customerMetrics);

  /* OPERATIONAL PERFORMANCE */

  const utilization =

    result.capacity > 0

      ? result.unitsSold /
        result.capacity * 100

      : 0;

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "03. Operational Performance"
    )

  );

  const operations = element(
    "div",
    "bb-metrics"
  );

  const operationalValues = [

    ["Units Sold",
      result.unitsSold.toLocaleString()],

    ["Maximum Capacity",
      result.capacity.toLocaleString()],

    ["Capacity Utilization",
      `${utilization.toFixed(1)}%`],

    ["Unfulfilled Demand",
      result.unfulfilledDemand.toLocaleString()],

    ["Effective Selling Price",
      money(result.quarterlyPrice)],

    ["Cost per Sale",
      money(result.unitCost)]

  ];

  operationalValues.forEach(([label, value]) => {

    const card = element(
      "div",
      "bb-metric"
    );

    card.append(

      element("span", "", label),

      element("strong", "", value)

    );

    operations.appendChild(card);

  });

  panel.appendChild(operations);

  /* PERSONALIZED MANAGEMENT FEEDBACK */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "04. Management Review"
    )

  );

  resultDetail(

    panel,

    "Market Conditions & Your Response",

    `This quarter, your business experienced "${result.eventTitle}". ` +

    `You responded by choosing "${result.decisionTitle}", ` +

    `which required an additional investment of ${money(result.strategicExpense)}. ` +

    "Your results reflect the combined effects of market conditions, your response and your existing business strategy."

  );

  let financialFeedback;

  if (result.closingCash < 0) {

    financialFeedback =

      "Your business has exhausted its available capital. Under the simulation rules, operations must stop because additional funding is required.";

  } else if (result.closingCash < 10000) {

    financialFeedback =

      "Your cash reserves are critically low. Prioritize liquidity, reduce discretionary expenses and protect your ability to operate next quarter.";

  } else if (result.netProfit < 0) {

    financialFeedback =

      "Your expenses exceeded revenue this quarter. Review your pricing, operating costs and investment decisions before committing additional capital.";

  } else {

    financialFeedback =

      "Your business generated positive net profit this quarter. Consider whether reinvesting earnings or maintaining cash reserves would better support your long-term strategy.";

  }

  resultDetail(

    panel,

    "Financial Health",

    financialFeedback

  );

  const operationalFeedback =

    result.capacity === 0

      ? "Your business lacks operating capacity. Investment in production or operational infrastructure is necessary to fulfill customer orders."

      : result.unfulfilledDemand > 0

        ? "Customer demand exceeded your available operating capacity. Consider expanding production or improving operational efficiency if your finances support it."

        : utilization < 50

          ? "Your business has significant unused operating capacity. Focus on generating customer demand before investing in additional infrastructure."

          : "Your operating capacity is reasonably aligned with fulfilled customer demand.";

  resultDetail(

    panel,

    "Operational Efficiency",

    operationalFeedback

  );

  const customerFeedback =

    result.customerSatisfaction >= 85

      ? "Your modeled customer satisfaction is strong. Maintaining product quality and customer relationships could support repeat business."

      : result.customerSatisfaction >= 65

        ? "Customer satisfaction remains relatively stable, although there is room to improve your customer experience."

        : "Declining customer satisfaction may weaken retention and future demand. Consider investing in product quality or customer relationships.";

  resultDetail(

    panel,

    "Customer Relationships",

    customerFeedback

  );

  /* SIMULATION DISCLAIMER */

  panel.appendChild(

    element(

      "p",

      "bb-disclaimer",

      "Quarterly results are generated using fictional market conditions and simplified financial assumptions. They are intended for educational gameplay."

    )

  );

  /* NEXT QUARTER NAVIGATION */

  const actions = element(
    "div",
    "bb-actions"
  );

  if (state.simulationCompleted) {

    actions.appendChild(

      button(

        "View Final Business Report →",

        () => renderAnnualResults()

      )

    );

  } else {

    actions.appendChild(

      button(

        `Continue to Quarter ${state.currentQuarter} →`,

        renderQuarterDashboard

      )

    );

  }

  panel.appendChild(actions);

  playArea.appendChild(panel);

  panel.scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}

/* END QUARTERLY PERFORMANCE REPORT */
  /* FINAL ANNUAL BUSINESS PERFORMANCE REPORT */

function renderAnnualResults() {
  saveBrandAttempt();

  playArea.replaceChildren();

  const results = state.quarterResults;

  const completedQuarters = results.length;

  const finalQuarter = results[results.length - 1];

  const baseline = calculateResults();

  const revenue = state.cumulativeRevenue;

  const expenses = state.cumulativeExpenses;

  const profit = state.cumulativeProfit;

  const roi = profit / 100000 * 100;

  const margin = revenue > 0
    ? profit / revenue * 100
    : 0;

  const totalCustomers = results.reduce(
    (sum, q) => sum + q.newCustomers,
    0
  );

  const totalUnits = results.reduce(
    (sum, q) => sum + q.unitsSold,
    0
  );

  const totalVariableCosts = results.reduce(
    (sum, q) => sum + q.variableCosts,
    0
  );

  const grossProfit =
    revenue - totalVariableCosts;

  const grossMargin = revenue > 0
    ? grossProfit / revenue * 100
    : 0;

  const profitableQuarters = results.filter(
    q => q.netProfit > 0
  ).length;

  const bestQuarter = [...results].sort(
    (a, b) => b.netProfit - a.netProfit
  )[0];

  const worstQuarter = [...results].sort(
    (a, b) => a.netProfit - b.netProfit
  )[0];

  /* BUSINESS CLASSIFICATION */

  let classification;

  if (state.cashBalance < 0) {

    classification = "Financial Distress";

  } else if (profit < 0) {

    classification = "Business in Recovery";

  } else if (
    roi >= 50 &&
    state.customerSatisfaction >= 75
  ) {

    classification = "High-Performing Enterprise";

  } else if (roi >= 20) {

    classification = "Growth-Oriented Business";

  } else {

    classification = "Emerging Sustainable Business";

  }

  const panel = element(
    "section",
    "bb-panel bb-result bb-annual-result"
  );

  panel.append(

    element(
      "div",
      "bb-kicker",
      "THE STRATEGY LAB / FINAL FOUNDER'S REPORT"
    ),

    element(
      "h2",
      "bb-result-title",
      state.name
    ),

    element(
      "p",
      "bb-result-subtitle",
      classification
    ),

    element(
      "p",
      "bb-intro",
      `Completed ${completedQuarters} of 4 business quarters.`
    )

  );

  /* METRIC GROUP HELPER */

  function metricGroup(title, values) {

    panel.appendChild(

      element(
        "h3",
        "bb-section-heading",
        title
      )

    );

    const grid = element(
      "div",
      "bb-metrics"
    );

    values.forEach(([label, value]) => {

      const card = element(
        "div",
        "bb-metric"
      );

      card.append(

        element("span", "", label),

        element("strong", "", value)

      );

      grid.appendChild(card);

    });

    panel.appendChild(grid);

  }

  /* 01. EXECUTIVE FINANCIAL SUMMARY */

  metricGroup(

    "01. Executive Financial Summary",

    [

      ["Total Revenue", money(revenue)],

      ["Net Profit / Loss", money(profit)],

      ["Ending Cash Balance",
        money(state.cashBalance)],

      ["Return on Investment",
        `${roi.toFixed(1)}%`],

      ["Total Expenses", money(expenses)],

      ["Gross Profit", money(grossProfit)],

      ["Gross Profit Margin",
        revenue > 0
          ? `${grossMargin.toFixed(1)}%`
          : "N/A"],

      ["Net Profit Margin",
        revenue > 0
          ? `${margin.toFixed(1)}%`
          : "N/A"],

      ["Initial Capital", money(100000)],

      ["Initial Capital Invested",
        money(baseline.totalInvestment)],

      ["Profitable Quarters",
        `${profitableQuarters}/${completedQuarters}`],

      ["Initial Strategy Score",
        `${baseline.score}/100`]

    ]

  );

  /* 02. QUARTERLY FINANCIAL COMPARISON */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "02. Quarterly Financial Performance"
    )

  );

  const chart = element(
    "div",
    "bb-result-detail"
  );

  chart.style.background = "#DCE4D4";

  const maximum = Math.max(

    1,

    ...results.map(q =>
      Math.max(q.revenue, q.totalExpenses)
    )

  );

  function financialBar(label, value, color) {

    const wrapper = element("div", "");

    const text = element(
      "p",
      "",
      label + " — " + money(value)
    );

    const track = element("div", "");

    track.style.height = "16px";
    track.style.background = "#C3CBB9";
    track.style.borderRadius = "4px";
    track.style.overflow = "hidden";

    const fill = element("div", "");

    fill.style.height = "100%";

    fill.style.width =
      (value / maximum * 100) + "%";

    fill.style.background = color;

    track.appendChild(fill);

    wrapper.append(text, track);

    return wrapper;

  }

  results.forEach(q => {

    const group = element("div", "");

    group.style.padding = "20px 0";

    group.style.borderBottom =
      "1px solid #AAB89F";

    group.append(

      element("h3", "", `Quarter ${q.quarter}`),

      financialBar(
        "Revenue",
        q.revenue,
        "#46563E"
      ),

      financialBar(
        "Expenses",
        q.totalExpenses,
        "#80545D"
      ),

      element(
        "p",
        "",
        "Net Profit / Loss: " + money(q.netProfit)
      )

    );

    chart.appendChild(group);

  });

  panel.appendChild(chart);

  /* 03. CUSTOMER AND BRAND PERFORMANCE */

  metricGroup(

    "03. Customer & Brand Performance",

    [

      ["Total New Customers",
        totalCustomers.toLocaleString()],

      ["Final Active Customers",
        state.activeCustomers.toLocaleString()],

      ["Total Units Sold",
        totalUnits.toLocaleString()],

      ["Final Brand Awareness",
        `${state.brandAwareness}/100`],

      ["Final Customer Satisfaction",
        `${state.customerSatisfaction}/100`],

      ["Final Modeled Retention Rate",
        `${(finalQuarter.retentionRate * 100).toFixed(1)}%`]

    ]

  );

  /* 04. BUSINESS DECISION TIMELINE */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "04. Your Strategic Decision Timeline"
    )

  );

  results.forEach(q => {

    const timeline = element(
      "div",
      "bb-result-detail"
    );

    timeline.style.background = "#DDD2BF";

    timeline.append(

      element(
        "div",
        "bb-kicker",
        `QUARTER ${q.quarter}`
      ),

      element(
        "h3",
        "",
        q.eventTitle
      ),

      element(
        "p",
        "",
        "Your response: " + q.decisionTitle
      ),

      element(
        "p",
        "",
        "Strategic investment: " +
        money(q.strategicExpense)
      ),

      element(
        "p",
        "",
        "Quarterly profit / loss: " +
        money(q.netProfit)
      ),

      element(
        "p",
        "",
        "Closing cash: " +
        money(q.closingCash)
      )

    );

    panel.appendChild(timeline);

  });

  /* 05. MANAGEMENT REVIEW */

  panel.appendChild(

    element(
      "h3",
      "bb-section-heading",
      "05. Executive Management Review"
    )

  );

  resultDetail(

    panel,

    "Your Business Identity",

    `${state.name} operates in the ${
      industries.find(i => i[0] === state.industry)[1]
    } sector, targeting ${baseline.audience.title.toLowerCase()} ` +

    `through a ${baseline.model.title.toLowerCase()} business model. ` +

    `Your initial competitive positioning was based on ${
      strategies.find(s => s.id === state.strategy).title
    }.`

  );

  resultDetail(

    panel,

    "Your Strongest Quarter",

    `Quarter ${bestQuarter.quarter} recorded your highest quarterly net result of ${
      money(bestQuarter.netProfit)
    }. Your strategic response was "${bestQuarter.decisionTitle}". ` +

    "Review how market conditions, customer demand and expenses contributed to this outcome."

  );

  resultDetail(

    panel,

    "Your Most Challenging Quarter",

    `Quarter ${worstQuarter.quarter} recorded your lowest quarterly net result of ${
      money(worstQuarter.netProfit)
    }. During this period, your business experienced "${
      worstQuarter.eventTitle
    }". Consider how alternative decisions might have affected your financial position.`

  );

  resultDetail(

    panel,

    "Financial Sustainability",

    state.cashBalance < 0

      ? "Your business ran out of available capital. A revised business plan would need to prioritize liquidity, positive unit economics and disciplined spending."

      : profit < 0

        ? "Your business retained some capital but generated an overall loss. Focus on improving margins, controlling expenses and validating customer demand."

        : "Your business generated an overall profit. Future expansion should balance reinvestment opportunities with liquidity and operational capacity."

  );

  resultDetail(

    panel,

    "Brand & Customer Relationships",

    state.customerSatisfaction >= 80

      ? "Your modeled customer satisfaction finished at a strong level. Consistent customer experience and product quality could support future retention."

      : state.customerSatisfaction >= 60

        ? "Your customer satisfaction remains moderate. Consider strengthening customer service, product quality and loyalty initiatives."

        : "Your customer satisfaction finished at a vulnerable level. Improving customer experience should become a strategic priority."

  );
renderSWOT(panel);
renderRecommendations(panel);
  
  /* DISCLAIMER */

  panel.appendChild(

    element(
      "p",
      "bb-disclaimer",
      "This report reflects a fictional business simulation using simplified financial assumptions. It is intended for educational purposes and does not represent actual financial forecasts."
    )

  );

  /* FINAL ACTIONS */

  const actions = element(
    "div",
    "bb-actions"
  );

  actions.appendChild(

    button(
      "Build another brand ↻",
      openGame
    )

  );

  actions.appendChild(

    button(
      "All games ←",
      allGames,
      true
    )

  );

  panel.appendChild(actions);

  playArea.appendChild(panel);

  panel.scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}

/* END FINAL ANNUAL BUSINESS REPORT */
  /* PERSONALIZED SWOT ANALYSIS */

function generateSWOT() {

  const baseline = calculateResults();

  const results = state.quarterResults;

  const strengths = [];
  const weaknesses = [];
  const opportunities = [];
  const threats = [];

  const profit = state.cumulativeProfit;

  const cash = state.cashBalance;

  const satisfaction = state.customerSatisfaction;

  const awareness = state.brandAwareness;

  const totalUnfulfilledDemand = results.reduce(
    (sum, q) => sum + q.unfulfilledDemand,
    0
  );

  const profitableQuarters = results.filter(
    q => q.netProfit > 0
  ).length;

  /* STRENGTHS */

  if (profit > 0) {

    strengths.push(
      `Positive overall profitability of ${money(profit)}, demonstrating the ability to generate earnings under the simulated market conditions.`
    );

  }

  if (satisfaction >= 80) {

    strengths.push(
      "Strong customer satisfaction, supporting customer loyalty and potential repeat business."
    );

  }

  if (awareness >= 60) {

    strengths.push(
      "Established brand awareness that could support future customer acquisition."
    );

  }

  if (cash >= 30000) {

    strengths.push(
      `Available cash reserves of ${money(cash)}, providing financial flexibility for future investments.`
    );

  }

  if (baseline.budgetAlignment >= 80) {

    strengths.push(
      "Strong alignment between initial capital allocation and competitive positioning."
    );

  }

  if (
    results.length >= 2 &&
    profitableQuarters === results.length
  ) {

    strengths.push(
      "Consistent profitability across all completed business quarters."
    );

  }

  /* WEAKNESSES */

  if (profit < 0) {

    weaknesses.push(
      `An overall financial loss of ${money(Math.abs(profit))}, indicating that revenue has not fully covered business expenses.`
    );

  }

  if (cash < 15000) {

    weaknesses.push(
      "Limited liquidity, restricting the ability to respond to unexpected expenses and investment opportunities."
    );

  }

  if (satisfaction < 65) {

    weaknesses.push(
      "Weak customer satisfaction, potentially undermining retention and repeat purchases."
    );

  }

  if (awareness < 35) {

    weaknesses.push(
      "Limited brand visibility and awareness among potential customers."
    );

  }

  if (totalUnfulfilledDemand > 0) {

    weaknesses.push(
      `Operating capacity prevented the business from fulfilling ${totalUnfulfilledDemand.toLocaleString()} potential sales across completed quarters.`
    );

  }

  if (baseline.budgetAlignment < 70) {

    weaknesses.push(
      "Initial investment priorities were not strongly aligned with the chosen competitive strategy."
    );

  }

  /* OPPORTUNITIES */

  if (
    totalUnfulfilledDemand > 0 &&
    cash > 0
  ) {

    opportunities.push(
      "Explore capacity expansion to capture existing unmet customer demand, subject to financial feasibility."
    );

  }

  if (satisfaction >= 75) {

    opportunities.push(
      "Develop referral programs, loyalty initiatives and repeat-purchase opportunities."
    );

  }

  if (awareness < 60) {

    opportunities.push(
      "Strengthen brand visibility through targeted marketing, partnerships and customer communities."
    );

  }

  if (baseline.industry.growthRate >= 0.10) {

    opportunities.push(
      "Explore expansion opportunities within the industry's relatively high modeled growth environment."
    );

  }

  if (baseline.priceDemand < 0.50) {

    opportunities.push(
      "Test alternative pricing or differentiated product offerings to improve customer demand."
    );

  }

  opportunities.push(
    "Use completed quarterly performance data to refine future investment and resource allocation decisions."
  );

  /* THREATS */

  if (baseline.industry.volatility >= 0.18) {

    threats.push(
      "High modeled industry volatility may create unpredictable customer demand and financial performance."
    );

  }

  if (baseline.audience.priceSensitivity >= 1.20) {

    threats.push(
      "Price-sensitive customers may switch to more affordable competitors."
    );

  }

  if (
    results.some(q =>
      q.eventId === "competitor" ||
      q.eventId === "saturation"
    )
  ) {

    threats.push(
      "Increasing competitive pressure could weaken market share and pricing power."
    );

  }

  if (
    results.some(q =>
      q.eventId === "inflation" ||
      q.eventId === "supplydisruption"
    )
  ) {

    threats.push(
      "Supplier disruptions and rising operating costs could put further pressure on profit margins."
    );

  }

  if (cash < 15000) {

    threats.push(
      "Future market disruptions could create additional financing requirements."
    );

  }

  /* FALLBACK ANALYSIS */

  if (!strengths.length) {

    strengths.push(
      "The business has an established strategic direction that can be refined using its simulation results."
    );

  }

  if (!weaknesses.length) {

    weaknesses.push(
      "No major weakness was triggered by the current assessment thresholds. Continued performance monitoring remains important."
    );

  }

  if (!threats.length) {

    threats.push(
      "Future changes in competition, customer preferences and operating expenses remain potential external risks."
    );

  }

  return {

    strengths,
    weaknesses,
    opportunities,
    threats

  };

}

/* END PERSONALIZED SWOT ANALYSIS */
  /* DISPLAY PERSONALIZED SWOT MATRIX */

function renderSWOT(parent) {

  const swot = generateSWOT();

  parent.appendChild(
    element(
      "h3",
      "bb-section-heading",
      "06. Your Business SWOT Analysis"
    )
  );

  parent.appendChild(
    element(
      "p",
      "bb-intro",
      "A personalized evaluation of your internal strengths and weaknesses, alongside external opportunities and threats."
    )
  );

  const matrix = element(
    "div",
    "bb-swot-grid"
  );

  const sections = [

    {
      letter: "S",
      title: "Strengths",
      subtitle: "Internal Advantages",
      color: "#D0DDC7",
      items: swot.strengths
    },

    {
      letter: "W",
      title: "Weaknesses",
      subtitle: "Internal Limitations",
      color: "#E6D3D0",
      items: swot.weaknesses
    },

    {
      letter: "O",
      title: "Opportunities",
      subtitle: "External Growth Potential",
      color: "#D4DEE4",
      items: swot.opportunities
    },

    {
      letter: "T",
      title: "Threats",
      subtitle: "External Business Risks",
      color: "#E4D8C2",
      items: swot.threats
    }

  ];

  sections.forEach(section => {

    const card = element(
      "div",
      "bb-swot-card"
    );

    card.style.background = section.color;
    card.style.color = "#344537";
    card.style.padding = "24px";
    card.style.borderRadius = "10px";
    card.style.minWidth = "0";
    card.style.overflowWrap = "anywhere";

    const letter = element(
      "div",
      "bb-swot-letter",
      section.letter
    );

    letter.style.fontSize = "48px";
    letter.style.fontFamily = "Georgia, serif";
    letter.style.fontWeight = "600";

    const title = element(
      "h3",
      "",
      section.title
    );

    const subtitle = element(
      "p",
      "",
      section.subtitle
    );

    subtitle.style.fontSize = "12px";
    subtitle.style.opacity = "0.8";

    const list = element("ul", "");

    list.style.paddingLeft = "18px";
    list.style.marginTop = "18px";

    section.items.forEach(item => {

      const point = element(
        "li",
        "",
        item
      );

      point.style.marginBottom = "14px";
      point.style.lineHeight = "1.7";
      point.style.fontSize = "13px";

      list.appendChild(point);

    });

    card.append(
      letter,
      title,
      subtitle,
      list
    );

    matrix.appendChild(card);

  });

  matrix.style.display = "grid";

  matrix.style.gridTemplateColumns =
    "repeat(auto-fit, minmax(min(100%, 280px), 1fr))";

  matrix.style.gap = "16px";
  matrix.style.margin = "24px 0";

  parent.appendChild(matrix);

}

/* END DISPLAY SWOT MATRIX */
  /* PERSONALIZED STRATEGIC RECOMMENDATIONS */

function generateRecommendations() {

  const baseline = calculateResults();

  const results = state.quarterResults;

  const recommendations = [];

  /* 01. CASH MANAGEMENT */

  if (state.cashBalance < 15000) {

    recommendations.push({

      priority: "Critical",

      category: "Financial Management",

      title: "Protect your cash reserves",

      issue:
        `Your business finished with ${money(state.cashBalance)} in available cash.`,

      alternative:
        "Reduce discretionary spending, preserve more initial capital and prioritize investments that support near-term profitability.",

      action:
        "Aim to maintain a cash reserve sufficient to cover at least one quarter of recurring operating expenses."

    });

  }

  /* 02. PRICING STRATEGY */

  if (
    results.some(q =>
      q.quarterlyPrice <= q.unitCost
    )
  ) {

    recommendations.push({

      priority: "Critical",

      category: "Pricing Strategy",

      title: "Correct negative unit economics",

      issue:
        "During at least one quarter, your selling price did not exceed the cost of fulfilling a sale.",

      alternative:
        "Increase prices, negotiate lower supplier costs or improve operational efficiency before pursuing additional sales.",

      action:
        "Calculate contribution per sale before launching discounts or promotional campaigns."

    });

  } else if (baseline.priceDemand < 0.50) {

    recommendations.push({

      priority: "High",

      category: "Pricing Strategy",

      title: "Reconsider your price positioning",

      issue:
        "Your initial effective selling price significantly reduced modeled customer demand.",

      alternative:
        "Test a more accessible price point or strengthen product differentiation to justify premium pricing.",

      action:
        "Compare expected contribution profit across several price points instead of maximizing selling price alone."

    });

  }

  /* 03. CAPITAL ALLOCATION */

  if (baseline.budgetAlignment < 75) {

    recommendations.push({

      priority: "High",

      category: "Resource Allocation",

      title: "Align spending with your competitive advantage",

      issue:
        `Your initial budget alignment was ${Math.round(baseline.budgetAlignment)}/100 under the simulation's scoring model.`,

      alternative:
        "Redirect capital toward the business functions that most directly support your chosen competitive strategy.",

      action:

        state.strategy === "cost" ||
        state.strategy === "focuscost"

          ? "Prioritize operational efficiency, technology and production cost control."

          : state.strategy === "different" ||
            state.strategy === "focusdifferent"

            ? "Prioritize product development, quality and differentiated brand positioning."

            : "Balance product value, operational efficiency and customer acquisition."

    });

  }

  /* 04. OPERATING CAPACITY */

  const unmetDemand = results.reduce(

    (sum, q) => sum + q.unfulfilledDemand,

    0

  );

  if (unmetDemand > 0) {

    recommendations.push({

      priority: "High",

      category: "Operations",

      title: "Address your capacity constraints",

      issue:
        `Your business could not fulfill ${unmetDemand.toLocaleString()} potential sales across completed quarters.`,

      alternative:
        "Consider expanding production capacity, improving operational processes or using technology to increase efficiency.",

      action:
        "Compare the additional contribution profit from fulfilling more orders against the cost of expansion before investing."

    });

  }

  /* 05. UNUSED CAPACITY */

  const totalCapacity = results.reduce(

    (sum, q) => sum + q.capacity,

    0

  );

  const totalSales = results.reduce(

    (sum, q) => sum + q.unitsSold,

    0

  );

  const utilization = totalCapacity > 0

    ? totalSales / totalCapacity

    : 0;

  if (
    totalCapacity > 0 &&
    utilization < 0.50
  ) {

    recommendations.push({

      priority: "High",

      category: "Demand Management",

      title: "Improve demand before expanding",

      issue:
        `Your average capacity utilization was approximately ${(utilization * 100).toFixed(1)}%.`,

      alternative:
        "Strengthen customer acquisition and product positioning instead of immediately investing in additional infrastructure.",

      action:
        "Improve sales utilization before committing capital to further capacity expansion."

    });

  }

  /* 06. CUSTOMER SATISFACTION */

  if (state.customerSatisfaction < 75) {

    recommendations.push({

      priority: "High",

      category: "Customer Experience",

      title: "Strengthen customer relationships",

      issue:
        `Your final customer satisfaction score was ${state.customerSatisfaction}/100.`,

      alternative:
        "Improve product reliability, customer service and loyalty initiatives to strengthen customer retention.",

      action:
        "Identify recurring customer pain points and prioritize improvements that encourage repeat purchases."

    });

  }

  /* 07. BRAND AWARENESS */

  if (state.brandAwareness < 50) {

    recommendations.push({

      priority: "Medium",

      category: "Marketing & Growth",

      title: "Build stronger brand visibility",

      issue:
        `Your final brand awareness score was ${state.brandAwareness}/100.`,

      alternative:
        "Explore targeted marketing, strategic partnerships and customer referral initiatives.",

      action:
        "Test marketing campaigns on a small scale and evaluate customer acquisition costs before increasing spending."

    });

  }

  /* 08. COMPETITIVE POSITIONING */

  if (
    !baseline.market.suitable.includes(
      state.strategy
    )
  ) {

    recommendations.push({

      priority: "High",

      category: "Competitive Strategy",

      title: "Reevaluate your market positioning",

      issue:
        "Your chosen competitive strategy does not strongly align with your selected market under the simulation assumptions.",

      alternative:
        "Consider repositioning your offering or selecting a customer segment that better values your competitive advantage.",

      action:
        "Define why customers should choose your business over competing alternatives."

    });

  }

  /* 09. PROFITABLE GROWTH */

  if (

    state.cumulativeProfit > 0 &&

    state.cashBalance >= 30000

  ) {

    recommendations.push({

      priority: "Growth",

      category: "Business Expansion",

      title: "Reinvest profits selectively",

      issue:
        `Your business generated ${money(state.cumulativeProfit)} in overall profit and retained a positive cash position.`,

      alternative:
        "Explore expansion opportunities while protecting liquidity and existing customer relationships.",

      action:
        "Evaluate incremental returns before investing in new markets, products or additional capacity."

    });

  }

  /* FALLBACK RECOMMENDATION */

  if (!recommendations.length) {

    recommendations.push({

      priority: "Medium",

      category: "Strategic Development",

      title: "Continue refining your business model",

      issue:
        "No major strategic weakness was identified by the current assessment thresholds.",

      alternative:
        "Test different combinations of pricing, investment allocation and competitive responses.",

      action:
        "Compare multiple simulations to understand which decisions produce more resilient outcomes."

    });

  }

  /* PRIORITIZE RECOMMENDATIONS */

  const priorityOrder = {

    Critical: 0,

    High: 1,

    Medium: 2,

    Growth: 3

  };

  return recommendations.sort(

    (a, b) =>

      priorityOrder[a.priority] -

      priorityOrder[b.priority]

  );

}

/* END PERSONALIZED STRATEGIC RECOMMENDATIONS */
  /* DISPLAY PERSONALIZED RECOMMENDATIONS */

function renderRecommendations(parent) {

  const recommendations = generateRecommendations();

  parent.appendChild(
    element(
      "h3",
      "bb-section-heading",
      "07. Your Strategic Improvement Plan"
    )
  );

  parent.appendChild(
    element(
      "p",
      "bb-intro",
      "Explore personalized recommendations based on your business decisions and financial performance."
    )
  );

  const priorityColors = {

    Critical: "#E6D3D0",

    High: "#E4D8C2",

    Medium: "#D4DEE4",

    Growth: "#D0DDC7"

  };

  const container = element(
    "div",
    "bb-recommendations"
  );

  recommendations.forEach((item, index) => {

    const card = element(
      "details",
      "bb-recommendation-card"
    );

    card.style.background =
      priorityColors[item.priority];

    card.style.color = "#344537";
    card.style.borderRadius = "10px";
    card.style.padding = "20px";
    card.style.marginBottom = "12px";

    /* COLLAPSIBLE HEADING */

    const summary = element(
      "summary",
      "bb-recommendation-summary"
    );

    summary.style.cursor = "pointer";
    summary.style.fontWeight = "600";
    summary.style.lineHeight = "1.6";

    summary.textContent =
      item.priority.toUpperCase() +
      " — " +
      item.title;

    card.appendChild(summary);

    /* DETAILED RECOMMENDATION */

    const content = element(
      "div",
      "bb-recommendation-content"
    );

    content.style.paddingTop = "18px";

    const category = element(
      "p",
      "bb-kicker",
      item.category.toUpperCase()
    );

    content.appendChild(category);

    const sections = [

      [
        "What your results reveal",
        item.issue
      ],

      [
        "What you could do differently",
        item.alternative
      ],

      [
        "Your next action",
        item.action
      ]

    ];

    sections.forEach(([heading, text]) => {

      const block = element("div", "");

      block.style.borderTop =
        "1px solid rgba(52, 69, 55, 0.20)";

      block.style.padding = "16px 0";

      const title = element(
        "h4",
        "",
        heading
      );

      const description = element(
        "p",
        "",
        text
      );

      description.style.lineHeight = "1.8";
      description.style.fontSize = "14px";

      block.append(
        title,
        description
      );

      content.appendChild(block);

    });

    card.appendChild(content);

    /* OPEN FIRST RECOMMENDATION */

    card.open = index === 0;

    container.appendChild(card);

  });

  parent.appendChild(container);

}

/* END DISPLAY PERSONALIZED RECOMMENDATIONS */
  /* BUSINESS SIMULATION HISTORY */

const brandHistoryKey = "strategyLab.brandHistory.v1";

function getBrandHistory() {

  try {

    const saved = JSON.parse(
      localStorage.getItem(brandHistoryKey) || "[]"
    );

    return Array.isArray(saved) ? saved : [];

  } catch {

    return [];

  }

}

function saveBrandAttempt() {

  if (!state.simulationCompleted) return null;

  if (state.savedAttempt) {
    return state.savedAttempt;
  }

  const history = getBrandHistory();

  const baseline = calculateResults();

  const attempt = {

    id: typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : Date.now().toString(36) +
        Math.random().toString(36).slice(2),

    attemptNumber: history.length + 1,

    completedAt: new Date().toISOString(),

    brandName: state.name.trim(),

    industry: industries.find(
      i => i[0] === state.industry
    )[1],

    audience: baseline.audience.title,

    businessModel: baseline.model.title,

    market: baseline.market.title,

    strategy: strategies.find(
      s => s.id === state.strategy
    ).title,

    initialCapital: 100000,

    capitalInvested: baseline.totalInvestment,

    budgetAllocation: {...state.customBudget},

    sellingPrice: state.sellingPrice,

    revenue: state.cumulativeRevenue,

    expenses: state.cumulativeExpenses,

    profit: state.cumulativeProfit,

    roi: state.cumulativeProfit / 100000 * 100,

    endingCash: state.cashBalance,

    completedQuarters: state.quarterResults.length,

    strategyScore: baseline.score,

    brandAwareness: state.brandAwareness,

    customerSatisfaction: state.customerSatisfaction,

    activeCustomers: state.activeCustomers,

    quarterResults: state.quarterResults.map(
      q => ({...q})
    ),

    swot: generateSWOT(),

    recommendations: generateRecommendations()

  };

  history.push(attempt);

  try {

    localStorage.setItem(
      brandHistoryKey,
      JSON.stringify(history)
    );

    state.savedAttempt = attempt;

    return attempt;

  } catch {

    console.warn(
      "Business history could not be saved."
    );

    return null;

  }

}

/* END BUSINESS SIMULATION HISTORY */
  /* RETURNING FOUNDER DASHBOARD */

function renderFounderDashboard() {

  playArea.replaceChildren();

  const history = getBrandHistory();

  const panel = element(
    "section",
    "bb-panel bb-founder-dashboard"
  );

  panel.append(

    element(
      "div",
      "bb-kicker",
      "THE STRATEGY LAB / YOUR FOUNDER'S JOURNEY"
    ),

    element(
      "h2",
      "bb-title",
      history.length > 0
        ? "Welcome back, founder."
        : "Your entrepreneurial journey starts here."
    ),

    element(
      "p",
      "bb-intro",
      "Build businesses, experiment with different strategies and discover how your decisions influence financial performance."
    )

  );

  /* RETURNING PLAYER STATISTICS */

  if (history.length > 0) {

    const bestROI = Math.max(
      ...history.map(item => item.roi)
    );

    const highestProfit = Math.max(
      ...history.map(item => item.profit)
    );

    const averageScore = Math.round(

      history.reduce(
        (sum, item) => sum + item.strategyScore,
        0
      ) / history.length

    );

    const profitableBusinesses = history.filter(
      item => item.profit > 0
    ).length;

    const metrics = element(
      "div",
      "bb-metrics"
    );

    const values = [

      ["Recorded Attempts",
        history.length.toString()],

      ["Best ROI",
        `${bestROI.toFixed(1)}%`],

      ["Highest Net Profit / Loss",
        money(highestProfit)],

      ["Average Strategy Score",
        `${averageScore}/100`],

      ["Profitable Businesses",
        `${profitableBusinesses}/${history.length}`],

      ["Completed Financial Years",
        history.filter(
          item => item.completedQuarters === 4
        ).length.toString()]

    ];

    values.forEach(([label, value]) => {

      const card = element(
        "div",
        "bb-metric"
      );

      card.append(

        element("span", "", label),

        element("strong", "", value)

      );

      metrics.appendChild(card);

    });

    panel.appendChild(metrics);

    /* PREVIOUS BUSINESS ATTEMPTS */

    panel.appendChild(

      element(
        "h3",
        "bb-section-heading",
        "Your Previous Businesses"
      )

    );

    history.slice().reverse().forEach(attempt => {

      const card = element(
        "details",
        "bb-result-detail bb-history-card"
      );

      card.style.background = "#DCE4D4";

      const summary = element(
        "summary",
        "",
        `Attempt ${attempt.attemptNumber} — ${attempt.brandName}`
      );

      summary.style.cursor = "pointer";
      summary.style.fontWeight = "600";
      summary.style.padding = "10px 0";

      const content = element("div", "");

      content.append(

        element(
          "p",
          "bb-kicker",
          new Date(
            attempt.completedAt
          ).toLocaleString()
        ),

        element(
          "p",
          "",
          attempt.industry
        ),

        element(
          "p",
          "",
          "Business Model: " + attempt.businessModel
        ),

        element(
          "p",
          "",
          "Competitive Strategy: " + attempt.strategy
        ),

        element(
          "p",
          "",
          `Completed Quarters: ${attempt.completedQuarters}/4`
        )

      );

      const attemptMetrics = element(
        "div",
        "bb-metrics"
      );

      const attemptValues = [

        ["Revenue", money(attempt.revenue)],

        ["Net Profit / Loss", money(attempt.profit)],

        ["ROI", `${attempt.roi.toFixed(1)}%`],

        ["Ending Cash", money(attempt.endingCash)],

        ["Strategy Score", `${attempt.strategyScore}/100`],

        ["Customer Satisfaction",
          `${attempt.customerSatisfaction}/100`]

      ];

      attemptValues.forEach(([label, value]) => {

        const metric = element(
          "div",
          "bb-metric"
        );

        metric.append(

          element("span", "", label),

          element("strong", "", value)

        );

        attemptMetrics.appendChild(metric);

      });

      content.appendChild(attemptMetrics);

      card.append(
        summary,
        content
      );

      panel.appendChild(card);

    });

  }

  /* GAME INFORMATION */

  const info = element(
    "div",
    "bb-result-detail"
  );

  info.style.background = "#DDD2BF";

  info.append(

    element(
      "h3",
      "",
      "Your Next Business Challenge"
    ),

    element(
      "p",
      "",
      "Starting capital: $100,000"
    ),

    element(
      "p",
      "",
      "Simulation period: Four financial quarters, unless financial distress ends the simulation early."
    ),

    element(
      "p",
      "",
      "Randomized market events, interactive pricing, capital allocation and personalized strategic analysis."
    )

  );

  panel.appendChild(info);

  /* NAVIGATION */

  const actions = element(
    "div",
    "bb-actions"
  );

  actions.appendChild(

    button(

      history.length > 0
        ? "Build another business →"
        : "Launch my first business →",

      () => {

        reset();

        render();

      }

    )

  );

  actions.appendChild(

    button(
      "All games ←",
      allGames,
      true
    )

  );

  panel.appendChild(actions);

  panel.appendChild(

    element(
      "p",
      "bb-disclaimer",
      "Your business history is stored locally on this browser."
    )

  );

  playArea.appendChild(panel);

}

/* END RETURNING FOUNDER DASHBOARD */
  function resultDetail(parent, heading, body) {

  const block = element(
    "details",
    "bb-result-detail bb-analysis-card"
  );

  const summary = element(
    "summary",
    "bb-analysis-summary",
    heading
  );

  const content = element(
    "div",
    "bb-analysis-content"
  );

  content.appendChild(
    element("p", "", body)
  );

  block.append(
    summary,
    content
  );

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

