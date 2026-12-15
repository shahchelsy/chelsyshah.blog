/* ==================================================
   THE STRATEGY LAB 2.0
   ChelsyShah.blog
   Game 01: What Kind of Strategist Are You?
   ================================================== */

(() => {
  'use strict';

  const types = [
    'visionary',
    'analyst',
    'risk',
    'mastermind'
  ];

  /* ================================================
     01. QUESTION BANK
     ================================================ */

  const bank = [
    [
      'The unexpected invitation',
      'A collaborator offers you a promising project, but you already have a full schedule.',
      'Sketch a new concept that could combine both projects.',
      'Ask for examples of past results before deciding.',
      'Try a small collaboration over the weekend.',
      'Negotiate a schedule and divide responsibilities.'
    ],
    [
      'The disappearing trend',
      'A product category you were excited about is suddenly losing attention.',
      'Explore a different audience that might still value it.',
      'Compare repeat purchases with the decline in interest.',
      'Test a new version with a small group this week.',
      'Reduce the commitment and redirect the team to existing work.'
    ],
    [
      'The group trip',
      'Four friends want different things from a three-day trip.',
      'Suggest a destination none of you has considered.',
      'Compare travel times and costs for the shortlisted places.',
      'Book a flexible activity and see where the day leads.',
      'Create a loose itinerary with time for each preference.'
    ],
    [
      'The limited budget',
      'You have $500 for a small creative project and cannot fund everything.',
      'Spend it developing a distinctive concept.',
      'Spend it learning which version people would pay for.',
      'Fund a small public launch to see what happens.',
      'Divide it between essential production and delivery needs.'
    ],
    [
      'The difficult feedback',
      'A first draft gets mixed reactions from people you trust.',
      'Reimagine the direction around the most interesting reaction.',
      'Look for recurring criticism across the feedback.',
      'Publish a revised version to a small audience.',
      'Turn the feedback into a prioritized revision schedule.'
    ],
    [
      'The crowded market',
      'Three similar brands launch just before your own project.',
      'Find a new positioning that changes how people see the category.',
      'Compare their prices, audiences and customer reviews.',
      'Launch a limited edition while attention is high.',
      'Adjust the launch sequence around your strongest existing assets.'
    ],
    [
      'The missed deadline',
      'A teammate cannot deliver their part two days before a deadline.',
      'Reframe the deliverable around a different creative direction.',
      'Identify which missing pieces affect the outcome most.',
      'Make a workable substitute with what is available.',
      'Redistribute tasks and renegotiate the scope.'
    ],
    [
      'The quiet launch',
      'A new project receives far less attention than you expected.',
      'Explore whether a different story would resonate.',
      'Review where visitors stopped engaging.',
      'Try a different channel with a small experiment.',
      'Rework the launch calendar and assign follow-up tasks.'
    ],
    [
      'The unexpected windfall',
      'Your side project earns an extra $2,000 beyond expectations.',
      'Develop a related offering you have been imagining.',
      'Investigate which investment could improve repeat sales.',
      'Fund a short experiment in an unfamiliar market.',
      'Build a reserve and clear the most pressing bottleneck.'
    ],
    [
      'The competing ideas',
      'Two equally experienced teammates disagree about the next direction.',
      'Look for a third concept that borrows from both.',
      'Agree on criteria and compare the proposals.',
      'Run two small trials and learn from the reactions.',
      'Divide the work into phases that accommodate both approaches.'
    ],
    [
      'The new city',
      'You have one free afternoon in a city you have never visited.',
      'Explore a neighborhood known for unusual creative spaces.',
      'Choose a few places based on reviews and opening hours.',
      'Follow an interesting street and make choices as you go.',
      'Plan a route that fits several activities into the afternoon.'
    ],
    [
      'The tempting partnership',
      'A popular creator wants to collaborate, but their audience differs from yours.',
      'Imagine a joint concept that appeals to both communities.',
      'Ask for audience and engagement information first.',
      'Agree to a small one-off collaboration.',
      'Define deliverables and a clear division of costs.'
    ],
    [
      'The expensive mistake',
      'A project has consumed half its budget without producing the expected outcome.',
      'Consider a different use for what has already been built.',
      'Review the assumptions that led to the spending.',
      'Try a low-cost alternative before committing more.',
      'Freeze nonessential spending and revise the remaining plan.'
    ],
    [
      'The growing team',
      'Your small project needs help, but you can only bring in one person.',
      'Choose someone who introduces a perspective you lack.',
      'Choose someone whose past work addresses a measured gap.',
      'Choose someone comfortable testing unfamiliar approaches.',
      'Choose someone who can own a recurring operational responsibility.'
    ],
    [
      'The next chapter',
      'A project is stable and successful, and you have room for one new initiative.',
      'Explore an adjacent audience with an unmet need.',
      'Study the existing results for the largest improvement opportunity.',
      'Pilot a new format with a limited commitment.',
      'Strengthen the systems needed to support future growth.'
    ]
  ];

  /* ================================================
     02. PERSONALITY PROFILES
     ================================================ */

const profiles = {

  visionary: {

    title: 'The Visionary',

    subtitle:
      'You see possibilities where others see limitations.',

    meaning:
      'Your responses suggest that you naturally approach situations through possibility, imagination and long-term potential. Rather than accepting a problem exactly as it is presented, you tend to question whether it could be approached differently. You may be particularly drawn to emerging opportunities, unexplored markets and ideas that challenge conventional thinking. Your strategic instinct is less about optimizing what already exists and more about imagining what could exist instead.',

    decisionMaking:
      'You tend to evaluate decisions according to their future potential rather than their immediate convenience. When presented with several alternatives, you may gravitate toward the option that creates new possibilities or differentiates an idea from existing solutions. This can help you recognize opportunities early, although enthusiasm for future potential may occasionally outweigh practical constraints.',

    strength:
      'Your core strategic strengths include creative problem-solving, identifying unmet needs, recognizing emerging opportunities and reframing challenges. You may be particularly effective when an existing approach has stopped producing results or when differentiation is essential. Your ability to connect seemingly unrelated ideas can also support innovation and distinctive positioning.',

    blindSpot:
      'Your attraction to new possibilities may make it difficult to maintain focus on a single direction. You may underestimate the time, financial resources or operational discipline required to execute an idea. There is also a risk of abandoning a promising project too early when another opportunity appears more exciting.',

    underPressure:
      'When circumstances become unpredictable, you may respond by searching for an alternative direction rather than defending the original plan. This flexibility can create valuable opportunities during periods of disruption. However, changing direction repeatedly without evaluating the underlying problem may create uncertainty for yourself and others.',

    leadership:
      'Your leadership approach may center on communicating a compelling vision, encouraging independent thinking and helping others understand the bigger picture. You may motivate teams through inspiration rather than strict processes. To become more effective, translate your vision into specific responsibilities, timelines and measurable outcomes.',

    business:
      'As a founder, you may naturally prioritize innovation, brand identity, differentiation and emerging consumer needs. You might be drawn toward introducing a distinctive product or creating a new category rather than competing primarily through price. Your challenge would be converting creative differentiation into consistent customer demand, sustainable margins and reliable execution.',

    riskManagement:
      'You may be comfortable pursuing opportunities whose outcomes are not fully predictable, especially when the potential upside is compelling. Strengthen this approach by establishing financial limits, testing assumptions and identifying the conditions under which an idea should be revised or discontinued.',

    collaborator:
      'An Analyst may complement your ability to imagine opportunities by evaluating evidence and commercial feasibility. An Architect may help translate your ideas into timelines, resource allocations and repeatable systems. These are complementary working styles rather than fixed compatibility rules.',

    advice:
      'Select one promising idea and define a measurable objective. Validate demand before committing substantial resources. Establish a clear budget, identify the most important assumptions and set a deadline for reviewing progress. Practice completing existing initiatives before pursuing additional opportunities.',

    actions: [
      'Create a one-page execution plan for your next idea.',
      'Test customer interest before investing heavily.',
      'Define three measurable milestones.',
      'Review financial feasibility alongside creative potential.',
      'Maintain a list of future ideas without pursuing all of them immediately.'
    ]

  },

  analyst: {

    title: 'The Analyst',

    subtitle:
      'You find clarity in complexity.',

    meaning:
      'Your responses suggest that you naturally approach decisions through evidence, comparison and structured reasoning. You tend to seek an understanding of why something is happening before deciding how to respond. Rather than relying entirely on intuition, you may feel more comfortable when assumptions can be examined and alternatives can be compared. Your strategic instinct is to reduce uncertainty through meaningful information.',

    decisionMaking:
      'You may prefer to identify relevant variables, evaluate trade-offs and understand the potential consequences of each alternative. Your decisions are likely to emphasize consistency and justification. This approach can reduce avoidable mistakes, although situations with incomplete information may require you to act before every question has been answered.',

    strength:
      'Your core strategic strengths include recognizing patterns, evaluating performance, identifying inconsistencies and separating assumptions from evidence. You may be particularly effective when decisions involve financial implications, competing priorities or complex information. Your approach can help organizations understand what is working, what is not working and why.',

    blindSpot:
      'Your desire for additional information may occasionally delay decisions beyond the point at which further research is useful. You may also give measurable factors more attention than qualitative considerations such as consumer emotion, brand perception or creative potential. Not every meaningful opportunity can be evaluated through historical data alone.',

    underPressure:
      'When faced with uncertainty, you may focus on identifying the underlying cause of a problem before taking action. This can prevent impulsive decisions and help establish clear priorities. However, rapidly changing situations may require a provisional response before complete information becomes available.',

    leadership:
      'Your leadership approach may emphasize clarity, accountability and informed discussion. You may encourage team members to explain their reasoning and support proposals with relevant evidence. To strengthen this style, make room for experimentation and recognize that different teammates may contribute valuable insights that are not immediately quantifiable.',

    business:
      'As a founder, you may naturally prioritize market research, pricing analysis, customer acquisition costs, profitability and performance measurement. You might be effective at identifying inefficient spending or evaluating whether an initiative generates sufficient returns. Your challenge would be maintaining enough flexibility to pursue innovative opportunities when historical evidence is limited.',

    riskManagement:
      'You may prefer risks that can be estimated, compared and monitored. This can support responsible capital allocation, but excessive caution may cause you to overlook opportunities that cannot be fully quantified. Consider separating reversible decisions from irreversible commitments and applying different evidence requirements to each.',

    collaborator:
      'A Pioneer may complement your analytical strengths by encouraging timely experimentation. A Visionary may introduce possibilities that historical data alone would not reveal. Working with these perspectives can help balance evidence-based reasoning with innovation and action.',

    advice:
      'Before beginning research, define the exact decision you need to make and the information required to make it. Establish a decision deadline and an acceptable level of uncertainty. When evidence is incomplete, consider a small experiment rather than continuing research indefinitely.',

    actions: [
      'Set a specific deadline for important decisions.',
      'Identify which information would genuinely change your choice.',
      'Use small experiments to investigate unknowns.',
      'Include qualitative customer feedback in your analysis.',
      'Evaluate the opportunity cost of delaying action.'
    ]

  },

  risk: {

    title: 'The Pioneer',

    subtitle:
      'You discover opportunities through action.',

    meaning:
      'Your responses suggest that you naturally approach uncertainty through experimentation, adaptability and practical experience. Rather than waiting for every variable to become predictable, you may prefer to take a manageable action and learn from its consequences. Your strategic instinct is to generate momentum and use real-world feedback to determine what happens next.',

    decisionMaking:
      'You may favor decisions that allow you to test an assumption without requiring a permanent commitment. When opportunities arise, you may be comfortable moving forward with incomplete information if the downside appears manageable. You often learn through interaction with the environment rather than relying exclusively on preparation.',

    strength:
      'Your core strategic strengths include adaptability, initiative, experimentation and responsiveness to changing circumstances. You may be particularly effective in unfamiliar environments where existing plans or historical information provide limited guidance. Your willingness to test alternatives can help uncover opportunities that more cautious approaches might overlook.',

    blindSpot:
      'Your preference for action may occasionally lead to experiments without clearly defined objectives. Multiple small commitments can accumulate into significant expenses, and enthusiasm for immediate momentum may distract from long-term priorities. Without a structured review process, valuable lessons from previous experiments may also be lost.',

    underPressure:
      'When circumstances change unexpectedly, you may prefer to take an immediate, reversible action rather than remain inactive while evaluating every possibility. This can be valuable in fast-moving environments. However, decisions made primarily to maintain momentum may create additional problems if their consequences are not considered.',

    leadership:
      'Your leadership approach may emphasize initiative, autonomy and learning through experience. You may encourage teammates to experiment and adapt rather than follow rigid procedures. To strengthen this approach, communicate clear boundaries, establish shared objectives and make sure successful experiments can be converted into repeatable processes.',

    business:
      'As a founder, you may naturally prioritize rapid product testing, market entry, customer feedback and emerging trends. You might be comfortable launching a limited product before developing a complete offering. Your challenge would be ensuring that customer growth and experimentation translate into sustainable unit economics, cash flow and long-term business stability.',

    riskManagement:
      'You may tolerate uncertainty when the potential learning or reward justifies it. This can support entrepreneurial decision-making, particularly when commitments are reversible. Strengthen your approach by defining maximum acceptable losses, maintaining emergency reserves and distinguishing calculated experimentation from unnecessary exposure.',

    collaborator:
      'An Architect may complement your adaptability by creating the systems necessary to sustain growth. An Analyst may help measure whether your experiments are producing meaningful results. These perspectives can support your momentum without requiring you to abandon your willingness to explore.',

    advice:
      'Treat every experiment as an investment with a defined objective, spending limit and review date. Record what worked, what failed and what should change before starting the next experiment. Build a financial reserve so that unsuccessful initiatives do not threaten your ability to pursue future opportunities.',

    actions: [
      'Define a measurable hypothesis before each experiment.',
      'Set a maximum spending limit.',
      'Document lessons from unsuccessful decisions.',
      'Maintain a financial or operational contingency reserve.',
      'Scale initiatives only after reviewing their results.'
    ]

  },

  mastermind: {

    title: 'The Architect',

    subtitle:
      'You turn complexity into coordinated action.',

    meaning:
      'Your responses suggest that you naturally approach decisions through structure, coordination and an understanding of how different elements influence one another. Rather than considering an opportunity in isolation, you may think about the resources, responsibilities and systems required to make it successful. Your strategic instinct is to turn individual ideas and activities into a coherent direction.',

    decisionMaking:
      'You may evaluate alternatives according to their practical implications, dependencies and alignment with broader objectives. When several priorities compete for attention, you may prefer to establish a sequence that makes effective use of available resources. Your approach emphasizes making decisions work together rather than optimizing each decision independently.',

    strength:
      'Your core strategic strengths include resource coordination, prioritization, operational planning and identifying dependencies. You may be particularly effective when a project involves multiple stakeholders or competing objectives. Your ability to establish structure can help transform promising ideas into consistent and sustainable outcomes.',

    blindSpot:
      'Your preference for coordination and planning may occasionally result in unnecessary complexity. You may spend too much time developing systems for situations that require a simpler response. There is also a risk of becoming attached to an existing plan when changing circumstances call for experimentation or a different direction.',

    underPressure:
      'When faced with disruption, you may focus on identifying immediate priorities, reallocating responsibilities and protecting essential resources. This can create stability during uncertain periods. However, some situations require abandoning an existing structure rather than reorganizing it.',

    leadership:
      'Your leadership approach may emphasize clear responsibilities, coordination and accountability. You may help teams understand how their individual contributions support a shared objective. To strengthen this style, create enough flexibility for independent judgment and avoid introducing processes that restrict useful creativity or initiative.',

    business:
      'As a founder, you may naturally prioritize resource allocation, operational efficiency, supply chain reliability and sustainable growth. You might be particularly attentive to whether the different functions of a business support one another. Your challenge would be ensuring that organizational discipline does not come at the expense of innovation, responsiveness or customer excitement.',

    riskManagement:
      'You may prefer to anticipate dependencies, establish contingency plans and protect the resources required for long-term execution. This approach can improve resilience, although attempting to prepare for every possible outcome can consume unnecessary time and resources. Focus contingency planning on the risks that would have the greatest consequences.',

    collaborator:
      'A Visionary may complement your organizational strengths by introducing unconventional opportunities and creative directions. A Pioneer may encourage experimentation when existing processes are no longer effective. Together, these approaches can help balance structure with adaptability.',

    advice:
      'Develop systems that support progress rather than creating structure for its own sake. Review priorities regularly, remove unnecessary processes and distinguish decisions that require detailed planning from those that can be handled through a simple experiment.',

    actions: [
      'Identify the three most important strategic priorities.',
      'Remove one unnecessary process from your workflow.',
      'Schedule regular reviews of existing assumptions.',
      'Delegate decisions with clear objectives and boundaries.',
      'Reserve resources for experimentation and unexpected opportunities.'
    ]

  }

};

  /* ================================================
     03. RANDOMIZATION ENGINE
     ================================================ */

  function shuffle(items) {

    const a = [...items];

    for (let i = a.length - 1; i > 0; i--) {

      const j = Math.floor(
        Math.random() * (i + 1)
      );

      [a[i], a[j]] = [a[j], a[i]];

    }

    return a;

  }

  const questions = bank.map(
    ([title, prompt, ...labels], q) => ({

      title,

      prompt,

      options: labels.map((label, i) => ({

        label,

        primary: types[i],

        secondary:
          types[(i + 1 + q % 3) % 4]

      }))

    })
  );

  /* ================================================
     04. WEIGHTED SCORING ENGINE
     ================================================ */

  function score(picks) {

    const totals = Object.fromEntries(
      types.map(t => [t, 0])
    );

    picks.forEach(o => {

      totals[o.primary] += 3;

      totals[o.secondary] += 1;

    });

    const ranked = [...types].sort(
      (a, b) => totals[b] - totals[a]
    );

    const leaders = ranked.filter(
      t => totals[t] === totals[ranked[0]]
    );

    const near = ranked.filter(
      t => totals[ranked[0]] - totals[t] <= 3
    );

    const percentages = Object.fromEntries(

      types.map(t => [

        t,

        Math.round(
          100 * totals[t] / (4 * picks.length)
        )

      ])

    );

    return {
      totals,
      ranked,
      leaders,
      near,
      percentages
    };

  }

  /* ================================================
     05. INITIALIZE GAME
     ================================================ */

  function init() {

    const area = document.getElementById(
      'strategy-game-play-area'
    );

    const opener = document.getElementById(
      'open-strategist-quiz'
    );

    const chooser = document.querySelector(
      '#p-games .strategy-game-grid'
    );

    if (!area || !opener || !chooser) {
      return;
    }

    let run = [];

    let answers = [];

    let step = 0;

    /* ==============================================
       HELPER FUNCTIONS
       ============================================== */

    function el(tag, cls, text) {

      const n = document.createElement(tag);

      if (cls) {
        n.className = cls;
      }

      if (text !== undefined) {
        n.textContent = text;
      }

      return n;

    }

    function button(
      parent,
      label,
      fn,
      kind = ''
    ) {

      const b = el(
        'button',
        `sq-button ${kind}`,
        label
      );

      b.type = 'button';

      b.addEventListener('click', fn);

      parent.append(b);

      return b;

    }

    function panel(cls = '') {

      area.replaceChildren();

      const p = el(
        'section',
        `sq-panel ${cls}`
      );

      area.append(p);

      return p;

    }

    function heading(p, cls, text) {

      const h = el('h2', cls, text);

      h.tabIndex = -1;

      p.append(h);

      return h;

    }

    function focus(h) {

      h.focus({
        preventScroll: true
      });

    }

    /* ==============================================
       EXIT GAME
       ============================================== */

    function exit() {

      area.hidden = true;

      area.replaceChildren();

      chooser.style.display = '';

      opener.focus();

    }

    /* ==============================================
       START NEW QUIZ
       ============================================== */

    function start() {

      run = shuffle(questions).map(q => ({

        ...q,

        options: shuffle(q.options)

      }));

      answers = Array(run.length).fill(null);

      step = 0;

      render();

    }

    /* ==============================================
       INTRODUCTION SCREEN
       ============================================== */

    function intro() {

      chooser.style.display = 'none';

      area.hidden = false;

      const p = panel();
/* RETURNING PLAYER DASHBOARD */

let previousAttempts = [];

try {

  const saved = JSON.parse(
    localStorage.getItem(
      'strategyLab.quizHistory.v1'
    ) || '[]'
  );

  previousAttempts = Array.isArray(saved)
    ? saved
    : [];

} catch {

  previousAttempts = [];

}

if (previousAttempts.length > 0) {

  const latest =
    previousAttempts[previousAttempts.length - 1];

  const welcome = el(
    'div',
    'sq-result-detail'
  );

  welcome.style.background = '#DCE4D4';
  welcome.style.borderColor = '#AAB89F';

  welcome.append(

    el(
      'div',
      'sq-kicker',
      'YOUR STRATEGIC JOURNEY'
    ),

    el(
      'h3',
      '',
      'Welcome back, strategist.'
    ),

    el(
      'p',
      '',
      'Completed attempts: ' +
      previousAttempts.length
    ),

    el(
      'p',
      '',
      'Your latest profile: ' +
      latest.title
    ),

    el(
      'h4',
      '',
      'Your Previous Attempts'
    )

  );

  previousAttempts
    .slice()
    .reverse()
    .slice(0, 10)
    .forEach(item => {

      const entry = el('div', '');

      entry.style.padding = '16px 0';
      entry.style.borderTop =
        '1px solid #AAB89F';

      const date = new Date(
        item.completedAt
      ).toLocaleString();

      entry.append(

        el(
          'strong',
          '',
          'Attempt ' +
          item.attemptNumber +
          ' — ' +
          item.title
        ),

        el(
          'p',
          '',
          date
        )

      );

      welcome.append(entry);

    });

  welcome.append(

    el(
      'p',
      'sq-disclaimer',
      'Your attempt history is saved locally on this browser.'
    )

  );

  p.append(welcome);

}

/* END RETURNING PLAYER DASHBOARD */
      p.append(

        el(
          'div',
          'sq-kicker',
          'THE STRATEGY LAB / 01'
        )

      );

      const h = heading(

        p,

        'sq-title',

        'What kind of strategist are you?'

      );

      p.append(

        el(
          'p',
          'sq-intro',
          '15 decisions. No right answers. Choose what you would actually do, not what sounds most impressive.'
        )

      );

      const a = el('div', 'sq-actions');

      button(
        a,
        'Discover my style →',
        start
      );

      button(
        a,
        'All games ←',
        exit,
        'secondary'
      );

      p.append(a);

      focus(h);

    }

    /* ==============================================
       QUESTION SCREEN
       ============================================== */

    function render() {

      const q = run[step];

      const p = panel();

      p.append(

        el(

          'div',

          'sq-kicker',

          `THE STRATEGY LAB / ${String(
            step + 1
          ).padStart(2, '0')} OF ${run.length}`

        )

      );

      /* Progress bar */

      const track = el(
        'div',
        'sq-progress'
      );

      const fill = el(
        'div',
        'sq-progress-fill'
      );

      track.setAttribute(
        'role',
        'progressbar'
      );

      track.setAttribute(
        'aria-label',
        'Questions answered'
      );

      track.setAttribute(
        'aria-valuemin',
        '0'
      );

      track.setAttribute(
        'aria-valuemax',
        String(run.length)
      );

      function progress() {

        const n = answers.filter(Boolean).length;

        track.setAttribute(
          'aria-valuenow',
          String(n)
        );

        fill.style.width =
          `${100 * n / run.length}%`;

      }

      track.append(fill);

      progress();

      p.append(track);

      /* Question text */

      const h = heading(
        p,
        'sq-title',
        q.title
      );

      p.append(
        el(
          'p',
          'sq-intro',
          q.prompt
        )
      );

      const options = el(
        'div',
        'sq-options'
      );

      const actions = el(
        'div',
        'sq-actions'
      );

      let next;

      /* Answer choices */

      q.options.forEach(o => {

        const b = el(

          'button',

          `sq-option${
            answers[step] === o
              ? ' selected'
              : ''
          }`,

          o.label

        );

        b.type = 'button';

        b.setAttribute(

          'aria-pressed',

          String(answers[step] === o)

        );

        b.addEventListener('click', () => {

          answers[step] = o;

          for (const x of options.children) {

            x.classList.remove('selected');

            x.setAttribute(
              'aria-pressed',
              'false'
            );

          }

          b.classList.add('selected');

          b.setAttribute(
            'aria-pressed',
            'true'
          );

          next.disabled = false;

          progress();

        });

        options.append(b);

      });

      p.append(options);

      /* Back button */

      button(

        actions,

        '← Back',

        () => {

          if (step === 0) {

            intro();

          } else {

            step--;

            render();

          }

        },

        'secondary'

      );

      /* Continue button */

      next = button(

        actions,

        step === run.length - 1
          ? 'Reveal my profile →'
          : 'Continue →',

        () => {

          if (!answers[step]) {
            return;
          }

          if (step === run.length - 1) {

            result();

          } else {

            step++;

            render();

          }

        }

      );

      next.disabled = !answers[step];

      p.append(actions);

      focus(h);

    }

    /* ==============================================
       FINAL PERSONALITY RESULTS
       ============================================== */

    function result() {

      const s = score(answers);

      const main = s.ranked[0];

      const blend = s.near.length > 1;

      const primary = s.leaders.length === 1
        ? main
        : null;

      const title = blend

        ? (

          s.near.length === 2

            ? s.near.map(

                t => profiles[t].title.replace(
                  'The ',
                  ''
                )

              ).join(' + ')

            : 'The Multifaceted Strategist'

        )

        : profiles[main].title;

      /* Result data for Game 2 */

      const payload = {

        version: 2,

        primary,

        secondary: s.ranked.filter(

          t =>

            t !== primary &&

            s.totals[t] === Math.max(

              ...s.ranked

                .filter(x => x !== primary)

                .map(x => s.totals[x])

            )

        ),

        blend: s.near,

        scores: s.totals,

        percentages: s.percentages,

        title,

        completedAt:
          new Date().toISOString()

      };

      const p = panel('sq-result');

      p.append(

        el(

          'div',

          'sq-kicker',

          'YOUR STRATEGIC PROFILE'

        )

      );

      const h = heading(

        p,

        'sq-result-title',

        title

      );

      p.append(

        el(

          'p',

          'sq-result-subtitle',

          blend

            ? 'Your decisions draw on multiple strategic styles.'

            : profiles[main].subtitle

        )

      );

      /* Personality breakdown */

      const breakdown = el(

        'div',

        'sq-result-detail'

      );

      breakdown.append(

        el(

          'h3',

          '',

          'Your decision-making mix'

        )

      );

      types.forEach(t => {

        breakdown.append(

          el(

            'p',

            '',

            `${profiles[t].title} — ${s.percentages[t]}%`

          )

        );

        const track = el(

          'div',

          'sq-progress'

        );

        const fill = el(

          'div',

          'sq-progress-fill'

        );

        fill.style.width =
          `${s.percentages[t]}%`;

        track.setAttribute(

          'aria-hidden',

          'true'

        );

        track.append(fill);

        breakdown.append(track);

      });

      p.append(breakdown);
       /* STRATEGIC POTENTIAL RADAR CHART */

const dimensions = [
  { label: 'Entrepreneurship', weights: [4, 1, 4, 1] },
  { label: 'Business growth', weights: [2, 3, 2, 3] },
  { label: 'Operations', weights: [1, 3, 1, 5] },
  { label: 'Long-term planning', weights: [3, 2, 1, 4] },
  { label: 'Crisis management', weights: [1, 2, 4, 3] },
  { label: 'Financial strategy', weights: [1, 5, 1, 3] },
  { label: 'Innovation & creativity', weights: [5, 1, 3, 1] }
];

const potential = dimensions.map(d => {

  const weighted = types.reduce(
    (sum, t, i) =>
      sum + s.totals[t] * d.weights[i],
    0
  );

  const maximum = answers.length * (
    3 * Math.max(...d.weights) +
    [...d.weights].sort((a, b) => b - a)[1]
  );

  return {
    label: d.label,
    value: Math.round(100 * weighted / maximum)
  };

});

const graphBox = el(
  'div',
  'sq-result-detail'
);

graphBox.style.background = '#DCE4D4';

graphBox.append(
  el('h3', '', 'Your Strategic Blueprint'),
  el(
    'p',
    '',
    'Explore how your decision-making preferences align with seven strategic areas.'
  )
);

const ns = 'http://www.w3.org/2000/svg';

const svg = document.createElementNS(ns, 'svg');

svg.setAttribute('viewBox', '0 0 440 380');
svg.setAttribute('role', 'img');
svg.setAttribute('aria-label', 'Strategic alignment radar chart');

svg.style.width = '100%';
svg.style.maxWidth = '650px';
svg.style.display = 'block';
svg.style.margin = '24px auto';

const cx = 220;
const cy = 185;
const radius = 110;
const count = potential.length;

function point(i, value) {

  const angle = i * 2 * Math.PI / count;

  return [
    cx + radius * value * Math.sin(angle),
    cy - radius * value * Math.cos(angle)
  ];

}

function shape(tag, attrs) {

  const node = document.createElementNS(ns, tag);

  Object.entries(attrs).forEach(([k, v]) => {

    node.setAttribute(k, v);

  });

  svg.append(node);

  return node;

}

/* GRAPH GRID */

for (let level = 1; level <= 5; level++) {

  shape('polygon', {

    points: potential.map(
      (_, i) => point(i, level / 5).join(',')
    ).join(' '),

    fill: 'none',
    stroke: '#A8B39E',
    'stroke-width': 1

  });

}

/* GRAPH AXES AND LABELS */

potential.forEach((d, i) => {

  const [x, y] = point(i, 1);

  shape('line', {

    x1: cx,
    y1: cy,
    x2: x,
    y2: y,
    stroke: '#A8B39E',
    'stroke-width': 1

  });

  const [lx, ly] = point(i, 1.48);

  const label = shape('text', {

    x: lx,
    y: ly,
    'text-anchor': 'middle',
    'font-size': 10,
    fill: '#344537'

  });

  label.textContent = d.label;

  const number = shape('text', {

    x: lx,
    y: ly + 15,
    'text-anchor': 'middle',
    'font-size': 12,
    'font-weight': 600,
    fill: '#344537'

  });

  number.textContent = d.value + '/100';

});

/* PERSONALIZED GRAPH AREA */

shape('polygon', {

  points: potential.map(
    (d, i) => point(i, d.value / 100).join(',')
  ).join(' '),

  fill: '#718969',
  'fill-opacity': 0.35,
  stroke: '#344537',
  'stroke-width': 2.5

});

potential.forEach((d, i) => {

  const [x, y] = point(i, d.value / 100);

  const dot = shape('circle', {

    cx: x,
    cy: y,
    r: 4,
    fill: '#344537'

  });

  const tooltip = document.createElementNS(ns, 'title');

  tooltip.textContent = d.label + ': ' + d.value + '/100';

  dot.append(tooltip);

});

graphBox.append(svg);

const sortedPotential = [...potential].sort(
  (a, b) => b.value - a.value
);

graphBox.append(

  el(
    'h4',
    '',
    'Strongest Strategic Alignment'
  ),

  el(
    'p',
    '',
    sortedPotential[0].label +
    ' — ' +
    sortedPotential[0].value +
    '/100'
  ),

  el(
    'h4',
    '',
    'Potential Development Area'
  ),

  el(
    'p',
    '',
    sortedPotential[sortedPotential.length - 1].label +
    ' — ' +
    sortedPotential[sortedPotential.length - 1].value +
    '/100'
  ),

  el(
    'p',
    'sq-disclaimer',
    'These scores reflect strategic preference alignment under a custom weighting model. They do not predict future success or measure professional competence.'
  )

);

payload.strategicPotential = potential;
       /* SAVE COMPLETED QUIZ ATTEMPT */

const historyKey = 'strategyLab.quizHistory.v1';

let history = [];

try {

  const stored = JSON.parse(
    localStorage.getItem(historyKey) || '[]'
  );

  history = Array.isArray(stored) ? stored : [];

} catch {

  history = [];

}

const attempt = {

  id: typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Date.now().toString(36) +
      Math.random().toString(36).slice(2),

  attemptNumber: history.length + 1,

  title: payload.title,

  completedAt: new Date().toISOString(),

  scores: payload.scores,

  percentages: payload.percentages,

  strategicPotential: potential

};

history.push(attempt);

payload.attemptId = attempt.id;

payload.attemptNumber = attempt.attemptNumber;

try {

  localStorage.setItem(
    historyKey,
    JSON.stringify(history)
  );

} catch {

  console.warn('Attempt history could not be saved.');

}

/* END SAVE COMPLETED QUIZ ATTEMPT */

p.append(graphBox);

/* END STRATEGIC POTENTIAL RADAR CHART */

      /* Result analysis helper */

      function detail(label, text) {

  const b = el(
    'details',
    'sq-result-detail sq-accordion'
  );

  const summary = el(
    'summary',
    '',
    label
  );

  const content = el(
    'div',
    'sq-accordion-content'
  );

  content.append(
    el('p', '', text)
  );

  if (
    label === 'Strategic Identity' ||
    label === 'Understanding Your Blended Profile'
  ) {
    b.open = true;
  }

  b.append(summary, content);

  p.append(b);

}
      /* ============================================
   DETAILED PERSONALITY ANALYSIS
   ============================================ */

function showProfile(t) {

  const x = profiles[t];

  detail(
    'Strategic Identity',
    x.meaning
  );

  detail(
    'Your Decision-Making Style',
    x.decisionMaking
  );

  detail(
    'Your Core Strategic Strengths',
    x.strength
  );

  detail(
    'Your Strategic Blind Spots',
    x.blindSpot
  );

  detail(
    'How You Respond Under Pressure',
    x.underPressure
  );

  detail(
    'Your Leadership Style',
    x.leadership
  );

  detail(
    'Your Mindset as a Founder',
    x.business
  );

  detail(
    'Your Approach to Risk Management',
    x.riskManagement
  );

  detail(
    'Complementary Working Styles',
    x.collaborator
  );

  detail(
    'Your Personal Growth Strategy',
    x.advice
  );

  const actionBox = el(
    'div',
    'sq-result-detail'
  );

  actionBox.append(
    el(
      'h3',
      '',
      'Your 5-Step Action Plan'
    )
  );

  const list = el('ol', '');

  x.actions.forEach(action => {

    list.append(
      el('li', '', action)
    );

  });

  actionBox.append(list);

  p.append(actionBox);

}

/* ============================================
   BLENDED PERSONALITY COMBINATIONS
   ============================================ */

const combinations = {

  'analyst-visionary':
    'Your responses combine imaginative thinking with an interest in evidence and feasibility. You may enjoy discovering unconventional opportunities while also questioning whether they are commercially practical. Your challenge is balancing creative exploration with timely decisions.',

  'risk-visionary':
    'Your responses combine creative exploration with a willingness to experiment. You may enjoy discovering emerging opportunities and testing them quickly. Your challenge is maintaining enough focus and financial discipline to turn experimentation into sustainable progress.',

  'mastermind-visionary':
    'Your responses combine long-term imagination with structured execution. You may enjoy developing distinctive ideas while considering the systems needed to bring them to life. Your challenge is allowing sufficient flexibility when a carefully developed plan needs to change.',

  'analyst-risk':
    'Your responses combine evidence-based reasoning with practical experimentation. You may prefer to learn through measurable tests rather than relying exclusively on research or intuition. Your challenge is recognizing when additional experimentation has stopped generating meaningful information.',

  'analyst-mastermind':
    'Your responses combine analytical reasoning with structured coordination. You may naturally consider both the evidence behind a decision and the resources required to implement it. Your challenge is avoiding excessive preparation when a situation calls for creative exploration or immediate action.',

  'mastermind-risk':
    'Your responses combine structured planning with adaptability. You may appreciate systems that create stability while allowing opportunities for experimentation. Your challenge is determining when to follow an established process and when to depart from it.'

};

/* ============================================
   PERSONALIZED RESPONSE EVIDENCE
   ============================================ */

const evidenceBox = el(
  'div',
  'sq-result-detail'
);

evidenceBox.append(
  el(
    'h3',
    '',
    'What Your Decisions Reveal'
  ),

  el(
    'p',
    '',
    'Your profile is based on the strategic preferences reflected in your selected responses, including the following decisions.'
  )
);

const relevantStyles = blend
  ? s.near
  : [main];

const examples = answers
  .map((answer, index) => ({
    answer,
    question: run[index]
  }))
  .filter(item =>
    relevantStyles.includes(
      item.answer.primary
    )
  );

const selectedExamples = [];

relevantStyles.forEach(t => {

  const example = examples.find(
    item => item.answer.primary === t
  );

  if (example) {
    selectedExamples.push(example);
  }

});

examples.forEach(item => {

  if (
    selectedExamples.length < 4 &&
    !selectedExamples.includes(item)
  ) {
    selectedExamples.push(item);
  }

});

selectedExamples.forEach(item => {

  evidenceBox.append(

    el(
      'h4',
      '',
      item.question.title
    ),

    el(
      'p',
      '',
      'You chose: ' + item.answer.label
    ),

    el(
      'p',
      '',
      'This response contributed primarily to ' +
      profiles[item.answer.primary].title +
      ' dimension of your profile.'
    )

  );

});

p.append(evidenceBox);

/* ============================================
   INDIVIDUAL PERSONALITY RESULTS
   ============================================ */

if (!blend) {

  showProfile(main);

  const secondaryNames = payload.secondary

    .map(t => profiles[t].title)

    .join(' / ');

  detail(
    'Your Secondary Strategic Style',
    'Your next strongest dimension was ' +
    secondaryNames +
    '. This suggests that your decision-making ' +
    'may also draw on complementary approaches ' +
    'depending on the situation.'
  );

/* ============================================
   BLENDED PERSONALITY RESULTS
   ============================================ */

} else {

  const combinationKey = [...s.near]

    .sort()

    .join('-');

  const blendedAnalysis =

    combinations[combinationKey] ||

    'Your responses suggest that you draw on ' +
    'several strategic approaches rather than ' +
    'relying on one dominant style. You may adapt ' +
    'your approach depending on the nature of ' +
    'the decision, available information, ' +
    'resources and level of uncertainty. ' +
    'This variety can be valuable, although ' +
    'it is important to recognize which ' +
    'approach is most appropriate for each situation.';

  detail(

    'Understanding Your Blended Profile',

    blendedAnalysis

  );

  s.near.forEach(t => {

    const profile = profiles[t];

    detail(

      profile.title + ' — Strategic Influence',

      profile.meaning

    );

    detail(

      profile.title + ' — Decision-Making',

      profile.decisionMaking

    );

    detail(

      profile.title + ' — Core Strengths',

      profile.strength

    );

    detail(

      profile.title + ' — Potential Blind Spots',

      profile.blindSpot

    );

    detail(

      profile.title + ' — Leadership and Business',

      profile.leadership + ' ' + profile.business

    );

    detail(

      profile.title + ' — Risk Management',

      profile.riskManagement

    );

    detail(

      profile.title + ' — Growth Recommendations',

      profile.advice

    );

  });

  const actionBox = el(

    'div',

    'sq-result-detail'

  );

  actionBox.append(

    el(

      'h3',

      '',

      'Your Combined Strategic Action Plan'

    )

  );

  const list = el('ol', '');

  s.near.forEach(t => {

    profiles[t].actions

      .slice(0, 2)

      .forEach(action => {

        list.append(

          el('li', '', action)

        );

      });

  });

  actionBox.append(list);

  p.append(actionBox);

}

/* PLAYER REGISTRATION FORM */

const registration = el(
  'div',
  'sq-registration'
);

registration.innerHTML = `
  <div class="sq-registration-kicker">
    THE STRATEGY LAB / STAY CONNECTED
  </div>

  <h3>Your journey starts here.</h3>

  <p>
    Register your strategic profile and
    keep track of your journey.
  </p>

  <form id="sq-registration-form">

    <label for="sq-player-name">
      First name
    </label>

    <input
      id="sq-player-name"
      name="name"
      type="text"
      placeholder="Your first name"
      autocomplete="given-name"
      maxlength="80"
      required
    >

    <label for="sq-player-email">
      Email address
    </label>

    <input
      id="sq-player-email"
      name="email"
      type="email"
      placeholder="Your email address"
      autocomplete="email"
      maxlength="254"
      required
    >

    <label class="sq-consent">
      <input
        type="checkbox"
        name="marketingConsent"
      >
      I'd like to receive occasional
      research, strategy insights and
      website updates.
    </label>

    <p class="sq-privacy">
      Registration is optional. When connected,
      your name, email, quiz results and attempt
      details will be recorded by Strategy Lab.
      Marketing emails are optional.
    </p>

    <button
      type="submit"
      class="sq-register-button"
      disabled
    >
      Register my profile →
    </button>

    <p id="sq-registration-status"
       role="status">
      Registration will be available soon.
    </p>

  </form>
`;

graphBox.after(registration);

/* END PLAYER REGISTRATION FORM */
       
      /* Assessment disclaimer */

       
      p.append(

        el(

          'p',

          'sq-disclaimer',

          'For entertainment and self-reflection, not a validated personality or ability assessment. Percentages are rounded shares of quiz points, not probabilities or population rankings.'

        )

      );

      /* ============================================
         RESULT ACTIONS
         ============================================ */

      const actions = el(

        'div',

        'sq-actions'

      );

      const status = el(

        'p',

        'sq-intro',

        ''

      );

      status.setAttribute(

        'role',

        'status'

      );

      /* Replay */

      button(

        actions,

        'Play again ↻',

        intro

      );

      /* Return to games */

      button(

        actions,

        'All games ←',

        exit,

        'secondary'

      );

      /* Copy shareable result */

      button(

        actions,

        'Copy my result',

        async () => {

          const text =
            `My strategic profile: ${title}. Discover yours at https://chelsyshah.blog`;

          try {

            await navigator.clipboard.writeText(
              text
            );

            status.textContent =
              'Result copied.';

          } catch {

            window.prompt(

              'Copy your result:',

              text

            );

          }

        },

        'secondary'

      );

      /* Save personality for Game 2 */

      button(

        actions,

        'Save profile for Game 2',

        () => {

          try {

            localStorage.setItem(

              'strategyLab.profile.v2',

              JSON.stringify(payload)

            );

            status.textContent =
              'Profile saved on this browser.';

          } catch {

            status.textContent =
              'Browser storage is unavailable.';

          }

        },

        'secondary'

      );

      p.append(

        actions,

        status

      );

      focus(h);

    }

    /* Open game */

    opener.addEventListener(

      'click',

      intro

    );

  }

  /* ================================================
     06. LOAD GAME
     ================================================ */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      init,

      { once: true }

    );

  } else {

    init();

  }

})();
