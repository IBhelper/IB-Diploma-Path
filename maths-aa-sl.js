(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Analysis and Approaches SL
   * Connects to index.html through:
   * window.IBMathsAASL.open("#ib-maths-aa-mount")
   *
   * Features:
   * - Five mathematics topic areas
   * - Five lessons per topic
   * - Two practice rounds per lesson
   * - 20 questions per practice round
   * - 30 questions per topic assessment
   * - Sequential pathway unlocking
   * - Saved progress
   * - Mistakes collection and review
   *
   * Progress is stored locally in the student's browser.
   */

  const STORAGE_KEY = "ibhelper.mathsAA.sl.pathway.v1";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Sequences, series, exponents and algebraic methods",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Arithmetic sequences",
          explanation: `
            An arithmetic sequence is a sequence in which the difference
            between consecutive terms is constant.

            This constant is called the common difference, d.

            The nth term is:

            uₙ = a + (n − 1)d

            where a is the first term.

            Example:

            4, 7, 10, 13, ...

            The first term is 4 and the common difference is 3.

            The 10th term is:

            u₁₀ = 4 + 9 × 3 = 31

            The sum of the first n terms is:

            Sₙ = n/2 × [2a + (n − 1)d]
          `
        },
        {
          title: "Geometric sequences",
          explanation: `
            A geometric sequence has a constant ratio between consecutive
            terms. This ratio is called the common ratio, r.

            The nth term is:

            uₙ = arⁿ⁻¹

            Example:

            3, 6, 12, 24, ...

            The first term is 3 and the common ratio is 2.

            The 5th term is:

            u₅ = 3 × 2⁴ = 48

            For r ≠ 1, the sum of the first n terms is:

            Sₙ = a(1 − rⁿ)/(1 − r)
          `
        },
        {
          title: "Financial mathematics",
          explanation: `
            Compound interest is calculated by applying interest to the
            current balance, including interest already earned.

            The compound interest model is:

            A = P(1 + r)ⁿ

            where:
            P is the initial amount,
            r is the interest rate per period,
            n is the number of periods.

            Example:

            An investment of 1000 grows by 5% each year for 2 years.

            A = 1000 × 1.05²
              = 1102.50

            Depreciation can be modelled using:

            A = P(1 − r)ⁿ
          `
        },
        {
          title: "Exponents and logarithms",
          explanation: `
            Exponents describe repeated multiplication.

            Important laws include:

            aᵐ × aⁿ = aᵐ⁺ⁿ

            aᵐ ÷ aⁿ = aᵐ⁻ⁿ

            (aᵐ)ⁿ = aᵐⁿ

            A logarithm is the inverse of an exponential expression.

            If:

            aˣ = b

            then:

            logₐ(b) = x

            Example:

            2ˣ = 32

            Therefore x = 5, because 2⁵ = 32.
          `
        },
        {
          title: "Binomial expansion",
          explanation: `
            The binomial theorem allows us to expand expressions of the form:

            (a + b)ⁿ

            For example:

            (x + 2)²
            = x² + 4x + 4

            The coefficients in a binomial expansion can be found using
            combinations.

            The coefficient of the term containing xʳ in (1 + x)ⁿ is:

            ⁿCᵣ = n! / [r!(n − r)!]

            Remember that the powers of the first term decrease while
            the powers of the second term increase.
          `
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Functions, graphs, transformations and equations",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Understanding functions",
          explanation: `
            A function maps each permitted input to exactly one output.

            We often write:

            f(x) = 2x + 3

            To calculate f(4), substitute x = 4:

            f(4) = 2(4) + 3 = 11

            The domain is the set of permitted input values.

            The range is the set of possible output values.

            Function notation helps us describe relationships between
            variables clearly.
          `
        },
        {
          title: "Linear functions",
          explanation: `
            A straight line can be written as:

            y = mx + c

            where m is the gradient and c is the y-intercept.

            The gradient between two points is:

            m = (y₂ − y₁)/(x₂ − x₁)

            Example:

            Consider y = 3x + 2.

            Its gradient is 3 and its y-intercept is 2.

            A positive gradient means the line rises from left to right.
          `
        },
        {
          title: "Quadratic functions",
          explanation: `
            A quadratic function has the form:

            f(x) = ax² + bx + c

            Its graph is a parabola.

            The x-intercepts can be found by solving:

            ax² + bx + c = 0

            The quadratic formula is:

            x = [−b ± √(b² − 4ac)]/(2a)

            The axis of symmetry is:

            x = −b/(2a)

            If a is positive, the parabola opens upwards.
            If a is negative, it opens downwards.
          `
        },
        {
          title: "Composite and inverse functions",
          explanation: `
            Composite functions combine two functions.

            If f(x) = 2x and g(x) = x + 3:

            f(g(x)) = 2(x + 3)
                    = 2x + 6

            The inverse function reverses the action of the original
            function.

            To find an inverse:

            1. Write y = f(x).
            2. Rearrange to make x the subject.
            3. Swap x and y.

            A function must be one-to-one on its domain to have an
            inverse function.
          `
        },
        {
          title: "Exponential and logarithmic functions",
          explanation: `
            An exponential function can be written as:

            f(x) = a × bˣ

            where b is positive and b ≠ 1.

            If b is greater than 1, the function increases.

            If 0 < b < 1, the function decreases.

            Logarithmic functions are inverses of exponential functions.

            For example:

            y = 2ˣ

            has inverse:

            y = log₂(x)

            Their graphs are reflections of one another in the line y = x.
          `
        }
      ]
    },

    {
      id: "C",
      name: "Geometry and trigonometry",
      subtitle: "Angles, triangles, trigonometric ratios and geometry",
      color: "#c5dce9",
      lessons: [
        {
          title: "Right-angled triangles",
          explanation: `
            The Pythagorean theorem states:

            a² + b² = c²

            where c is the hypotenuse.

            Trigonometric ratios are:

            sin θ = opposite / hypotenuse

            cos θ = adjacent / hypotenuse

            tan θ = opposite / adjacent

            Remember SOH CAH TOA.

            These ratios allow us to calculate missing sides and angles
            in right-angled triangles.
          `
        },
        {
          title: "The sine rule",
          explanation: `
            The sine rule connects sides and opposite angles in any
            triangle.

            a/sin A = b/sin B = c/sin C

            It is useful when you know:

            - Two angles and one side, or
            - Two sides and an angle opposite one of them.

            The angles in a triangle add up to 180°.

            Always make sure your calculator is in the correct angle mode.
          `
        },
        {
          title: "The cosine rule",
          explanation: `
            The cosine rule is useful when you know two sides and the
            included angle, or all three sides.

            a² = b² + c² − 2bc cos A

            Example:

            If b = 3, c = 4 and A = 90°:

            a² = 3² + 4² − 2(3)(4)cos 90°

            a² = 9 + 16

            a = 5

            The cosine rule is a generalisation of Pythagoras' theorem.
          `
        },
        {
          title: "Trigonometric graphs",
          explanation: `
            The basic trigonometric functions are sine, cosine and tangent.

            For y = sin x:

            - The period is 360° or 2π radians.
            - The maximum value is 1.
            - The minimum value is −1.

            For y = cos x, the maximum is also 1 and the minimum is −1.

            For y = tan x, the period is 180° or π radians.

            Transformations can change the amplitude, period and position
            of these graphs.
          `
        },
        {
          title: "Radians and arc length",
          explanation: `
            Radians are another way to measure angles.

            A full revolution is 2π radians.

            To convert degrees to radians:

            radians = degrees × π/180

            To convert radians to degrees:

            degrees = radians × 180/π

            Arc length is:

            s = rθ

            Sector area is:

            A = 1/2 r²θ

            These two formulas require θ to be measured in radians.
          `
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and probability",
      subtitle: "Data, probability, distributions and statistical reasoning",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Describing data",
          explanation: `
            Measures of central tendency describe the centre of a data set.

            Mean = sum of values / number of values

            Median is the middle value after arranging the data in order.

            Mode is the most frequently occurring value.

            Measures of spread include:

            Range = maximum − minimum

            Interquartile range = Q₃ − Q₁

            Standard deviation describes how spread out the data are
            around the mean.
          `
        },
        {
          title: "Correlation and regression",
          explanation: `
            Correlation describes the strength and direction of a linear
            relationship between two variables.

            The correlation coefficient r lies between −1 and 1.

            - r close to 1: strong positive linear correlation.
            - r close to −1: strong negative linear correlation.
            - r close to 0: little or no linear correlation.

            A regression line can be used to model a relationship.

            Correlation does not prove causation.
          `
        },
        {
          title: "Probability rules",
          explanation: `
            Probability measures how likely an event is.

            The probability of an event lies between 0 and 1.

            For complementary events:

            P(not A) = 1 − P(A)

            For mutually exclusive events:

            P(A or B) = P(A) + P(B)

            For independent events:

            P(A and B) = P(A) × P(B)

            A tree diagram can help organise multi-stage probability
            problems.
          `
        },
        {
          title: "Discrete random variables",
          explanation: `
            A discrete random variable takes separate, countable values.

            Its probability distribution lists each possible value and
            its probability.

            The expected value is:

            E(X) = Σ[x × P(X = x)]

            The probabilities in a complete distribution must add up
            to 1.

            Expected value describes the long-run average outcome.
          `
        },
        {
          title: "The normal distribution",
          explanation: `
            The normal distribution is a continuous, symmetric,
            bell-shaped distribution.

            It is described by:

            - Mean μ
            - Standard deviation σ

            The standard normal variable is:

            Z = (X − μ)/σ

            Approximately:

            68% of values lie within 1 standard deviation of the mean.

            95% lie within 2 standard deviations.

            99.7% lie within 3 standard deviations.

            Use your calculator's normal distribution functions for
            probability calculations.
          `
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Limits, differentiation, gradients and integration",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Introduction to differentiation",
          explanation: `
            Differentiation finds the gradient of a curve.

            The derivative of xⁿ is:

            d/dx(xⁿ) = nxⁿ⁻¹

            Examples:

            d/dx(x²) = 2x

            d/dx(x³) = 3x²

            A constant has derivative zero.

            If f(x) = 3x² + 2x + 5:

            f'(x) = 6x + 2
          `
        },
        {
          title: "Differentiating functions",
          explanation: `
            Differentiate each term separately.

            For example:

            f(x) = 4x³ − 2x² + 7x − 6

            f'(x) = 12x² − 4x + 7

            The derivative can be used to find the gradient at a
            particular point.

            At x = 2:

            f'(2) = 12(4) − 8 + 7 = 47
          `
        },
        {
          title: "Stationary points",
          explanation: `
            A stationary point occurs when the gradient is zero.

            To find stationary points:

            1. Differentiate the function.
            2. Set f'(x) = 0.
            3. Solve for x.
            4. Substitute into the original function to find y.

            The second derivative can help classify the point.

            If f''(x) is positive, the stationary point is a local minimum.

            If f''(x) is negative, it is a local maximum.
          `
        },
        {
          title: "Introduction to integration",
          explanation: `
            Integration is the reverse process of differentiation.

            The power rule for integration is:

            ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C

            for n ≠ −1.

            Example:

            ∫3x² dx = x³ + C

            C is the constant of integration.

            For a definite integral, substitute the upper and lower
            limits and subtract:

            ∫ₐᵇ f(x) dx = F(b) − F(a)
          `
        },
        {
          title: "Areas under curves",
          explanation: `
            A definite integral can represent the signed area between
            a curve and the x-axis.

            For a function f(x):

            Area = ∫ₐᵇ f(x) dx

            If the graph is below the x-axis, the integral is negative.

            If you need total geometric area, split the interval at any
            x-intercepts and make the areas positive.

            Always check whether a question asks for signed area or
            total area.
          `
        }
      ]
    }
  ];

  const lessonNames = topics.flatMap(topic =>
    topic.lessons.map((lesson, index) => ({
      topic: topic.id,
      lesson: index,
      title: lesson.title
    }))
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
      if (!saved || typeof saved !== "object") return freshProgress();

      return {
        ...freshProgress(),
        ...saved,
        completed: Array.isArray(saved.completed) ? saved.completed : [],
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [],
        scores: saved.scores || {}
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
  let mistakeReview = false;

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

  function makeQuestion(prompt, answer, explanation, unit) {
    const correct = Number(answer);
    const offsets = [1, -1, 2, -2, 3, -3, 5, -5, 10, -10];
    const options = [correct];

    for (const offset of shuffle(offsets)) {
      const candidate = Number((correct + offset).toFixed(3));
      if (!options.some(value => Math.abs(value - candidate) < 0.0001)) {
        options.push(candidate);
      }
      if (options.length === 4) break;
    }

    const shuffled = shuffle(options);

    return {
      prompt,
      answer: correct,
      explanation,
      unit,
      choices: shuffled.map(formatNumber),
      correctIndex: shuffled.findIndex(value => value === correct)
    };
  }

  /*
   * Original question generators.
   * Each topic has several question patterns. Numbers vary between
   * questions so practice rounds are not simply repeated copies.
   */

  function generateQuestion(topicId, pattern, n) {
    const k = n + 1;

    if (topicId === "A") {
      switch (pattern % 5) {
        case 0: {
          const a = 2 + (k % 7);
          const d = 2 + (k % 5);
          const term = 4 + (k % 8);
          const answer = a + (term - 1) * d;
          return makeQuestion(
            `An arithmetic sequence starts at ${a} and has common difference ${d}. Find its ${term}th term.`,
            answer,
            `Use uₙ = a + (n − 1)d. Therefore u${term} = ${a} + (${term} − 1) × ${d} = ${answer}.`,
            "Arithmetic sequences"
          );
        }
        case 1: {
          const a = 2 + (k % 5);
          const r = 2;
          const term = 3 + (k % 4);
          const answer = a * Math.pow(r, term - 1);
          return makeQuestion(
            `A geometric sequence begins with ${a} and has common ratio ${r}. Find its ${term}th term.`,
            answer,
            `Use uₙ = arⁿ⁻¹. So u${term} = ${a} × ${r}⁽${term}⁻¹⁾ = ${answer}.`,
            "Geometric sequences"
          );
        }
        case 2: {
          const principal = 100 * (2 + (k % 8));
          const rate = 0.1;
          const years = 2 + (k % 4);
          const answer = principal * Math.pow(1 + rate, years);
          return makeQuestion(
            `An amount of ${principal} earns 10% compound interest each year. Find its value after ${years} years, to 2 decimal places.`,
            Number(answer.toFixed(2)),
            `Use A = P(1 + r)ⁿ = ${principal}(1.1)⁽${years}⁾ = ${answer.toFixed(2)}.`,
            "Compound interest"
          );
        }
        case 3: {
          const base = 2;
          const power = 3 + (k % 5);
          return makeQuestion(
            `Solve 2ˣ = ${Math.pow(base, power)}. Find x.`,
            power,
            `Since ${base}⁽${power}⁾ = ${Math.pow(base, power)}, x = ${power}.`,
            "Exponents"
          );
        }
        default: {
          const power = 2 + (k % 5);
          const answer = (power * (power - 1)) / 2;
          return makeQuestion(
            `What is the coefficient of x² in the expansion of (1 + x)${toSuperscript(power)}?`,
            answer,
            `The coefficient is ⁿC₂ = n(n − 1)/2 = ${power} × ${power - 1}/2 = ${answer}.`,
            "Binomial expansion"
          );
        }
      }
    }

    if (topicId === "B") {
      switch (pattern % 5) {
        case 0: {
          const a = 2 + (k % 6);
          const b = 1 + (k % 7);
          const x = 2 + (k % 5);
          const answer = a * x + b;
          return makeQuestion(
            `If f(x) = ${a}x + ${b}, find f(${x}).`,
            answer,
            `Substitute x = ${x}: f(${x}) = ${a} × ${x} + ${b} = ${answer}.`,
            "Function notation"
          );
        }
        case 1: {
          const x1 = 1 + (k % 4);
          const gradient = 2 + (k % 5);
          const intercept = 1 + (k % 6);
          const x2 = x1 + 3;
          const y1 = gradient * x1 + intercept;
          const y2 = gradient * x2 + intercept;
          const answer = (y2 - y1) / (x2 - x1);
          return makeQuestion(
            `A straight line passes through (${x1}, ${y1}) and (${x2}, ${y2}). Find its gradient.`,
            answer,
            `Gradient = (${y₂} − ${y1})/(${x2} − ${x1}) = ${answer}.`,
            "Linear functions"
          );
        }
        case 2: {
          const root1 = 1 + (k % 5);
          const root2 = root1 + 2;
          const answer = root1 + root2;
          return makeQuestion(
            `A quadratic has roots ${root1} and ${root2}. What is the sum of its roots?`,
            answer,
            `Add the roots: ${root1} + ${root2} = ${answer}.`,
            "Quadratic functions"
          );
        }
        case 3: {
          const a = 2 + (k % 5);
          const b = 1 + (k % 4);
          const x = 2 + (k % 5);
          const answer = a * (x + b);
          return makeQuestion(
            `Let f(x) = ${a}x and g(x) = x + ${b}. Find f(g(${x})).`,
            answer,
            `First g(${x}) = ${x} + ${b} = ${x + b}. Then f(${x + b}) = ${a} × ${x + b} = ${answer}.`,
            "Composite functions"
          );
        }
        default: {
          const power = 2 + (k % 5);
          return makeQuestion(
            `Solve 3ˣ = ${Math.pow(3, power)}.`,
            power,
            `Since 3⁽${power}⁾ = ${Math.pow(3, power)}, x = ${power}.`,
            "Exponential functions"
          );
        }
      }
    }

    if (topicId === "C") {
      switch (pattern % 5) {
        case 0: {
          const a = 3 + (k % 5);
          const b = 4;
          const answer = Math.sqrt(a * a + b * b);
          return makeQuestion(
            `A right-angled triangle has shorter sides ${a} and ${b}. Find the hypotenuse to 3 decimal places.`,
            Number(answer.toFixed(3)),
            `Use Pythagoras: c² = ${a}² + ${b}² = ${a * a + b * b}. Therefore c = ${answer.toFixed(3)}.`,
            "Pythagoras"
          );
        }
        case 1: {
          const answer = 180 - (30 + 40 + (k % 4) * 5);
          return makeQuestion(
            `Two angles in a triangle are ${30 + (k % 4) * 5}° and ${40 + (k % 4) * 5}°. Find the third angle.`,
            answer,
            `Angles in a triangle add to 180°. Subtract the two known angles from 180° to get ${answer}°.`,
            "Triangle angles"
          );
        }
        case 2: {
          const answer = 5 + (k % 6);
          const b = 3;
          const c = 4;
          const angle = 90;
          const result = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(angle * Math.PI / 180));
          return makeQuestion(
            `Two sides of a triangle are 3 and 4, with an included angle of 90°. Find the opposite side.`,
            Number(result.toFixed(3)),
            `Use the cosine rule: a² = 3² + 4² − 2(3)(4)cos 90° = 25. Thus a = 5.`,
            "Cosine rule"
          );
        }
        case 3: {
          const angle = 30 + (k % 4) * 15;
          const answer = Number(Math.sin(angle * Math.PI / 180).toFixed(3));
          return makeQuestion(
            `Find sin(${angle}°), to 3 decimal places. Make sure your calculator is in degree mode.`,
            answer,
            `sin(${angle}°) ≈ ${answer}.`,
            "Trigonometric ratios"
          );
        }
        default: {
          const radius = 2 + (k % 6);
          const theta = 2;
          const answer = radius * theta;
          return makeQuestion(
            `A sector has radius ${radius} cm and angle 2 radians. Find its arc length.`,
            answer,
            `Use s = rθ = ${radius} × 2 = ${answer} cm.`,
            "Arc length"
          );
        }
      }
    }

    if (topicId === "D") {
      switch (pattern % 5) {
        case 0: {
          const a = 2 + (k % 5);
          const b = a + 2;
          const c = b + 2;
          const d = c + 2;
          const answer = (a + b + c + d) / 4;
          return makeQuestion(
            `Find the mean of ${a}, ${b}, ${c} and ${d}.`,
            answer,
            `Mean = (${a} + ${b} + ${c} + ${d}) ÷ 4 = ${answer}.`,
            "Mean"
          );
        }
        case 1: {
          const answer = 1 + (k % 8);
          const x = answer;
          return makeQuestion(
            `A data set is 2, 4, ${x + 4}, 8, 10. What is its median?`,
            8,
            `The values are already in order. The middle (third) value is ${x + 4}.`,
            "Median"
          );
        }
        case 2: {
          const p = 2 + (k % 7);
          const total = 10;
          const answer = (total - p) / total;
          return makeQuestion(
            `An event has probability ${p}/10. Find the probability that it does not happen.`,
            Number(answer.toFixed(3)),
            `P(not A) = 1 − P(A) = 1 − ${p}/10 = ${formatNumber(answer)}.`,
            "Complementary probability"
          );
        }
        case 3: {
          const p = 0.2 + (k % 4) * 0.1;
          const q = 0.5;
          const answer = p * q;
          return makeQuestion(
            `Two independent events have probabilities ${p.toFixed(1)} and ${q}. Find the probability that both occur.`,
            Number(answer.toFixed(3)),
            `For independent events, multiply: ${p.toFixed(1)} × ${q} = ${answer.toFixed(3)}.`,
            "Independent events"
          );
        }
        default: {
          const mean = 10 + (k % 10);
          const sd = 2;
          const x = mean + sd;
          const answer = 0.5;
          return makeQuestion(
            `A normal distribution has mean ${mean} and standard deviation ${sd}. What is the z-score for x = ${x}?`,
            answer,
            `z = (x − μ)/σ = (${x} − ${mean})/${sd} = 0.5.`,
            "Standardising"
          );
        }
      }
    }

    if (topicId === "E") {
      switch (pattern % 5) {
        case 0: {
          const power = 2 + (k % 5);
          const x = 2;
          const answer = power * Math.pow(x, power - 1);
          return makeQuestion(
            `Differentiate f(x) = x${toSuperscript(power)} and find f'(${x}).`,
            answer,
            `The power rule gives f'(x) = ${power}x${toSuperscript(power - 1)}. At x = ${x}, the answer is ${answer}.`,
            "Differentiation"
          );
        }
        case 1: {
          const a = 2 + (k % 5);
          const b = 1 + (k % 4);
          const x = 2;
          const answer = 2 * a * x + b;
          return makeQuestion(
            `Differentiate f(x) = ${a}x² + ${b}x and find f'(${x}).`,
            answer,
            `f'(x) = ${2 * a}x + ${b}. Substituting x = ${x} gives ${answer}.`,
            "Differentiating polynomials"
          );
        }
        case 2: {
          const a = 1 + (k % 5);
          const answer = -a;
          return makeQuestion(
            `For f(x) = −${a}x² + 4x, what is the second derivative f''(x)?`,
            -2 * a,
            `First derivative: f'(x) = −${2 * a}x + 4. Second derivative: f''(x) = −${2 * a}.`,
            "Second derivatives"
          );
        }
        case 3: {
          const power = 2 + (k % 5);
          const answer = 1;
          return makeQuestion(
            `Evaluate the indefinite integral ∫${power}x${toSuperscript(power - 1)} dx.`,
            1,
            `Increase the power by 1 and divide by the new power: ∫${power}x${toSuperscript(power - 1)} dx = x${toSuperscript(power)} + C. The coefficient is 1.`,
            "Integration"
          );
        }
        default: {
          const a = 1 + (k % 5);
          const b = 2 + (k % 4);
          const answer = (b * b) - (a * a);
          return makeQuestion(
            `Find ∫ₐᵇ 2x dx where the lower limit is ${a} and the upper limit is ${b}.`,
            answer,
            `An antiderivative of 2x is x². Evaluate b² − a² = ${b}² − ${a}² = ${answer}.`,
            "Definite integration"
          );
        }
      }
    }

    return makeQuestion("What is 2 + 2?", 4, "2 + 2 = 4.", "Mathematics");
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
    return String(number).split("").map(char => digits[char] || char).join("");
  }

  function getNodeList() {
    const result = [];

    topics.forEach(topic => {
      topic.lessons.forEach((lesson, index) => {
        result.push({
          id: `${topic.id}-${index}-lesson`,
          topic: topic.id,
          lessonIndex: index,
          type: "lesson",
          title: lesson.title,
          subtitle: "Learn the key ideas"
        });

        result.push({
          id: `${topic.id}-${index}-practice-1`,
          topic: topic.id,
          lessonIndex: index,
          type: "practice",
          round: 1,
          title: "Practice round 1",
          subtitle: "20 questions"
        });

        result.push({
          id: `${topic.id}-${index}-practice-2`,
          topic: topic.id,
          lessonIndex: index,
          type: "practice",
          round: 2,
          title: "Practice round 2",
          subtitle: "20 questions"
        });
      });

      result.push({
        id: `${topic.id}-assessment`,
        topic: topic.id,
        type: "assessment",
        title: `${topic.name} assessment`,
        subtitle: "30 questions"
      });
    });

    return result;
  }

  const allNodes = getNodeList();

  function isComplete(id) {
    return progress.completed.includes(id);
  }

  function isUnlocked(index) {
    if (index === 0) return true;
    return isComplete(allNodes[index - 1].id);
  }

  function completionPercentage() {
    return Math.round((progress.completed.length / allNodes.length) * 100);
  }

  function topicCompletion(topicId) {
    const nodes = allNodes.filter(node => node.topic === topicId);
    const done = nodes.filter(node => isComplete(node.id)).length;
    return Math.round((done / nodes.length) * 100);
  }

  function getTopic(topicId) {
    return topics.find(topic => topic.id === topicId);
  }

  function getNodeIndex(nodeId) {
    return allNodes.findIndex(node => node.id === nodeId);
  }

  function markComplete(nodeId) {
    if (!isComplete(nodeId)) {
      progress.completed.push(nodeId);
      saveProgress();
    }
  }

  function addMistake(question, selectedAnswer) {
    const record = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      prompt: question.prompt,
      answer: question.answer,
      explanation: question.explanation,
      selectedAnswer: selectedAnswer,
      unit: question.unit,
      topic: activeNode?.topic || "A",
      date: new Date().toISOString()
    };

    progress.mistakes.unshift(record);

    // Keep the most recent 300 mistakes.
    progress.mistakes = progress.mistakes.slice(0, 300);
    saveProgress();
  }

  function injectStyles() {
    if (document.getElementById("ib-maths-aa-styles")) return;

    const style = document.createElement("style");
    style.id = "ib-maths-aa-styles";
    style.textContent = `
      #ib-maths-aa-mount {
        color: #383447;
        font-family: Nunito, sans-serif;
      }

      #ib-maths-aa-mount * {
        box-sizing: border-box;
      }

      #ib-maths-aa-mount h1,
      #ib-maths-aa-mount h2,
      #ib-maths-aa-mount h3,
      #ib-maths-aa-mount .math-path-title {
        font-family: "Patrick Hand", cursive;
        font-weight: 400;
      }

      #ib-maths-aa-mount .math-wrap {
        max-width: 900px;
        margin: 0 auto;
      }

      #ib-maths-aa-mount .math-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin: 12px 0 20px;
      }

      #ib-maths-aa-mount .math-progress-card,
      #ib-maths-aa-mount .math-panel {
        background: #fff;
        border: 1px solid #eee7ed;
        border-radius: 18px;
        padding: 18px;
        margin-bottom: 16px;
      }

      #ib-maths-aa-mount .math-progress-track {
        height: 10px;
        border-radius: 20px;
        background: #f0eaf0;
        overflow: hidden;
        margin-top: 10px;
      }

      #ib-maths-aa-mount .math-progress-fill {
        height: 100%;
        background: #bd83a5;
        border-radius: inherit;
        transition: width .25s ease;
      }

      #ib-maths-aa-mount .math-muted {
        color: #777286;
        font-size: .94rem;
      }

      #ib-maths-aa-mount .math-path-title {
        font-size: 2rem;
        margin: 8px 0 2px;
      }

      #ib-maths-aa-mount .math-topic {
        margin: 26px 0 34px;
      }

      #ib-maths-aa-mount .math-topic-heading {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 12px;
      }

      #ib-maths-aa-mount .math-topic-letter {
        width: 42px;
        height: 42px;
        flex: 0 0 42px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        font-weight: 900;
        font-size: 1.15rem;
      }

      #ib-maths-aa-mount .math-topic-heading h3 {
        font-size: 1.55rem;
        margin: 0;
      }

      #ib-maths-aa-mount .math-topic-heading p {
        margin: 2px 0 0;
        color: #777286;
        font-size: .88rem;
      }

      #ib-maths-aa-mount .math-path {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 0;
      }

      #ib-maths-aa-mount .math-node-wrap {
        width: 100%;
        display: flex;
        justify-content: center;
        position: relative;
        min-height: 82px;
      }

      #ib-maths-aa-mount .math-node-wrap:nth-child(4n + 1) {
        transform: translateX(-58px);
      }

      #ib-maths-aa-mount .math-node-wrap:nth-child(4n + 3) {
        transform: translateX(58px);
      }

      #ib-maths-aa-mount .math-node {
        border: 0;
        width: 66px;
        height: 66px;
        border-radius: 50%;
        background: #876b91;
        color: #fff;
        cursor: pointer;
        font-size: 1.35rem;
        font-weight: 900;
        box-shadow: 0 5px 0 rgba(56,52,71,.13);
        transition: transform .15s ease, filter .15s ease;
      }

      #ib-maths-aa-mount .math-node:hover:not(:disabled) {
        transform: translateY(-3px);
        filter: brightness(1.05);
      }

      #ib-maths-aa-mount .math-node.lesson {
        background: #bd83a5;
      }

      #ib-maths-aa-mount .math-node.practice {
        background: #876b91;
      }

      #ib-maths-aa-mount .math-node.assessment {
        background: #d3a94d;
      }

      #ib-maths-aa-mount .math-node.completed {
        background: #7d9e89;
      }

      #ib-maths-aa-mount .math-node:disabled {
        background: #d8d2dc;
        color: #8c8493;
        cursor: not-allowed;
        box-shadow: 0 4px 0 rgba(56,52,71,.07);
      }

      #ib-maths-aa-mount .math-node-label {
        position: absolute;
        top: 20px;
        width: 155px;
        font-size: .82rem;
        line-height: 1.2;
        color: #777286;
      }

      #ib-maths-aa-mount .math-node-wrap:nth-child(odd) .math-node-label {
        left: calc(50% + 45px);
        text-align: left;
      }

      #ib-maths-aa-mount .math-node-wrap:nth-child(even) .math-node-label {
        right: calc(50% + 45px);
        text-align: right;
      }

      #ib-maths-aa-mount .math-button {
        border: 0;
        border-radius: 12px;
        padding: 11px 17px;
        background: #876b91;
        color: white;
        font: inherit;
        font-weight: 800;
        cursor: pointer;
      }

      #ib-maths-aa-mount .math-button.secondary {
        background: #f1eaf2;
        color: #55455f;
      }

      #ib-maths-aa-mount .math-button:disabled {
        opacity: .5;
        cursor: not-allowed;
      }

      #ib-maths-aa-mount .math-actions {
        display: flex;
        gap: 9px;
        flex-wrap: wrap;
        margin-top: 18px;
      }

      #ib-maths-aa-mount .math-explanation {
        white-space: pre-line;
        line-height: 1.8;
        color: #494456;
        font-size: 1rem;
      }

      #ib-maths-aa-mount .math-question {
        font-size: 1.12rem;
        line-height: 1.6;
        font-weight: 800;
        margin: 18px 0;
      }

      #ib-maths-aa-mount .math-choice {
        display: block;
        width: 100%;
        text-align: left;
        padding: 13px 15px;
        margin: 9px 0;
        border: 1px solid #eee7ed;
        background: #fff;
        border-radius: 12px;
        color: #383447;
        font: inherit;
        cursor: pointer;
      }

      #ib-maths-aa-mount .math-choice:hover:not(:disabled) {
        border-color: #bd83a5;
        background: #fcf7fa;
      }

      #ib-maths-aa-mount .math-choice.correct {
        border-color: #7d9e89;
        background: #edf5ef;
      }

      #ib-maths-aa-mount .math-choice.incorrect {
        border-color: #d49a9a;
        background: #fbefef;
      }

      #ib-maths-aa-mount .math-feedback {
        border-radius: 12px;
        padding: 14px;
        margin-top: 15px;
        line-height: 1.6;
        background: #f5f0f6;
      }

      #ib-maths-aa-mount .math-feedback.good {
        background: #edf5ef;
      }

      #ib-maths-aa-mount .math-feedback.bad {
        background: #fbefef;
      }

      #ib-maths-aa-mount .math-question-count {
        color: #777286;
        font-weight: 800;
        font-size: .9rem;
      }

      #ib-maths-aa-mount .math-stat-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        margin: 14px 0;
      }

      #ib-maths-aa-mount .math-stat {
        background: #f8f4f8;
        border-radius: 13px;
        padding: 12px;
        text-align: center;
      }

      #ib-maths-aa-mount .math-stat strong {
        display: block;
        font-size: 1.4rem;
      }

      #ib-maths-aa-mount .math-mistake {
        border-bottom: 1px solid #eee7ed;
        padding: 14px 0;
      }

      #ib-maths-aa-mount .math-mistake:last-child {
        border-bottom: 0;
      }

      #ib-maths-aa-mount .math-small {
        font-size: .85rem;
        color: #777286;
      }

      @media (max-width: 540px) {
        #ib-maths-aa-mount .math-node-wrap:nth-child(4n + 1) {
          transform: translateX(-35px);
        }

        #ib-maths-aa-mount .math-node-wrap:nth-child(4n + 3) {
          transform: translateX(35px);
        }

        #ib-maths-aa-mount .math-node-label {
          width: 115px;
          font-size: .75rem;
        }

        #ib-maths-aa-mount .math-node-wrap:nth-child(odd) .math-node-label {
          left: calc(50% + 39px);
        }

        #ib-maths-aa-mount .math-node-wrap:nth-child(even) .math-node-label {
          right: calc(50% + 39px);
        }

        #ib-maths-aa-mount .math-stat-grid {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderPath() {
    currentView = "path";
    activeNode = null;
    quiz = null;
    mistakeReview = false;

    const percent = completionPercentage();

    let html = `
      <div class="math-wrap">
        <div class="math-topbar">
          <div>
            <div class="math-muted">IB Diploma Path · Mathematics AA · SL</div>
            <h2 class="math-path-title">Your learning pathway</h2>
            <div class="math-muted">Work through each circle to build your skills.</div>
          </div>
          <button class="math-button secondary" data-action="mistakes">
            Review mistakes (${progress.mistakes.length})
          </button>
        </div>

        <div class="math-progress-card">
          <strong>Overall pathway progress</strong>
          <span style="float:right;font-weight:900">${percent}%</span>
          <div class="math-progress-track">
            <div class="math-progress-fill" style="width:${percent}%"></div>
          </div>
          <div class="math-muted" style="margin-top:8px">
            ${progress.completed.length} of ${allNodes.length} steps completed
          </div>
        </div>
    `;

    topics.forEach(topic => {
      const topicPercent = topicCompletion(topic.id);
      const topicNodes = allNodes.filter(node => node.topic === topic.id);

      html += `
        <section class="math-topic">
          <div class="math-topic-heading">
            <div class="math-topic-letter" style="background:${topic.color}">
              ${topic.id}
            </div>
            <div style="flex:1">
              <h3>${escapeHTML(topic.name)}</h3>
              <p>${escapeHTML(topic.subtitle)}</p>
            </div>
            <strong>${topicPercent}%</strong>
          </div>

          <div class="math-progress-track">
            <div class="math-progress-fill" style="width:${topicPercent}%"></div>
          </div>

          <div class="math-path">
      `;

      topicNodes.forEach(node => {
        const index = getNodeIndex(node.id);
        const complete = isComplete(node.id);
        const unlocked = isUnlocked(index);
        const symbol = complete ? "✓" :
          node.type === "lesson" ? "📖" :
          node.type === "assessment" ? "★" : "✎";

        html += `
          <div class="math-node-wrap">
            <button
              class="math-node ${node.type} ${complete ? "completed" : ""}"
              data-action="open-node"
              data-node="${node.id}"
              ${unlocked ? "" : "disabled"}
              aria-label="${escapeHTML(node.title)}"
              title="${escapeHTML(node.title)}"
            >${symbol}</button>
            <div class="math-node-label">
              <strong>${escapeHTML(node.title)}</strong><br>
              <span>${complete ? "Completed" : unlocked ? node.subtitle : "Locked"}</span>
            </div>
          </div>
        `;
      });

      html += `
          </div>
        </section>
      `;
    });

    html += `
        <div class="math-panel">
          <h3>Keep going!</h3>
          <p class="math-muted">
            Your completed steps and mistakes are saved in this browser.
            You can return to your pathway whenever you like.
          </p>
          <div class="math-actions">
            <button class="math-button secondary" data-action="reset-confirm">
              Reset pathway progress
            </button>
          </div>
        </div>
      </div>
    `;

    mountElement.innerHTML = html;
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
          <button class="math-button secondary" data-action="back">← Pathway</button>
          <span class="math-muted">Topic ${topic.id} · Lesson ${node.lessonIndex + 1} of 5</span>
        </div>

        <div class="math-panel">
          <div class="math-muted">${escapeHTML(topic.name)}</div>
          <h2 class="math-path-title">${escapeHTML(lesson.title)}</h2>
          <div class="math-explanation">${escapeHTML(lesson.explanation)}</div>

          <div class="math-feedback">
            <strong>Learning tip</strong>
            <p style="margin:5px 0 0">
              Write down the key formula and try a worked example yourself
              before moving on to the practice questions.
            </p>
          </div>

          <div class="math-actions">
            <button class="math-button" data-action="complete-lesson">
              I've studied this lesson →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function startQuiz(node, count, isAssessment = false, questionsOverride = null) {
    currentView = "quiz";
    activeNode = node;
    mistakeReview = false;

    const patternStart = node.lessonIndex || 0;
    const questions = questionsOverride || Array.from({ length: count }, (_, index) =>
      generateQuestion(node.topic, patternStart + index, index + (node.round || 1) * 11)
    );

    quiz = {
      node,
      questions,
      index: 0,
      correct: 0,
      answered: false,
      selected: null,
      isAssessment,
      isMistakeReview: false
    };

    renderQuestion();
  }

  function renderQuestion() {
    if (!quiz) return;

    if (quiz.index >= quiz.questions.length) {
      finishQuiz();
      return;
    }

    const question = quiz.questions[quiz.index];
    const topic = getTopic(activeNode.topic);

    mountElement.innerHTML = `
      <div class="math-wrap">
        <div class="math-topbar">
          <button class="math-button secondary" data-action="back">← Pathway</button>
          <span class="math-muted">${escapeHTML(topic.name)}</span>
        </div>

        <div class="math-panel">
          <div class="math-question-count">
            Question ${quiz.index + 1} of ${quiz.questions.length}
          </div>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${(quiz.index / quiz.questions.length) * 100}%">
            </div>
          </div>

          <h2 class="math-path-title">
            ${quiz.isAssessment ? "Topic assessment" : quiz.isMistakeReview ? "Mistake review" : "Practice"}
          </h2>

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
      </div>
    `;
  }

  function answerQuestion(choiceIndex) {
    if (!quiz || quiz.answered) return;

    const question = quiz.questions[quiz.index];
    const selected = Number(question.choices[choiceIndex]);
    const correct = Math.abs(selected - question.answer) < 0.0001;

    quiz.answered = true;
    quiz.selected = choiceIndex;

    if (correct) {
      quiz.correct++;
      progress.totalCorrect++;
    } else {
      progress.totalAnswered++;
      addMistake(question, selected);
    }

    if (correct) {
      progress.totalAnswered++;
    }

    saveProgress();

    const buttons = mountElement.querySelectorAll(".math-choice");

    buttons.forEach((button, index) => {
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
        <strong>${correct ? "Correct!" : "Not quite — let's learn from it."}</strong>
        <p style="margin:7px 0">
          ${correct ? "Good work." : `The correct answer is ${formatNumber(question.answer)}.`}
        </p>
        <p style="margin:0">${escapeHTML(question.explanation)}</p>
      </div>

      <div class="math-actions">
        <button class="math-button" data-action="next-question">
          ${quiz.index + 1 === quiz.questions.length ? "See results" : "Continue →"}
        </button>
      </div>
    `;
  }

  function finishQuiz() {
    const node = quiz.node;
    const score = quiz.correct;
    const total = quiz.questions.length;
    const percent = Math.round((score / total) * 100);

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

    mountElement.innerHTML = `
      <div class="math-wrap">
        <div class="math-panel" style="text-align:center">
          <div style="font-size:3rem">${percent >= 70 ? "🎉" : "📚"}</div>
          <h2 class="math-path-title">
            ${quiz.isMistakeReview ? "Review complete!" : "Practice complete!"}
          </h2>
          <p class="math-muted">
            ${quiz.isMistakeReview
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
              ? "Nice progress. Keep practising to strengthen your understanding."
              : "Review the explanations and try the activity again when you're ready."}
          </p>

          <div class="math-actions" style="justify-content:center">
            <button class="math-button" data-action="back">Return to pathway</button>
            ${!quiz.isMistakeReview ? `
              <button class="math-button secondary" data-action="retry">
                Try again
              </button>
            ` : ""}
          </div>
        </div>
      </div>
    `;

    quiz.finishedScore = score;
    quiz.finishedTotal = total;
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
            Questions you answered incorrectly are collected here.
            Review the explanation and practise the concept again.
          </p>

          ${mistakes.length ? `
            <div class="math-actions">
              <button class="math-button" data-action="review-mistakes">
                Practise saved mistakes
              </button>
              <button class="math-button secondary" data-action="clear-mistakes">
                Clear mistakes
              </button>
            </div>
          ` : `
            <div class="math-feedback good">
              <strong>No mistakes saved yet.</strong>
              <p style="margin:5px 0 0">When you answer a question incorrectly, it will appear here.</p>
            </div>
          `}
        </div>
    `;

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
        </div>
      `;
    });

    html += `</div>`;
    mountElement.innerHTML = html;
  }

  function startMistakeReview() {
    const selected = progress.mistakes.slice(0, 20);

    if (!selected.length) return;

    const questions = selected.map(mistake => {
      const question = makeQuestion(
        mistake.prompt,
        mistake.answer,
        mistake.explanation,
        mistake.unit
      );

      return question;
    });

    const fakeNode = {
      id: "mistakes-review",
      topic: "A",
      title: "Mistakes review"
    };

    currentView = "quiz";
    activeNode = fakeNode;

    quiz = {
      node: fakeNode,
      questions,
      index: 0,
      correct: 0,
      answered: false,
      selected: null,
      isAssessment: false,
      isMistakeReview: true
    };

    renderQuestion();
  }

  function openNode(nodeId) {
    const node = allNodes.find(item => item.id === nodeId);
    if (!node) return;

    const index = getNodeIndex(nodeId);
    if (!isUnlocked(index)) return;

    if (node.type === "lesson") {
      renderLesson(node);
    } else if (node.type === "practice") {
      startQuiz(node, 20);
    } else if (node.type === "assessment") {
      startQuiz(node, 30, true);
    }
  }

  function handleAction(action, target) {
    switch (action) {
      case "back":
        renderPath();
        break;

      case "open-node":
        openNode(target.dataset.node);
        break;

      case "complete-lesson": {
        if (!activeNode) return;

        markComplete(activeNode.id);

        const nextId = `${activeNode.topic}-${activeNode.lessonIndex}-practice-1`;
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
          } else {
            startQuiz(node, 20);
          }
        }
        break;

      case "reset-confirm":
        if (confirm("Reset all pathway progress, scores and saved mistakes?")) {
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
      if (mountElement) renderPath();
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
