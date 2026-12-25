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
   *   Five topics
   *   Five lessons per topic
   *   Each lesson: explanation + two 20-question practice rounds
   *   Each topic: 30-question assessment
   *
   * Features:
   *   Sequential unlocking
   *   Local progress saving
   *   Scores and feedback
   *   Mistakes notebook
   */

  const STORAGE_KEY = "ibhelper.mathsAA.sl.2029.pathway.v3";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Sequences, exponents, logarithms, combinatorics and proof",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Arithmetic sequences and series",
          explanation: `An arithmetic sequence has a constant difference between consecutive terms. This is called the common difference, d.

The nth term is:
uₙ = a + (n − 1)d

where:
a = first term
d = common difference
n = term number

Example:
4, 7, 10, 13, ...

Here a = 4 and d = 3.

The tenth term is:
u₁₀ = 4 + (10 − 1) × 3
u₁₀ = 31

The sum of the first n terms is:
Sₙ = n/2 [2a + (n − 1)d]

Sigma notation, such as Σuᵣ, is used to represent sums.

When solving a sequence problem, identify the first term, the common difference and the term number before choosing a formula.`
        },
        {
          title: "Geometric sequences and series",
          explanation: `A geometric sequence has a constant ratio between consecutive terms. This is called the common ratio, r.

The nth term is:
uₙ = arⁿ⁻¹

Example:
3, 6, 12, 24, ...

Here a = 3 and r = 2.

The fifth term is:
u₅ = 3 × 2⁴ = 48

The sum of the first n terms is:
Sₙ = a(1 − rⁿ)/(1 − r), for r ≠ 1.

When |r| < 1, the sum to infinity is:
S∞ = a/(1 − r).

A geometric sequence is identified by multiplying by the same ratio each time.

Check whether the question asks for a particular term, a finite sum or an infinite sum.`
        },
        {
          title: "Exponents and logarithms",
          explanation: `Exponents describe repeated multiplication.

Important index laws:

aᵐ × aⁿ = aᵐ⁺ⁿ
aᵐ ÷ aⁿ = aᵐ⁻ⁿ
(aᵐ)ⁿ = aᵐⁿ
a⁰ = 1, for a ≠ 0
a⁻ⁿ = 1/aⁿ

A logarithm is the inverse of an exponential expression.

If:
aˣ = b

then:
logₐ(b) = x

Logarithm laws:

logₐ(xy) = logₐx + logₐy
logₐ(x/y) = logₐx − logₐy
logₐ(xⁿ) = n logₐx

Example:
2ˣ = 32

Since 2⁵ = 32, x = 5.

The argument of a logarithm must be positive.`
        },
        {
          title: "Combinatorics and the binomial theorem",
          explanation: `Combinatorics is the mathematics of counting arrangements and selections.

Factorial notation:
n! = n(n − 1)(n − 2) ... 2 × 1

Also:
0! = 1

Permutations count arrangements where order matters:

ⁿPᵣ = n!/(n − r)!

Combinations count selections where order does not matter:

ⁿCᵣ = n!/[r!(n − r)!]

Example:
The number of ways to select two people from five is:

⁵C₂ = 5!/(2!3!) = 10

The binomial theorem expands expressions of the form:

(a + b)ⁿ

The coefficients can be found using combinations or Pascal's triangle.

Always decide whether order matters before choosing a counting formula.`
        },
        {
          title: "Proof and algebraic manipulation",
          explanation: `Mathematical proof uses logical steps to show that a statement is true for every value in its stated domain.

Common methods include:

Direct proof:
Start from known facts and use valid algebraic steps.

Proof by contradiction:
Assume the opposite of the statement and show that this leads to a contradiction.

Algebraic manipulation:
Expand brackets, factorise expressions, simplify fractions and rearrange equations.

An identity is true for every permitted value of the variable. An equation may only be true for particular values.

Example:

(x + 2)(x + 3)
= x² + 3x + 2x + 6
= x² + 5x + 6

When proving an identity, show each step clearly and maintain equivalence.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Function representations, polynomials, trigonometric functions and transformations",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Representation of functions",
          explanation: `A function maps every permitted input to exactly one output.

We write:
f(x) = 2x + 3

To calculate f(4):

f(4) = 2(4) + 3 = 11

The domain is the set of permitted input values.

The range is the set of possible output values.

Functions may be represented using:
• Equations
• Graphs
• Tables
• Mapping diagrams
• Written descriptions

A composite function combines two functions:

(f ∘ g)(x) = f(g(x))

An inverse function reverses the action of the original function.

To find an inverse:
1. Write y = f(x).
2. Rearrange to make x the subject.
3. Interchange x and y.

A function must be one-to-one on its domain to have an inverse function.`
        },
        {
          title: "Polynomial functions",
          explanation: `A polynomial function has the form:

f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀

A quadratic is a polynomial of degree 2:

f(x) = ax² + bx + c

The roots are the solutions of:

ax² + bx + c = 0

The quadratic formula is:

x = [−b ± √(b² − 4ac)]/(2a)

The discriminant is:

Δ = b² − 4ac

If Δ > 0, there are two distinct real roots.

If Δ = 0, there is one repeated real root.

If Δ < 0, there are no real roots.

The axis of symmetry of a quadratic is:

x = −b/(2a)

The degree and leading coefficient influence the shape and end behaviour of a polynomial graph.`
        },
        {
          title: "Functions with asymptotes",
          explanation: `An asymptote is a line that a graph approaches.

A vertical asymptote can occur where a rational function is undefined and its values increase or decrease without bound.

A horizontal asymptote describes the behaviour of a function as x becomes very large or very negative.

For:

f(x) = 1/x

the asymptotes are:
x = 0
y = 0

For:

f(x) = 1/(x − 2) + 3

the asymptotes are:
x = 2
y = 3

The graph has been translated two units right and three units up.

Check the domain and inspect the behaviour near excluded values. A cancelled factor may produce a removable discontinuity rather than an asymptote.`
        },
        {
          title: "Trigonometric functions",
          explanation: `The sine, cosine and tangent functions describe periodic relationships.

For y = sin x and y = cos x:
• Range: −1 ≤ y ≤ 1
• Period: 2π radians or 360°

For y = tan x:
• Period: π radians or 180°
• The function is undefined where cos x = 0.

Radians and degrees are both used to measure angles.

π radians = 180°

The basic trigonometric functions can model periodic behaviour.

Pay attention to calculator angle mode and to the interval specified when solving trigonometric equations.`
        },
        {
          title: "Transformations of graphs and functions",
          explanation: `Transformations change the position, size or orientation of a graph.

For y = f(x) + a:
The graph moves a units upwards.

For y = f(x − a):
The graph moves a units to the right.

For y = af(x):
The graph is scaled vertically by factor a.

For y = f(ax):
The graph is scaled horizontally by factor 1/a.

A negative multiplier outside the function reflects the graph in the x-axis.

A negative multiplier inside the function reflects it in the y-axis.

For:

y = af(b(x − c)) + d

a affects vertical scale and reflection.
b affects horizontal scale and reflection.
c gives a horizontal translation.
d gives a vertical translation.

Use key points and asymptotes to help sketch transformed graphs.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry",
      subtitle: "Measurement, circles, surface area, volume and trigonometry",
      color: "#c5dce9",
      lessons: [
        {
          title: "Circles, arcs and sectors",
          explanation: `A circle has radius r and circumference:

C = 2πr

The area of a circle is:

A = πr²

For an angle θ measured in radians, the arc length is:

s = rθ

The area of a sector is:

A = 1/2 r²θ

These arc-length and sector-area formulas require θ to be measured in radians.

A full revolution is 2π radians, which is 360°.

For a sector that is a fraction θ/(2π) of a full circle, its arc length and area are the same fraction of the circumference and total circle area.`
        },
        {
          title: "Surface area",
          explanation: `Surface area measures the total area covering the outside of a three-dimensional object.

For a cylinder:

Curved surface area = 2πrh

Total surface area = 2πr² + 2πrh

For a sphere:

Surface area = 4πr²

For a cone:

Curved surface area = πrl

where l is the slant height.

For a prism, identify each face and calculate its area before adding the areas together.

Always check whether the question asks for curved surface area or total surface area.

Area is measured in square units.`
        },
        {
          title: "Volume and measurement",
          explanation: `Volume measures the space occupied by a three-dimensional object.

For a prism:

Volume = cross-sectional area × length

For a cylinder:

V = πr²h

For a sphere:

V = 4/3 πr³

For a cone:

V = 1/3 πr²h

Remember that volume is measured in cubic units.

When converting units:
1 cm³ = 1000 mm³
1 m³ = 1 000 000 cm³

Use consistent units throughout a calculation.

For compound solids, split the object into simpler shapes, calculate their volumes and combine the results.`
        },
        {
          title: "Right-angled trigonometry",
          explanation: `The Pythagorean theorem states:

a² + b² = c²

where c is the hypotenuse.

The trigonometric ratios are:

sin θ = opposite/hypotenuse

cos θ = adjacent/hypotenuse

tan θ = opposite/adjacent

Remember SOH CAH TOA.

These ratios allow you to calculate missing sides and angles in right-angled triangles.

For an angle, use inverse trigonometric functions:

θ = sin⁻¹(value)
θ = cos⁻¹(value)
θ = tan⁻¹(value)

Check that the calculator is in the correct angle mode and that the answer is sensible for the triangle.`
        },
        {
          title: "The sine rule, cosine rule and applications",
          explanation: `The sine rule connects the sides and opposite angles of any triangle.

a/sin A = b/sin B = c/sin C

It is useful when you know two angles and one side, or two sides and an angle opposite one of them.

The cosine rule is useful when you know two sides and their included angle, or all three sides.

a² = b² + c² − 2bc cos A

To find an angle:

cos A = (b² + c² − a²)/(2bc)

The angles in a triangle add up to 180° or π radians.

The sine rule can sometimes produce an ambiguous case with two possible triangles.

Draw a diagram, label known lengths and angles, choose the correct rule and include units in the final answer.`
        }
      ]
    },

    {
      id: "D",
      name: "Probability and statistics",
      subtitle: "Univariate data, probability and probability distributions",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Representing and describing univariate data",
          explanation: `Univariate data consists of observations of one variable.

Data can be represented using:
• Frequency tables
• Histograms
• Bar charts
• Stem-and-leaf diagrams
• Dot plots
• Box plots

Measures of central tendency describe the centre.

Mean = sum of values / number of values

Median = middle value when the data are ordered

Mode = most frequent value

For grouped data, an estimated mean can be calculated using class midpoints and frequencies.

Consider the shape of a distribution, including symmetry, skewness, clusters and possible outliers.`
        },
        {
          title: "Measures of spread",
          explanation: `Measures of spread describe how dispersed data values are.

Range = maximum − minimum

Interquartile range:

IQR = Q₃ − Q₁

Standard deviation describes the spread of values around the mean.

A larger standard deviation indicates greater spread.

A box plot displays:
• Minimum
• Lower quartile
• Median
• Upper quartile
• Maximum

When comparing distributions, consider both a measure of centre and a measure of spread.

A distribution with a larger mean does not necessarily have a larger spread.`
        },
        {
          title: "Probability rules",
          explanation: `Probability measures how likely an event is.

A probability lies between 0 and 1.

For complementary events:

P(not A) = 1 − P(A)

For mutually exclusive events:

P(A or B) = P(A) + P(B)

For general events:

P(A or B) = P(A) + P(B) − P(A and B)

For independent events:

P(A and B) = P(A) × P(B)

Conditional probability is:

P(A | B) = P(A and B)/P(B)

provided P(B) is not zero.

Tree diagrams and Venn diagrams help organise multi-stage probability problems.

Do not assume events are independent unless the information supports it.`
        },
        {
          title: "Discrete probability distributions",
          explanation: `A discrete random variable takes separate, countable values.

A probability distribution lists each possible value x and its probability P(X = x).

The probabilities must add up to 1.

The expected value is:

E(X) = Σ[x × P(X = x)]

The variance is:

Var(X) = E(X²) − [E(X)]²

The standard deviation is the square root of the variance.

A binomial distribution models the number of successes in a fixed number of independent trials, where each trial has the same probability of success.

For X ~ B(n, p):

P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ

Its mean is np and its variance is np(1 − p).

Check the binomial conditions before using the model.`
        },
        {
          title: "The normal distribution",
          explanation: `The normal distribution is a continuous, symmetric, bell-shaped distribution described by its mean μ and standard deviation σ.

It is written:

X ~ N(μ, σ²)

The standardised variable is:

Z = (X − μ)/σ

The standard normal distribution has:
Mean = 0
Standard deviation = 1

Approximately:
68% of values lie within 1 standard deviation of the mean.
95% lie within 2 standard deviations.
99.7% lie within 3 standard deviations.

Use the calculator's normal distribution functions to find probabilities and inverse normal values.

A continuous variable has probability zero of taking any one exact value. Probabilities refer to intervals.`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Differentiation, integration and calculus problem-solving",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Principles of differential calculus",
          explanation: `Differentiation finds the gradient function of a curve.

The derivative represents the instantaneous rate of change of a function.

The derivative can be understood as the limit of the gradient of a secant as the interval approaches zero:

f'(x) = lim[h→0] [f(x + h) − f(x)]/h

The derivative of xⁿ is:

d/dx(xⁿ) = nxⁿ⁻¹

The derivative of a constant is zero.

Example:

If f(x) = x²

then f'(x) = 2x.

At x = 3, the gradient is:

f'(3) = 6

The derivative can be used to describe how quickly a function changes.`
        },
        {
          title: "Techniques of differentiation",
          explanation: `Differentiate each term separately.

For example:

f(x) = 4x³ − 2x² + 7x − 6

f'(x) = 12x² − 4x + 7

Constant multiples can be taken outside the derivative.

The derivative of a sum is the sum of the derivatives.

The derivative can be used to find the gradient at a particular point and the equation of a tangent.

At x = a, the tangent has gradient f'(a) and passes through (a, f(a)).

Use the derivative to describe where a function is increasing or decreasing.`
        },
        {
          title: "Stationary points and optimisation",
          explanation: `A stationary point occurs when the gradient is zero.

To find stationary points:

1. Differentiate the function.
2. Set f'(x) = 0.
3. Solve for x.
4. Substitute into the original function to find y.

The second derivative can help classify a stationary point.

If f''(x) > 0, the point is a local minimum.

If f''(x) < 0, the point is a local maximum.

For optimisation problems, define the quantity to be maximised or minimised, express it as a function of one variable, find stationary points and check that the result answers the original problem.

Remember to consider the domain and any endpoints.`
        },
        {
          title: "Techniques of integration",
          explanation: `Integration is the reverse process of differentiation.

The power rule for integration is:

∫xⁿ dx = xⁿ⁺¹/(n + 1) + C

for n ≠ −1.

Example:

∫3x² dx = x³ + C

C is the constant of integration.

For a definite integral:

∫ₐᵇ f(x) dx = F(b) − F(a)

where F'(x) = f(x).

A definite integral gives the signed area between a curve and the x-axis over the interval.

Always include the constant of integration when finding an indefinite integral.`
        },
        {
          title: "Problem-solving using calculus",
          explanation: `Calculus can model rates of change, gradients and accumulated quantities.

A definite integral can represent signed area:

∫ₐᵇ f(x) dx

If a graph is below the x-axis, the integral is negative.

For total geometric area, split the interval at any x-intercepts and add the positive areas.

The derivative can describe velocity as the rate of change of displacement, and acceleration as the rate of change of velocity.

When solving an applied problem:

1. Define the variables and the function.
2. Select differentiation or integration as appropriate.
3. Carry out the calculation.
4. Interpret the result in context, including units.
5. Check whether the answer is reasonable and satisfies the stated conditions.`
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

      if (
        !options.some(value =>
          Math.abs(value - candidate) < tolerance
        )
      ) {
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

  function toSuperscript(number) {
    const digits = {
      "-": "⁻",
      "0": "⁰",
      "1": "¹",
      "2": "²",
      "3": "³",
      "4": "⁴",
      "5": "⁵",
      "6": "⁶",
      "7": "⁷",
      "8": "⁸",
      "9": "⁹"
    };

    return String(number)
      .split("")
      .map(char => digits[char] || char)
      .join("");
  }

  /*
   * Question generator.
   * Assessments cycle through all five lessons in a topic.
   */

  function generateQuestion(topicId, lessonIndex, n) {
    const k = n + 1;
    const variant = k % 5;

    if (topicId === "A") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 7);
        const d = 2 + (k % 5);
        const term = 4 + (k % 8);
        const answer = a + (term - 1) * d;

        return makeQuestion(
          `An arithmetic sequence starts at ${a} and has common difference ${d}. Find its ${term}th term.`,
          answer,
          `Use uₙ = a + (n − 1)d.

u${term} = ${a} + (${term} − 1) × ${d} = ${answer}.`,
          "Arithmetic sequences"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 5);
        const r = 2;
        const term = 3 + (k % 4);
        const answer = a * r ** (term - 1);

        return makeQuestion(
          `A geometric sequence begins with ${a} and has common ratio ${r}. Find its ${term}th term.`,
          answer,
          `Use uₙ = arⁿ⁻¹.

u${term} = ${a} × ${r}⁽${term}⁻¹⁾ = ${answer}.`,
          "Geometric sequences"
        );
      }

      if (lessonIndex === 2) {
        const power = 2 + (k % 6);
        const base = variant % 2 ? 2 : 3;
        const answer = power;

        return makeQuestion(
          `Solve ${base}ˣ = ${base ** power}. Find x.`,
          answer,
          `Since ${base}⁽${power}⁾ = ${base ** power}, x = ${power}.`,
          "Exponents and logarithms"
        );
      }

      if (lessonIndex === 3) {
        const nValue = 5 + (k % 5);
        const r = 2 + (k % 2);
        const answer = combination(nValue, r);

        return makeQuestion(
          `How many ways can ${r} items be selected from ${nValue} different items if order does not matter?`,
          answer,
          `Use combinations:

ⁿCᵣ = n!/[r!(n − r)!]

${nValue}C${r} = ${answer}.`,
          "Combinatorics"
        );
      }

      const x = 2 + (k % 5);
      const answer = x * x + 5 * x + 6;

      return makeQuestion(
        `Expand (x + 2)(x + 3), then evaluate the resulting expression at x = ${x}.`,
        answer,
        `(x + 2)(x + 3) = x² + 5x + 6.

Substitute x = ${x}:

${x * x} + ${5 * x} + 6 = ${answer}.`,
        "Proof and algebraic manipulation"
      );
    }

    if (topicId === "B") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 6);
        const b = 1 + (k % 7);
        const x = 2 + (k % 5);
        const answer = a * x + b;

        return makeQuestion(
          `If f(x) = ${a}x + ${b}, find f(${x}).`,
          answer,
          `Substitute x = ${x}:

f(${x}) = ${a} × ${x} + ${b} = ${answer}.`,
          "Representation of functions"
        );
      }

      if (lessonIndex === 1) {
        const r1 = 1 + (k % 5);
        const r2 = r1 + 2;
        const answer = r1 + r2;

        return makeQuestion(
          `A quadratic has roots ${r1} and ${r2}. What is the sum of its roots?`,
          answer,
          `Add the roots:

${r1} + ${r2} = ${answer}.`,
          "Polynomial functions"
        );
      }

      if (lessonIndex === 2) {
        const shift = 1 + (k % 6);

        return makeQuestion(
          `For f(x) = 1/(x − ${shift}) + 3, what is the x-coordinate of its vertical asymptote?`,
          shift,
          `The denominator is zero when:

x − ${shift} = 0

Therefore x = ${shift}.`,
          "Functions with asymptotes"
        );
      }

      if (lessonIndex === 3) {
        const angle = 30 + (k % 4) * 15;
        const answer = Number(
          Math.sin(angle * Math.PI / 180).toFixed(3)
        );

        return makeQuestion(
          `Find sin(${angle}°), to 3 decimal places.`,
          answer,
          `sin(${angle}°) ≈ ${answer}.`,
          "Trigonometric functions",
          0.0011
        );
      }

      const shift = 1 + (k % 6);

      return makeQuestion(
        `The graph y = f(x) is translated ${shift} units to the right. What value of a is used in y = f(x − a)?`,
        shift,
        `A translation ${shift} units to the right is represented by:

y = f(x − ${shift}).`,
        "Transformations"
      );
    }

    if (topicId === "C") {
      if (lessonIndex === 0) {
        const r = 2 + (k % 6);
        const theta = 2;
        const answer = r * theta;

        return makeQuestion(
          `A sector has radius ${r} cm and angle 2 radians. Find its arc length.`,
          answer,
          `Use s = rθ.

s = ${r} × 2 = ${answer} cm.`,
          "Circles, arcs and sectors"
        );
      }

      if (lessonIndex === 1) {
        const r = 2 + (k % 5);
        const h = 3 + (k % 4);
        const answer = 2 * Math.PI * r * (r + h);

        return makeQuestion(
          `Find the total surface area of a cylinder with radius ${r} cm and height ${h} cm, to 2 decimal places.`,
          Number(answer.toFixed(2)),
          `Total surface area = 2πr² + 2πrh.

= 2π(${r})² + 2π(${r})(${h})

≈ ${answer.toFixed(2)} cm².`,
          "Surface area",
          0.011
        );
      }

      if (lessonIndex === 2) {
        const r = 2 + (k % 5);
        const h = 3 + (k % 4);
        const answer = Math.PI * r * r * h;

        return makeQuestion(
          `Find the volume of a cylinder with radius ${r} cm and height ${h} cm, to 2 decimal places.`,
          Number(answer.toFixed(2)),
          `V = πr²h.

V = π × ${r}² × ${h} ≈ ${answer.toFixed(2)} cm³.`,
          "Volume",
          0.011
        );
      }

      if (lessonIndex === 3) {
        const a = 3 + (k % 5);
        const b = 4;
        const answer = Math.sqrt(a * a + b * b);

        return makeQuestion(
          `A right-angled triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `Use Pythagoras:

c² = ${a}² + ${b}² = ${a * a + b * b}

c = ${answer.toFixed(3)}.`,
          "Right-angled trigonometry",
          0.0011
        );
      }

      const answer = 5;

      return makeQuestion(
        "Two sides of a triangle are 3 and 4, with included angle 90°. Find the third side.",
        answer,
        `Use the cosine rule:

a² = 3² + 4² − 2(3)(4)cos 90°

a² = 25

a = 5.`,
        "Sine rule and cosine rule"
      );
    }

    if (topicId === "D") {
      if (lessonIndex === 0) {
        const a = 2 + (k % 5);
        const values = [a, a + 2, a + 4, a + 6];
        const answer = values.reduce((sum, value) => sum + value, 0) / 4;

        return makeQuestion(
          `Find the mean of ${values.join(", ")}.`,
          answer,
          `Mean = (${values.join(" + ")}) ÷ 4 = ${answer}.`,
          "Univariate data"
        );
      }

      if (lessonIndex === 1) {
        const values = [2, 4, 6, 8, 10].map(
          value => value + (k % 3)
        );
        const answer = values[4] - values[0];

        return makeQuestion(
          `Find the range of the data set ${values.join(", ")}.`,
          answer,
          `Range = maximum − minimum.

${values[4]} − ${values[0]} = ${answer}.`,
          "Measures of spread"
        );
      }

      if (lessonIndex === 2) {
        const p = 2 + (k % 7);
        const answer = (10 - p) / 10;

        return makeQuestion(
          `An event has probability ${p}/10. Find the probability that it does not happen.`,
          Number(answer.toFixed(3)),
          `P(not A) = 1 − P(A).

1 − ${p}/10 = ${formatNumber(answer)}.`,
          "Probability",
          0.0011
        );
      }

      if (lessonIndex === 3) {
        const nValue = 4 + (k % 5);
        const p = 0.5;
        const r = 2;
        const answer = combination(nValue, r) * p ** r * (1 - p) ** (nValue - r);

        return makeQuestion(
          `For X ~ B(${nValue}, 0.5), find P(X = 2), to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `Use the binomial formula:

P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ

P(X = 2) ≈ ${answer.toFixed(3)}.`,
          "Discrete probability distributions",
          0.0011
        );
      }

      const mean = 10 + (k % 10);
      const sd = 2;
      const x = mean + sd;

      return makeQuestion(
        `A normal distribution has mean ${mean} and standard deviation ${sd}. Find the z-score for x = ${x}.`,
        1,
        `z = (x − μ)/σ

z = (${x} − ${mean})/${sd}

z = 1.`,
        "Normal distribution"
      );
    }

    if (topicId === "E") {
      if (lessonIndex === 0) {
        const power = 2 + (k % 5);
        const x = 2;
        const answer = power * x ** (power - 1);

        return makeQuestion(
          `For f(x) = x${toSuperscript(power)}, find f'(${x}).`,
          answer,
          `The power rule gives:

f'(x) = ${power}x${toSuperscript(power - 1)}

At x = ${x}, the answer is ${answer}.`,
          "Principles of differential calculus"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 5);
        const b = 1 + (k % 4);
        const x = 2;
        const answer = 2 * a * x + b;

        return makeQuestion(
          `Differentiate f(x) = ${a}x² + ${b}x and find f'(${x}).`,
          answer,
          `f'(x) = ${2 * a}x + ${b}.

Substituting x = ${x} gives ${answer}.`,
          "Techniques of differentiation"
        );
      }

      if (lessonIndex === 2) {
        const a = 1 + (k % 5);

        return makeQuestion(
          `For f(x) = x² − ${2 * a}x + ${a * a}, what is the x-coordinate of its stationary point?`,
          a,
          `f'(x) = 2x − ${2 * a}.

Set f'(x) = 0:

2x = ${2 * a}

x = ${a}.`,
          "Stationary points and optimisation"
        );
      }

      if (lessonIndex === 3) {
        const power = 2 + (k % 5);

        return makeQuestion(
          `Evaluate ∫ ${power}x${toSuperscript(power - 1)} dx. What is the coefficient of x${toSuperscript(power)} in the answer?`,
          1,
          `Increase the power by 1 and divide by the new power.

The antiderivative is:

x${toSuperscript(power)} + C

The coefficient is 1.`,
          "Techniques of integration"
        );
      }

      const lower = 1 + (k % 4);
      const upper = lower + 2;
      const answer = upper * upper - lower * lower;

      return makeQuestion(
        `Evaluate ∫ from ${lower} to ${upper} of 2x dx.`,
        answer,
        `An antiderivative of 2x is x².

Evaluate:

${upper}² − ${lower}² = ${answer}.`,
        "Problem-solving using calculus"
      );
    }

    return makeQuestion(
      "What is 2 + 2?",
      4,
      "2 + 2 = 4.",
      "Mathematics"
    );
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

  /*
   * Styles
   */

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

  /*
   * Main pathway screen
   */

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
          <span class="math-topic-pill">Topic ${topic.id}</span>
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
              Open topic
            </button>

            <button class="math-button secondary"
              data-action="topic-check"
              data-topic="${topic.id}">
              Topic check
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
              Build understanding topic by topic, practise, and track your progress on this device.
            </div>
          </div>

          <span class="math-topic-pill">Standard Level</span>
        </div>

        <div class="math-progress-card">
          <strong>Overall pathway progress</strong>

          <span style="float:right;font-weight:900">
            ${percent}%
          </span>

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

        <div class="math-topic-grid">
          ${cards}
        </div>

        <p class="math-muted" style="text-align:center;margin:24px 0 0">
          IB Mathematics AA SL · Your progress is saved on this device.
        </p>

      </div>`;
  }

  /*
   * Topic screen
   */

  function renderTopic(topicId) {
    currentView = "topic";
    activeNode = null;
    quiz = null;
    currentTopicId = topicId;

    const topic = getTopic(topicId);

    if (!topic) {
      return renderPath();
    }

    const done = topicCompletion(topicId);
    let lessonRows = "";

    topic.lessons.forEach((lesson, index) => {
      const lessonId = nodeId(topicId, index, "lesson");
      const p1Id = nodeId(topicId, index, "practice", 1);
      const p2Id = nodeId(topicId, index, "practice", 2);

      const lessonUnlocked = isUnlocked(getNodeIndex(lessonId));
      const p1Unlocked = isUnlocked(getNodeIndex(p1Id));
      const p2Unlocked = isUnlocked(getNodeIndex(p2Id));

      lessonRows += `
        <section class="math-panel" style="margin-bottom:14px">

          <div class="math-step">
            <div>
              <h3>${index + 1}. ${escapeHTML(lesson.title)}</h3>
              <p>
                ${isComplete(lessonId)
                  ? "Explanation completed"
                  : "Study the explanation and key ideas"}
              </p>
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
              <p>
                ${isComplete(p1Id)
                  ? "Completed"
                  : "20 questions · Instant feedback and explanations"}
              </p>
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
              <p>
                ${isComplete(p2Id)
                  ? "Completed"
                  : "20 questions · A second round to strengthen understanding"}
              </p>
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
    });

    const assessmentId = nodeId(topicId, 0, "assessment");
    const assessmentUnlocked = isUnlocked(getNodeIndex(assessmentId));
    const assessmentDone = isComplete(assessmentId);

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="back">
            ← All topics
          </button>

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
              <span class="math-topic-pill">Topic ${topic.id}</span>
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

        <div class="math-step-list">
          ${lessonRows}
        </div>

        <section class="math-assessment-box">
          <span class="math-topic-pill">End of topic</span>

          <h3>Final ${escapeHTML(topic.name)} assessment</h3>

          <p class="math-muted">
            30 questions sampled across all five lessons in this topic.
            Complete all lessons and practice rounds to unlock the assessment.
          </p>

          <div class="math-actions">
            <button class="math-button"
              data-action="open-node"
              data-node="${assessmentId}"
              ${assessmentUnlocked ? "" : "disabled"}>
              ${assessmentDone ? "Review assessment" : "Start topic assessment"}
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

  /*
   * Lesson screen
   */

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
            Topic ${topic.id} · Lesson ${node.lessonIndex + 1} of ${topic.lessons.length}
          </span>
        </div>

        <div class="math-panel">
          <span class="math-topic-pill">Lesson explanation</span>

          <h2 class="math-path-title">
            ${escapeHTML(lesson.title)}
          </h2>

          <div class="math-explanation">
            ${escapeHTML(lesson.explanation)}
          </div>

          <div class="math-feedback">
            <strong>Learning tip</strong>

            <p style="margin:5px 0 0">
              Write down the key formulas and try a worked example yourself before moving on to the practice questions.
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

  /*
   * Quiz engine
   */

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

        return generateQuestion(
          node.topic,
          lessonIndex,
          questionNumber
        );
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

          <span class="math-topic-pill">
            ${escapeHTML(question.unit)}
          </span>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${(quiz.index / quiz.questions.length) * 100}%">
            </div>
          </div>

          <div class="math-question">
            ${escapeHTML(question.prompt)}
          </div>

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

    mountElement.querySelectorAll(".math-choice").forEach(
      (button, index) => {
        button.disabled = true;

        if (index === question.correctIndex) {
          button.classList.add("correct");
        } else if (index === choiceIndex) {
          button.classList.add("incorrect");
        }
      }
    );

    const feedback = mountElement.querySelector("#math-feedback-area");

    feedback.innerHTML = `
      <div class="math-feedback ${correct ? "good" : "bad"}">

        <strong>
          ${correct ? "Correct!" : "Not quite — let's learn from it."}
        </strong>

        <p style="margin:7px 0">
          ${correct
            ? "Good work."
            : `The correct answer is ${formatNumber(question.answer)}.`}
        </p>

        <p style="margin:0">
          ${escapeHTML(question.explanation)}
        </p>

      </div>

      <div class="math-actions">
        <button class="math-button" data-action="next-question">
          ${quiz.index + 1 === quiz.questions.length
            ? "See results"
            : "Continue →"}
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

    currentView = "result";

    const isReview = quiz.isMistakeReview;

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-panel" style="text-align:center">

          <div style="font-size:2.8rem">
            ${percent >= 70 ? "✓" : "✎"}
          </div>

          <h2 class="math-path-title">
            ${isReview ? "Review complete!" : "Activity complete!"}
          </h2>

          <p class="math-muted">
            ${isReview
              ? "You've finished reviewing these questions."
              : "You've reached the end of this activity."}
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
              ? "Good progress. Keep practising to strengthen your understanding."
              : "Review the explanations and try the activity again when you're ready."}
          </p>

          <div class="math-actions" style="justify-content:center">

            <button class="math-button" data-action="topic-back">
              Return to topic
            </button>

            ${!isReview
              ? `<button class="math-button secondary" data-action="retry">
                   Try again
                 </button>`
              : ""}

          </div>

        </div>
      </div>`;
  }

  /*
   * Mistakes notebook
   */

  function renderMistakes() {
    currentView = "mistakes";
    activeNode = null;
    quiz = null;

    const mistakes = progress.mistakes;

    let html = `
      <div class="math-wrap">

        <div class="math-topbar">
          <button class="math-button secondary" data-action="back">
            ← Pathway
          </button>

          <span class="math-muted">
            ${mistakes.length} saved mistakes
          </span>
        </div>

        <div class="math-panel">

          <h2 class="math-path-title">Mistakes notebook</h2>

          <p class="math-muted">
            Questions answered incorrectly are collected here.
            Review the explanation and practise the concept again.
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
                 <p style="margin:5px 0 0">
                   When you answer a question incorrectly, it will appear here.
                 </p>
               </div>`}

        </div>`;

    mistakes.slice(0, 30).forEach((mistake, index) => {
      html += `
        <div class="math-panel math-mistake">

          <div class="math-small">
            ${escapeHTML(mistake.unit || "Mathematics")} · Mistake ${index + 1}
          </div>

          <p>
            <strong>${escapeHTML(mistake.prompt)}</strong>
          </p>

          <p class="math-small">
            Your answer: ${escapeHTML(mistake.selectedAnswer)}
          </p>

          <p>
            <strong>
              Correct answer: ${escapeHTML(formatNumber(mistake.answer))}
            </strong>
          </p>

          <p class="math-muted">
            ${escapeHTML(mistake.explanation)}
          </p>

        </div>`;
    });

    html += `</div>`;

    mountElement.innerHTML = html;
  }

  function startMistakeReview() {
    const selected = progress.mistakes.slice(0, 20);

    if (!selected.length) return;

    const questions = selected.map(mistake => {
      return makeQuestion(
        mistake.prompt,
        mistake.answer,
        mistake.explanation,
        mistake.unit
      );
    });

    const firstTopic = selected[0].topic || "A";

    const fakeNode = {
      id: "mistakes-review",
      topic: firstTopic,
      lessonIndex: 0,
      title: "Mistakes review"
    };

    startQuiz(
      fakeNode,
      questions.length,
      false,
      questions,
      true
    );
  }

  /*
   * Navigation
   */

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
        if (confirm(
          "Reset all Mathematics AA SL progress, scores and saved mistakes?"
        )) {
          progress = freshProgress();
          saveProgress();
          renderPath();
        }
        break;
    }
  }

  /*
   * Event handling
   */

  function attachEvents() {
    if (mountElement.dataset.mathEventsAttached === "true") return;

    mountElement.dataset.mathEventsAttached = "true";

    mountElement.addEventListener("click", event => {
      const target = event.target.closest("[data-action]");

      if (!target || !mountElement.contains(target)) return;

      handleAction(target.dataset.action, target);
    });
  }

  /*
   * Public API
   */

  function open(selector) {
    const element = typeof selector === "string"
      ? document.querySelector(selector)
      : selector;

    if (!element) {
      console.error(
        "IB Mathematics AA SL mount element was not found."
      );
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
      if (!confirm("Reset all Mathematics AA SL pathway progress?")) {
        return;
      }

      progress = freshProgress();
      saveProgress();

      if (mountElement) {
        renderPath();
      }
    }
  };

  /*
   * Automatic initialisation
   */

  function initialiseIfMounted() {
    const existing = document.querySelector("#ib-maths-aa-mount");

    if (existing) {
      open(existing);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initialiseIfMounted
    );
  } else {
    initialiseIfMounted();
  }

})();
