(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Applications and Interpretation SL
   * First assessment: 2029
   *
   * Mount:
   *   window.IBMathsAISL.open("#ib-maths-ai-mount")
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

  const STORAGE_KEY = "ibhelper.mathsAI.sl.2029.pathway.v3";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Approximation, sequences, financial mathematics and modelling",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Approximation, rounding and estimation",
          explanation: `In Applications and Interpretation, numbers often come from real-world measurements, so approximation and estimation are central skills.

Rounding is used to give answers to a sensible degree of accuracy. The context of a problem usually determines the appropriate level of accuracy.

Significant figures count digits from the first non-zero digit.

Example:
3.4716 rounded to 3 significant figures is 3.47.

Upper and lower bounds describe the range of possible values when a measurement is rounded.

For a value x rounded to a given accuracy, the true value lies within an interval around x.

Estimation is used to check whether a calculated answer is reasonable.

Percentage error compares the difference between an estimate and an exact value:

Percentage error = |estimated value − exact value| / exact value × 100%

When working with real data, always consider whether the accuracy of the answer is appropriate for the context.`
        },
        {
          title: "Arithmetic and geometric sequences and series",
          explanation: `An arithmetic sequence has a constant difference between consecutive terms, called the common difference d.

The nth term is:
uₙ = a + (n − 1)d

The sum of the first n terms is:
Sₙ = n/2 [2a + (n − 1)d]

A geometric sequence has a constant ratio between consecutive terms, called the common ratio r.

The nth term is:
uₙ = arⁿ⁻¹

The sum of the first n terms is:
Sₙ = a(1 − rⁿ)/(1 − r), for r ≠ 1.

When |r| < 1, the sum to infinity is:
S∞ = a/(1 − r).

Example:
5, 10, 20, 40, ...

Here a = 5 and r = 2.

Applications include population growth, depreciation and repeated percentage change.

Identify whether a sequence is arithmetic or geometric before choosing a formula.`
        },
        {
          title: "Financial mathematics",
          explanation: `Financial mathematics uses sequences and series to model money over time.

Simple interest is calculated on the original amount only:

I = Prt

where P is the principal, r is the annual rate and t is the time in years.

Compound interest is calculated on the principal and on previous interest:

A = P(1 + r/n)ⁿᵗ

where n is the number of compounding periods per year.

For continuous compounding:

A = Peʳᵗ

Depreciation reduces value over time. Straight-line depreciation subtracts a fixed amount each year. Reducing-balance depreciation multiplies by a fixed factor each year.

Example:
An investment of $1000 at 5% per year compounded annually grows to:

1000 × 1.05ⁿ

after n years.

Finance problems often require solving for a time period or a rate using logarithms.`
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

Logarithms are used to solve equations where the unknown is an exponent, such as finding how long an investment takes to reach a target value.

The argument of a logarithm must be positive.`
        },
        {
          title: "Modelling with functions and systems",
          explanation: `Mathematical modelling uses functions to represent real-world situations.

A model is a simplified description of reality. It is built from assumptions and is used to make predictions.

Common steps in modelling:
1. Identify the variables and the problem.
2. Make assumptions.
3. Choose an appropriate function.
4. Fit the model to data.
5. Use the model to predict.
6. Evaluate the model's limitations.

Linear models describe constant rates of change.

Exponential models describe growth or decay with a constant percentage rate.

Example:
A population that grows by 2% per year can be modelled by:

P(t) = P₀ × 1.02ᵗ

where P₀ is the initial population and t is the number of years.

Systems of equations can be used when two conditions must hold at the same time.

Always consider whether the model's assumptions are reasonable for the context.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Modelling, quadratic models, exponential models and direct/inverse variation",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Modelling with linear functions",
          explanation: `A linear function has the form:

f(x) = mx + c

where m is the gradient and c is the y-intercept.

The gradient describes the rate of change:

m = (y₂ − y₁)/(x₂ − x₁)

A linear model is appropriate when a quantity changes by a constant amount for each unit change in another quantity.

Example:
A taxi charges a fixed fee of $3 plus $2 per kilometre.

The cost model is:
C(d) = 2d + 3

where d is the distance in kilometres.

To find where two linear models are equal, set the expressions equal and solve for the variable.

Linear models are used for constant-speed motion, fixed-rate charges and simple trends.

Check whether a linear model is reasonable by considering the context and the domain.`
        },
        {
          title: "Quadratic models",
          explanation: `A quadratic function has the form:

f(x) = ax² + bx + c

Its graph is a parabola.

If a > 0, the parabola opens upwards and has a minimum.

If a < 0, the parabola opens downwards and has a maximum.

The vertex is at:

x = −b/(2a)

The roots are the solutions of:

ax² + bx + c = 0

The quadratic formula is:

x = [−b ± √(b² − 4ac)]/(2a)

The discriminant is:

Δ = b² − 4ac

If Δ > 0, there are two distinct real roots.

If Δ = 0, there is one repeated real root.

If Δ < 0, there are no real roots.

Quadratic models describe projectile motion, profit and area problems.

Example:
The height of a ball is modelled by:
h(t) = −5t² + 20t + 1

The maximum height occurs at the vertex.`
        },
        {
          title: "Exponential models",
          explanation: `An exponential function has the form:

f(x) = a × bˣ

where a is the initial value and b is the growth or decay factor.

If b > 1, the function models growth.

If 0 < b < 1, the function models decay.

Example:
A quantity that doubles every year can be modelled by:

f(t) = a × 2ᵗ

Exponential models are used for population growth, radioactive decay, compound interest and cooling.

The natural exponential function is:

f(x) = eˣ

where e ≈ 2.718.

A model of the form:

f(x) = a × eᵏˣ

describes continuous growth when k > 0 and decay when k < 0.

To fit an exponential model to data, use logarithms to linearise the relationship, or use technology.

Always consider whether exponential growth is realistic over the long term.`
        },
        {
          title: "Direct and inverse variation",
          explanation: `Direct variation means one quantity is a constant multiple of another.

y ∝ x means:
y = kx

where k is the constant of variation.

Inverse variation means one quantity is inversely proportional to another.

y ∝ 1/x means:
y = k/x

Example:
If y varies directly with x and y = 12 when x = 3, then:

k = 12/3 = 4

so y = 4x.

If y varies inversely with x and y = 6 when x = 2, then:

k = 6 × 2 = 12

so y = 12/x.

Variation models describe relationships such as speed and time, pressure and volume, and intensity and distance.

To solve a variation problem:
1. Write the relationship with a constant k.
2. Use the given values to find k.
3. Use the model to find the required value.`
        },
        {
          title: "Transformations and graph interpretation",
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

Interpreting graphs is a key skill in Applications and Interpretation. Identify the meaning of the axes, the gradient, the intercepts and any maximum or minimum values in context.

Use key points to help sketch transformed graphs.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry and trigonometry",
      subtitle: "Measurement, right-angled trigonometry, non-right triangles and 3D geometry",
      color: "#c5dce9",
      lessons: [
        {
          title: "Measurement and units",
          explanation: `Measurement is fundamental to Applications and Interpretation.

Area is measured in square units. Volume is measured in cubic units.

Common conversions:
1 cm = 10 mm
1 m = 100 cm
1 km = 1000 m

For area:
1 cm² = 100 mm²
1 m² = 10 000 cm²

For volume:
1 cm³ = 1000 mm³
1 m³ = 1 000 000 cm³

When converting between units, raise the conversion factor to the power of the dimension.

Example:
To convert 5 m² to cm²:
5 × 100² = 50 000 cm².

Always use consistent units throughout a calculation.

When working with real measurements, consider the accuracy and precision of the instruments used.

Estimating measurements and checking whether answers are reasonable are important skills.`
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

Angles of elevation and depression are measured from the horizontal.

Example:
A ladder of length 5 m leans against a wall at 60° to the ground.

The height reached is:
h = 5 sin 60° ≈ 4.33 m.

Check that the calculator is in the correct angle mode and that the answer is sensible for the triangle.`
        },
        {
          title: "The sine rule, cosine rule and area of a triangle",
          explanation: `The sine rule connects the sides and opposite angles of any triangle.

a/sin A = b/sin B = c/sin C

It is useful when you know two angles and one side, or two sides and an angle opposite one of them.

The cosine rule is useful when you know two sides and their included angle, or all three sides.

a² = b² + c² − 2bc cos A

To find an angle:

cos A = (b² + c² − a²)/(2bc)

The area of a triangle can be found using:

Area = 1/2 ab sin C

where a and b are two sides and C is the included angle.

The angles in a triangle add up to 180°.

The sine rule can sometimes produce an ambiguous case with two possible triangles.

Draw a diagram, label known lengths and angles, choose the correct rule and include units in the final answer.`
        },
        {
          title: "Three-dimensional geometry",
          explanation: `Three-dimensional geometry extends trigonometry to solids.

A cuboid has volume:

V = l × w × h

and surface area:

SA = 2(lw + lh + wh)

For a cylinder:

Volume = πr²h

Curved surface area = 2πrh

Total surface area = 2πr² + 2πrh

For a sphere:

Volume = 4/3 πr³

Surface area = 4πr²

For a cone:

Volume = 1/3 πr²h

Curved surface area = πrl

where l is the slant height.

To find angles or lengths in 3D, identify a right-angled triangle within the solid.

Example:
The space diagonal of a cuboid with sides a, b and c is:
d = √(a² + b² + c²).

Always identify the relevant triangle before applying trigonometry.`
        },
        {
          title: "Trigonometric functions and periodic models",
          explanation: `The sine, cosine and tangent functions describe periodic relationships.

For y = sin x and y = cos x:
• Range: −1 ≤ y ≤ 1
• Period: 2π radians or 360°

For y = tan x:
• Period: π radians or 180°
• The function is undefined where cos x = 0.

Radians and degrees are both used to measure angles.

π radians = 180°

Periodic models are used for tides, temperatures, sound waves and seasonal data.

A general sinusoidal model has the form:

y = A sin(B(x − C)) + D

where:
A is the amplitude.
B affects the period: period = 2π/B.
C is the horizontal shift.
D is the vertical shift (principal axis).

Example:
A tide height can be modelled by:
h(t) = 2 sin(πt/6) + 3

The amplitude is 2 and the period is 12 hours.

Pay attention to calculator angle mode and to the interval specified when solving trigonometric equations.`
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and probability",
      subtitle: "Data collection, univariate and bivariate data, probability and distributions",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Data collection and sampling",
          explanation: `Statistics begins with collecting reliable data.

A population is the entire group being studied.

A sample is a subset of the population.

Random sampling gives every member of the population an equal chance of being selected. This helps reduce bias.

Types of data:
• Qualitative data describes categories.
• Quantitative data is numerical.
• Discrete data takes separate values.
• Continuous data can take any value in a range.

Data can be collected through surveys, experiments, observations and secondary sources.

Sampling methods include:
• Simple random sampling
• Systematic sampling
• Stratified sampling
• Quota sampling

Bias occurs when the sample is not representative of the population.

Reliability refers to whether repeating the data collection would give similar results.

Always consider how the data were collected before drawing conclusions.`
        },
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

Measures of spread describe how dispersed data values are.

Range = maximum − minimum

Interquartile range:

IQR = Q₃ − Q₁

Standard deviation describes the spread of values around the mean.

A larger standard deviation indicates greater spread.

Consider the shape of a distribution, including symmetry, skewness, clusters and possible outliers.

When comparing distributions, consider both a measure of centre and a measure of spread.`
        },
        {
          title: "Bivariate data and correlation",
          explanation: `Bivariate data involves two variables measured on the same individuals.

A scatter diagram displays the relationship between two variables.

Correlation describes the strength and direction of a linear relationship.

The Pearson correlation coefficient r measures linear correlation and satisfies:

−1 ≤ r ≤ 1

If r is close to 1, there is strong positive linear correlation.

If r is close to −1, there is strong negative linear correlation.

If r is close to 0, there is little or no linear correlation.

The line of best fit is a straight line that models the relationship.

Linear regression finds the line that minimises the sum of squared vertical distances from the data points.

The regression line has the form:

y = ax + b

where a is the gradient and b is the y-intercept.

Correlation does not imply causation.

Use the regression line for interpolation within the data range. Extrapolation beyond the range is less reliable.

Always interpret the gradient and intercept in context.`
        },
        {
          title: "Probability rules and diagrams",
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

Venn diagrams show the relationship between sets and their probabilities.

Tree diagrams show sequences of events and are useful for conditional probability.

Example:
If P(A) = 0.4 and P(B) = 0.5 and the events are independent,
P(A and B) = 0.4 × 0.5 = 0.2.

Do not assume events are independent unless the information supports it.`
        },
        {
          title: "Probability distributions",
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

Check the binomial conditions before using the model.

The normal distribution is a continuous, symmetric, bell-shaped distribution described by its mean μ and standard deviation σ.

It is written:

X ~ N(μ, σ²)

The standardised variable is:

Z = (X − μ)/σ

Use the calculator's normal distribution functions to find probabilities and inverse normal values.

A continuous variable has probability zero of taking any one exact value. Probabilities refer to intervals.`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Rates of change, differentiation, integration and modelling",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Introduction to rates of change",
          explanation: `A rate of change describes how one quantity changes with respect to another.

Average rate of change over an interval is:

Average rate of change = (change in y)/(change in x)

This is the gradient of the secant line between two points.

The instantaneous rate of change is the gradient of the tangent at a point.

Differentiation finds the gradient function of a curve.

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

Use the derivative to describe where a function is increasing or decreasing.

Example:
For f(x) = 3x² − 6x, find where the function is increasing.

f'(x) = 6x − 6

The function is increasing when f'(x) > 0:

6x − 6 > 0
x > 1.`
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

Example:
A farmer has 100 m of fencing to enclose a rectangular field.

If the width is x, the length is (50 − x).

Area = x(50 − x) = 50x − x²

dA/dx = 50 − 2x

Set dA/dx = 0:
50 − 2x = 0
x = 25

The maximum area is 25 × 25 = 625 m².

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

Always include the constant of integration when finding an indefinite integral.

Integration can be used to find total change from a rate of change.

Example:
If the rate of change of a quantity is v(t) = 2t, then the total change from t = 1 to t = 4 is:

∫₁⁴ 2t dt = [t²]₁⁴ = 16 − 1 = 15.`
        },
        {
          title: "Problem-solving using calculus",
          explanation: `Calculus can model rates of change, gradients and accumulated quantities.

A definite integral can represent signed area:

∫ₐᵇ f(x) dx

If a graph is below the x-axis, the integral is negative.

For total geometric area, split the interval at any x-intercepts and add the positive areas.

The derivative can describe velocity as the rate of change of displacement, and acceleration as the rate of change of velocity.

Example:
If displacement is s(t) = t² + 3t, then velocity is:

v(t) = s'(t) = 2t + 3

and acceleration is:

a(t) = v'(t) = 2.

When solving an applied problem:

1. Define the variables and the function.
2. Select differentiation or integration as appropriate.
3. Carry out the calculation.
4. Interpret the result in context, including units.
5. Check whether the answer is reasonable and satisfies the stated conditions.

Calculus is used in economics, physics, biology and engineering to model change and accumulation.`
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
        const value = 3 + (k % 5) + (k % 4) / 10;
        const answer = Number(value.toFixed(1));

        return makeQuestion(
          `Round ${value.toFixed(3)} to 1 decimal place.`,
          answer,
          `The digit in the hundredths place is ${Math.floor(value * 100) % 10}.

Rounding to 1 decimal place gives ${answer}.`,
          "Approximation and rounding",
          0.0011
        );
      }

      if (lessonIndex === 1) {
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

      if (lessonIndex === 2) {
        const P = 1000;
        const r = 0.05;
        const t = 2 + (k % 5);
        const answer = Number((P * (1 + r) ** t).toFixed(2));

        return makeQuestion(
          `An investment of $${P} earns 5% compound interest per year. Find its value after ${t} years, to 2 decimal places.`,
          answer,
          `Use A = P(1 + r)ᵗ.

A = ${P} × 1.05${toSuperscript(t)} ≈ ${answer}.`,
          "Financial mathematics",
          0.011
        );
      }

      if (lessonIndex === 3) {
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

      const initial = 100 + (k % 5) * 10;
      const rate = 0.02;
      const t = 3 + (k % 4);
      const answer = Number((initial * (1 + rate) ** t).toFixed(2));

      return makeQuestion(
        `A population of ${initial} grows by 2% per year. Find the population after ${t} years, to 2 decimal places.`,
        answer,
        `Use P(t) = P₀ × 1.02ᵗ.

P(${t}) = ${initial} × 1.02${toSuperscript(t)} ≈ ${answer}.`,
        "Modelling with functions",
        0.011
      );
    }

    if (topicId === "B") {
      if (lessonIndex === 0) {
        const m = 2 + (k % 5);
        const c = 3 + (k % 6);
        const x = 2 + (k % 5);
        const answer = m * x + c;

        return makeQuestion(
          `A linear model is C(x) = ${m}x + ${c}. Find C(${x}).`,
          answer,
          `Substitute x = ${x}:

C(${x}) = ${m} × ${x} + ${c} = ${answer}.`,
          "Modelling with linear functions"
        );
      }

      if (lessonIndex === 1) {
        const a = 1 + (k % 4);
        const b = 2 + (k % 5);
        const answer = Number((-b / (2 * a)).toFixed(3));

        return makeQuestion(
          `For the quadratic f(x) = ${a}x² + ${b}x, find the x-coordinate of the vertex, to 3 decimal places.`,
          answer,
          `The vertex is at x = −b/(2a).

x = −${b}/(2 × ${a}) ≈ ${answer}.`,
          "Quadratic models",
          0.0011
        );
      }

      if (lessonIndex === 2) {
        const a = 2 + (k % 5);
        const t = 2 + (k % 4);
        const answer = a * 2 ** t;

        return makeQuestion(
          `A quantity doubles every year, starting at ${a}. Find its value after ${t} years.`,
          answer,
          `Use f(t) = a × 2ᵗ.

f(${t}) = ${a} × 2${toSuperscript(t)} = ${answer}.`,
          "Exponential models"
        );
      }

      if (lessonIndex === 3) {
        const kVal = 2 + (k % 5);
        const x = 3 + (k % 4);
        const answer = kVal / x;

        return makeQuestion(
          `y varies inversely with x, and y = ${kVal} when x = 1. Find y when x = ${x}.`,
          answer,
          `Inverse variation: y = k/x.

Since y = ${kVal} when x = 1, k = ${kVal}.

When x = ${x}, y = ${kVal}/${x} = ${answer}.`,
          "Direct and inverse variation"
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
        const value = 2 + (k % 5);
        const answer = value * 10000;

        return makeQuestion(
          `Convert ${value} m² to cm².`,
          answer,
          `1 m² = 10 000 cm².

${value} × 10 000 = ${answer} cm².`,
          "Measurement and units"
        );
      }

      if (lessonIndex === 1) {
        const a = 3 + (k % 5);
        const b = 4;
        const answer = Number(Math.sqrt(a * a + b * b).toFixed(3));

        return makeQuestion(
          `A right-angled triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
          answer,
          `Use Pythagoras:

c² = ${a}² + ${b}² = ${a * a + b * b}

c ≈ ${answer}.`,
          "Right-angled trigonometry",
          0.0011
        );
      }

      if (lessonIndex === 2) {
        const a = 3 + (k % 4);
        const b = 4 + (k % 3);
        const angle = 30;
        const answer = Number((0.5 * a * b * Math.sin(angle * Math.PI / 180)).toFixed(3));

        return makeQuestion(
          `A triangle has sides ${a} and ${b} with included angle 30°. Find its area to 3 decimal places.`,
          answer,
          `Use Area = 1/2 ab sin C.

Area = 0.5 × ${a} × ${b} × sin 30° ≈ ${answer}.`,
          "Sine rule, cosine rule and area",
          0.0011
        );
      }

      if (lessonIndex === 3) {
        const r = 2 + (k % 5);
        const h = 3 + (k % 4);
        const answer = Number((Math.PI * r * r * h).toFixed(2));

        return makeQuestion(
          `Find the volume of a cylinder with radius ${r} cm and height ${h} cm, to 2 decimal places.`,
          answer,
          `V = πr²h.

V = π × ${r}² × ${h} ≈ ${answer} cm³.`,
          "Three-dimensional geometry",
          0.011
        );
      }

      const amplitude = 2 + (k % 3);
      const period = 12;
      const B = Number((2 * Math.PI / period).toFixed(3));

      return makeQuestion(
        `A periodic model is y = ${amplitude} sin(Bt). If the period is ${period}, find B to 3 decimal places.`,
        B,
        `Period = 2π/B.

B = 2π/${period} ≈ ${B}.`,
        "Trigonometric functions and periodic models",
        0.0011
      );
    }

    if (topicId === "D") {
      if (lessonIndex === 0) {
        const n = 50 + (k % 50);
        const sample = 10 + (k % 10);
        const answer = Number((sample / n * 100).toFixed(1));

        return makeQuestion(
          `A sample of ${sample} is taken from a population of ${n}. What percentage of the population is sampled, to 1 decimal place?`,
          answer,
          `Percentage = sample/population × 100%.

= ${sample}/${n} × 100 ≈ ${answer}%.`,
          "Data collection and sampling",
          0.011
        );
      }

      if (lessonIndex === 1) {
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

      if (lessonIndex === 2) {
        const r = 0.7 + (k % 3) * 0.1;
        const answer = Number(r.toFixed(2));

        return makeQuestion(
          `A scatter diagram shows a strong positive linear correlation. Which value of r is most likely?`,
          answer,
          `Positive linear correlation means r is close to 1.

The value ${answer} is closest to 1 among the options.`,
          "Bivariate data and correlation"
        );
      }

      if (lessonIndex === 3) {
        const p = 2 + (k % 7);
        const answer = Number(((10 - p) / 10).toFixed(3));

        return makeQuestion(
          `An event has probability ${p}/10. Find the probability that it does not happen.`,
          answer,
          `P(not A) = 1 − P(A).

1 − ${p}/10 = ${formatNumber(answer)}.`,
          "Probability rules and diagrams",
          0.0011
        );
      }

      const nValue = 4 + (k % 5);
      const p = 0.5;
      const r = 2;
      const answer = Number((combination(nValue, r) * p ** r * (1 - p) ** (nValue - r)).toFixed(3));

      return makeQuestion(
        `For X ~ B(${nValue}, 0.5), find P(X = 2), to 3 decimal places.`,
        answer,
        `Use the binomial formula:

P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ

P(X = 2) ≈ ${answer}.`,
        "Probability distributions",
        0.0011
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
          "Introduction to rates of change"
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
    if (document.getElementById("ib-maths-ai-styles")) return;

    const style = document.createElement("style");
    style.id = "ib-maths-ai-styles";

    style.textContent = `
      #ib-maths-ai-mount {
        color:#383447;
        font-family:Nunito,Arial,sans-serif;
      }

      #ib-maths-ai-mount * {
        box-sizing:border-box;
      }

      #ib-maths-ai-mount h1,
      #ib-maths-ai-mount h2,
      #ib-maths-ai-mount h3 {
        font-family:"Patrick Hand",Nunito,cursive;
        font-weight:400;
      }

      #ib-maths-ai-mount .math-wrap {
        max-width:1100px;
        margin:0 auto;
        padding:4px 0 24px;
      }

      #ib-maths-ai-mount .math-topbar {
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:12px;
        flex-wrap:wrap;
        margin:12px 0 20px;
      }

      #ib-maths-ai-mount .math-panel,
      #ib-maths-ai-mount .math-progress-card,
      #ib-maths-ai-mount .math-topic-card {
        background:#fff;
        border:1px solid #eee4ed;
        border-radius:20px;
        padding:22px;
        box-shadow:0 8px 24px rgba(58,45,65,.035);
      }

      #ib-maths-ai-mount .math-progress-card {
        margin-bottom:22px;
      }

      #ib-maths-ai-mount .math-muted {
        color:#817b91;
        font-size:.96rem;
        line-height:1.55;
      }

      #ib-maths-ai-mount .math-eyebrow {
        color:#a47798;
        font-size:.76rem;
        letter-spacing:.13em;
        font-weight:900;
        text-transform:uppercase;
      }

      #ib-maths-ai-mount .math-path-title {
        font-size:2rem;
        line-height:1.1;
        margin:7px 0 8px;
      }

      #ib-maths-ai-mount .math-main-title {
        font-size:2.25rem;
        margin:6px 0;
      }

      #ib-maths-ai-mount .math-progress-track {
        height:9px;
        border-radius:20px;
        background:#f1ebf1;
        overflow:hidden;
        margin-top:11px;
      }

      #ib-maths-ai-mount .math-progress-fill {
        height:100%;
        background:#bd83a5;
        border-radius:inherit;
        transition:width .2s ease;
      }

      #ib-maths-ai-mount .math-topic-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:14px;
      }

      #ib-maths-ai-mount .math-topic-card {
        min-height:235px;
        display:flex;
        flex-direction:column;
        gap:12px;
      }

      #ib-maths-ai-mount .math-topic-card h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.12rem;
        font-weight:900;
        margin:0;
      }

      #ib-maths-ai-mount .math-topic-pill {
        display:inline-flex;
        align-items:center;
        border-radius:30px;
        padding:5px 11px;
        background:#f7edf4;
        color:#a47798;
        font-size:.78rem;
        width:max-content;
      }

      #ib-maths-ai-mount .math-topic-actions {
        display:flex;
        gap:8px;
        flex-wrap:wrap;
        margin-top:auto;
      }

      #ib-maths-ai-mount .math-button {
        border:1px solid #876b91;
        border-radius:30px;
        padding:11px 17px;
        background:#876b91;
        color:#fff;
        font:inherit;
        font-weight:800;
        cursor:pointer;
      }

      #ib-maths-ai-mount .math-button.secondary {
        background:#fff;
        color:#494456;
        border-color:#e8dce8;
      }

      #ib-maths-ai-mount .math-button:disabled {
        opacity:.45;
        cursor:not-allowed;
      }

      #ib-maths-ai-mount .math-topic-heading {
        display:flex;
        align-items:flex-start;
        gap:14px;
        margin:8px 0 22px;
      }

      #ib-maths-ai-mount .math-topic-letter {
        width:46px;
        height:46px;
        flex:0 0 46px;
        border-radius:15px;
        display:grid;
        place-items:center;
        font-weight:900;
        font-size:1.15rem;
      }

      #ib-maths-ai-mount .math-topic-heading h2 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.45rem;
        font-weight:900;
        margin:2px 0 5px;
      }

      #ib-maths-ai-mount .math-step-list {
        display:flex;
        flex-direction:column;
        gap:0;
      }

      #ib-maths-ai-mount .math-step {
        display:grid;
        grid-template-columns:minmax(0,1fr) auto;
        gap:16px;
        align-items:center;
        padding:17px 0;
        border-top:1px solid #eee7ed;
      }

      #ib-maths-ai-mount .math-step:last-child {
        border-bottom:1px solid #eee7ed;
      }

      #ib-maths-ai-mount .math-step h3 {
        font-family:Nunito,Arial,sans-serif;
        font-size:1.08rem;
        font-weight:900;
        margin:0 0 5px;
      }

      #ib-maths-ai-mount .math-step p {
        margin:0;
        color:#817b91;
        line-height:1.5;
      }

      #ib-maths-ai-mount .math-step-actions {
        display:flex;
        gap:8px;
        flex-wrap:wrap;
        justify-content:flex-end;
      }

      #ib-maths-ai-mount .math-step-actions .math-button {
        min-width:118px;
      }

      #ib-maths-ai-mount .math-step.locked {
        opacity:.55;
      }

      #ib-maths-ai-mount .math-assessment-box {
        border:1px solid #e6d9e8;
        background:#fbf7fb;
        border-radius:17px;
        padding:18px;
        margin-top:22px;
      }

      #ib-maths-ai-mount .math-assessment-box h3 {
        font-family:Nunito,Arial,sans-serif;
        font-weight:900;
        margin:6px 0;
      }

      #ib-maths-ai-mount .math-explanation {
        white-space:pre-line;
        line-height:1.85;
        color:#494456;
        font-size:1rem;
      }

      #ib-maths-ai-mount .math-question {
        font-size:1.12rem;
        line-height:1.65;
        font-weight:800;
        margin:20px 0;
      }

      #ib-maths-ai-mount .math-choice {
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

      #ib-maths-ai-mount .math-choice:hover:not(:disabled) {
        border-color:#bd83a5;
        background:#fcf7fa;
      }

      #ib-maths-ai-mount .math-choice.correct {
        border-color:#7d9e89;
        background:#edf5ef;
      }

      #ib-maths-ai-mount .math-choice.incorrect {
        border-color:#d49a9a;
        background:#fbefef;
      }

      #ib-maths-ai-mount .math-feedback {
        border-radius:13px;
        padding:15px;
        margin-top:15px;
        line-height:1.65;
        background:#f5f0f6;
      }

      #ib-maths-ai-mount .math-feedback.good {
        background:#edf5ef;
      }

      #ib-maths-ai-mount .math-feedback.bad {
        background:#fbefef;
      }

      #ib-maths-ai-mount .math-question-count {
        color:#817b91;
        font-weight:800;
        font-size:.9rem;
      }

      #ib-maths-ai-mount .math-actions {
        display:flex;
        gap:9px;
        flex-wrap:wrap;
        margin-top:18px;
      }

      #ib-maths-ai-mount .math-stat-grid {
        display:grid;
        grid-template-columns:repeat(3,minmax(0,1fr));
        gap:10px;
        margin:16px 0;
      }

      #ib-maths-ai-mount .math-stat {
        background:#f8f4f8;
        border-radius:13px;
        padding:14px;
        text-align:center;
      }

      #ib-maths-ai-mount .math-stat strong {
        display:block;
        font-size:1.45rem;
      }

      #ib-maths-ai-mount .math-small {
        font-size:.85rem;
        color:#817b91;
      }

      #ib-maths-ai-mount .math-mistake {
        border-bottom:1px solid #eee7ed;
        padding:14px 0;
      }

      @media(max-width:850px) {
        #ib-maths-ai-mount .math-topic-grid {
          grid-template-columns:repeat(2,minmax(0,1fr));
        }
      }

      @media(max-width:560px) {
        #ib-maths-ai-mount .math-topic-grid {
          grid-template-columns:1fr;
        }

        #ib-maths-ai-mount .math-panel,
        #ib-maths-ai-mount .math-progress-card,
        #ib-maths-ai-mount .math-topic-card {
          padding:17px;
        }

        #ib-maths-ai-mount .math-step {
          grid-template-columns:1fr;
          gap:10px;
        }

        #ib-maths-ai-mount .math-step-actions {
          justify-content:flex-start;
        }

        #ib-maths-ai-mount .math-stat-grid {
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
              IB Mathematics · Applications and Interpretation · SL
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
          IB Mathematics AI SL · Your progress is saved on this device.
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
          "Reset all Mathematics AI SL progress, scores and saved mistakes?"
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
        "IB Mathematics AI SL mount element was not found."
      );
      return;
    }

    mountElement = element;

    injectStyles();
    attachEvents();
    renderPath();
  }

  window.IBMathsAISL = {
    open,

    getProgress() {
      return JSON.parse(JSON.stringify(progress));
    },

    reset() {
      if (!confirm("Reset all Mathematics AI SL pathway progress?")) {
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
    const existing = document.querySelector("#ib-maths-ai-mount");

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
