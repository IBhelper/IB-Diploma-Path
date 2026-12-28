(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Analysis and Approaches SL
   * First assessment: 2029
   *
   * Mount:
   *   window.IBMathsAASL.open("#ib-maths-aa-mount")
   *
   * Structure:
   *   Five syllabus units
   *   Five lessons per unit
   *   Each lesson: explanation + two 20-question practice rounds
   *   Each unit: 30-question assessment
   *
   * Features:
   *   Sequential unlocking
   *   Local progress saving
   *   Scores and feedback
   *   Mistakes notebook
   *
   * This is an example-based teaching pathway, not a verbatim official IB specification.
   * Check your school's full IB guide for the exact examination scope.
   */

  const STORAGE_KEY = "ibhelper.mathsAA.sl.2029.pathway.v1";

  const topics = [
    {
      id: "A",
      name: "Number and Algebra",
      subtitle: "Sequences, series, indices, logarithms, counting and proof",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Arithmetic and geometric sequences",
          explanation: `An arithmetic sequence has a constant difference d.

Nth term:
uₙ = a + (n − 1)d

An arithmetic series is the sum of terms in an arithmetic sequence:
Sₙ = n/2 [2a + (n − 1)d]

A geometric sequence has a constant ratio r.

Nth term:
uₙ = arⁿ⁻¹

Identify whether the sequence changes by adding a constant amount or multiplying by a constant factor.

Example:
For 3, 7, 11, …, a = 3 and d = 4.
The 20th term is:
u₂₀ = 3 + 19(4) = 79

For 2, 6, 18, …, a = 2 and r = 3.
The 8th term is:
u₈ = 2 × 3⁷ = 4374`
        },
        {
          title: "Geometric series and sigma notation",
          explanation: `A geometric series is the sum of terms in a geometric sequence.

For r ≠ 1:
Sₙ = a(1 − rⁿ)/(1 − r)

If |r| < 1, an infinite geometric series has sum:
S∞ = a/(1 − r)

Sigma notation is a compact way to write a sum:
Σᵣ₌₁ⁿ uᵣ

To evaluate a sigma expression, substitute each integer value of the index and add the terms, or use a suitable formula.

Example:
For 3 + 6 + 12 + 24, a = 3, r = 2 and n = 4:
S₄ = 3(1 − 2⁴)/(1 − 2) = 45

An infinite sum only converges when the common ratio satisfies |r| < 1.`
        },
        {
          title: "Indices, exponentials and logarithms",
          explanation: `Laws of indices include:
aᵐ × aⁿ = aᵐ⁺ⁿ
aᵐ ÷ aⁿ = aᵐ⁻ⁿ
(aᵐ)ⁿ = aᵐⁿ
a⁰ = 1
a⁻ⁿ = 1/aⁿ

An exponential equation has the unknown in an exponent. Use logarithms when the bases cannot be made equal.

Logarithms are inverse operations to exponentials:
logₐ(x) = y means aʸ = x

Useful logarithm laws:
logₐ(xy) = logₐ(x) + logₐ(y)
logₐ(x/y) = logₐ(x) − logₐ(y)
logₐ(xⁿ) = n logₐ(x)

The natural logarithm is log base e:
ln(x) = logₑ(x)

The argument of a logarithm must be positive. Check this restriction when solving equations.`
        },
        {
          title: "Factorials, permutations and combinations",
          explanation: `For a positive integer n:
n! = n(n − 1)(n − 2)…2 × 1

Factorials are used in counting arrangements and selections.

A permutation counts arrangements where order matters:
ⁿPᵣ = n!/(n − r)!

A combination counts selections where order does not matter:
ⁿCᵣ = n!/[r!(n − r)!]

Example:
Four students can stand in a line in:
4! = 24 ways.

The number of ways to select 3 people from 10 is:
¹⁰C₃ = 10!/[3!7!] = 120

Ask whether order matters before deciding whether to use a permutation or combination.`
        },
        {
          title: "Binomial theorem and mathematical proof",
          explanation: `The binomial theorem expands powers of a binomial:
(a + b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣaⁿ⁻ʳbʳ

For example:
(x + 2)³ = x³ + 6x² + 12x + 8

Use combinations to find the coefficients. Write each term carefully and check the powers of each variable.

A mathematical proof is a logically connected argument that establishes a statement for every case covered by the claim.

Example: prove that the sum of two even integers is even.
Let the integers be 2m and 2n, where m and n are integers.
Their sum is:
2m + 2n = 2(m + n)
Since m + n is an integer, the sum is divisible by 2 and is therefore even.

Define variables clearly and justify each step.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Function notation, graphs, transformations, polynomials and trigonometry",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Function notation, domain and range",
          explanation: `A function assigns exactly one output to each permitted input.

Function notation:
f(x) = 2x + 3

To find f(4), substitute x = 4:
f(4) = 2(4) + 3 = 11

The domain is the set of permitted input values. The range is the set of possible output values.

For a rational function, exclude inputs that make the denominator zero. For a square root over the real numbers, the expression inside the square root must be non-negative.

A function is one-to-one if each output comes from only one input. A horizontal line must intersect its graph at most once for the function to be one-to-one.

State domain and range using appropriate notation and consider the context of the question.`
        },
        {
          title: "Composite and inverse functions",
          explanation: `A composite function applies one function after another:
(f ∘ g)(x) = f(g(x))

Work from the inside out. First find g(x), then substitute that expression into f.

An inverse function reverses the action of a function. To find an inverse:
1. Write y = f(x).
2. Swap x and y.
3. Rearrange to make y the subject.
4. Write the result as f⁻¹(x).

A function must be one-to-one on its domain to have an inverse that is also a function. Sometimes the domain must be restricted.

Check an inverse by verifying:
f(f⁻¹(x)) = x

Do not confuse f⁻¹(x), the inverse function, with 1/f(x), the reciprocal.`
        },
        {
          title: "Linear, quadratic and polynomial functions",
          explanation: `A linear function has the form:
f(x) = mx + c

The gradient through (x₁, y₁) and (x₂, y₂) is:
m = (y₂ − y₁)/(x₂ − x₁)

A quadratic function has the form:
f(x) = ax² + bx + c

Its axis of symmetry is:
x = −b/(2a)

Substitute this x-value into f(x) to find the vertex. The graph has a minimum when a > 0 and a maximum when a < 0.

Polynomial roots are solutions of f(x) = 0. The factor theorem says that (x − a) is a factor of f(x) if and only if f(a) = 0.

The remainder theorem says that the remainder when f(x) is divided by (x − a) is f(a).

Use algebra and graphing technology together to find and check roots.`
        },
        {
          title: "Rational functions and asymptotes",
          explanation: `A rational function is a quotient of polynomials.

For example:
f(x) = 1/(x − 2) + 3

The denominator is zero at x = 2, so this value is excluded from the domain. The graph has a vertical asymptote at x = 2 and a horizontal asymptote at y = 3.

An asymptote describes the behaviour of a graph as it approaches a particular input or as the input becomes very large in magnitude.

To sketch a rational function:
1. Find domain restrictions.
2. Identify asymptotes.
3. Find intercepts where possible.
4. Use a few points or technology to understand the branches.

Check whether any algebraic cancellation creates a removable hole rather than an asymptote.`
        },
        {
          title: "Trigonometric functions and transformations",
          explanation: `Trigonometric functions model periodic behaviour.

For y = a sin(bx) + d:
• Amplitude = |a|
• Period = 2π/|b| when x is in radians
• Midline = y = d

The period of y = a cos(bx) is 2π/|b|. The period of y = a tan(bx) is π/|b|.

Convert degrees to radians using:
degrees × π/180

Important identity:
sin²x + cos²x = 1

A graph transformation can include:
• Translation
• Reflection
• Stretch or compression

For example, y = f(x) + k shifts the graph vertically by k units. Check calculator angle mode and use the interval specified when solving trigonometric equations.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry",
      subtitle: "Measurement, circles, solids, trigonometry and applied geometry",
      color: "#c5dce9",
      lessons: [
        {
          title: "Perimeter, area and unit conversions",
          explanation: `Area of a triangle:
A = 1/2 bh

Area of a circle:
A = πr²

Circumference of a circle:
C = 2πr = πd

Use consistent units before calculating. Area is measured in square units and volume in cubic units.

Common volume conversions:
1 cm³ = 1 mL
1000 cm³ = 1 L
1 m³ = 1000 L

For a compound shape, divide it into familiar shapes, calculate each area or perimeter, and then combine the results.

Include units in your answer and check whether the question asks for a perimeter, area or volume.`
        },
        {
          title: "Circles, arcs and sectors",
          explanation: `For a circle of radius r:
Circumference = 2πr
Area = πr²

When the angle θ is in radians:
Arc length: s = rθ
Sector area: A = 1/2 r²θ

A full turn is 2π radians or 360°.

The arc-length and sector-area formulas above require θ to be in radians. If an angle is given in degrees, convert it first or use the appropriate fraction of a full circle.

Arc length has linear units. Sector area has square units.

Example:
For r = 8 cm and θ = 1.5 radians:
s = 8 × 1.5 = 12 cm`
        },
        {
          title: "Surface area and volume",
          explanation: `Cylinder:
V = πr²h
Total surface area = 2πr² + 2πrh

Cone:
V = 1/3 πr²h

Sphere:
V = 4/3 πr³
Surface area = 4πr²

A hemisphere has half the volume of a sphere. Its total surface area includes the curved surface and the circular base.

For composite solids:
1. Split the solid into familiar shapes.
2. Calculate each required volume or area.
3. Add or subtract parts as appropriate.
4. Check whether internal surfaces should be included.

Use consistent units and round only at the end of the calculation.`
        },
        {
          title: "Pythagoras and right-angled trigonometry",
          explanation: `Pythagoras' theorem:
a² + b² = c²

Here c is the hypotenuse, opposite the right angle.

For an angle θ:
sin θ = opposite/hypotenuse
cos θ = adjacent/hypotenuse
tan θ = opposite/adjacent

Remember SOH CAH TOA.

Use inverse trigonometric functions to find an angle. Check that your calculator is in the correct angle mode.

Example:
If the opposite side is 5 and the hypotenuse is 12:
sin θ = 5/12
θ = sin⁻¹(5/12)

Draw and label a diagram, and check that the result is sensible for the triangle.`
        },
        {
          title: "Sine rule, cosine rule and applications",
          explanation: `The sine rule:
a/sin A = b/sin B = c/sin C

Use it when you know a side and its opposite angle, along with another side or angle.

The cosine rule:
a² = b² + c² − 2bc cos A

Use it when you know two sides and their included angle, or all three sides.

Area of a triangle:
A = 1/2 ab sin C

Bearings are measured clockwise from north and are usually written as three-figure angles. Angles of elevation and depression are measured from the horizontal.

For applied problems, draw a diagram, label the known information, choose a suitable rule and include units. Consider whether the sine rule gives more than one possible triangle.`
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and Probability",
      subtitle: "Data, probability rules, distributions and statistical interpretation",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Data, samples and representations",
          explanation: `Data may be qualitative or quantitative. Quantitative data may be discrete or continuous. Measurements such as students' heights are continuous.

A population is the full group being studied. A sample is a subset selected from that population. A suitable sample should represent the population and avoid bias.

Useful representations include:
• Frequency tables
• Histograms
• Cumulative frequency graphs
• Box plots
• Stem-and-leaf diagrams

Histograms represent grouped continuous data. Bar widths and frequency density matter when class widths differ.

Use graphs to describe shape, centre, spread, clusters and possible outliers. Explain what the data represents and use appropriate units.`
        },
        {
          title: "Measures of centre and spread",
          explanation: `The mean is:
sum of values ÷ number of values

The median is the middle value after the data has been ordered. The mode is the most frequent value.

The range is:
maximum − minimum

The interquartile range is:
IQR = Q₃ − Q₁

Variance and standard deviation describe spread around the mean. A larger standard deviation means the values are typically more spread out.

Quartiles divide ordered data into four parts. Percentiles divide it into 100 parts.

A common outlier rule identifies values below:
Q₁ − 1.5(IQR)
or above:
Q₃ + 1.5(IQR)

Choose statistics that suit the data. The median and IQR are often useful when data contains outliers.`
        },
        {
          title: "Basic probability and probability rules",
          explanation: `Probability lies between 0 and 1.

Complement:
P(not A) = 1 − P(A)

For mutually exclusive events:
P(A or B) = P(A) + P(B)

For any two events:
P(A or B) = P(A) + P(B) − P(A and B)

For independent events:
P(A and B) = P(A) × P(B)

Sample spaces, Venn diagrams and tree diagrams help organise outcomes.

For events that are not independent, use conditional probability:
P(A | B) = P(A and B)/P(B)

Without replacement, probabilities usually change after each selection. Do not assume events are independent unless the question supports that assumption.`
        },
        {
          title: "Random variables and probability distributions",
          explanation: `A random variable assigns a numerical value to each outcome.

For example, X could be the number of heads in three coin tosses. Its possible values are 0, 1, 2 and 3.

A discrete probability distribution lists possible values and their probabilities. The probabilities must add to 1.

Expected value:
E(X) = Σ[xP(X = x)]

A binomial model applies when there is:
• A fixed number of trials
• Two outcomes per trial
• Independent trials
• A constant probability of success

For X ~ B(n, p):
P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ

Check the model conditions before using a distribution.`
        },
        {
          title: "Normal distribution and standard scores",
          explanation: `A normal distribution is continuous, symmetric and described by its mean μ and standard deviation σ.

A standard score, or z-score, is:
z = (x − μ)/σ

It tells you how many standard deviations a value is from the mean.

Use technology to find normal probabilities and inverse normal values. An inverse normal calculation finds the value corresponding to a specified cumulative probability or percentile.

For example, the 90th percentile is the value with 90% of the distribution below it.

State whether a probability is a lower-tail, upper-tail or between-values probability. Interpret the result in context and include appropriate units.`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Limits, differentiation, optimisation, integration and applications",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Limits, continuity and rates of change",
          explanation: `A limit describes the value a function approaches as x approaches a particular value.

A function is continuous at x = a if:
1. f(a) is defined.
2. The limit of f(x) as x approaches a exists.
3. That limit equals f(a).

The average rate of change from x = a to x = b is:
[f(b) − f(a)]/(b − a)

The instantaneous rate of change is the derivative, representing the gradient of the curve at a point.

If distance is a function of time, its derivative represents velocity. Include units when interpreting a rate of change.`
        },
        {
          title: "Derivative rules",
          explanation: `The derivative can be defined using first principles:
f'(x) = limₕ→₀ [f(x + h) − f(x)]/h

For a power:
d/dx(xⁿ) = nxⁿ⁻¹

Differentiate each term of a polynomial separately.

Chain rule:
d/dx[f(g(x))] = f'(g(x))g'(x)

Product rule:
(uv)' = u'v + uv'

Quotient rule:
(u/v)' = (u'v − uv')/v²

Use the chain rule for a function inside another function. Use the product or quotient rule when two variable expressions are multiplied or divided.`
        },
        {
          title: "Second derivatives, tangents and normals",
          explanation: `The second derivative is the derivative of the first derivative:
f''(x) = d/dx[f'(x)]

It can describe how the gradient changes and help classify stationary points.

At x = a, the tangent has gradient f'(a) and passes through (a, f(a)):
y − f(a) = f'(a)(x − a)

The normal is perpendicular to the tangent. If the tangent gradient is m, the normal gradient is −1/m, provided m ≠ 0.

For a horizontal tangent, the normal is vertical.

Show the point and gradient used in your equation, and check that the final line passes through the required point.`
        },
        {
          title: "Stationary points, tests and optimisation",
          explanation: `A stationary point occurs where f'(x) = 0.

To find stationary points:
1. Differentiate.
2. Solve f'(x) = 0.
3. Substitute into the original function.
4. Classify and interpret the points.

The second derivative test:
• If f''(a) > 0, there is a local minimum.
• If f''(a) < 0, there is a local maximum.
• If f''(a) = 0, the test is inconclusive.

The first derivative test examines whether the gradient changes sign.

For optimisation, define the quantity to maximise or minimise as a function of one variable. Check the domain and endpoints, then state the answer in context with units.`
        },
        {
          title: "Integration and accumulation",
          explanation: `Integration reverses differentiation and can represent accumulated change.

For n ≠ −1:
∫xⁿ dx = xⁿ⁺¹/(n + 1) + C

C is the constant of integration.

For a definite integral:
∫ₐᵇ f(x) dx = F(b) − F(a)
where F'(x) = f(x).

A definite integral gives signed area between the curve and the x-axis. If the curve is below the axis, the integral is negative. For total geometric area, split at x-intercepts and add positive areas.

If velocity is given as a function of time, integrating velocity gives displacement. Total distance may require splitting intervals where velocity changes sign.`
        }
      ]
    }
  ];

  const TOTAL_STEPS = topics.reduce(
    (total, topic) => total + topic.lessons.length * 3 + 1,
    0
  );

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
  let quiz = null;
  let currentView = "path";
  let currentTopicId = null;

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save pathway progress:", error);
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

  function makeQuestion(
    prompt,
    answer,
    explanation,
    unit,
    tolerance = 0.0001
  ) {
    const correct = Number(answer);
    const offsets = [1, -1, 2, -2, 3, -3, 5, -5, 10, -10, 0.5, -0.5];
    const options = [correct];

    for (const offset of shuffle(offsets)) {
      const candidate = Number((correct + offset).toFixed(3));

      if (!options.some(value => Math.abs(value - candidate) < tolerance)) {
        options.push(candidate);
      }

      if (options.length === 4) break;
    }

    let fallback = 1;

    while (options.length < 4) {
      const candidate = Number((correct + fallback * 7).toFixed(3));

      if (!options.includes(candidate)) {
        options.push(candidate);
      }

      fallback++;
    }

    const shuffled = shuffle(options);

    return {
      prompt,
      answer: correct,
      explanation,
      unit,
      tolerance,
      choices: shuffled.map(formatNumber),
      correctIndex: shuffled.findIndex(
        value => Math.abs(value - correct) <= tolerance
      )
    };
  }

  function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
      result *= i;
    }

    return result;
  }

  function combination(n, r) {
    return factorial(n) / (factorial(r) * factorial(n - r));
  }

  function generateQuestion(topicId, lessonIndex, n) {
    const k = n + 1;

    if (topicId === "A") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 6);
        const d = 2 + (k % 5);
        const term = 5 + (k % 15);
        const answer = a + (term - 1) * d;

        return makeQuestion(
          `An arithmetic sequence starts at ${a} and has common difference ${d}. Find its ${term}th term.`,
          answer,
          `Use uₙ = a + (n − 1)d: u${term} = ${a} + (${term} − 1) × ${d} = ${answer}.`,
          "Arithmetic sequences"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 5);
        const ratio = 2;
        const terms = 3 + (k % 5);
        const answer = a * (ratio ** terms - 1) / (ratio - 1);

        return makeQuestion(
          `Find the sum of the first ${terms} terms of a geometric series with first term ${a} and common ratio ${ratio}.`,
          answer,
          `Use Sₙ = a(rⁿ − 1)/(r − 1): S${terms} = ${a}(${ratio}^${terms} − 1)/(${ratio} − 1) = ${answer}.`,
          "Geometric series"
        );
      }

      if (lessonIndex === 2) {
        const base = 2 + (k % 3);
        const exponent = 2 + (k % 5);
        const answer = base ** exponent;

        return makeQuestion(
          `Solve ${base}^x = ${answer}.`,
          exponent,
          `Since ${base}^${exponent} = ${answer}, x = ${exponent}.`,
          "Exponential equations"
        );
      }

      if (lessonIndex === 3) {
        const nValue = 4 + (k % 5);
        const answer = factorial(nValue);

        return makeQuestion(
          `Evaluate ${nValue}!.`,
          answer,
          `${nValue}! = ${Array.from({ length: nValue }, (_, i) => i + 1).join(" × ")} = ${answer}.`,
          "Factorials"
        );
      }

      const people = 6 + (k % 5);
      const selected = 2 + (k % 3);
      const answer = combination(people, selected);

      return makeQuestion(
        `How many ways can ${selected} people be selected from ${people}?`,
        answer,
        `Order does not matter, so use combinations: ᵖCᵣ = ${people}!/[${selected}!(${people - selected})!] = ${answer}.`,
        "Combinations"
      );
    }

    if (topicId === "B") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 5);
        const b = 1 + (k % 6);
        const x = 2 + (k % 6);
        const answer = a * x + b;

        return makeQuestion(
          `If f(x) = ${a}x + ${b}, find f(${x}).`,
          answer,
          `Substitute x = ${x}: f(${x}) = ${a} × ${x} + ${b} = ${answer}.`,
          "Function notation"
        );
      }

      if (lessonIndex === 1) {
        const a = 1 + (k % 4);
        const root = 2 + (k % 5);
        const answer = root;

        return makeQuestion(
          `For f(x) = x² − ${2 * root}x + ${root * root}, find the x-coordinate of the vertex.`,
          answer,
          `The vertex x-coordinate is −b/(2a). Here f(x) = x² − ${2 * root}x + ${root * root}, so x = ${root}.`,
          "Quadratic functions"
        );
      }

      if (lessonIndex === 2) {
        const root = 1 + (k % 8);

        return makeQuestion(
          `For f(x) = (x − ${root})(x + 2), what is f(${root})?`,
          0,
          `Substitute x = ${root}. One factor is zero, so f(${root}) = 0.`,
          "Polynomial roots"
        );
      }

      if (lessonIndex === 3) {
        const shift = 1 + (k % 7);

        return makeQuestion(
          `For f(x) = 1/(x − ${shift}) + 2, find the x-coordinate of the vertical asymptote.`,
          shift,
          `The denominator is zero when x − ${shift} = 0, so the vertical asymptote is x = ${shift}.`,
          "Rational functions"
        );
      }

      const degrees = [30, 45, 60, 90][k % 4];
      const answer = Math.sin(degrees * Math.PI / 180);

      return makeQuestion(
        `Find sin(${degrees}°), to 3 decimal places.`,
        Number(answer.toFixed(3)),
        `sin(${degrees}°) ≈ ${answer.toFixed(3)}.`,
        "Trigonometric functions",
        0.0011
      );
    }

    if (topicId === "C") {
      if (lessonIndex === 0) {
        const base = 8 + (k % 8);
        const height = 4 + (k % 6);
        const answer = 0.5 * base * height;

        return makeQuestion(
          `Find the area of a triangle with base ${base} cm and height ${height} cm.`,
          answer,
          `A = 1/2 bh = 1/2 × ${base} × ${height} = ${answer} cm².`,
          "Area"
        );
      }

      if (lessonIndex === 1) {
        const radius = 2 + (k % 6);
        const theta = 1.5;
        const answer = radius * theta;

        return makeQuestion(
          `A sector has radius ${radius} cm and angle ${theta} radians. Find its arc length.`,
          answer,
          `Use s = rθ: s = ${radius} × ${theta} = ${answer} cm.`,
          "Arc length"
        );
      }

      if (lessonIndex === 2) {
        const radius = 2 + (k % 5);
        const height = 3 + (k % 6);
        const answer = Math.PI * radius * radius * height;

        return makeQuestion(
          `Find the volume of a cylinder with radius ${radius} cm and height ${height} cm, to 2 decimal places.`,
          Number(answer.toFixed(2)),
          `V = πr²h = π × ${radius}² × ${height} ≈ ${answer.toFixed(2)} cm³.`,
          "Volume",
          0.011
        );
      }

      if (lessonIndex === 3) {
        const a = 3 + (k % 6);
        const b = 4;
        const answer = Math.sqrt(a * a + b * b);

        return makeQuestion(
          `A right-angled triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `By Pythagoras, c² = ${a}² + ${b}² = ${a * a + b * b}, so c ≈ ${answer.toFixed(3)}.`,
          "Pythagoras' theorem",
          0.0011
        );
      }

      const answer = 5;

      return makeQuestion(
        "A triangle has sides 3 and 4 with an included angle of 90°. Find the third side.",
        answer,
        `Use the cosine rule: c² = 3² + 4² − 2(3)(4)cos 90° = 25, so c = 5.`,
        "Applied trigonometry"
      );
    }

    if (topicId === "D") {
      if (lessonIndex === 0) {
        const start = 2 + (k % 6);
        const values = [start, start + 2, start + 4, start + 6];
        const answer = values.reduce((sum, value) => sum + value, 0) / values.length;

        return makeQuestion(
          `Find the mean of ${values.join(", ")}.`,
          answer,
          `Mean = (${values.join(" + ")}) ÷ 4 = ${answer}.`,
          "Measures of centre"
        );
      }

      if (lessonIndex === 1) {
        const probability = (2 + (k % 7)) / 10;
        const answer = 1 - probability;

        return makeQuestion(
          `An event has probability ${probability}. Find the probability that it does not happen.`,
          Number(answer.toFixed(3)),
          `P(not A) = 1 − P(A) = 1 − ${probability} = ${formatNumber(answer)}.`,
          "Probability rules"
        );
      }

      if (lessonIndex === 2) {
        const nValue = 4 + (k % 5);
        const r = 1;
        const p = 0.5;
        const answer = combination(nValue, r) * p ** r * (1 - p) ** (nValue - r);

        return makeQuestion(
          `For X ~ B(${nValue}, 0.5), find P(X = 1), to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `Use P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ. Here P(X = 1) ≈ ${answer.toFixed(3)}.`,
          "Binomial distribution",
          0.0011
        );
      }

      if (lessonIndex === 3) {
        const mean = 10 + (k % 10);
        const sd = 2;
        const x = mean + sd;

        return makeQuestion(
          `A normal distribution has mean ${mean} and standard deviation ${sd}. Find the z-score for x = ${x}.`,
          1,
          `z = (x − μ)/σ = (${x} − ${mean})/${sd} = 1.`,
          "Standard normal distribution"
        );
      }

      const values = [2, 4, 6, 8];
      const answer = values.reduce((sum, value) => sum + value, 0) / values.length;

      return makeQuestion(
        `A random variable takes values ${values.join(", ")} with equal probability. Find its expected value.`,
        answer,
        `E(X) = Σ[xP(X = x)] = (${values.join(" + ")}) ÷ 4 = ${answer}.`,
        "Expected value"
      );
    }

    if (topicId === "E") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 5);
        const b = a + 2;
        const answer = (b * b - a * a) / (b - a);

        return makeQuestion(
          `Find the average rate of change of f(x) = x² from x = ${a} to x = ${b}.`,
          answer,
          `Average rate = [f(${b}) − f(${a})]/(${b} − ${a}) = (${b}² − ${a}²)/(${b} − ${a}) = ${answer}.`,
          "Average rate of change"
        );
      }

      if (lessonIndex === 1) {
        const power = 2 + (k % 4);
        const x = 2;
        const answer = power * x ** (power - 1);

        return makeQuestion(
          `For f(x) = x^${power}, find f'(${x}).`,
          answer,
          `By the power rule, f'(x) = ${power}x^${power - 1}. Therefore f'(${x}) = ${answer}.`,
          "Differentiation"
        );
      }

      if (lessonIndex === 2) {
        const a = 1 + (k % 5);

        return makeQuestion(
          `For f(x) = x² − ${2 * a}x + ${a * a}, find the x-coordinate of its stationary point.`,
          a,
          `f'(x) = 2x − ${2 * a}. Set f'(x) = 0: x = ${a}.`,
          "Stationary points"
        );
      }

      if (lessonIndex === 3) {
        const power = 2 + (k % 4);

        return makeQuestion(
          `Find the coefficient of x^${power} in ∫ ${power}x^${power - 1} dx.`,
          1,
          `∫ ${power}x^${power - 1} dx = x^${power} + C, so the coefficient is 1.`,
          "Indefinite integration"
        );
      }

      const lower = 1 + (k % 4);
      const upper = lower + 2;
      const answer = upper * upper - lower * lower;

      return makeQuestion(
        `Evaluate ∫ from ${lower} to ${upper} of 2x dx.`,
        answer,
        `An antiderivative of 2x is x². Evaluate ${upper}² − ${lower}² = ${answer}.`,
        "Definite integration"
      );
    }

    return makeQuestion("What is 2 + 2?", 4, "2 + 2 = 4.", "Mathematics");
  }

  function nodeId(topicId, lessonIndex, type, round) {
    if (type === "assessment") {
      return `${topicId}-assessment`;
    }

    if (type === "lesson") {
      return `${topicId}-${lessonIndex}-lesson`;
    }

    return `${topicId}-${lessonIndex}-practice-${round}`;
  }

  function getTopic(topicId) {
    return topics.find(topic => topic.id === topicId);
  }

  function buildNodes() {
    const result = [];

    topics.forEach(topic => {
      topic.lessons.forEach((lesson, index) => {
        result.push({
          id: nodeId(topic.id, index, "lesson"),
          topic: topic.id,
          lessonIndex: index,
          type: "lesson",
          title: lesson.title
        });

        result.push({
          id: nodeId(topic.id, index, "practice", 1),
          topic: topic.id,
          lessonIndex: index,
          type: "practice",
          round: 1,
          title: "Practice round 1"
        });

        result.push({
          id: nodeId(topic.id, index, "practice", 2),
          topic: topic.id,
          lessonIndex: index,
          type: "practice",
          round: 2,
          title: "Practice round 2"
        });
      });

      result.push({
        id: nodeId(topic.id, 0, "assessment"),
        topic: topic.id,
        type: "assessment",
        title: `${topic.name} assessment`
      });
    });

    return result;
  }

  const allNodes = buildNodes();

  function isComplete(id) {
    return progress.completed.includes(id);
  }

  function getNodeIndex(id) {
    return allNodes.findIndex(node => node.id === id);
  }

  function isUnlocked(index) {
    return index === 0 ||
      (index > 0 && isComplete(allNodes[index - 1].id));
  }

  function markComplete(id) {
    if (!isComplete(id)) {
      progress.completed.push(id);
      saveProgress();
    }
  }

  function topicNodes(topicId) {
    return allNodes.filter(node => node.topic === topicId);
  }

  function topicCompletion(topicId) {
    const nodes = topicNodes(topicId);

    return Math.round(
      nodes.filter(node => isComplete(node.id)).length /
      nodes.length * 100
    );
  }

  function completionPercentage() {
    return Math.round(
      progress.completed.length / allNodes.length * 100
    );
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

      #ib-maths-aa-mount * {
        box-sizing:border-box;
      }

      #ib-maths-aa-mount h1,
      #ib-maths-aa-mount h2,
      #ib-maths-aa-mount h3 {
        font-family:"Patrick Hand",Nunito,cursive;
        font-weight:400;
      }

      #ib-maths-aa-mount .math-wrap {
        max-width:1100px;
        margin:0 auto;
        padding:4px 0 24px;
      }

      #ib-maths-aa-mount .math-topbar {
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:12px;
        flex-wrap:wrap;
        margin:12px 0 20px;
      }

      #ib-maths-aa-mount .math-panel,
      #ib-maths-aa-mount .math-progress-card,
      #ib-maths-aa-mount .math-topic-card {
        background:#fff;
        border:1px solid #eee4ed;
        border-radius:20px;
        padding:22px;
        box-shadow:0 8px 24px rgba(58,45,65,.035);
      }

      #ib-maths-aa-mount .math-progress-card {
        margin-bottom:22px;
      }

      #ib-maths-aa-mount .math-muted {
        color:#817b91;
        font-size:.96rem;
        line-height:1.55;
      }

      #ib-maths-aa-mount .math-eyebrow {
        color:#a47798;
        font-size:.76rem;
        letter-spacing:.13em;
        font-weight:900;
        text-transform:uppercase;
      }

      #ib-maths-aa-mount .math-path-title {
        font-size:2rem;
        line-height:1.1;
        margin:7px 0 8px;
      }

      #ib-maths-aa-mount .math-main-title {
        font-size:2.25rem;
        margin:6px 0;
      }

      #ib-maths-aa-mount .math-progress-track {
        height:9px;
        border-radius:20px;
        background:#f1ebf1;
        overflow:hidden;
        margin-top:11px;
      }

      #ib-maths-aa-mount .math-progress-fill {
        height:100%;
        background:#bd83a5;
        border-radius:inherit;
        transition:width .2s ease;
      }

      #ib-maths-aa-mount .math-topic-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:14px;
      }

      #ib-maths-aa-mount .math-topic-card {
        min-height:235px;
        display:flex;
        flex-direction:column;
        gap:12px;
      }

      #ib-maths-aa-mount .math-topic-card h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.12rem;
        font-weight:900;
        margin:0;
      }

      #ib-maths-aa-mount .math-topic-pill {
        display:inline-flex;
        align-items:center;
        border-radius:30px;
        padding:5px 11px;
        background:#f7edf4;
        color:#a47798;
        font-size:.78rem;
        width:max-content;
      }

      #ib-maths-aa-mount .math-topic-actions {
        display:flex;
        gap:8px;
        flex-wrap:wrap;
        margin-top:auto;
      }

      #ib-maths-aa-mount .math-button {
        border:1px solid #876b91;
        border-radius:30px;
        padding:11px 17px;
        background:#876b91;
        color:#fff;
        font:inherit;
        font-weight:800;
        cursor:pointer;
      }

      #ib-maths-aa-mount .math-button.secondary {
        background:#fff;
        color:#494456;
        border-color:#e8dce8;
      }

      #ib-maths-aa-mount .math-button:disabled {
        opacity:.45;
        cursor:not-allowed;
      }

      #ib-maths-aa-mount .math-topic-heading {
        display:flex;
        align-items:flex-start;
        gap:14px;
        margin:8px 0 22px;
      }

      #ib-maths-aa-mount .math-topic-letter {
        width:46px;
        height:46px;
        flex:0 0 46px;
        border-radius:15px;
        display:grid;
        place-items:center;
        font-weight:900;
        font-size:1.15rem;
      }

      #ib-maths-aa-mount .math-topic-heading h2 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.45rem;
        font-weight:900;
        margin:2px 0 5px;
      }

      #ib-maths-aa-mount .math-step-list {
        display:flex;
        flex-direction:column;
        gap:0;
      }

      #ib-maths-aa-mount .math-step {
        display:grid;
        grid-template-columns:minmax(0,1fr) auto;
        gap:16px;
        align-items:center;
        padding:17px 0;
        border-top:1px solid #eee7ed;
      }

      #ib-maths-aa-mount .math-step:last-child {
        border-bottom:1px solid #eee7ed;
      }

      #ib-maths-aa-mount .math-step h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.08rem;
        font-weight:900;
        margin:0 0 5px;
      }

      #ib-maths-aa-mount .math-step p {
        margin:0;
        color:#817b91;
        line-height:1.5;
      }

      #ib-maths-aa-mount .math-step-actions {
        display:flex;
        gap:8px;
        flex-wrap:wrap;
        justify-content:flex-end;
      }

      #ib-maths-aa-mount .math-step-actions .math-button {
        min-width:118px;
      }

      #ib-maths-aa-mount .math-step.locked {
        opacity:.55;
      }

      #ib-maths-aa-mount .math-assessment-box {
        border:1px solid #e6d9e8;
        background:#fbf7fb;
        border-radius:17px;
        padding:18px;
        margin-top:22px;
      }

      #ib-maths-aa-mount .math-assessment-box h3 {
        font-family:Nunito,Arial,sans-serif;
        font-weight:900;
        margin:6px 0;
      }

      #ib-maths-aa-mount .math-explanation {
        white-space:pre-line;
        line-height:1.85;
        color:#494456;
        font-size:1rem;
      }

      #ib-maths-aa-mount .math-question {
        font-size:1.12rem;
        line-height:1.65;
        font-weight:800;
        margin:20px 0;
      }

      #ib-maths-aa-mount .math-choice {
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

      #ib-maths-aa-mount .math-choice:hover:not(:disabled) {
        border-color:#bd83a5;
        background:#fcf7fa;
      }

      #ib-maths-aa-mount .math-choice.correct {
        border-color:#7d9e89;
        background:#edf5ef;
      }

      #ib-maths-aa-mount .math-choice.incorrect {
        border-color:#d49a9a;
        background:#fbefef;
      }

      #ib-maths-aa-mount .math-feedback {
        border-radius:13px;
        padding:15px;
        margin-top:15px;
        line-height:1.65;
        background:#f5f0f6;
      }

      #ib-maths-aa-mount .math-feedback.good {
        background:#edf5ef;
      }

      #ib-maths-aa-mount .math-feedback.bad {
        background:#fbefef;
      }

      #ib-maths-aa-mount .math-question-count {
        color:#817b91;
        font-weight:800;
        font-size:.9rem;
      }

      #ib-maths-aa-mount .math-actions {
        display:flex;
        gap:9px;
        flex-wrap:wrap;
        margin-top:18px;
      }

      #ib-maths-aa-mount .math-stat-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
        margin:16px 0;
      }

      #ib-maths-aa-mount .math-stat {
        background:#f8f4f8;
        border-radius:13px;
        padding:14px;
        text-align:center;
      }

      #ib-maths-aa-mount .math-stat strong {
        display:block;
        font-size:1.45rem;
      }

      #ib-maths-aa-mount .math-small {
        font-size:.85rem;
        color:#817b91;
      }

      #ib-maths-aa-mount .math-mistake {
        border-bottom:1px solid #eee7ed;
        padding:14px 0;
      }

      @media(max-width:850px) {
        #ib-maths-aa-mount .math-topic-grid {
          grid-template-columns:repeat(2,minmax(0,1fr));
        }
      }

      @media(max-width:560px) {
        #ib-maths-aa-mount .math-topic-grid {
          grid-template-columns:1fr;
        }

        #ib-maths-aa-mount .math-panel,
        #ib-maths-aa-mount .math-progress-card,
        #ib-maths-aa-mount .math-topic-card {
          padding:17px;
        }

        #ib-maths-aa-mount .math-step {
          grid-template-columns:1fr;
          gap:10px;
        }

        #ib-maths-aa-mount .math-step-actions {
          justify-content:flex-start;
        }

        #ib-maths-aa-mount .math-stat-grid {
          grid-template-columns:1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function renderPath() {
    currentView = "path";
    activeNode = null;
    quiz = null;
    currentTopicId = null;

    const percent = completionPercentage();

    const cards = topics.map(topic => {
      const done = topicCompletion(topic.id);
      const nodes = topicNodes(topic.id);
      const completed = nodes.filter(node => isComplete(node.id)).length;

      return `
        <article class="math-topic-card">
          <span class="math-topic-pill">Unit ${topic.id}</span>
          <h3>${escapeHTML(topic.name)}</h3>
          <p class="math-muted">${escapeHTML(topic.subtitle)}</p>
          <div class="math-muted">${completed}/${nodes.length} steps completed</div>

          <div class="math-progress-track">
            <div class="math-progress-fill" style="width:${done}%"></div>
          </div>

          <div class="math-topic-actions">
            <button class="math-button"
              data-action="open-topic"
              data-topic="${topic.id}">
              Open unit
            </button>

            <button class="math-button secondary"
              data-action="topic-check"
              data-topic="${topic.id}">
              Unit check
            </button>
          </div>
        </article>`;
    }).join("");

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">
          <div>
            <div class="math-eyebrow">
              IB Mathematics · Analysis and Approaches · SL
            </div>

            <h1 class="math-main-title">2029 Learning Pathway</h1>

            <div class="math-muted">
              Study the five syllabus units, practise and track your progress on this device.
            </div>
          </div>

          <span class="math-topic-pill">Standard Level</span>
        </div>

        <div class="math-progress-card">
          <strong>Overall pathway progress</strong>

          <span style="float:right;font-weight:900">${percent}%</span>

          <div class="math-progress-track">
            <div class="math-progress-fill" style="width:${percent}%"></div>
          </div>

          <div class="math-muted" style="margin-top:9px">
            ${progress.completed.length} of ${TOTAL_STEPS} learning steps completed
          </div>

          <div class="math-actions">
            <button class="math-button secondary" data-action="mistakes">
              Review mistakes (${progress.mistakes.length})
            </button>

            <button class="math-button secondary" data-action="reset-confirm">
              Reset SL progress
            </button>
          </div>
        </div>

        <div class="math-topic-grid">${cards}</div>

        <p class="math-muted" style="text-align:center;margin:24px 0 0">
          IB Mathematics AA SL · Progress is saved on this device.
          Complex numbers, vectors, differential equations and Maclaurin series are HL-only.
        </p>

      </div>`;
  }

  function renderTopic(topicId) {
    currentView = "topic";
    activeNode = null;
    quiz = null;
    currentTopicId = topicId;

    const topic = getTopic(topicId);

    if (!topic) return renderPath();

    const done = topicCompletion(topicId);

    const lessonRows = topic.lessons.map((lesson, index) => {
      const lessonId = nodeId(topicId, index, "lesson");
      const p1Id = nodeId(topicId, index, "practice", 1);
      const p2Id = nodeId(topicId, index, "practice", 2);

      const lessonUnlocked = isUnlocked(getNodeIndex(lessonId));
      const p1Unlocked = isUnlocked(getNodeIndex(p1Id));
      const p2Unlocked = isUnlocked(getNodeIndex(p2Id));

      return `
        <section class="math-panel" style="margin-bottom:14px">

          <div class="math-step">
            <div>
              <h3>${index + 1}. ${escapeHTML(lesson.title)}</h3>
              <p>${isComplete(lessonId) ? "Explanation completed" : "Study the explanation and key ideas"}</p>
            </div>

            <div class="math-step-actions">
              <button class="math-button"
                data-action="open-node"
                data-node="${lessonId}"
                ${lessonUnlocked ? "" : "disabled"}>
                ${isComplete(lessonId) ? "Review lesson" : "Study lesson"}
              </button>
            </div>
          </div>

          <div class="math-step ${p1Unlocked ? "" : "locked"}">
            <div>
              <h3>Practice round 1</h3>
              <p>${isComplete(p1Id) ? "Completed" : "20 questions · Feedback and explanations"}</p>
            </div>

            <div class="math-step-actions">
              <button class="math-button secondary"
                data-action="open-node"
                data-node="${p1Id}"
                ${p1Unlocked ? "" : "disabled"}>
                ${isComplete(p1Id) ? "Practise again" : "Start practice"}
              </button>
            </div>
          </div>

          <div class="math-step ${p2Unlocked ? "" : "locked"}">
            <div>
              <h3>Practice round 2</h3>
              <p>${isComplete(p2Id) ? "Completed" : "20 questions · Strengthen your understanding"}</p>
            </div>

            <div class="math-step-actions">
              <button class="math-button secondary"
                data-action="open-node"
                data-node="${p2Id}"
                ${p2Unlocked ? "" : "disabled"}>
                ${isComplete(p2Id) ? "Practise again" : "Start practice"}
              </button>
            </div>
          </div>

        </section>`;
    }).join("");

    const assessmentId = nodeId(topicId, 0, "assessment");
    const assessmentUnlocked = isUnlocked(getNodeIndex(assessmentId));
    const assessmentDone = isComplete(assessmentId);

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="back">← All units</button>

          <button class="math-button secondary" data-action="mistakes">
            Review mistakes (${progress.mistakes.length})
          </button>
        </div>

        <div class="math-panel">
          <div class="math-topic-heading">
            <div class="math-topic-letter" style="background:${topic.color}">
              ${topic.id}
            </div>

            <div style="flex:1">
              <span class="math-topic-pill">Unit ${topic.id}</span>
              <h2>${escapeHTML(topic.name)}</h2>
              <p class="math-muted">${escapeHTML(topic.subtitle)}</p>
            </div>

            <strong>${done}%</strong>
          </div>

          <div class="math-progress-track">
            <div class="math-progress-fill" style="width:${done}%"></div>
          </div>

          <p class="math-muted" style="margin-top:8px">
            ${topicNodes(topicId).filter(node => isComplete(node.id)).length}/${topicNodes(topicId).length} steps completed
          </p>
        </div>

        <div class="math-step-list">${lessonRows}</div>

        <section class="math-assessment-box">
          <span class="math-topic-pill">End of unit</span>

          <h3>Final ${escapeHTML(topic.name)} assessment</h3>

          <p class="math-muted">
            30 questions sampled across the unit. Complete the lessons and practice rounds to unlock it.
          </p>

          <div class="math-actions">
            <button class="math-button"
              data-action="open-node"
              data-node="${assessmentId}"
              ${assessmentUnlocked ? "" : "disabled"}>
              ${assessmentDone ? "Review assessment" : "Start unit assessment"}
            </button>

            <span class="math-small">
              ${assessmentDone
                ? "Assessment completed"
                : assessmentUnlocked
                  ? "Ready when you are"
                  : "Complete the previous steps to unlock"}
            </span>
          </div>
        </section>

      </div>`;
  }

  function renderLesson(node) {
    currentView = "lesson";
    activeNode = node;
    quiz = null;

    const topic = getTopic(node.topic);
    const lesson = topic.lessons[node.lessonIndex];

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="topic-back">
            ← ${escapeHTML(topic.name)}
          </button>

          <span class="math-muted">
            Unit ${topic.id} · Lesson ${node.lessonIndex + 1} of ${topic.lessons.length}
          </span>
        </div>

        <div class="math-panel">
          <span class="math-topic-pill">Lesson explanation</span>

          <h2 class="math-path-title">${escapeHTML(lesson.title)}</h2>

          <div class="math-explanation">${escapeHTML(lesson.explanation)}</div>

          <div class="math-feedback">
            <strong>Exam technique</strong>
            <p style="margin:5px 0 0">
              Show clear working, use exact values where appropriate, include units, and explain what your answer means in context.
            </p>
          </div>

          <div class="math-actions">
            <button class="math-button" data-action="complete-lesson">
              I've studied this lesson →
            </button>
          </div>
        </div>

      </div>`;
  }

  function startQuiz(
    node,
    count,
    isAssessment = false,
    questionsOverride = null,
    isMistakeReview = false
  ) {
    currentView = "quiz";
    activeNode = node;

    const topic = getTopic(node.topic);

    const questions = questionsOverride ||
      Array.from({ length: count }, (_, index) => {
        const lessonIndex = isAssessment
          ? index % topic.lessons.length
          : (node.lessonIndex || 0);

        const questionNumber =
          index +
          (node.round || 1) * 11 +
          (isAssessment ? 23 : 0);

        return generateQuestion(node.topic, lessonIndex, questionNumber);
      });

    quiz = {
      node,
      questions,
      index: 0,
      correct: 0,
      answered: false,
      isAssessment,
      isMistakeReview,
      selected: null
    };

    renderQuestion();
  }

  function renderQuestion() {
    if (!quiz) return;

    if (quiz.index >= quiz.questions.length) {
      return finishQuiz();
    }

    const question = quiz.questions[quiz.index];
    const topic = getTopic(activeNode.topic);

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="topic-back">
            ← ${escapeHTML(topic.name)}
          </button>

          <span class="math-question-count">
            Question ${quiz.index + 1} of ${quiz.questions.length}
          </span>
        </div>

        <div class="math-panel">
          <span class="math-topic-pill">${escapeHTML(question.unit)}</span>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${(quiz.index / quiz.questions.length) * 100}%"></div>
          </div>

          <div class="math-question">${escapeHTML(question.prompt)}</div>

          <div id="math-choices">
            ${question.choices.map((choice, index) => `
              <button class="math-choice"
                data-action="answer"
                data-choice="${index}"
                ${quiz.answered ? "disabled" : ""}>
                ${String.fromCharCode(65 + index)}. ${escapeHTML(choice)}
              </button>
            `).join("")}
          </div>

          <div id="math-feedback-area"></div>
        </div>

      </div>`;
  }

  function addMistake(question, selectedAnswer) {
    progress.mistakes.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      prompt: question.prompt,
      answer: question.answer,
      explanation: question.explanation,
      selectedAnswer,
      unit: question.unit,
      topic: activeNode?.topic || "A",
      date: new Date().toISOString()
    });

    progress.mistakes = progress.mistakes.slice(0, 300);
  }

  function answerQuestion(choiceIndex) {
    if (!quiz || quiz.answered) return;

    const question = quiz.questions[quiz.index];
    const selected = Number(question.choices[choiceIndex]);

    const correct =
      Math.abs(selected - question.answer) <=
      (question.tolerance || 0.0001);

    quiz.answered = true;
    quiz.selected = choiceIndex;

    progress.totalAnswered++;

    if (correct) {
      quiz.correct++;
      progress.totalCorrect++;
    } else {
      addMistake(question, selected);
    }

    saveProgress();

    mountElement.querySelectorAll(".math-choice").forEach((button, index) => {
      button.disabled = true;

      if (index === question.correctIndex) {
        button.classList.add("correct");
      } else if (index === choiceIndex) {
        button.classList.add("incorrect");
      }
    });

    const feedback = mountElement.querySelector("#math-feedback-area");

    feedback.innerHTML = `
      <div class="math-feedback ${correct ? "good" : "bad"}">
        <strong>${correct ? "Correct!" : "Not quite — review the method."}</strong>

        <p style="margin:7px 0">
          ${correct ? "Good work." : `The correct answer is ${formatNumber(question.answer)}.`}
        </p>

        <p style="margin:0">${escapeHTML(question.explanation)}</p>
      </div>

      <div class="math-actions">
        <button class="math-button" data-action="next-question">
          ${quiz.index + 1 === quiz.questions.length ? "See results" : "Continue →"}
        </button>
      </div>`;
  }

  function finishQuiz() {
    const node = quiz.node;
    const score = quiz.correct;
    const total = quiz.questions.length;
    const percent = Math.round(score / total * 100);

    if (!quiz.isMistakeReview) {
      markComplete(node.id);

      progress.scores[node.id] = {
        correct: score,
        total,
        percent,
        date: new Date().toISOString()
      };

      saveProgress();
    }

    const isReview = quiz.isMistakeReview;
    currentView = "result";

    mountElement.innerHTML = `
      <div class="math-wrap">
        <div class="math-panel" style="text-align:center">

          <div style="font-size:2.8rem">${percent >= 70 ? "✓" : "✎"}</div>

          <h2 class="math-path-title">
            ${isReview ? "Review complete!" : "Activity complete!"}
          </h2>

          <p class="math-muted">
            ${isReview ? "You've finished reviewing these questions." : "You've reached the end of this activity."}
          </p>

          <div class="math-stat-grid">
            <div class="math-stat">
              <strong>${score}/${total}</strong>
              <span class="math-small">Correct</span>
            </div>

            <div class="math-stat">
              <strong>${percent}%</strong>
              <span class="math-small">Score</span>
            </div>

            <div class="math-stat">
              <strong>${total - score}</strong>
              <span class="math-small">To revisit</span>
            </div>
          </div>

          <p class="math-muted">
            ${percent >= 70
              ? "Good progress. Review any missed questions and keep practising."
              : "Review the explanations and try again when you're ready."}
          </p>

          <div class="math-actions" style="justify-content:center">
            <button class="math-button" data-action="topic-back">Return to unit</button>

            ${!isReview
              ? `<button class="math-button secondary" data-action="retry">Try again</button>`
              : ""}
          </div>

        </div>
      </div>`;
  }

  function renderMistakes() {
    currentView = "mistakes";
    activeNode = null;
    quiz = null;

    const mistakes = progress.mistakes;

    let html = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="back">← Pathway</button>
          <span class="math-muted">${mistakes.length} saved mistakes</span>
        </div>

        <div class="math-panel">
          <h2 class="math-path-title">Mistakes notebook</h2>

          <p class="math-muted">
            Review the questions you missed, understand the method and practise again.
          </p>

          ${mistakes.length
            ? `<div class="math-actions">
                 <button class="math-button" data-action="review-mistakes">
                   Practise saved mistakes
                 </button>
                 <button class="math-button secondary" data-action="clear-mistakes">
                   Clear mistakes
                 </button>
               </div>`
            : `<div class="math-feedback good">
                 <strong>No mistakes saved yet.</strong>
                 <p style="margin:5px 0 0">Incorrect answers will appear here.</p>
               </div>`}
        </div>`;

    mistakes.slice(0, 30).forEach((mistake, index) => {
      html += `
        <div class="math-panel math-mistake">
          <div class="math-small">
            ${escapeHTML(mistake.unit || "Mathematics")} · Mistake ${index + 1}
          </div>

          <p><strong>${escapeHTML(mistake.prompt)}</strong></p>
          <p class="math-small">Your answer: ${escapeHTML(mistake.selectedAnswer)}</p>
          <p><strong>Correct answer: ${escapeHTML(formatNumber(mistake.answer))}</strong></p>
          <p class="math-muted">${escapeHTML(mistake.explanation)}</p>
        </div>`;
    });

    html += `</div>`;
    mountElement.innerHTML = html;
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

    const fakeNode = {
      id: "mistakes-review",
      topic: selected[0].topic || "A",
      lessonIndex: 0,
      title: "Mistakes review"
    };

    startQuiz(fakeNode, questions.length, false, questions, true);
  }

  function openNode(id) {
    const node = allNodes.find(item => item.id === id);

    if (!node) return;

    const index = getNodeIndex(id);

    if (!isUnlocked(index)) return;

    if (node.type === "lesson") {
      renderLesson(node);
    } else if (node.type === "practice") {
      startQuiz(node, 20, false);
    } else if (node.type === "assessment") {
      startQuiz(node, 30, true);
    }
  }

  function handleAction(action, target) {
    switch (action) {
      case "back":
        renderPath();
        break;

      case "topic-back":
        if (currentTopicId) {
          renderTopic(currentTopicId);
        } else {
          renderPath();
        }
        break;

      case "open-topic":
        renderTopic(target.dataset.topic);
        break;

      case "topic-check": {
        const topic = getTopic(target.dataset.topic);
        const assessmentId = nodeId(topic.id, 0, "assessment");

        if (isUnlocked(getNodeIndex(assessmentId))) {
          openNode(assessmentId);
        } else {
          renderTopic(topic.id);
        }

        break;
      }

      case "open-node":
        openNode(target.dataset.node);
        break;

      case "complete-lesson": {
        if (!activeNode) return;

        markComplete(activeNode.id);

        const nextId = nodeId(
          activeNode.topic,
          activeNode.lessonIndex,
          "practice",
          1
        );

        openNode(nextId);
        break;
      }

      case "answer":
        answerQuestion(Number(target.dataset.choice));
        break;

      case "next-question":
        if (!quiz) return;

        quiz.index++;
        quiz.answered = false;
        quiz.selected = null;

        renderQuestion();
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
        if (activeNode) {
          const node = activeNode;

          if (node.type === "assessment") {
            startQuiz(node, 30, true);
          } else if (node.type === "practice") {
            startQuiz(node, 20, false);
          }
        }
        break;

      case "reset-confirm":
        if (confirm("Reset all Mathematics AA SL progress, scores and saved mistakes?")) {
          progress = freshProgress();
          saveProgress();
          renderPath();
        }
        break;
    }
  }

  function attachEvents() {
    if (mountElement.dataset.mathEventsAttached === "true") return;

    mountElement.dataset.mathEventsAttached = "true";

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
    renderPath();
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

      if (mountElement) {
        renderPath();
      }
    }
  };

  function initialiseIfMounted() {
    const existing = document.querySelector("#ib-maths-aa-mount");

    if (existing) {
      open(existing);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseIfMounted);
  } else {
    initialiseIfMounted();
  }

})();
