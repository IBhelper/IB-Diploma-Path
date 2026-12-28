(() => {
  "use strict";

  /*
   * IB Mathematics: Analysis and Approaches SL
   * First assessment: 2029
   *
   * Mount:
   *   window.IBMathsAASL.open("#ib-maths-aa-mount")
   *
   * Five syllabus units, 22 examinable subtopics, plus the mathematical
   * toolkit and exploration checklist.
   *
   * Each subtopic has:
   *   Explanation lesson
   *   Practice round 1 — 20 questions
   *   Practice round 2 — 20 questions
   *
   * Each examinable unit has a 30-question assessment.
   *
   * Progress is saved locally in the browser.
   */

  const STORAGE_KEY = "ibhelper.mathsAA.sl.2029.pathway.v1";

  const units = [
    {
      id: "A",
      name: "Number and algebra",
      hours: 19,
      color: "#e9c5d5",
      subtopics: [
        {
          id: "A1",
          name: "Sequences",
          explanation: `A sequence is an ordered list of terms. Look for a pattern between consecutive terms.

Arithmetic sequences have a constant difference d:
uₙ = a + (n − 1)d

The sum of the first n arithmetic terms is:
Sₙ = n/2 [2a + (n − 1)d]

Geometric sequences have a constant ratio r:
uₙ = arⁿ⁻¹

The sum of the first n geometric terms, for r ≠ 1, is:
Sₙ = a(1 − rⁿ)/(1 − r)

An infinite geometric series converges when |r| < 1. Its sum is:
S∞ = a/(1 − r)

Sigma notation is a compact way to write a sum. In modelling, define what each term represents and check that the pattern fits the context.`
        },
        {
          id: "A2",
          name: "Exponents and logarithms",
          explanation: `Index laws include:
aᵐ × aⁿ = aᵐ⁺ⁿ
aᵐ ÷ aⁿ = aᵐ⁻ⁿ
(aᵐ)ⁿ = aᵐⁿ
a⁰ = 1
a⁻ⁿ = 1/aⁿ
a¹/ⁿ = ⁿ√a

A logarithm answers the question: “To what power must the base be raised?”
logₐ x = y means aʸ = x.

Logarithm laws:
logₐ(xy) = logₐx + logₐy
logₐ(x/y) = logₐx − logₐy
logₐ(xʳ) = r logₐx

Change of base:
logₐx = log_bx/log_ba

Check that logarithm arguments are positive. When solving equations, verify that any proposed solution satisfies the original equation.`
        },
        {
          id: "A3",
          name: "Combinatorics",
          explanation: `The fundamental counting principle says that if one choice has m options and a second has n options, there are mn combinations of choices.

Factorial notation:
n! = n(n − 1)(n − 2)…1

Permutations count arrangements where order matters:
ⁿPᵣ = n!/(n − r)!

Combinations count selections where order does not matter:
ⁿCᵣ = n!/[r!(n − r)!]

The binomial theorem is:
(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳbʳ

Use permutations for arrangements and combinations for selections. Identify whether order matters before choosing a method.`
        },
        {
          id: "A4",
          name: "Proof and algebraic manipulation",
          explanation: `Algebraic manipulation includes expanding brackets, factorising, simplifying fractions and rearranging formulae.

Useful identities include:
(a + b)² = a² + 2ab + b²
(a − b)² = a² − 2ab + b²
a² − b² = (a − b)(a + b)

When simplifying algebraic fractions, factorise first and state any excluded values that make an original denominator zero.

A mathematical proof is a logical argument that establishes a statement from accepted facts and definitions. Each step should follow from the previous steps.

For an identity, transform one side into the other using valid algebra. Use precise notation and explain important reasoning rather than relying on examples alone.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      hours: 33,
      color: "#d8c8ed",
      subtopics: [
        {
          id: "B1",
          name: "Representation of functions",
          explanation: `A function assigns exactly one output to each permitted input.

Function notation:
f(x) = 2x + 3

The domain is the set of permitted input values. The range is the set of possible outputs.

A composite function is formed by applying one function after another:
(f ∘ g)(x) = f(g(x))

An inverse function reverses the input and output. To find an inverse, write y = f(x), swap x and y, then solve for y. A function must be one-to-one on its domain to have an inverse function.

Intersections of graphs occur where their function values are equal. Equations can be solved graphically by finding intersections or algebraically by rearranging and solving.

Interpret variables, domain restrictions and outputs in context.`
        },
        {
          id: "B2",
          name: "Polynomial functions",
          explanation: `Polynomials include linear, quadratic, cubic and higher-degree functions.

Roots or zeros satisfy f(x) = 0 and appear as x-intercepts. The y-intercept is f(0).

For a quadratic:
f(x) = ax² + bx + c

Its axis of symmetry is:
x = −b/(2a)

Its vertex is a maximum when a < 0 and a minimum when a > 0.

The factor theorem says that if f(a) = 0, then (x − a) is a factor of f(x). The remainder theorem says the remainder when f(x) is divided by (x − a) is f(a).

Use roots, factors, intercepts and turning points to analyse and sketch polynomial graphs.`
        },
        {
          id: "B3",
          name: "Functions with asymptotes",
          explanation: `A rational function has a variable in its denominator. Values that make the denominator zero are excluded from the domain.

For example:
f(x) = 1/(x − 2) + 3

The vertical asymptote is x = 2 and the horizontal asymptote is y = 3.

An asymptote describes the behaviour of a graph near an excluded input or as the input becomes very large. Some rational functions also have oblique asymptotes.

When sketching, identify domain restrictions, asymptotes, intercepts and intersections. Check solutions of rational equations in the original equation because excluded values cannot be solutions.`
        },
        {
          id: "B4",
          name: "Trigonometric functions",
          explanation: `Sine, cosine and tangent functions model periodic behaviour.

For y = a sin(bx) + d:
Amplitude = |a|
Period = 2π/|b| when x is in radians
Midline: y = d

The period of y = a tan(bx) is π/|b|.

Radians and degrees are different angle units:
π radians = 180°

Exact values commonly used include:
sin 30° = 1/2
cos 60° = 1/2
tan 45° = 1

Check your calculator's angle mode. Use graph features such as amplitude, period, midline and phase shift to interpret or construct trigonometric models.`
        },
        {
          id: "B5",
          name: "Transformations of graphs and functions",
          explanation: `Transformations change the position or shape of a graph.

For y = f(x) + k, the graph shifts vertically by k.
For y = f(x − h), the graph shifts horizontally by h.
For y = −f(x), reflect in the x-axis.
For y = f(−x), reflect in the y-axis.
For y = af(x), stretch or compress vertically by factor |a|.
For y = f(bx), the horizontal scale factor is 1/|b|.

Horizontal transformations can feel counterintuitive: f(x − h) shifts right by h.

When several transformations are combined, identify the changes to the input and output separately. Compare key points or use technology to check the resulting graph.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry",
      hours: 16,
      color: "#c5dce9",
      subtopics: [
        {
          id: "C1",
          name: "Surface areas, volumes and measurement in circles",
          explanation: `Circle:
Circumference = 2πr
Area = πr²

For θ in radians:
Arc length: s = rθ
Sector area: A = 1/2 r²θ

Common volumes:
Prism = cross-sectional area × length
Cylinder = πr²h
Cone = 1/3 πr²h
Pyramid = 1/3 × base area × perpendicular height
Sphere = 4/3 πr³

Check whether a question asks for curved or total surface area. Split composite solids into simpler shapes and combine their areas or volumes appropriately.

Area uses square units and volume uses cubic units. Convert units before calculating when necessary.`
        },
        {
          id: "C2",
          name: "Trigonometry and its applications",
          explanation: `Pythagoras' theorem:
a² + b² = c²

For right-angled triangles:
sin θ = opposite/hypotenuse
cos θ = adjacent/hypotenuse
tan θ = opposite/adjacent

The sine rule:
a/sin A = b/sin B = c/sin C

The cosine rule:
a² = b² + c² − 2bc cos A

Triangle area:
A = 1/2 ab sin C

The unit circle helps define trigonometric values and identities. Bearings are measured clockwise from north. Angles of elevation and depression are measured from the horizontal.

Draw a labelled diagram, choose the appropriate relationship and include units. Check whether the sine rule could give more than one possible triangle.`
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and probability",
      hours: 22,
      color: "#f0dcb0",
      subtopics: [
        {
          id: "D1",
          name: "Univariate data",
          explanation: `Univariate data describes one variable. Data may be qualitative or quantitative; quantitative data may be discrete or continuous.

Representations include frequency tables, histograms, cumulative frequency graphs, box plots, stem-and-leaf diagrams and dot plots.

Measures of centre:
Mean = sum of values ÷ number of values
Median = middle value after sorting
Mode = most frequent value

Measures of spread include range, interquartile range, variance and standard deviation. Quartiles and percentiles describe positions in ordered data.

An outlier is a value unusually far from the rest of the data. Compare data sets using suitable measures and graphs, and describe centre, spread, shape and unusual features in context.`
        },
        {
          id: "D2",
          name: "Probability",
          explanation: `Probability lies between 0 and 1.

Complement:
P(not A) = 1 − P(A)

For mutually exclusive events:
P(A or B) = P(A) + P(B)

For any two events:
P(A or B) = P(A) + P(B) − P(A and B)

For independent events:
P(A and B) = P(A)P(B)

Conditional probability:
P(A | B) = P(A and B)/P(B)

Venn diagrams, tree diagrams and two-way tables help organise information. Do not assume events are independent unless the question supports that assumption.

Expected value is the long-run average outcome:
E(X) = Σ[xP(X = x)]`
        },
        {
          id: "D3",
          name: "Probability distributions",
          explanation: `A discrete random variable has countable possible values. Its probabilities must add to 1.

Expected value:
E(X) = Σ[xP(X = x)]

Variance:
Var(X) = E(X²) − [E(X)]²

A binomial model requires a fixed number of independent trials, two outcomes per trial and a constant probability of success.

For X ~ B(n, p):
P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ

A normal distribution is continuous and symmetric, described by its mean μ and standard deviation σ. Standardise using:
z = (x − μ)/σ

Use technology for normal probabilities, cumulative binomial probabilities and inverse calculations. Interpret the result in context.`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      hours: 30,
      color: "#d3d8b7",
      subtopics: [
        {
          id: "E1",
          name: "Principles of differential calculus",
          explanation: `The average rate of change of f(x) from x = a to x = b is:
[f(b) − f(a)]/(b − a)

The instantaneous rate of change at a point is the gradient of the tangent to the curve. It is represented by the derivative f'(x).

A derivative can be interpreted as a rate of change in context. For example, if position is a function of time, its derivative is velocity.

A limit can be understood informally as the value a function approaches as its input approaches a particular value.

Include units when interpreting rates. Derivative units are output units divided by input units.`
        },
        {
          id: "E2",
          name: "Techniques of differential calculus",
          explanation: `Power rule:
d/dx(xⁿ) = nxⁿ⁻¹

Differentiate sums term by term. The derivative of a constant is zero.

Product rule:
(uv)' = u'v + uv'

Quotient rule:
(u/v)' = (u'v − uv')/v²

Chain rule:
d/dx[f(g(x))] = f'(g(x))g'(x)

Common derivatives include:
d/dx(eˣ) = eˣ
d/dx(ln x) = 1/x
d/dx(sin x) = cos x
d/dx(cos x) = −sin x

Use second derivatives to study concavity. Tangents have the curve's gradient; normals are perpendicular to the tangent. Check whether angles are in radians when differentiating trigonometric functions.`
        },
        {
          id: "E3",
          name: "Techniques of integral calculus",
          explanation: `Integration reverses differentiation.

For n ≠ −1:
∫xⁿ dx = xⁿ⁺¹/(n + 1) + C

C is the constant of integration.

A definite integral is evaluated using an antiderivative F:
∫ₐᵇ f(x) dx = F(b) − F(a)

A definite integral represents signed area or accumulated change. Areas below the x-axis contribute negatively to the integral.

For total geometric area, split the interval at any x-intercepts and add positive areas. Integration by substitution can be used to reverse a chain-rule pattern.`
        },
        {
          id: "E4",
          name: "Problem-solving using calculus",
          explanation: `For stationary points, solve f'(x) = 0. Then use the original function to find the corresponding y-values.

The first derivative can show where a function is increasing or decreasing. The second derivative can help classify stationary points and describe concavity.

A point of inflection is where concavity changes.

For optimisation:
1. Define the quantity to optimise.
2. Express it as a function of one variable.
3. Find stationary points.
4. Check endpoints and domain restrictions.
5. State the result in context with units.

In kinematics, if s(t) is displacement:
v(t) = s'(t)
a(t) = v'(t) = s''(t)

An integral of velocity gives change in displacement. Explain what each result represents.`
        }
      ]
    }
  ];

  const checklist = [
    {
      id: "F1",
      name: "GDC skills",
      type: "toolkit",
      explanation: `Practise using your graphical display calculator to graph functions, solve equations numerically, investigate patterns, calculate derivatives and integrals, and check answers.

Choose appropriate windows, scales and settings. Record relevant outputs, use correct units and explain what the calculator result means.

Calculator technology supports mathematical reasoning; it does not replace it.`
    },
    {
      id: "F2",
      name: "Mathematical reasoning and proof",
      type: "toolkit",
      explanation: `Use correct mathematical notation, show logical steps and justify important conclusions.

Practise algebraic manipulation, constructing deductive arguments, proving identities and applying known results to unfamiliar problems.

Check that each step follows from the information given.`
    },
    {
      id: "F3",
      name: "Mathematical modelling and inquiry",
      type: "toolkit",
      explanation: `A mathematical model represents a real situation using variables, assumptions and mathematical relationships.

Define variables and units, state assumptions, choose suitable methods, interpret results and consider limitations.

Check whether the model's predictions make sense in the original context.`
    },
    {
      id: "F4",
      name: "Mathematical exploration",
      type: "ia",
      explanation: `The individual exploration is a mathematical investigation based on a question or topic of interest.

A strong exploration specifies a focused question, explains its context, states assumptions, selects appropriate mathematics, presents clear working and interprets results.

Evaluate conclusions, discuss limitations and refine the approach where appropriate.

The supplied overview lists four assessment criteria: Problem specification (4), Abstraction (6), Computation (4) and Interpretation (6), for 20 marks total. Confirm current requirements with your teacher and official IB materials.`
    }
  ];

  const examInfo = {
    title: "2029 examination structure",
    details: [
      "Paper 1 — no technology · 1 hour 30 minutes · 40%",
      "Paper 2 — technology required · 1 hour 30 minutes · 40%",
      "Mathematical exploration — coursework · 20%",
      "Both examination papers have compulsory short-response and extended-response sections.",
      "Practise solving problems both with and without your GDC."
    ]
  };

  const TOTAL_STEPS = units.reduce(
    (sum, unit) => sum + unit.subtopics.length * 3 + 1,
    0
  ) + checklist.length;

  function freshProgress() {
    return {
      completed: [],
      mistakes: [],
      scores: {},
      totalCorrect: 0,
      totalAnswered: 0
    };
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (!saved || typeof saved !== "object") {
        return freshProgress();
      }

      return {
        ...freshProgress(),
        ...saved,
        completed: Array.isArray(saved.completed) ? saved.completed : [],
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [],
        scores: saved.scores && typeof saved.scores === "object"
          ? saved.scores
          : {}
      };
    } catch {
      return freshProgress();
    }
  }

  let progress = loadProgress();
  let mountElement = null;
  let activeNode = null;
  let currentUnitId = null;
  let quiz = null;

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save progress:", error);
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) return String(value);
    if (Number.isInteger(value)) return String(value);
    return Number(value.toFixed(3)).toString();
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function makeQuestion(prompt, answer, explanation, unit, tolerance = 0.0001) {
    const correct = Number(answer);
    const offsets = shuffle([1, -1, 2, -2, 3, -3, 5, -5, 10, -10, 0.5, -0.5]);
    const options = [correct];

    for (const offset of offsets) {
      const candidate = Number((correct + offset).toFixed(3));

      if (!options.some(value => Math.abs(value - candidate) < tolerance)) {
        options.push(candidate);
      }

      if (options.length === 4) break;
    }

    let fallback = 1;

    while (options.length < 4) {
      const candidate = Number((correct + fallback * 7).toFixed(3));

      if (!options.includes(candidate)) options.push(candidate);
      fallback++;
    }

    const choices = shuffle(options);

    return {
      prompt,
      answer: correct,
      explanation,
      unit,
      tolerance,
      choices: choices.map(formatNumber),
      correctIndex: choices.findIndex(
        value => Math.abs(value - correct) <= tolerance
      )
    };
  }

  function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  }

  function combination(n, r) {
    return factorial(n) / (factorial(r) * factorial(n - r));
  }

  function findUnit(id) {
    return units.find(unit => unit.id === id);
  }

  function findSubtopic(unitId, subtopicId) {
    const unit = findUnit(unitId);
    return unit?.subtopics.find(item => item.id === subtopicId);
  }

  function unitNodes(unitId) {
    const unit = findUnit(unitId);
    if (!unit) return [];

    const nodes = [];

    unit.subtopics.forEach(subtopic => {
      nodes.push({ id: `${subtopic.id}-lesson`, type: "lesson", unitId, subtopicId: subtopic.id });
      nodes.push({ id: `${subtopic.id}-practice-1`, type: "practice", unitId, subtopicId: subtopic.id, round: 1 });
      nodes.push({ id: `${subtopic.id}-practice-2`, type: "practice", unitId, subtopicId: subtopic.id, round: 2 });
    });

    nodes.push({ id: `${unitId}-assessment`, type: "assessment", unitId });

    return nodes;
  }

  function allMainNodes() {
    return units.flatMap(unit => unitNodes(unit.id));
  }

  function allNodes() {
    return [
      ...allMainNodes(),
      ...checklist.map(item => ({
        id: `${item.id}-checklist`,
        type: "checklist",
        checklistId: item.id
      }))
    ];
  }

  function isComplete(id) {
    return progress.completed.includes(id);
  }

  function nodeIndex(id) {
    return allNodes().findIndex(node => node.id === id);
  }

  function isUnlocked(index) {
    const nodes = allNodes();
    return index === 0 || (index > 0 && isComplete(nodes[index - 1].id));
  }

  function markComplete(id) {
    if (!isComplete(id)) {
      progress.completed.push(id);
      saveProgress();
    }
  }

  function completionPercent() {
    return Math.round(progress.completed.length / TOTAL_STEPS * 100);
  }

  function unitCompletion(unitId) {
    const nodes = unitNodes(unitId);
    const completed = nodes.filter(node => isComplete(node.id)).length;
    return Math.round(completed / nodes.length * 100);
  }

  function injectStyles() {
    if (document.getElementById("ib-maths-aa-styles")) return;

    const style = document.createElement("style");
    style.id = "ib-maths-aa-styles";

    style.textContent = `
      #ib-maths-aa-mount {
        color:#383447;
        font-family:Nunito,Arial,sans-serif;
      }

      #ib-maths-aa-mount * { box-sizing:border-box; }

      #ib-maths-aa-mount h1,
      #ib-maths-aa-mount h2,
      #ib-maths-aa-mount h3 {
        font-family:"Patrick Hand",Nunito,cursive;
        font-weight:400;
      }

      #ib-maths-aa-mount .aa-wrap {
        max-width:1100px;
        margin:0 auto;
        padding:4px 0 24px;
      }

      #ib-maths-aa-mount .aa-panel,
      #ib-maths-aa-mount .aa-card {
        background:#fff;
        border:1px solid #eee4ed;
        border-radius:20px;
        padding:22px;
        box-shadow:0 8px 24px rgba(58,45,65,.035);
      }

      #ib-maths-aa-mount .aa-topbar {
        display:flex;
        align-items:center;
        justify-content:space-between;
        flex-wrap:wrap;
        gap:12px;
        margin:12px 0 20px;
      }

      #ib-maths-aa-mount .aa-title {
        font-size:2.2rem;
        line-height:1.1;
        margin:6px 0;
      }

      #ib-maths-aa-mount .aa-muted {
        color:#817b91;
        line-height:1.55;
      }

      #ib-maths-aa-mount .aa-eyebrow {
        color:#a47798;
        font-size:.76rem;
        letter-spacing:.13em;
        font-weight:900;
        text-transform:uppercase;
      }

      #ib-maths-aa-mount .aa-pill {
        display:inline-flex;
        align-items:center;
        border-radius:30px;
        padding:5px 11px;
        background:#f7edf4;
        color:#a47798;
        font-size:.78rem;
        width:max-content;
      }

      #ib-maths-aa-mount .aa-progress-track {
        height:9px;
        border-radius:20px;
        background:#f1ebf1;
        overflow:hidden;
        margin-top:11px;
      }

      #ib-maths-aa-mount .aa-progress-fill {
        height:100%;
        background:#bd83a5;
        border-radius:inherit;
        transition:width .2s ease;
      }

      #ib-maths-aa-mount .aa-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:14px;
      }

      #ib-maths-aa-mount .aa-card {
        display:flex;
        flex-direction:column;
        gap:11px;
        min-height:220px;
      }

      #ib-maths-aa-mount .aa-card h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.12rem;
        font-weight:900;
        margin:0;
      }

      #ib-maths-aa-mount .aa-card p { margin:0; }

      #ib-maths-aa-mount .aa-card-actions {
        display:flex;
        gap:8px;
        flex-wrap:wrap;
        margin-top:auto;
      }

      #ib-maths-aa-mount .aa-button {
        border:1px solid #876b91;
        border-radius:30px;
        padding:11px 17px;
        background:#876b91;
        color:#fff;
        font:inherit;
        font-weight:800;
        cursor:pointer;
      }

      #ib-maths-aa-mount .aa-button.secondary {
        background:#fff;
        color:#494456;
        border-color:#e8dce8;
      }

      #ib-maths-aa-mount .aa-button:disabled {
        opacity:.45;
        cursor:not-allowed;
      }

      #ib-maths-aa-mount .aa-heading {
        display:flex;
        align-items:flex-start;
        gap:14px;
        margin:8px 0 18px;
      }

      #ib-maths-aa-mount .aa-letter {
        width:46px;
        height:46px;
        flex:0 0 46px;
        border-radius:15px;
        display:grid;
        place-items:center;
        font-weight:900;
        font-size:1.15rem;
      }

      #ib-maths-aa-mount .aa-heading h2 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.45rem;
        font-weight:900;
        margin:4px 0;
      }

      #ib-maths-aa-mount .aa-step {
        display:grid;
        grid-template-columns:minmax(0,1fr) auto;
        align-items:center;
        gap:16px;
        padding:16px 0;
        border-top:1px solid #eee7ed;
      }

      #ib-maths-aa-mount .aa-step:last-child {
        border-bottom:1px solid #eee7ed;
      }

      #ib-maths-aa-mount .aa-step h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.06rem;
        font-weight:900;
        margin:0 0 5px;
      }

      #ib-maths-aa-mount .aa-step p {
        color:#817b91;
        line-height:1.5;
        margin:0;
      }

      #ib-maths-aa-mount .aa-step.locked { opacity:.55; }

      #ib-maths-aa-mount .aa-actions {
        display:flex;
        gap:9px;
        flex-wrap:wrap;
        margin-top:18px;
      }

      #ib-maths-aa-mount .aa-explanation {
        white-space:pre-line;
        line-height:1.85;
        color:#494456;
        font-size:1rem;
      }

      #ib-maths-aa-mount .aa-question {
        font-size:1.12rem;
        line-height:1.65;
        font-weight:800;
        margin:20px 0;
      }

      #ib-maths-aa-mount .aa-choice {
        display:block;
        width:100%;
        text-align:left;
        padding:14px 16px;
        margin:9px 0;
        border:1px solid #eee7ed;
        background:#fff;
        border-radius:13px;
        color:#383447;
        font:inherit;
        cursor:pointer;
      }

      #ib-maths-aa-mount .aa-choice:hover:not(:disabled) {
        border-color:#bd83a5;
        background:#fcf7fa;
      }

      #ib-maths-aa-mount .aa-choice.correct {
        border-color:#7d9e89;
        background:#edf5ef;
      }

      #ib-maths-aa-mount .aa-choice.incorrect {
        border-color:#d49a9a;
        background:#fbefef;
      }

      #ib-maths-aa-mount .aa-feedback {
        border-radius:13px;
        padding:15px;
        margin-top:15px;
        line-height:1.65;
        background:#f5f0f6;
      }

      #ib-maths-aa-mount .aa-feedback.good { background:#edf5ef; }
      #ib-maths-aa-mount .aa-feedback.bad { background:#fbefef; }

      #ib-maths-aa-mount .aa-stats {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
        margin:16px 0;
      }

      #ib-maths-aa-mount .aa-stat {
        background:#f8f4f8;
        border-radius:13px;
        padding:14px;
        text-align:center;
      }

      #ib-maths-aa-mount .aa-stat strong {
        display:block;
        font-size:1.45rem;
      }

      #ib-maths-aa-mount .aa-small {
        font-size:.85rem;
        color:#817b91;
      }

      #ib-maths-aa-mount .aa-mistake {
        margin-top:12px;
      }

      @media(max-width:850px) {
        #ib-maths-aa-mount .aa-grid {
          grid-template-columns:repeat(2,minmax(0,1fr));
        }
      }

      @media(max-width:560px) {
        #ib-maths-aa-mount .aa-grid { grid-template-columns:1fr; }

        #ib-maths-aa-mount .aa-panel,
        #ib-maths-aa-mount .aa-card { padding:17px; }

        #ib-maths-aa-mount .aa-step {
          grid-template-columns:1fr;
          gap:10px;
        }

        #ib-maths-aa-mount .aa-stats { grid-template-columns:1fr; }
      }
    `;

    document.head.appendChild(style);
  }

  function renderHome() {
    activeNode = null;
    quiz = null;
    currentUnitId = null;

    const cards = units.map(unit => {
      const done = unitNodes(unit.id).filter(node => isComplete(node.id)).length;
      const total = unitNodes(unit.id).length;
      const percent = unitCompletion(unit.id);

      return `
        <article class="aa-card">
          <span class="aa-pill">Unit ${unit.id} · ${unit.hours} hours</span>
          <h3>${escapeHTML(unit.name)}</h3>
          <p class="aa-muted">${unit.subtopics.length} examinable subtopics</p>
          <p class="aa-small">${done}/${total} pathway steps completed</p>

          <div class="aa-progress-track">
            <div class="aa-progress-fill" style="width:${percent}%"></div>
          </div>

          <div class="aa-card-actions">
            <button class="aa-button" data-action="open-unit" data-unit="${unit.id}">
              Open unit
            </button>
          </div>
        </article>`;
    }).join("");

    const toolkitDone = checklist.filter(item => isComplete(`${item.id}-checklist`)).length;

    mountElement.innerHTML = `
      <div class="aa-wrap">

        <div class="aa-topbar">
          <div>
            <div class="aa-eyebrow">IB Mathematics · Analysis and Approaches · SL</div>
            <h1 class="aa-title">2029 Learning Pathway</h1>
            <div class="aa-muted">
              Five compulsory units, mathematical toolkit and exploration checklist.
            </div>
          </div>
          <span class="aa-pill">Standard Level</span>
        </div>

        <section class="aa-panel" style="margin-bottom:20px">
          <strong>Overall syllabus progress</strong>
          <span style="float:right;font-weight:900">${completionPercent()}%</span>

          <div class="aa-progress-track">
            <div class="aa-progress-fill" style="width:${completionPercent()}%"></div>
          </div>

          <p class="aa-muted" style="margin:9px 0 0">
            ${progress.completed.length} of ${TOTAL_STEPS} learning steps completed
          </p>

          <div class="aa-actions">
            <button class="aa-button secondary" data-action="mistakes">
              Mistakes notebook (${progress.mistakes.length})
            </button>

            <button class="aa-button secondary" data-action="reset-confirm">
              Reset progress
            </button>
          </div>
        </section>

        <div class="aa-grid">${cards}</div>

        <section class="aa-panel" style="margin-top:18px">
          <div class="aa-heading">
            <div class="aa-letter" style="background:#e6d5e8">F</div>
            <div>
              <span class="aa-pill">Toolkit and exploration · 30 recommended hours</span>
              <h2>Mathematical toolkit and IA</h2>
              <p class="aa-muted">
                ${toolkitDone}/${checklist.length} checklist items completed
              </p>
            </div>
          </div>

          ${checklist.map(item => {
            const id = `${item.id}-checklist`;
            const unlocked = isUnlocked(nodeIndex(id));

            return `
              <div class="aa-step ${unlocked ? "" : "locked"}">
                <div>
                  <h3>${escapeHTML(item.name)}</h3>
                  <p>${isComplete(id) ? "Completed" : "Checklist lesson"}</p>
                </div>

                <button class="aa-button secondary"
                  data-action="open-checklist"
                  data-checklist="${item.id}"
                  ${unlocked ? "" : "disabled"}>
                  ${isComplete(id) ? "Review" : "Open"}
                </button>
              </div>`;
          }).join("")}
        </section>

        <section class="aa-panel" style="margin-top:18px">
          <span class="aa-pill">${escapeHTML(examInfo.title)}</span>
          <h2 style="margin:10px 0">Assessment overview</h2>

          ${examInfo.details.map(detail => `
            <p class="aa-muted" style="margin:7px 0">• ${escapeHTML(detail)}</p>
          `).join("")}

          <p class="aa-small" style="margin-top:14px">
            Study-friendly revision pathway based on the syllabus overview provided.
            Confirm examination requirements with your teacher and official IB materials.
          </p>
        </section>
      </div>`;
  }

  function renderUnit(unitId) {
    currentUnitId = unitId;
    activeNode = null;
    quiz = null;

    const unit = findUnit(unitId);
    if (!unit) return renderHome();

    const rows = unit.subtopics.map((subtopic, index) => {
      const lessonId = `${subtopic.id}-lesson`;
      const practice1Id = `${subtopic.id}-practice-1`;
      const practice2Id = `${subtopic.id}-practice-2`;

      return `
        <section class="aa-panel" style="margin-bottom:14px">
          <div class="aa-step">
            <div>
              <h3>${index + 1}. ${escapeHTML(subtopic.name)}</h3>
              <p>${isComplete(lessonId) ? "Explanation completed" : "Study the explanation and key ideas"}</p>
            </div>

            <button class="aa-button"
              data-action="open-node"
              data-node="${lessonId}"
              ${isUnlocked(nodeIndex(lessonId)) ? "" : "disabled"}>
              ${isComplete(lessonId) ? "Review lesson" : "Study lesson"}
            </button>
          </div>

          <div class="aa-step ${isUnlocked(nodeIndex(practice1Id)) ? "" : "locked"}">
            <div>
              <h3>Practice round 1</h3>
              <p>${isComplete(practice1Id) ? "Completed" : "20 questions with feedback"}</p>
            </div>

            <button class="aa-button secondary"
              data-action="open-node"
              data-node="${practice1Id}"
              ${isUnlocked(nodeIndex(practice1Id)) ? "" : "disabled"}>
              ${isComplete(practice1Id) ? "Practise again" : "Start practice"}
            </button>
          </div>

          <div class="aa-step ${isUnlocked(nodeIndex(practice2Id)) ? "" : "locked"}">
            <div>
              <h3>Practice round 2</h3>
              <p>${isComplete(practice2Id) ? "Completed" : "20 questions with feedback"}</p>
            </div>

            <button class="aa-button secondary"
              data-action="open-node"
              data-node="${practice2Id}"
              ${isUnlocked(nodeIndex(practice2Id)) ? "" : "disabled"}>
              ${isComplete(practice2Id) ? "Practise again" : "Start practice"}
            </button>
          </div>
        </section>`;
    }).join("");

    const assessmentId = `${unitId}-assessment`;
    const assessmentUnlocked = isUnlocked(nodeIndex(assessmentId));

    mountElement.innerHTML = `
      <div class="aa-wrap">

        <div class="aa-topbar">
          <button class="aa-button secondary" data-action="home">← All units</button>
          <button class="aa-button secondary" data-action="mistakes">
            Mistakes notebook (${progress.mistakes.length})
          </button>
        </div>

        <section class="aa-panel">
          <div class="aa-heading">
            <div class="aa-letter" style="background:${unit.color}">${unit.id}</div>
            <div style="flex:1">
              <span class="aa-pill">Unit ${unit.id} · ${unit.hours} recommended hours</span>
              <h2>${escapeHTML(unit.name)}</h2>
              <p class="aa-muted">${unit.subtopics.length} examinable subtopics</p>
            </div>
            <strong>${unitCompletion(unitId)}%</strong>
          </div>

          <div class="aa-progress-track">
            <div class="aa-progress-fill" style="width:${unitCompletion(unitId)}%"></div>
          </div>
        </section>

        <div style="margin-top:16px">${rows}</div>

        <section class="aa-panel" style="margin-top:18px">
          <span class="aa-pill">End of unit</span>
          <h2 style="margin:8px 0">Unit assessment</h2>
          <p class="aa-muted">
            30 questions sampled across this unit. Complete the preceding lessons and practice rounds to unlock it.
          </p>

          <button class="aa-button"
            data-action="open-node"
            data-node="${assessmentId}"
            ${assessmentUnlocked ? "" : "disabled"}>
            ${isComplete(assessmentId) ? "Review assessment" : "Start unit assessment"}
          </button>

          ${!assessmentUnlocked
            ? `<span class="aa-small" style="margin-left:10px">Complete the previous steps to unlock.</span>`
            : ""}
        </section>
      </div>`;
  }

  function renderLesson(node) {
    activeNode = node;
    quiz = null;

    const subtopic = findSubtopic(node.unitId, node.subtopicId);
    const unit = findUnit(node.unitId);

    mountElement.innerHTML = `
      <div class="aa-wrap">
        <div class="aa-topbar">
          <button class="aa-button secondary" data-action="unit-back">
            ← ${escapeHTML(unit.name)}
          </button>
          <span class="aa-muted">${escapeHTML(subtopic.id)} · Explanation</span>
        </div>

        <section class="aa-panel">
          <span class="aa-pill">${escapeHTML(subtopic.id)}</span>
          <h2 class="aa-title">${escapeHTML(subtopic.name)}</h2>
          <div class="aa-explanation">${escapeHTML(subtopic.explanation)}</div>

          <div class="aa-feedback" style="margin-top:20px">
            <strong>AA SL exam practice</strong>
            <p style="margin:6px 0 0">
              Show clear algebraic working, use correct notation, and check that your answer satisfies the original problem.
            </p>
          </div>

          <div class="aa-actions">
            <button class="aa-button" data-action="complete-lesson">
              I've studied this lesson →
            </button>
          </div>
        </section>
      </div>`;
  }

  function generateQuestion(unitId, subtopicId, index) {
    const k = index + 1;

    if (subtopicId === "A1") {
      const start = 2 + (k % 5);
      const difference = 2 + (k % 4);
      const term = 4 + (k % 5);
      const answer = start + (term - 1) * difference;

      return makeQuestion(
        `An arithmetic sequence starts at ${start} and has common difference ${difference}. Find its ${term}th term.`,
        answer,
        `Use uₙ = a + (n − 1)d: ${start} + (${term} − 1) × ${difference} = ${answer}.`,
        "Sequences"
      );
    }

    if (subtopicId === "A2") {
      const base = 2 + (k % 4);
      const power = 2 + (k % 4);
      const answer = base ** power;

      return makeQuestion(
        `Evaluate ${base}^${power}.`,
        answer,
        `${base}^${power} = ${answer}.`,
        "Exponents and logarithms"
      );
    }

    if (subtopicId === "A3") {
      const n = 5 + (k % 5);
      const r = 2;
      const answer = combination(n, r);

      return makeQuestion(
        `How many ways can 2 objects be selected from ${n} distinct objects?`,
        answer,
        `Order does not matter, so use combinations: ${n}C₂ = ${answer}.`,
        "Combinatorics"
      );
    }

    if (subtopicId === "A4") {
      const a = 2 + (k % 5);
      const b = 1 + (k % 4);
      const answer = a * a - b * b;

      return makeQuestion(
        `Evaluate (${a} − ${b})(${a} + ${b}).`,
        answer,
        `Use the difference of squares: (${a} − ${b})(${a} + ${b}) = ${a}² − ${b}² = ${answer}.`,
        "Proof and algebra"
      );
    }

    if (subtopicId === "B1") {
      const a = 2 + (k % 5);
      const b = 1 + (k % 4);
      const x = 2 + (k % 5);
      const answer = a * x + b;

      return makeQuestion(
        `If f(x) = ${a}x + ${b}, find f(${x}).`,
        answer,
        `Substitute x = ${x}: ${a} × ${x} + ${b} = ${answer}.`,
        "Function notation"
      );
    }

    if (subtopicId === "B2") {
      const root = 2 + (k % 6);

      return makeQuestion(
        `For f(x) = (x − ${root})(x + 2), one root is x = ${root}. What is the other root?`,
        -2,
        `Set each factor equal to zero. x − ${root} = 0 or x + 2 = 0, so the other root is −2.`,
        "Polynomial functions"
      );
    }

    if (subtopicId === "B3") {
      const shift = 1 + (k % 7);

      return makeQuestion(
        `For f(x) = 1/(x − ${shift}) + 2, find the vertical asymptote's x-coordinate.`,
        shift,
        `The denominator is zero when x − ${shift} = 0, so x = ${shift}.`,
        "Rational functions"
      );
    }

    if (subtopicId === "B4") {
      const angle = [30, 45, 60][k % 3];
      const answer = Math.sin(angle * Math.PI / 180);

      return makeQuestion(
        `Find sin(${angle}°), to 3 decimal places.`,
        Number(answer.toFixed(3)),
        `sin(${angle}°) ≈ ${answer.toFixed(3)}.`,
        "Trigonometric functions",
        0.0011
      );
    }

    if (subtopicId === "B5") {
      const shift = 1 + (k % 6);

      return makeQuestion(
        `The graph y = f(x) is translated to y = f(x − ${shift}). How many units does it shift horizontally to the right?`,
        shift,
        `f(x − h) shifts the graph horizontally h units to the right. Here h = ${shift}.`,
        "Graph transformations"
      );
    }

    if (subtopicId === "C1") {
      const radius = 2 + (k % 5);
      const angle = 2;
      return makeQuestion(
        `A sector has radius ${radius} cm and angle 2 radians. Find its arc length.`,
        radius * angle,
        `Use s = rθ: ${radius} × 2 = ${radius * angle} cm.`,
        "Circle measurement"
      );
    }

    if (subtopicId === "C2") {
      const a = 3 + (k % 5);
      const b = 4;
      const answer = Math.sqrt(a * a + b * b);

      return makeQuestion(
        `A right triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
        Number(answer.toFixed(3)),
        `By Pythagoras, c = √(${a}² + ${b}²) ≈ ${answer.toFixed(3)}.`,
        "Trigonometry",
        0.0011
      );
    }

    if (subtopicId === "D1") {
      const start = 2 + (k % 6);
      const values = [start, start + 2, start + 4, start + 6];
      const answer = values.reduce((sum, value) => sum + value, 0) / values.length;

      return makeQuestion(
        `Find the mean of ${values.join(", ")}.`,
        answer,
        `Mean = (${values.join(" + ")}) ÷ 4 = ${answer}.`,
        "Univariate data"
      );
    }

    if (subtopicId === "D2") {
      const numerator = 2 + (k % 7);
      const answer = (10 - numerator) / 10;

      return makeQuestion(
        `An event has probability ${numerator}/10. Find the probability that it does not happen.`,
        Number(answer.toFixed(3)),
        `P(not A) = 1 − ${numerator}/10 = ${formatNumber(answer)}.`,
        "Probability"
      );
    }

    if (subtopicId === "D3") {
      const n = 4 + (k % 5);
      const answer = combination(n, 1) * 0.5 ** n;

      return makeQuestion(
        `For X ~ B(${n}, 0.5), find P(X = 1), to 3 decimal places.`,
        Number(answer.toFixed(3)),
        `P(X = 1) = ${n}C₁(0.5)¹(0.5)ⁿ⁻¹ ≈ ${answer.toFixed(3)}.`,
        "Probability distributions",
        0.0011
      );
    }

    if (subtopicId === "E1") {
      const a = 1 + (k % 5);
      const b = a + 2;
      const f = x => x * x;
      const answer = (f(b) - f(a)) / (b - a);

      return makeQuestion(
        `Find the average rate of change of f(x) = x² from x = ${a} to x = ${b}.`,
        answer,
        `Average rate = [${b}² − ${a}²]/(${b} − ${a}) = ${answer}.`,
        "Rates of change"
      );
    }

    if (subtopicId === "E2") {
      const coefficient = 2 + (k % 5);
      const power = 2 + (k % 4);
      const x = 2;
      const answer = coefficient * power * x ** (power - 1);

      return makeQuestion(
        `For f(x) = ${coefficient}x^${power}, find f'(${x}).`,
        answer,
        `f'(x) = ${coefficient * power}x^${power - 1}. Substituting x = ${x} gives ${answer}.`,
        "Differentiation"
      );
    }

    if (subtopicId === "E3") {
      const coefficient = 2 + (k % 6);
      const answer = coefficient * 2;

      return makeQuestion(
        `Evaluate ∫ from 0 to 2 of ${coefficient} dx.`,
        answer,
        `The integral is ${coefficient} × (2 − 0) = ${answer}.`,
        "Integration"
      );
    }

    if (subtopicId === "E4") {
      const a = 1 + (k % 5);

      return makeQuestion(
        `For f(x) = x² − ${2 * a}x + ${a * a}, find the x-coordinate of the stationary point.`,
        a,
        `f'(x) = 2x − ${2 * a}. Set f'(x) = 0 to get x = ${a}.`,
        "Calculus applications"
      );
    }

    return makeQuestion("Evaluate 2 + 2.", 4, "2 + 2 = 4.", "Mathematics");
  }

  function startQuiz(node, count, isAssessment = false, overrideQuestions = null, isReview = false) {
    activeNode = node;

    const unit = findUnit(node.unitId);
    const questions = overrideQuestions || Array.from({ length: count }, (_, index) => {
      let subtopic;

      if (isAssessment) {
        subtopic = unit.subtopics[index % unit.subtopics.length];
      } else {
        subtopic = findSubtopic(node.unitId, node.subtopicId);
      }

      return generateQuestion(node.unitId, subtopic.id, index + (node.round || 1) * 13);
    });

    quiz = {
      node,
      questions,
      index: 0,
      correct: 0,
      answered: false,
      isAssessment,
      isReview
    };

    renderQuestion();
  }

  function openNode(id) {
    const nodes = allMainNodes();
    const node = nodes.find(item => item.id === id);

    if (!node || !isUnlocked(nodeIndex(id))) return;

    if (node.type === "lesson") {
      renderLesson(node);
    } else if (node.type === "practice") {
      startQuiz(node, 20);
    } else if (node.type === "assessment") {
      startQuiz(node, 30, true);
    }
  }

  function renderQuestion() {
    if (!quiz) return finishQuiz();
    if (quiz.index >= quiz.questions.length) return finishQuiz();

    const question = quiz.questions[quiz.index];
    const unit = findUnit(activeNode.unitId);

    mountElement.innerHTML = `
      <div class="aa-wrap">
        <div class="aa-topbar">
          <button class="aa-button secondary" data-action="unit-back">
            ← ${escapeHTML(unit?.name || "Pathway")}
          </button>
          <span class="aa-small">Question ${quiz.index + 1} of ${quiz.questions.length}</span>
        </div>

        <section class="aa-panel">
          <span class="aa-pill">${escapeHTML(question.unit)}</span>

          <div class="aa-progress-track">
            <div class="aa-progress-fill"
              style="width:${quiz.index / quiz.questions.length * 100}%"></div>
          </div>

          <div class="aa-question">${escapeHTML(question.prompt)}</div>

          <div id="aa-choices">
            ${question.choices.map((choice, index) => `
              <button class="aa-choice"
                data-action="answer"
                data-choice="${index}">
                ${String.fromCharCode(65 + index)}. ${escapeHTML(choice)}
              </button>
            `).join("")}
          </div>

          <div id="aa-feedback-area"></div>
        </section>
      </div>`;
  }

  function saveMistake(question, selectedAnswer) {
    progress.mistakes.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      prompt: question.prompt,
      answer: question.answer,
      explanation: question.explanation,
      selectedAnswer,
      unit: question.unit,
      unitId: activeNode?.unitId || "A",
      date: new Date().toISOString()
    });

    progress.mistakes = progress.mistakes.slice(0, 300);
  }

  function answerQuestion(choiceIndex) {
    if (!quiz || quiz.answered) return;

    const question = quiz.questions[quiz.index];
    const selected = Number(question.choices[choiceIndex]);
    const correct = Math.abs(selected - question.answer) <= (question.tolerance || 0.0001);

    quiz.answered = true;
    progress.totalAnswered++;

    if (correct) {
      quiz.correct++;
      progress.totalCorrect++;
    } else {
      saveMistake(question, selected);
    }

    saveProgress();

    mountElement.querySelectorAll(".aa-choice").forEach((button, index) => {
      button.disabled = true;

      if (index === question.correctIndex) {
        button.classList.add("correct");
      } else if (index === choiceIndex) {
        button.classList.add("incorrect");
      }
    });

    const area = mountElement.querySelector("#aa-feedback-area");

    area.innerHTML = `
      <div class="aa-feedback ${correct ? "good" : "bad"}">
        <strong>${correct ? "Correct!" : "Not quite — review the method."}</strong>
        <p style="margin:7px 0">
          ${correct ? "Good work." : `The correct answer is ${formatNumber(question.answer)}.`}
        </p>
        <p style="margin:0">${escapeHTML(question.explanation)}</p>
      </div>

      <div class="aa-actions">
        <button class="aa-button" data-action="next-question">
          ${quiz.index + 1 === quiz.questions.length ? "See results" : "Continue →"}
        </button>
      </div>`;
  }

  function finishQuiz() {
    const node = quiz.node;
    const score = quiz.correct;
    const total = quiz.questions.length;
    const percent = Math.round(score / total * 100);

    if (!quiz.isReview) {
      markComplete(node.id);

      progress.scores[node.id] = {
        correct: score,
        total,
        percent,
        date: new Date().toISOString()
      };

      saveProgress();
    }

    const review = quiz.isReview;
    const unit = findUnit(node.unitId);

    mountElement.innerHTML = `
      <div class="aa-wrap">
        <section class="aa-panel" style="text-align:center">
          <div style="font-size:2.8rem">${percent >= 70 ? "✓" : "✎"}</div>
          <h2 class="aa-title">${review ? "Review complete!" : "Activity complete!"}</h2>
          <p class="aa-muted">You scored ${score} out of ${total} (${percent}%).</p>

          <div class="aa-stats">
            <div class="aa-stat"><strong>${score}/${total}</strong><span class="aa-small">Correct</span></div>
            <div class="aa-stat"><strong>${percent}%</strong><span class="aa-small">Score</span></div>
            <div class="aa-stat"><strong>${total - score}</strong><span class="aa-small">To revisit</span></div>
          </div>

          <p class="aa-muted">
            ${percent >= 70
              ? "Good progress. Review missed questions and continue practising."
              : "Review the explanations and try again when you're ready."}
          </p>

          <div class="aa-actions" style="justify-content:center">
            <button class="aa-button" data-action="unit-back">
              ${unit ? "Return to unit" : "Return to pathway"}
            </button>

            ${!review
              ? `<button class="aa-button secondary" data-action="retry">Try again</button>`
              : ""}
          </div>
        </section>
      </div>`;
  }

  function renderChecklist(itemId) {
    const item = checklist.find(entry => entry.id === itemId);
    if (!item) return renderHome();

    activeNode = {
      id: `${item.id}-checklist`,
      type: "checklist",
      checklistId: item.id
    };

    mountElement.innerHTML = `
      <div class="aa-wrap">
        <div class="aa-topbar">
          <button class="aa-button secondary" data-action="home">← Pathway</button>
          <span class="aa-pill">Unit F · ${item.type === "ia" ? "Exploration" : "Toolkit"}</span>
        </div>

        <section class="aa-panel">
          <h2 class="aa-title">${escapeHTML(item.name)}</h2>
          <div class="aa-explanation">${escapeHTML(item.explanation)}</div>

          <div class="aa-actions">
            <button class="aa-button" data-action="complete-checklist">
              Mark as completed →
            </button>
          </div>
        </section>
      </div>`;
  }

  function renderMistakes() {
    const mistakes = progress.mistakes;

    mountElement.innerHTML = `
      <div class="aa-wrap">
        <div class="aa-topbar">
          <button class="aa-button secondary" data-action="home">← Pathway</button>
          <span class="aa-muted">${mistakes.length} saved mistakes</span>
        </div>

        <section class="aa-panel">
          <h2 class="aa-title">Mistakes notebook</h2>
          <p class="aa-muted">Review questions you missed and practise them again.</p>

          ${mistakes.length
            ? `<div class="aa-actions">
                 <button class="aa-button" data-action="review-mistakes">Practise saved mistakes</button>
                 <button class="aa-button secondary" data-action="clear-mistakes">Clear mistakes</button>
               </div>`
            : `<div class="aa-feedback good">No mistakes saved yet. Incorrect answers will appear here.</div>`}
        </section>

        ${mistakes.slice(0, 30).map((mistake, index) => `
          <section class="aa-panel aa-mistake">
            <div class="aa-small">${escapeHTML(mistake.unit || "Mathematics")} · Mistake ${index + 1}</div>
            <p><strong>${escapeHTML(mistake.prompt)}</strong></p>
            <p class="aa-small">Your answer: ${escapeHTML(mistake.selectedAnswer)}</p>
            <p><strong>Correct answer: ${escapeHTML(formatNumber(mistake.answer))}</strong></p>
            <p class="aa-muted">${escapeHTML(mistake.explanation)}</p>
          </section>
        `).join("")}
      </div>`;
  }

  function startMistakeReview() {
    const selected = progress.mistakes.slice(0, 20);
    if (!selected.length) return;

    const questions = selected.map(mistake =>
      makeQuestion(
        mistake.prompt,
        mistake.answer,
        mistake.explanation,
        mistake.unit
      )
    );

    const node = {
      id: "mistakes-review",
      unitId: selected[0].unitId || "A",
      type: "review"
    };

    startQuiz(node, questions.length, false, questions, true);
  }

  function handleAction(action, target) {
    switch (action) {
      case "home":
        renderHome();
        break;

      case "open-unit":
        renderUnit(target.dataset.unit);
        break;

      case "open-node":
        openNode(target.dataset.node);
        break;

      case "unit-back":
        if (currentUnitId) renderUnit(currentUnitId);
        else renderHome();
        break;

      case "complete-lesson": {
        if (!activeNode) return;

        markComplete(activeNode.id);
        openNode(`${activeNode.subtopicId}-practice-1`);
        break;
      }

      case "answer":
        answerQuestion(Number(target.dataset.choice));
        break;

      case "next-question":
        if (!quiz) return;
        quiz.index++;
        quiz.answered = false;
        renderQuestion();
        break;

      case "open-checklist":
        renderChecklist(target.dataset.checklist);
        break;

      case "complete-checklist":
        if (activeNode) {
          markComplete(activeNode.id);
          renderHome();
        }
        break;

      case "mistakes":
        renderMistakes();
        break;

      case "review-mistakes":
        startMistakeReview();
        break;

      case "clear-mistakes":
        if (confirm("Clear all saved mistakes? This cannot be undone.")) {
          progress.mistakes = [];
          saveProgress();
          renderMistakes();
        }
        break;

      case "retry":
        if (!activeNode) return;

        if (activeNode.type === "assessment") {
          startQuiz(activeNode, 30, true);
        } else if (activeNode.type === "practice") {
          startQuiz(activeNode, 20);
        }
        break;

      case "reset-confirm":
        if (confirm("Reset all Maths AA SL progress, scores and mistakes?")) {
          progress = freshProgress();
          saveProgress();
          renderHome();
        }
        break;
    }
  }

  function attachEvents() {
    if (mountElement.dataset.aaEventsAttached === "true") return;
    mountElement.dataset.aaEventsAttached = "true";

    mountElement.addEventListener("click", event => {
      const target = event.target.closest("[data-action]");
      if (!target || !mountElement.contains(target)) return;

      handleAction(target.dataset.action, target);
    });
  }

  function open(selector) {
    const element = typeof selector === "string"
      ? document.querySelector(selector)
      : selector;

    if (!element) {
      console.error("IB Mathematics AA SL mount element was not found.");
      return;
    }

    mountElement = element;
    injectStyles();
    attachEvents();
    renderHome();
  }

  window.IBMathsAASL = {
    open,

    getProgress() {
      return JSON.parse(JSON.stringify(progress));
    },

    reset() {
      if (!confirm("Reset all Mathematics AA SL pathway progress?")) return;

      progress = freshProgress();
      saveProgress();

      if (mountElement) renderHome();
    }
  };

  function initialiseIfMounted() {
    const existing = document.querySelector("#ib-maths-aa-mount");
    if (existing) open(existing);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseIfMounted);
  } else {
    initialiseIfMounted();
  }
})();
