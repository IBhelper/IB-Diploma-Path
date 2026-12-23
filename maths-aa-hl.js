(() => {
  "use strict";

  /*
   * IB Diploma Path — Mathematics: Analysis and Approaches HL
   * 2029 pathway edition.
   *
   * Mount with:
   *   window.IBMathsAAHL.open("#ib-maths-aa-hl-mount");
   *
   * Independent from the SL pathway and uses its own local-storage key.
   * The content is organised around the five AA topic areas. Check the
   * final topic-by-topic mapping against the complete IB 2029 subject guide.
   */

  const STORAGE_KEY = "ibhelper.mathsAA.hl.2029.pathway.v1";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Sequences, series, proof, counting and complex numbers",
      lessons: [
        [
          "Sequences and series",
          "A sequence is an ordered list of terms. For an arithmetic sequence, uₙ = u₁ + (n − 1)d. For a geometric sequence, uₙ = u₁rⁿ⁻¹. The finite geometric sum is Sₙ = u₁(1 − rⁿ)/(1 − r), for r ≠ 1. An infinite geometric series converges when |r| < 1, with sum S∞ = u₁/(1 − r).",
          "For 5, 8, 11, …, d = 3 and u₁₀ = 5 + 9(3) = 32."
        ],
        [
          "Exponentials and logarithms",
          "The laws of exponents simplify products, quotients and powers. Logarithms are inverse operations: logₐ(x) = y exactly when aʸ = x. Remember logₐ(xy) = logₐx + logₐy and logₐ(xʳ) = r logₐx. The natural logarithm ln x has base e.",
          "If 3ˣ = 81, then x = 4. If ln x = 2, then x = e²."
        ],
        [
          "Binomial theorem and counting",
          "For a non-negative integer n, (a + b)ⁿ = Σ C(n,r)aⁿ⁻ʳbʳ. The coefficient C(n,r) = n!/[r!(n − r)!]. Permutations count ordered arrangements; combinations count selections where order does not matter. Identify whether order matters before choosing a method.",
          "The coefficient of x² in (1 + 2x)⁴ is C(4,2)·2² = 24."
        ],
        [
          "Mathematical induction and algebraic proof",
          "A proof by induction has a base case, an inductive hypothesis, and an inductive step. Verify the statement at the first permitted integer, assume it holds for n = k, then use that assumption to prove it for n = k + 1. Keep each equality justified. This lesson focuses on proof structure and algebraic reasoning; use the current guide to confirm the exact assessed proof techniques.",
          "For 1 + 2 + … + n = n(n + 1)/2, the base case n = 1 is true. Assuming the formula for k, add k + 1 and simplify to (k + 1)(k + 2)/2."
        ],
        [
          "Complex numbers",
          "A complex number is z = a + bi, where i² = −1. Its conjugate is a − bi, its modulus is |z| = √(a² + b²), and its argument is the angle it makes with the positive real axis. The polar form is z = r(cos θ + i sin θ). Multiplication in polar form multiplies moduli and adds arguments.",
          "For z = 3 + 4i, |z| = 5 and its conjugate is 3 − 4i."
        ]
      ]
    },
    {
      id: "B",
      name: "Functions",
      subtitle: "Function structure, transformations, polynomials and rational models",
      lessons: [
        [
          "Function notation, domain and range",
          "A function assigns exactly one output to each input in its domain. The range is the set of outputs actually attained. When combining functions, check that the output of the first function is permitted as an input to the second. A graph can reveal intercepts, symmetry, intervals of increase/decrease and restrictions.",
          "For f(x) = √(x − 2), the real domain is x ≥ 2 and the range is y ≥ 0."
        ],
        [
          "Transformations and symmetry",
          "For y = f(x) + a the graph shifts vertically by a; y = f(x − a) shifts right by a. The graph y = af(x) is vertically scaled, while y = f(ax) is horizontally scaled by factor 1/|a|. A reflection in the x-axis is y = −f(x), and in the y-axis is y = f(−x).",
          "y = (x − 3)² + 2 is y = x² translated 3 units right and 2 up."
        ],
        [
          "Polynomial functions and equations",
          "A polynomial is a sum of terms with non-negative integer powers. Its degree and leading coefficient describe end behaviour. Roots are x-values for which f(x) = 0; repeated roots affect how the graph meets the x-axis. Use factorisation, the factor theorem and algebraic division where appropriate.",
          "If f(2) = 0, then (x − 2) is a factor of f(x)."
        ],
        [
          "Rational functions and asymptotes",
          "A rational function is a quotient of polynomials. Values that make the denominator zero are excluded from the domain, although a common factor may create a removable discontinuity. Vertical asymptotes often occur at non-removable denominator zeros; horizontal or oblique asymptotes describe end behaviour.",
          "For f(x) = 1/(x − 2), x = 2 is a vertical asymptote and y = 0 is a horizontal asymptote."
        ],
        [
          "Composite and inverse functions",
          "The composite function f∘g is defined by (f∘g)(x) = f(g(x)); order matters. To find an inverse, write y = f(x), rearrange for x, then exchange x and y. A function must be one-to-one on the chosen domain to have an inverse function. The graphs of f and f⁻¹ reflect across y = x.",
          "If f(x) = 2x + 5, then f⁻¹(x) = (x − 5)/2."
        ]
      ]
    },
    {
      id: "C",
      name: "Geometry and trigonometry",
      subtitle: "Radians, identities, triangle geometry and vectors",
      lessons: [
        [
          "Radians, arcs and sectors",
          "Radians measure angle using arc length divided by radius. In radians, arc length s = rθ and sector area A = ½r²θ. A full turn is 2π radians. Calculus formulas for trigonometric functions assume angles are measured in radians.",
          "A sector with r = 6 and θ = 0.5 has arc length s = 3."
        ],
        [
          "Trigonometric functions and equations",
          "Sine, cosine and tangent are periodic functions. Their exact values and graphs help solve equations over a stated interval. General solutions must include the periodic repeats, then be restricted to the interval in the question. Use inverse trigonometric functions carefully because their principal ranges are limited.",
          "For sin x = ½ on 0 ≤ x < 2π, x = π/6 or 5π/6."
        ],
        [
          "Trigonometric identities",
          "The Pythagorean identity is sin²x + cos²x = 1. Related identities include 1 + tan²x = sec²x and the double-angle formulas. To prove an identity, work on one side at a time, rewrite using known identities, and avoid assuming the result you are trying to prove.",
          "1 − cos²x = sin²x follows directly from sin²x + cos²x = 1."
        ],
        [
          "Triangle trigonometry and geometry",
          "The sine rule relates each side to the sine of its opposite angle. The cosine rule is useful when two sides and the included angle are known, or when all three sides are known. The area of a triangle is ½ab sin C. Sketching and labelling a diagram helps select the correct relationship.",
          "For a = 5, b = 7 and included angle C = 30°, area = ½(5)(7)sin30° = 8.75."
        ],
        [
          "Vectors and three-dimensional geometry",
          "A vector has magnitude and direction. In component form, vectors can be added, scaled and dotted. The scalar product a·b = |a||b|cosθ can find angles and test perpendicularity. A line in 3D can be represented as r = a + λd, where a is a position vector and d is a direction vector.",
          "For a = (1,2,0) and b = (2,−1,0), a·b = 2 − 2 = 0, so they are perpendicular."
        ]
      ]
    },
    {
      id: "D",
      name: "Probability and statistics",
      subtitle: "Distributions, conditional probability and statistical reasoning",
      lessons: [
        [
          "Descriptive statistics and data",
          "Summarise data using measures of centre and spread. The mean is sensitive to outliers, while the median is more resistant. Standard deviation measures spread around the mean. Interpret statistical summaries in context and distinguish a sample statistic from a population parameter.",
          "For 2, 4, 4, 10, the mean is 5 and the median is 4."
        ],
        [
          "Probability rules and conditional probability",
          "For events A and B, P(A∪B) = P(A) + P(B) − P(A∩B). Conditional probability is P(A|B) = P(A∩B)/P(B), when P(B) > 0. Independent events satisfy P(A∩B) = P(A)P(B). Use a tree diagram or table to organise multi-stage situations.",
          "If P(A∩B) = 0.12 and P(B) = 0.30, then P(A|B) = 0.40."
        ],
        [
          "Discrete random variables",
          "A discrete random variable takes countable values with an associated probability distribution. The probabilities sum to 1. The expected value is E(X) = ΣxP(X = x), and the variance can be found from E(X²) − [E(X)]². Interpret the expected value as a long-run average, not a guaranteed outcome.",
          "If X is 0 or 1 with equal probability, E(X) = 0.5."
        ],
        [
          "Binomial and normal distributions",
          "A binomial model applies when there is a fixed number of independent trials, two outcomes per trial, and constant success probability p. Its mean is np and variance is np(1 − p). A normal model is continuous, symmetric and described by its mean μ and standard deviation σ. Standardise with z = (x − μ)/σ.",
          "For X ~ B(10, 0.3), E(X) = 3 and Var(X) = 2.1."
        ],
        [
          "Statistical modelling and interpretation",
          "Choose a probability model only after checking its assumptions. Translate wording such as 'at least', 'more than' and 'no more than' into the correct event. State whether a probability is exact, approximate or model-based, and explain what the result means in the original context.",
          "For a discrete X, P(X ≥ 3) = 1 − P(X ≤ 2)."
        ]
      ]
    },
    {
      id: "E",
      name: "Calculus",
      subtitle: "Differentiation, integration, differential equations and series",
      lessons: [
        [
          "Limits and continuity",
          "A limit describes the value a function approaches as x approaches a point. Continuity at x = a requires f(a) to exist, the limit to exist, and the two values to be equal. Limits support the definition of the derivative and help analyse behaviour near discontinuities and asymptotes.",
          "For f(x) = x², lim(x→3) f(x) = 9."
        ],
        [
          "Differentiation techniques",
          "The derivative gives the instantaneous rate of change and the gradient of a tangent. Use the power, product, quotient and chain rules as appropriate. Trigonometric, exponential and logarithmic functions have standard derivatives. Check brackets carefully when applying the chain rule.",
          "If y = (3x + 1)⁴, then dy/dx = 12(3x + 1)³."
        ],
        [
          "Applications of differentiation",
          "Stationary points occur where dy/dx = 0 or the derivative is undefined. The second derivative can classify a stationary point when it is non-zero. Optimisation problems require a model, a derivative, a critical point and a contextual check of the result.",
          "For y = x² − 6x + 4, y′ = 2x − 6, so the stationary point occurs at x = 3."
        ],
        [
          "Integration and area",
          "Integration reverses differentiation. Indefinite integrals include a constant of integration. Definite integrals give signed area; geometric area may require splitting at axis crossings. Use substitution or integration by parts where appropriate, and verify an antiderivative by differentiating it.",
          "∫(3x² + 2)dx = x³ + 2x + C."
        ],
        [
          "Differential equations and Maclaurin series",
          "A differential equation relates a function to one or more derivatives. Separate variables when possible, integrate both sides, and use an initial condition to find the constant. A Maclaurin series expands a function about x = 0; common examples include eˣ, sin x and cos x. Check convergence and the interval where an expansion is valid.",
          "For dy/dx = 2y, separation gives dy/y = 2dx, so y = Ce²ˣ."
        ]
      ]
    }
  ];

  const checks = [
    [
      {q:"The sequence 4, 7, 10, … has common difference:",o:["2","3","4"],a:1,e:"Subtract consecutive terms: 7 − 4 = 3."},
      {q:"An infinite geometric series converges when:",o:["r > 1","|r| < 1","r = 0 only"],a:1,e:"The common ratio must have absolute value less than 1."},
      {q:"If 2ˣ = 32, x equals:",o:["4","5","6"],a:1,e:"2⁵ = 32."},
      {q:"The coefficient of x² in (1 + x)⁴ is:",o:["4","6","8"],a:1,e:"The coefficient is C(4,2) = 6."},
      {q:"The modulus of 3 + 4i is:",o:["5","7","25"],a:0,e:"√(3² + 4²) = 5."}
    ],
    [
      {q:"The domain of √(x − 1) over the reals is:",o:["x ≤ 1","x ≥ 1","all real x"],a:1,e:"The expression under the square root must be non-negative."},
      {q:"y = f(x − 4) shifts y = f(x):",o:["4 left","4 right","4 up"],a:1,e:"Replacing x by x − 4 shifts the graph right."},
      {q:"If f(2) = 0, which is a factor?",o:["x + 2","x − 2","x"],a:1,e:"The factor theorem gives (x − 2)."},
      {q:"For 1/(x − 3), the vertical asymptote is:",o:["x = 3","y = 3","y = 0"],a:0,e:"The denominator is zero at x = 3."},
      {q:"If f(x) = 3x + 6, its inverse is:",o:["(x − 6)/3","3x − 6","(x + 6)/3"],a:0,e:"Set y = 3x + 6 and rearrange for x."}
    ],
    [
      {q:"A full turn in radians is:",o:["π","2π","4π"],a:1,e:"360° equals 2π radians."},
      {q:"For sin x = 0 on 0 ≤ x < 2π, one solution is:",o:["π/2","π","π/3"],a:1,e:"Sine is zero at 0 and π in this half-open interval."},
      {q:"Which identity is always true?",o:["sin²x + cos²x = 1","sin x + cos x = 1","tan x = sin x + cos x"],a:0,e:"This is the fundamental Pythagorean identity."},
      {q:"The area of a triangle with sides a, b and included angle C is:",o:["ab sin C","½ab sin C","½(a + b)sin C"],a:1,e:"The formula is one half times two sides times the sine of the included angle."},
      {q:"If a·b = 0 for two non-zero vectors, they are:",o:["parallel","perpendicular","equal"],a:1,e:"The scalar product is zero when the angle is 90°."}
    ],
    [
      {q:"Which measure is usually more resistant to outliers?",o:["Mean","Median","Range"],a:1,e:"The median depends on position, not the magnitude of extreme values."},
      {q:"P(A|B) equals:",o:["P(A∩B)/P(B)","P(A)+P(B)","P(A)P(B) always"],a:0,e:"This is the definition when P(B) > 0."},
      {q:"The probabilities in a discrete distribution sum to:",o:["0","1","100"],a:1,e:"All possible outcomes together have probability 1."},
      {q:"For X ~ B(8, 0.25), the mean is:",o:["2","4","6"],a:0,e:"The binomial mean is np = 8 × 0.25 = 2."},
      {q:"For a standard normal variable, the mean is:",o:["−1","0","1"],a:1,e:"The standard normal distribution has mean 0 and standard deviation 1."}
    ],
    [
      {q:"The derivative of x³ is:",o:["x²","3x²","3x"],a:1,e:"Apply the power rule."},
      {q:"A stationary point can occur where:",o:["f′(x) = 0","f(x) = 0 only","f′′(x) = 0 only"],a:0,e:"A differentiable stationary point has gradient zero."},
      {q:"An antiderivative of 2x is:",o:["x² + C","2 + C","x + C"],a:0,e:"Differentiating x² gives 2x."},
      {q:"The definite integral represents:",o:["always positive area","signed area","the gradient"],a:1,e:"Area below the x-axis contributes negatively."},
      {q:"Solving dy/dx = 3y by separation gives:",o:["y = Ce³ˣ","y = 3x + C","y = Cx³"],a:0,e:"Separate dy/y = 3dx and integrate."}
    ]
  ];

  const state = {
    topicIndex: 0,
    lessonIndex: 0,
    view: "home",
    answers: {},
    completed: {},
    mistakes: [],
    quizTopic: null,
    quizIndex: 0,
    quizAnswers: [],
    quizDone: false
  };

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        Object.assign(state, saved);
      }
    } catch (_) {}
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      const el = document.querySelector("#ib-maths-aa-hl-mount .hl-status");
      if (el) {
        el.textContent = "Progress could not be saved in this browser.";
      }
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function mountNode(target) {
    return typeof target === "string"
      ? document.querySelector(target)
      : target;
  }

  function progressCount() {
    return Object.keys(state.completed).filter(k => state.completed[k]).length;
  }

  function key(t, l) {
    return `${t}:${l}`;
  }

  function unlocked(t, l) {
    if (t === 0 && l === 0) return true;

    if (l > 0) {
      return !!state.completed[key(t, l - 1)];
    }

    return !!state.completed[key(t - 1, topics[t - 1].lessons.length - 1)];
  }

  function render(target) {
    const root = mountNode(target || state.mount || "#ib-maths-aa-hl-mount");
    if (!root) return;

    state.mount = typeof target === "string" ? target : state.mount;

    root.innerHTML = `
      <style>
        #ib-maths-aa-hl-mount,.ib-maths-aa-hl{
          --hl-ink:#383447;
          --hl-muted:#777286;
          --hl-line:#eee7ed;
          color:var(--hl-ink);
          font-family:Nunito,Arial,sans-serif
        }
        .hl-shell{
          background:#fff;
          border:1px solid var(--hl-line);
          border-radius:20px;
          padding:clamp(16px,3vw,26px);
          box-shadow:0 6px 22px rgba(66,48,75,.06)
        }
        .hl-top{
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:14px;
          flex-wrap:wrap
        }
        .hl-kicker{
          font-size:11px;
          letter-spacing:1.3px;
          text-transform:uppercase;
          color:#9b7191;
          font-weight:900
        }
        .hl-title{
          font:30px 'Patrick Hand',cursive;
          margin:3px 0 6px
        }
        .hl-muted{
          color:var(--hl-muted);
          line-height:1.55
        }
        .hl-progress{
          height:8px;
          background:#f3edf3;
          border-radius:20px;
          overflow:hidden;
          margin:12px 0 18px
        }
        .hl-progress span{
          display:block;
          height:100%;
          background:#b88ca9;
          border-radius:20px
        }
        .hl-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
          gap:12px;
          margin-top:18px
        }
        .hl-card{
          border:1px solid var(--hl-line);
          border-radius:15px;
          padding:16px;
          background:#fff
        }
        .hl-card h3{
          margin:0 0 6px;
          font-size:16px
        }
        .hl-btn{
          border:1px solid #e8dce8;
          background:#fff;
          color:var(--hl-ink);
          border-radius:999px;
          padding:9px 14px;
          font:700 13px Nunito,Arial;
          cursor:pointer
        }
        .hl-btn.primary{
          background:#876b91;
          color:#fff;
          border-color:#876b91
        }
        .hl-btn:disabled{
          opacity:.42;
          cursor:not-allowed
        }
        .hl-actions{
          display:flex;
          gap:8px;
          flex-wrap:wrap;
          margin-top:16px
        }
        .hl-tag{
          font-size:11px;
          color:#8d7188;
          background:#f8eff5;
          border-radius:99px;
          padding:4px 8px;
          display:inline-block
        }
        .hl-lesson{
          padding:14px 0;
          border-bottom:1px solid var(--hl-line)
        }
        .hl-lesson:last-child{
          border:0
        }
        .hl-copy{
          white-space:pre-line;
          line-height:1.7
        }
        .hl-example{
          background:#f8f5fa;
          border-left:3px solid #b88ca9;
          border-radius:8px;
          padding:12px 14px;
          margin-top:12px;
          line-height:1.6
        }
        .hl-option{
          display:block;
          width:100%;
          text-align:left;
          border:1px solid var(--hl-line);
          background:#fff;
          border-radius:11px;
          padding:12px;
          margin:8px 0;
          cursor:pointer;
          color:var(--hl-ink)
        }
        .hl-option.selected{
          border-color:#9c78a0;
          background:#f8f1f8
        }
        .hl-feedback{
          background:#f4f8f4;
          border-radius:10px;
          padding:12px;
          margin-top:12px;
          line-height:1.5
        }
        .hl-status{
          font-size:12px;
          color:var(--hl-muted);
          margin-top:12px
        }
        @media(max-width:600px){
          .hl-shell{padding:15px}
          .hl-title{font-size:26px}
        }
      </style>

      <section class="hl-shell">
        <div class="hl-top">
          <div>
            <div class="hl-kicker">IB Mathematics · Analysis and Approaches · HL</div>
            <div class="hl-title">2029 Learning Pathway</div>
            <div class="hl-muted">
              Build understanding topic by topic, practise, and track your progress on this device.
            </div>
          </div>
          <span class="hl-tag">Higher Level</span>
        </div>

        <div class="hl-progress">
          <span style="width:${progressCount() / 25 * 100}%"></span>
        </div>

        <div class="hl-muted">${progressCount()} of 25 lessons completed</div>

        <div class="hl-actions">
          <button class="hl-btn" data-action="home">Pathway overview</button>
          <button class="hl-btn" data-action="mistakes">
            Review mistakes (${state.mistakes.length})
          </button>
          <button class="hl-btn" data-action="reset">Reset HL progress</button>
        </div>

        <div class="hl-status" aria-live="polite"></div>
        <div class="hl-content">${renderView()}</div>
      </section>
    `;

    root.querySelectorAll("[data-action]").forEach(button => {
      button.addEventListener("click", () => action(button.dataset.action));
    });

    root.querySelectorAll("[data-topic]").forEach(button => {
      button.addEventListener("click", () => openTopic(+button.dataset.topic));
    });

    root.querySelectorAll("[data-lesson]").forEach(button => {
      button.addEventListener("click", () => {
        openLesson(+button.dataset.topic, +button.dataset.lesson);
      });
    });

    root.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => answer(+button.dataset.answer));
    });

    root.querySelectorAll("[data-quiz]").forEach(button => {
      button.addEventListener("click", () => startQuiz(+button.dataset.quiz));
    });

    root.querySelectorAll("[data-next]").forEach(button => {
      button.addEventListener("click", nextQuestion);
    });

    root.querySelectorAll("[data-finish]").forEach(button => {
      button.addEventListener("click", finishLesson);
    });
  }

  function renderView() {
    if (state.view === "lesson") return renderLesson();
    if (state.view === "quiz") return renderQuiz();
    if (state.view === "mistakes") return renderMistakes();
    if (state.view === "topic") return renderTopic();

    return renderHome();
  }

  function renderHome() {
    return `
      <div class="hl-grid">
        ${topics.map((topic, index) => {
          const done = topic.lessons.filter((_, lessonIndex) => {
            return state.completed[key(index, lessonIndex)];
          }).length;

          return `
            <article class="hl-card">
              <span class="hl-tag">Topic ${topic.id}</span>
              <h3>${esc(topic.name)}</h3>
              <p class="hl-muted">${esc(topic.subtitle)}</p>
              <div class="hl-muted">${done}/5 lessons completed</div>

              <div class="hl-actions">
                <button class="hl-btn primary" data-topic="${index}">
                  Open topic
                </button>
                <button class="hl-btn" data-quiz="${index}">
                  Topic check
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderTopic() {
    const topic = topics[state.topicIndex];

    return `
      <div class="hl-lesson">
        <span class="hl-tag">Topic ${topic.id}</span>
        <h3>${esc(topic.name)}</h3>
        <p class="hl-muted">${esc(topic.subtitle)}</p>
      </div>

      ${topic.lessons.map((lesson, index) => `
        <div class="hl-lesson">
          <div class="hl-top">
            <div>
              <h3>${index + 1}. ${esc(lesson[0])}</h3>
              <div class="hl-muted">
                ${
                  state.completed[key(state.topicIndex, index)]
                    ? "Completed"
                    : unlocked(state.topicIndex, index)
                      ? "Ready to study"
                      : "Complete the previous lesson to unlock"
                }
              </div>
            </div>

            <button
              class="hl-btn ${unlocked(state.topicIndex, index) ? "primary" : ""}"
              data-lesson="${index}"
              data-topic="${state.topicIndex}"
              ${unlocked(state.topicIndex, index) ? "" : "disabled"}
            >
              ${state.completed[key(state.topicIndex, index)] ? "Review" : "Study lesson"}
            </button>
          </div>
        </div>
      `).join("")}

      <div class="hl-actions">
        <button class="hl-btn" data-action="home">← All topics</button>
        <button class="hl-btn primary" data-quiz="${state.topicIndex}">
          Start topic check
        </button>
      </div>
    `;
  }

  function renderLesson() {
    const topic = topics[state.topicIndex];
    const lesson = topic.lessons[state.lessonIndex];
    const question = checks[state.topicIndex][state.lessonIndex];
    const selected = state.answers[key(state.topicIndex, state.lessonIndex)];

    return `
      <div class="hl-lesson">
        <span class="hl-tag">
          Topic ${topic.id} · Lesson ${state.lessonIndex + 1} of 5
        </span>

        <h3>${esc(lesson[0])}</h3>
        <p class="hl-copy">${esc(lesson[1])}</p>

        <div class="hl-example">
          <strong>Worked example</strong><br>
          ${esc(lesson[2])}
        </div>
      </div>

      <div class="hl-lesson">
        <h3>Knowledge check</h3>
        <p>${esc(question.q)}</p>

        ${question.o.map((option, index) => `
          <button
            class="hl-option ${selected === index ? "selected" : ""}"
            data-answer="${index}"
          >
            ${String.fromCharCode(65 + index)}. ${esc(option)}
          </button>
        `).join("")}

        ${
          selected !== undefined
            ? `
              <div class="hl-feedback">
                <strong>${selected === question.a ? "Correct." : "Not quite."}</strong>
                ${esc(question.e)}
              </div>
            `
            : ""
        }

        <div class="hl-actions">
          <button class="hl-btn primary" data-finish ${selected === undefined ? "disabled" : ""}>
            Mark lesson complete
          </button>
          <button class="hl-btn" data-action="topic">Back to topic</button>
        </div>
      </div>
    `;
  }

  function renderQuiz() {
    const topic = topics[state.quizTopic];
    const questions = checks[state.quizTopic];

    if (state.quizDone) {
      const score = state.quizAnswers.filter((answer, index) => {
        return answer === questions[index].a;
      }).length;

      return `
        <h3>${esc(topic.name)} · Topic check complete</h3>
        <p class="hl-title">${score} / ${questions.length}</p>

        <p class="hl-muted">
          ${
            score === 5
              ? "Excellent work."
              : score >= 3
                ? "Good progress. Review any missed ideas."
                : "Use the lesson notes to revisit the key ideas, then try again."
          }
        </p>

        <div class="hl-actions">
          <button class="hl-btn primary" data-action="topic">Back to topic</button>
          <button class="hl-btn" data-action="home">All topics</button>
        </div>
      `;
    }

    const index = state.quizIndex;
    const question = questions[index];
    const selected = state.quizAnswers[index];

    return `
      <span class="hl-tag">
        Topic ${topic.id} · Question ${index + 1} of ${questions.length}
      </span>

      <div class="hl-progress">
        <span style="width:${index / questions.length * 100}%"></span>
      </div>

      <h3>${esc(question.q)}</h3>

      ${question.o.map((option, optionIndex) => `
        <button
          class="hl-option ${selected === optionIndex ? "selected" : ""}"
          data-answer="${optionIndex}"
        >
          ${String.fromCharCode(65 + optionIndex)}. ${esc(option)}
        </button>
      `).join("")}

      ${
        selected !== undefined
          ? `
            <div class="hl-feedback">
              ${selected === question.a ? "Correct." : "Review this one."}
              ${esc(question.e)}
            </div>

            <div class="hl-actions">
              <button class="hl-btn primary" data-next>
                ${index === questions.length - 1 ? "Finish check" : "Next question"}
              </button>
            </div>
          `
          : ""
      }
    `;
  }

  function renderMistakes() {
    if (!state.mistakes.length) {
      return `
        <h3>No saved mistakes yet</h3>
        <p class="hl-muted">
          Incorrect knowledge-check answers will appear here for review.
        </p>
      `;
    }

    return `
      <h3>Mistake review</h3>

      ${state.mistakes.slice().reverse().map(mistake => `
        <div class="hl-lesson">
          <strong>${esc(mistake.topic)} · ${esc(mistake.lesson)}</strong>
          <p>${esc(mistake.question)}</p>
          <p class="hl-muted">
            Your answer: ${esc(mistake.chosen)}
            · Correct answer: ${esc(mistake.correct)}
          </p>
          <div class="hl-feedback">${esc(mistake.explanation)}</div>
        </div>
      `).join("")}
    `;
  }

  function action(name) {
    if (name === "home") {
      state.view = "home";
    }

    if (name === "topic") {
      state.view = "topic";
    }

    if (name === "mistakes") {
      state.view = "mistakes";
    }

    if (name === "reset") {
      if (!confirm("Reset all Mathematics AA HL pathway progress on this device?")) {
        return;
      }

      state.topicIndex = 0;
      state.lessonIndex = 0;
      state.view = "home";
      state.answers = {};
      state.completed = {};
      state.mistakes = [];
      state.quizTopic = null;
      state.quizAnswers = [];
      state.quizDone = false;
    }

    save();
    render();
  }

  function openTopic(index) {
    state.topicIndex = index;
    state.view = "topic";
    save();
    render();
  }

  function openLesson(topicIndex, lessonIndex) {
    if (!unlocked(topicIndex, lessonIndex)) return;

    state.topicIndex = topicIndex;
    state.lessonIndex = lessonIndex;
    state.view = "lesson";

    save();
    render();
  }

  function answer(index) {
    if (state.view === "lesson") {
      const answerKey = key(state.topicIndex, state.lessonIndex);
      const question = checks[state.topicIndex][state.lessonIndex];

      state.answers[answerKey] = index;

      const alreadyRecorded = state.mistakes.some(mistake => {
        return (
          mistake.topic === topics[state.topicIndex].name &&
          mistake.lesson === topics[state.topicIndex].lessons[state.lessonIndex][0]
        );
      });

      if (index !== question.a && !alreadyRecorded) {
        state.mistakes.push({
          topic: topics[state.topicIndex].name,
          lesson: topics[state.topicIndex].lessons[state.lessonIndex][0],
          question: question.q,
          chosen: question.o[index],
          correct: question.o[question.a],
          explanation: question.e
        });
      }
    } else if (state.view === "quiz") {
      state.quizAnswers[state.quizIndex] = index;
    }

    save();
    render();
  }

  function finishLesson() {
    const answerKey = key(state.topicIndex, state.lessonIndex);

    if (state.answers[answerKey] === undefined) return;

    state.completed[answerKey] = true;
    state.view = "topic";

    save();
    render();
  }

  function startQuiz(index) {
    state.quizTopic = index;
    state.quizIndex = 0;
    state.quizAnswers = [];
    state.quizDone = false;
    state.view = "quiz";

    save();
    render();
  }

  function nextQuestion() {
    if (state.quizAnswers[state.quizIndex] === undefined) return;

    if (state.quizIndex === checks[state.quizTopic].length - 1) {
      state.quizDone = true;
    } else {
      state.quizIndex++;
    }

    save();
    render();
  }

  function open(target) {
    load();

    state.mount = typeof target === "string"
      ? target
      : "#ib-maths-aa-hl-mount";

    render(state.mount);
  }

  window.IBMathsAAHL = { open };
})();
