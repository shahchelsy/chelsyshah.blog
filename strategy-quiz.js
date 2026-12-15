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
        'You explore what could be.',

      meaning:
        'Your choices tend toward reframing problems, discovering new opportunities and imagining alternatives.',

      strength:
        'Finding new directions when existing approaches lose momentum.',

      blindSpot:
        'New possibilities can compete with finishing the work already underway.',

      advice:
        'Choose one promising idea, define a small test and set a date to review it.',

      underPressure:
        'You may look for a different direction when the original plan stops working.'
    },

    analyst: {
      title: 'The Analyst',

      subtitle:
        'You explore what the evidence suggests.',

      meaning:
        'Your choices tend toward investigating assumptions, comparing alternatives and reducing uncertainty.',

      strength:
        'Recognizing patterns and making decisions with explicit evidence.',

      blindSpot:
        'Additional research can consume the time available to act.',

      advice:
        'Define what evidence is sufficient before researching, then set a decision deadline.',

      underPressure:
        'You may seek the most relevant information before choosing a response.'
    },

    risk: {
      title: 'The Pioneer',

      subtitle:
        'You explore what happens when you try.',

      meaning:
        'Your choices tend toward small experiments, practical learning and adapting to new information.',

      strength:
        'Creating momentum and learning from real-world feedback.',

      blindSpot:
        'Repeated experiments can consume resources without a clear learning goal.',

      advice:
        'Set a spending limit and a success criterion before each experiment.',

      underPressure:
        'You may prefer a reversible action that generates immediate feedback.'
    },

    mastermind: {
      title: 'The Architect',

      subtitle:
        'You explore how the pieces fit together.',

      meaning:
        'Your choices tend toward coordinating resources, sequencing work and building reliable systems.',

      strength:
        'Making complex projects manageable through structure and coordination.',

      blindSpot:
        'A well-organized plan can become too rigid when conditions change.',

      advice:
        'Build review points into your plan so you can change course without rebuilding everything.',

      underPressure:
        'You may focus on priorities, dependencies and responsibilities.'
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

      /* Result analysis helper */

      function detail(label, text) {

        const b = el(

          'div',

          'sq-result-detail'

        );

        b.append(

          el('h3', '', label),

          el('p', '', text)

        );

        p.append(b);

      }

      /* Individual personality result */

      if (!blend) {

        detail(

          'Your strategic instinct',

          profiles[main].meaning

        );

        detail(

          'Your greatest strength',

          profiles[main].strength

        );

        detail(

          'Your strategic blind spot',

          profiles[main].blindSpot

        );

        detail(

          'How you respond under pressure',

          profiles[main].underPressure

        );

        detail(

          'Your next move',

          profiles[main].advice

        );

        const seconds = payload.secondary

          .map(t => profiles[t].title)

          .join(' / ');

        detail(

          'Secondary style',

          seconds

        );

      } else {

        /* Blended personality result */

        s.near.forEach(t => {

          const x = profiles[t];

          detail(

            x.title,

            `${x.strength} Watch for: ${x.blindSpot} Try this: ${x.advice}`

          );

        });

      }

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

        start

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
