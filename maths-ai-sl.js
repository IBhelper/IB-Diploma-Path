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
   *   Five syllabus topics
   *   Five lessons per topic
   *   Each lesson: explanation + two 20-question practice rounds
   *   Each topic: 30-question assessment
   *
   * Features:
   *   Sequential unlocking
   *   Local progress saving
   *   Scores and feedback
   *   Mistakes notebook
   *
   * This is a revision pathway based on the syllabus outline provided.
   * Check your school's full IB guide for the exact examination scope.
   */

  const STORAGE_KEY = "ibhelper.mathsAI.sl.2029.pathway.v1";

  const topics = [
    {
      id: "A",
      name: "Functions",
      subtitle: "Representations, polynomial, rational, trigonometric and piecewise functions",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Representation of functions",
          explanation: `A function assigns exactly one output to each permitted input.

Function notation:
f(x) = 2x + 3

Here, x is the independent variable and f(x) is the dependent variable.

To find f(4):
f(4) = 2(4) + 3 = 11

The domain is the set of permitted input values.
The range is the set of possible output values.

Functions can be represented using equations, tables, graphs or written descriptions.

For real-world models, identify what the input and output represent, include units, and check whether the domain makes sense in context.

A graph helps you interpret how the output changes as the input changes.`
        },
        {
          title: "Polynomial functions",
          explanation: `Polynomial functions include linear, quadratic and cubic functions.

Linear:
f(x) = mx + c

Quadratic:
f(x) = ax² + bx + c

Cubic functions have degree 3.

Roots or zeros are the x-values where f(x) = 0. On a graph, these are x-intercepts. The y-intercept is f(0).

For a quadratic, the axis of symmetry is:
x = −b/(2a)

The vertex is a maximum when a < 0 and a minimum when a > 0.

Intersections of two graphs occur where their function values are equal. Technology can help graph functions, estimate roots and find intersections.

In modelling questions, explain what roots, intercepts, turning points and predictions mean in context.`
        },
        {
          title: "Functions with asymptotes",
          explanation: `Rational functions contain a variable in a denominator.

Example:
f(x) = 1/(x − 2) + 3

The denominator cannot equal zero, so x = 2 is excluded from the domain.

For this function:
• Vertical asymptote: x = 2
• Horizontal asymptote: y = 3

A vertical asymptote describes graph behaviour near an excluded input. A horizontal asymptote describes behaviour as x becomes very large or very negative.

Use technology to graph rational functions and inspect their behaviour. Check domain restrictions before interpreting the graph.

In a real-world model, an asymptote may represent a limiting value, if that interpretation makes sense in context.`
        },
        {
          title: "Trigonometric functions",
          explanation: `Sine, cosine and tangent functions can describe periodic behaviour.

For y = a sin(bx) + d:
• Amplitude = |a|
• Period = 2π/|b| when x is in radians
• Midline = y = d

The period of y = a cos(bx) + d is also 2π/|b|. The period of y = a tan(bx) is π/|b|.

Trigonometric models can represent tides, seasonal patterns, sound and repeated motion.

Radians and degrees are different angle units:
π radians = 180°

Check your calculator's angle mode. When interpreting a model, explain the amplitude, period and midline in context.`
        },
        {
          title: "Piecewise functions",
          explanation: `A piecewise function uses different rules on different parts of its domain.

Example:
f(x) = x + 1, when x < 2
f(x) = 3, when x ≥ 2

To evaluate a piecewise function:
1. Identify the input.
2. Determine which interval contains it.
3. Use the corresponding rule.

On a graph, an open circle means the endpoint is excluded. A closed circle means it is included.

Check the domain and endpoint conditions carefully. At a joining point, compare the function values to decide whether the function is continuous.

Piecewise models can represent situations where a rule changes at a threshold, such as pricing bands.`
        }
      ]
    },

    {
      id: "B",
      name: "Number and algebra",
      subtitle: "Approximation, sequences, technology and exponential models",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Approximation, bounds and error",
          explanation: `Rounding expresses a value to a specified number of decimal places or significant figures.

If a value is rounded to the nearest whole number, the true value lies within an interval of width 1. For example, a value rounded to 8 lies in:
7.5 ≤ x < 8.5

A lower bound is the least possible value consistent with the rounding. An upper bound is the greatest possible value.

Absolute error:
|approximation − true value|

Relative error:
absolute error ÷ |true value|

Percentage error:
relative error × 100%

Keep extra precision in intermediate calculations, then round the final answer as requested. Consider how rounding affects later calculations and whether your result is reasonable.`
        },
        {
          title: "Arithmetic and geometric sequences",
          explanation: `An arithmetic sequence has a constant difference d.

Nth term:
uₙ = a + (n − 1)d

Sum of the first n terms:
Sₙ = n/2 [2a + (n − 1)d]

A geometric sequence has a constant ratio r.

Nth term:
uₙ = arⁿ⁻¹

Sum of the first n terms, when r ≠ 1:
Sₙ = a(1 − rⁿ)/(1 − r)

Sigma notation represents a sum, for example Σuᵣ.

Identify whether a sequence is additive or multiplicative before choosing a formula. If it models a real situation, state what the terms represent.`
        },
        {
          title: "Technology for mathematical problem-solving",
          explanation: `Technology is an important tool in Applications and Interpretation.

Practise using your graphical display calculator (GDC) and, where useful, spreadsheets to:
• Graph functions
• Solve equations numerically
• Generate and analyse sequences
• Calculate statistics
• Find regression models
• Calculate probabilities
• Support calculus calculations

Calculator outputs do not replace mathematical reasoning.

For a clear solution:
1. Enter the equation or data carefully.
2. Select the appropriate calculator function.
3. Record relevant values and units.
4. Interpret the result in context.
5. Check whether the answer is reasonable.

Show enough working for the examiner to follow your method, and explain what the result means.`
        },
        {
          title: "Exponential growth and decay",
          explanation: `An exponential model can be written:
y = a × bᵗ

Here, a is the initial value and b is the growth or decay factor per time period.

If the percentage growth rate is r, written as a decimal:
b = 1 + r

If the percentage decay rate is r:
b = 1 − r

Example: a quantity grows by 5% per year.
The yearly growth factor is 1.05.

Exponential models can describe population growth, compound growth and depreciation.

Identify the initial value, time unit and percentage rate. Check whether the model's prediction is sensible for the context and time period.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry",
      subtitle: "Coordinate geometry, measurement, circles, volume and trigonometry",
      color: "#c5dce9",
      lessons: [
        {
          title: "Straight-line geometry",
          explanation: `A point in the Cartesian plane is written as (x, y).

The gradient between (x₁, y₁) and (x₂, y₂) is:
m = (y₂ − y₁)/(x₂ − x₁)

A straight line can be written:
y = mx + c

where m is the gradient and c is the y-intercept.

The midpoint of a segment is:
((x₁ + x₂)/2, (y₁ + y₂)/2)

The distance between two points is:
√[(x₂ − x₁)² + (y₂ − y₁)²]

Parallel lines have equal gradients. Perpendicular non-vertical lines have gradients whose product is −1.

Use coordinate geometry to find equations, distances, midpoints and perpendicular bisectors.`
        },
        {
          title: "Area, surface area and volume",
          explanation: `Use the correct formula and consistent units.

Circle:
Circumference = 2πr
Area = πr²

Cylinder:
Volume = πr²h
Total surface area = 2πr² + 2πrh

Prism:
Volume = cross-sectional area × length

Cone:
Volume = 1/3 πr²h

Sphere:
Volume = 4/3 πr³
Surface area = 4πr²

Area is measured in square units. Volume is measured in cubic units.

For composite solids, split the shape into simpler parts, calculate each part and combine the results. Check whether the question asks for curved surface area or total surface area.`
        },
        {
          title: "Circles, arcs and sectors",
          explanation: `For a circle of radius r:
Circumference = 2πr
Area = πr²

For an angle θ measured in radians:
Arc length: s = rθ
Sector area: A = 1/2 r²θ

A full revolution is 2π radians or 360°.

The arc-length and sector-area formulas above require θ to be in radians. If the angle is given in degrees, convert it to radians or use the appropriate fraction of a full circle.

Include the correct units: arc length uses linear units and sector area uses square units.`
        },
        {
          title: "Right-angled trigonometry",
          explanation: `Pythagoras' theorem:
a² + b² = c²

Here c is the hypotenuse.

For an angle θ:
sin θ = opposite/hypotenuse
cos θ = adjacent/hypotenuse
tan θ = opposite/adjacent

Remember SOH CAH TOA.

Use these ratios to find missing sides or angles in right-angled triangles. For angles, use inverse trigonometric functions.

Check that your calculator is in the correct angle mode. Draw and label a diagram, and check that your answer is sensible for the triangle.`
        },
        {
          title: "Trigonometry in applications",
          explanation: `The sine rule:
a/sin A = b/sin B = c/sin C

Use it when you know a side and its opposite angle, along with another side or angle.

The cosine rule:
a² = b² + c² − 2bc cos A

Use it when you know two sides and their included angle, or all three sides.

Area of a triangle:
A = 1/2 ab sin C

Bearings are measured clockwise from north and are usually written as three-figure angles.

Angles of elevation and depression are measured from the horizontal.

Draw a diagram, label known information, choose a suitable rule and include units in your final answer. Consider whether the sine rule gives more than one possible triangle.`
        }
      ]
    },

    {
      id: "D",
      name: "Probability and statistics",
      subtitle: "Data, correlation, probability, distributions and statistical inference",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Univariate data and representations",
          explanation: `Univariate data describes one variable.

Data may be qualitative or quantitative. Quantitative data may be discrete or continuous.

Common representations include:
• Frequency tables
• Grouped frequency tables
• Histograms
• Bar charts
• Pie charts
• Cumulative frequency graphs
• Box plots
• Stem-and-leaf diagrams
• Dot plots

Measures of centre include the mean, median and mode.

Measures of spread include the range, interquartile range, variance and standard deviation.

Use graphs and summary statistics to describe shape, centre, spread, clusters and possible outliers. Choose statistics that suit the data and explain your comparisons in context.`
        },
        {
          title: "Bivariate data and regression",
          explanation: `Bivariate data records two variables for each observation.

A scatter diagram can show:
• Positive correlation
• Negative correlation
• Little or no correlation
• Strong or weak association

A line of best fit or regression model can describe a relationship and support predictions.

Interpolation predicts within the range of observed data. Extrapolation predicts beyond that range and is usually less reliable.

Correlation does not prove causation. Other variables may influence the relationship.

When interpreting a regression result, state the direction and strength of the relationship, explain the variables and units, and discuss whether a prediction is reasonable.`
        },
        {
          title: "Probability rules and representations",
          explanation: `Probability lies between 0 and 1.

Complement:
P(not A) = 1 − P(A)

For mutually exclusive events:
P(A or B) = P(A) + P(B)

For any two events:
P(A or B) = P(A) + P(B) − P(A and B)

For independent events:
P(A and B) = P(A) × P(B)

Conditional probability:
P(A | B) = P(A and B)/P(B)

Venn diagrams, tree diagrams and two-way tables help organise probability information.

Do not assume events are independent unless the question supports that assumption. Explain what your probability means in the context of the problem.`
        },
        {
          title: "Probability distributions",
          explanation: `A discrete random variable takes countable values. Its probability distribution lists possible values and their probabilities. The probabilities must add to 1.

Expected value:
E(X) = Σ[xP(X = x)]

Variance:
Var(X) = E(X²) − [E(X)]²

A binomial model applies when there is a fixed number of independent trials, two outcomes per trial and a constant probability of success.

For X ~ B(n, p):
P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ

A normal distribution is continuous, symmetric and described by its mean and standard deviation. Use technology to find probabilities and inverse normal values.

Check the conditions for a distribution before using it, and interpret calculator results in context.`
        },
        {
          title: "Inferential statistics and hypothesis testing",
          explanation: `Statistical inference uses sample information to draw conclusions about a population.

A sample should represent the population. Bias, small sample size or poor sampling methods can reduce the reliability of conclusions.

A hypothesis test commonly uses:
• A null hypothesis, H₀
• An alternative hypothesis, H₁
• A significance level
• A test statistic or p-value

A p-value is the probability, assuming H₀ is true, of obtaining a result at least as extreme as the observed result.

If the p-value is less than or equal to the significance level, reject H₀. Otherwise, there is insufficient evidence to reject H₀.

State the conclusion in context. Do not claim that a test proves a hypothesis or that a non-significant result proves no effect.`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Rates of change, differentiation, integration and applications",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Rates of change and derivatives",
          explanation: `The average rate of change of f(x) from x = a to x = b is:
[f(b) − f(a)]/(b − a)

The instantaneous rate of change is the gradient of the curve at a point. It is represented by the derivative f'(x).

The derivative can be interpreted as the gradient of a tangent and as a rate of change in a real-world model.

For example, if distance is a function of time, its derivative represents velocity.

Include appropriate units when interpreting a derivative. A rate of change has units of output per unit of input.`
        },
        {
          title: "Differentiation techniques",
          explanation: `For a power function:
d/dx(xⁿ) = nxⁿ⁻¹

The derivative of a constant is zero. Differentiate each term of a polynomial separately.

Example:
f(x) = 3x³ − 2x² + 5x − 4

f'(x) = 9x² − 4x + 5

To find the gradient at x = a, calculate f'(a).

A tangent at x = a has gradient f'(a) and passes through (a, f(a)). Use the point-gradient form:
y − y₁ = m(x − x₁)

Technology can support derivative calculations, but show how the result answers the question.`
        },
        {
          title: "Stationary points and optimisation",
          explanation: `A stationary point occurs where f'(x) = 0.

To find stationary points:
1. Differentiate the function.
2. Solve f'(x) = 0.
3. Substitute the x-values into the original function.
4. Interpret and classify the points.

A stationary point may be a local maximum, a local minimum or a stationary point of inflection.

For optimisation:
• Define the quantity to maximise or minimise.
• Express it as a function of one variable.
• Find candidate stationary points.
• Check the domain and any endpoints.
• State the answer in context, including units.

Increasing and decreasing behaviour can be investigated using the sign of the derivative.`
        },
        {
          title: "Integration and accumulation",
          explanation: `Integration can reverse differentiation and describe accumulated change.

For n ≠ −1:
∫xⁿ dx = xⁿ⁺¹/(n + 1) + C

C is the constant of integration.

For a definite integral:
∫ₐᵇ f(x) dx = F(b) − F(a)
where F'(x) = f(x).

A definite integral represents signed area between the curve and the x-axis. If the graph lies below the axis, the integral is negative.

For total geometric area, split the interval at any x-intercepts and add the positive areas.

In context, an integral may represent accumulated distance, quantity or change.`
        },
        {
          title: "Applying calculus to real situations",
          explanation: `Calculus can help interpret rates, gradients, turning points and accumulated quantities.

For an applied problem:
1. Define the variables and their units.
2. Identify the function or model.
3. Decide whether differentiation or integration is appropriate.
4. Carry out the calculation.
5. Interpret the result in context.
6. Check that the answer satisfies the conditions and is reasonable.

A derivative's units are output units divided by input units. An integral's units are output units multiplied by input units.

Use technology to check calculations where appropriate, but communicate the method and meaning of your answer clearly.`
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
        const b = 1 + (k % 5);
        const x = 2 + (k % 6);
        const answer = a * x + b;

        return makeQuestion(
          `If f(x) = ${a}x + ${b}, find f(${x}).`,
          answer,
          `Substitute x = ${x}: f(${x}) = ${a} × ${x} + ${b} = ${answer}.`,
          "Representation of functions"
        );
      }

      if (lessonIndex === 1) {
        const a = 1 + (k % 5);
        const x = 2 + (k % 5);
        const answer = a * x * x;

        return makeQuestion(
          `For f(x) = ${a}x², find f(${x}).`,
          answer,
          `Substitute x = ${x}: f(${x}) = ${a} × ${x}² = ${answer}.`,
          "Polynomial functions"
        );
      }

      if (lessonIndex === 2) {
        const shift = 1 + (k % 7);

        return makeQuestion(
          `For f(x) = 1/(x − ${shift}) + 3, find the x-coordinate of the vertical asymptote.`,
          shift,
          `The denominator is zero when x − ${shift} = 0, so the vertical asymptote is x = ${shift}.`,
          "Functions with asymptotes"
        );
      }

      if (lessonIndex === 3) {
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

      const boundary = 2 + (k % 6);
      const x = boundary + 1;
      const answer = x + 1;

      return makeQuestion(
        `A piecewise function is f(x) = x + 1 for x < ${boundary}, and f(x) = 3x for x ≥ ${boundary}. Find f(${x}).`,
        3 * x,
        `Since ${x} ≥ ${boundary}, use the second rule: f(${x}) = 3 × ${x} = ${3 * x}.`,
        "Piecewise functions"
      );
    }

    if (topicId === "B") {
      if (lessonIndex === 0) {
        const rounded = 5 + (k % 9);
        const answer = rounded + 0.5;

        return makeQuestion(
          `A value rounds to ${rounded} to the nearest whole number. What is its upper bound?`,
          answer,
          `The upper bound is ${rounded} + 0.5 = ${answer}. The upper endpoint is excluded.`,
          "Approximation and error"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 5);
        const d = 2 + (k % 4);
        const term = 4 + (k % 6);
        const answer = a + (term - 1) * d;

        return makeQuestion(
          `An arithmetic sequence starts at ${a} and has common difference ${d}. Find its ${term}th term.`,
          answer,
          `Use uₙ = a + (n − 1)d: u${term} = ${a} + (${term} − 1) × ${d} = ${answer}.`,
          "Sequences"
        );
      }

      if (lessonIndex === 2) {
        const start = 2 + (k % 8);
        const increase = 3 + (k % 5);

        return makeQuestion(
          `A spreadsheet value is ${start} and increases by ${increase}. What is the new value?`,
          start + increase,
          `Add the increase to the starting value: ${start} + ${increase} = ${start + increase}.`,
          "Technology applications"
        );
      }

      const initial = 100 + (k % 9) * 10;
      const factor = 1.1;
      const answer = initial * factor;

      return makeQuestion(
        `A quantity of ${initial} grows by 10% in one period. What is its value after one period?`,
        answer,
        `Growth factor = 1.10. New value = ${initial} × 1.10 = ${formatNumber(answer)}.`,
        "Exponentials"
      );
    }

    if (topicId === "C") {
      if (lessonIndex === 0) {
        const x1 = 1 + (k % 5);
        const x2 = x1 + 2;
        const y1 = 2 + (k % 4);
        const y2 = y1 + 6;
        const answer = (y2 - y1) / (x2 - x1);

        return makeQuestion(
          `Find the gradient of the line through (${x1}, ${y1}) and (${x2}, ${y2}).`,
          answer,
          `Gradient = (${y2} − ${y1})/(${x2} − ${x1}) = ${answer}.`,
          "Straight-line geometry"
        );
      }

      if (lessonIndex === 1) {
        const r = 2 + (k % 5);
        const h = 2 + (k % 4);
        const answer = Math.PI * r * r * h;

        return makeQuestion(
          `Find the volume of a cylinder with radius ${r} cm and height ${h} cm, to 2 decimal places.`,
          Number(answer.toFixed(2)),
          `V = πr²h = π × ${r}² × ${h} ≈ ${answer.toFixed(2)} cm³.`,
          "Area, surface area and volume",
          0.011
        );
      }

      if (lessonIndex === 2) {
        const r = 2 + (k % 5);
        const theta = 2;
        const answer = r * theta;

        return makeQuestion(
          `A sector has radius ${r} cm and angle 2 radians. Find its arc length.`,
          answer,
          `Use s = rθ: s = ${r} × 2 = ${answer} cm.`,
          "Circles, arcs and sectors"
        );
      }

      if (lessonIndex === 3) {
        const a = 3 + (k % 5);
        const b = 4;
        const answer = Math.sqrt(a * a + b * b);

        return makeQuestion(
          `A right-angled triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `By Pythagoras, c² = ${a}² + ${b}² = ${a * a + b * b}, so c ≈ ${answer.toFixed(3)}.`,
          "Right-angled trigonometry",
          0.0011
        );
      }

      const answer = 5;

      return makeQuestion(
        "A triangle has sides 3 and 4 with an included angle of 90°. Find the third side.",
        answer,
        `Use the cosine rule: c² = 3² + 4² − 2(3)(4)cos 90° = 25, so c = 5.`,
        "Trigonometry in applications"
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
          "Univariate data"
        );
      }

      if (lessonIndex === 1) {
        const x = 2 + (k % 6);
        const y = 2 * x + 1;

        return makeQuestion(
          `A data point lies on y = 2x + 1. Find y when x = ${x}.`,
          y,
          `Substitute x = ${x}: y = 2(${x}) + 1 = ${y}.`,
          "Bivariate data and regression"
        );
      }

      if (lessonIndex === 2) {
        const p = 2 + (k % 7);
        const answer = (10 - p) / 10;

        return makeQuestion(
          `An event has probability ${p}/10. Find the probability that it does not happen.`,
          Number(answer.toFixed(3)),
          `P(not A) = 1 − P(A) = 1 − ${p}/10 = ${formatNumber(answer)}.`,
          "Probability"
        );
      }

      if (lessonIndex === 3) {
        const nValue = 4 + (k % 5);
        const r = 1;
        const p = 0.5;
        const answer = combination(nValue, r) * p ** r * (1 - p) ** (nValue - r);

        return makeQuestion(
          `For X ~ B(${nValue}, 0.5), find P(X = 1), to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `Use P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ. Here P(X = 1) ≈ ${answer.toFixed(3)}.`,
          "Probability distributions",
          0.0011
        );
      }

      const mean = 10 + (k % 10);
      const sd = 2;
      const x = mean + sd;

      return makeQuestion(
        `A normal distribution has mean ${mean} and standard deviation ${sd}. Find the z-score for x = ${x}.`,
        1,
        `z = (x − μ)/σ = (${x} − ${mean})/${sd} = 1.`,
        "Inferential statistics"
      );
    }

    if (topicId === "E") {
      if (lessonIndex === 0) {
        const power = 2 + (k % 4);
        const x = 2;
        const answer = power * x ** (power - 1);

        return makeQuestion(
          `For f(x) = x^${power}, find f'(${x}).`,
          answer,
          `By the power rule, f'(x) = ${power}x^${power - 1}. Therefore f'(${x}) = ${answer}.`,
          "Rates of change"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 4);
        const x = 2;
        const answer = 2 * a * x;

        return makeQuestion(
          `Differentiate f(x) = ${a}x² and find f'(${x}).`,
          answer,
          `f'(x) = ${2 * a}x. Substituting x = ${x} gives ${answer}.`,
          "Differentiation techniques"
        );
      }

      if (lessonIndex === 2) {
        const a = 1 + (k % 5);

        return makeQuestion(
          `For f(x) = x² − ${2 * a}x + ${a * a}, find the x-coordinate of its stationary point.`,
          a,
          `f'(x) = 2x − ${2 * a}. Set f'(x) = 0: x = ${a}.`,
          "Stationary points and optimisation"
        );
      }

      if (lessonIndex === 3) {
        const power = 2 + (k % 4);

        return makeQuestion(
          `Find the coefficient of x^${power} in ∫ ${power}x^${power - 1} dx.`,
          1,
          `∫ ${power}x^${power - 1} dx = x^${power} + C, so the coefficient is 1.`,
          "Integration and accumulation"
        );
      }

      const lower = 1 + (k % 4);
      const upper = lower + 2;
      const answer = upper * upper - lower * lower;

      return makeQuestion(
        `Evaluate ∫ from ${lower} to ${upper} of 2x dx.`,
        answer,
        `An antiderivative of 2x is x². Evaluate ${upper}² − ${lower}² = ${answer}.`,
        "Calculus applications"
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
              Study the five syllabus topics, practise and track your progress on this device.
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
          IB Mathematics AI SL · Progress is saved on this device.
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
          <button class="math-button secondary" data-action="back">← All topics</button>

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

        <div class="math-step-list">${lessonRows}</div>

        <section class="math-assessment-box">
          <span class="math-topic-pill">End of topic</span>

          <h3>Final ${escapeHTML(topic.name)} assessment</h3>

          <p class="math-muted">
            30 questions sampled across the topic. Complete the lessons and practice rounds to unlock it.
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

          <h2 class="math-path-title">${escapeHTML(lesson.title)}</h2>

          <div class="math-explanation">${escapeHTML(lesson.explanation)}</div>

          <div class="math-feedback">
            <strong>Exam technique</strong>
            <p style="margin:5px 0 0">
              Show your method, use appropriate units, and explain what your answer means in the context of the question.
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
            <button class="math-button" data-action="topic-back">Return to topic</button>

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
        if (confirm("Reset all Mathematics AI SL progress, scores and saved mistakes?")) {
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
      console.error("IB Mathematics AI SL mount element was not found.");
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
      if (!confirm("Reset all Mathematics AI SL pathway progress?")) return;

      progress = freshProgress();
      saveProgress();

      if (mountElement) {
        renderPath();
      }
    }
  };

  function initialiseIfMounted() {
    const existing = document.querySelector("#ib-maths-ai-mount");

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
