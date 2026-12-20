/*
 * IB DIPLOMA PATH — MATHEMATICS AA HL
 * New curriculum: first assessment 2029
 *
 * Separate file: maths-aa-hl.js
 *
 * Integration:
 * window.IBMathsAAHL.open("#ib-maths-aa-hl-mount");
 *
 * Features:
 * - Five official 2029 syllabus topic areas (A–E)
 * - HL-only content identified throughout
 * - Winding, Duolingo-style learning path
 * - Explanations and worked examples
 * - Two practice activities per subtopic
 * - Topic assessments
 * - Saved progress and mistake review
 *
 * Original educational explanations and questions.
 * This is an independent learning resource, not an IB publication.
 */

(function () {
  "use strict";

  if (window.IBMathsAAHL) return;

  const STORAGE_KEY = "ibDiplomaPath_mathAAHL_2029_v1";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Patterns, algebraic structures and complex numbers",
      hours: 42,
      color: "#bd83a5",
      units: [
        {
          id: "A1",
          name: "Sequences",
          hl: false,
          description: "Arithmetic and geometric sequences, sums and series.",
          explanation:
            "A sequence is an ordered list of terms following a rule. In an arithmetic sequence, the difference between consecutive terms is constant. In a geometric sequence, the ratio between consecutive non-zero terms is constant.",
          example:
            "For the arithmetic sequence 5, 8, 11, 14, ... the first term is 5 and the common difference is 3. The nth term is uₙ = 5 + 3(n − 1). Therefore u₁₀ = 32.",
          questions: [
            { q: "Find the 12th term of 4, 7, 10, 13, ...", a: ["34", "37", "40", "43"], correct: 1, explain: "u₁₂ = 4 + 11(3) = 37." },
            { q: "Find the common ratio of 3, 6, 12, 24, ...", a: ["2", "3", "4", "6"], correct: 0, explain: "Each term is multiplied by 2." },
            { q: "Find the sum of the first 10 terms of 2, 5, 8, 11, ...", a: ["145", "150", "155", "160"], correct: 2, explain: "S₁₀ = 10/2 × (2 + 29) = 155." }
          ]
        },
        {
          id: "A2",
          name: "Exponents and logarithms",
          hl: false,
          description: "Index laws, exponential equations and logarithmic laws.",
          explanation:
            "Exponential expressions use powers. Logarithms are the inverse operation of exponentiation: logₐ(x) = y means aʸ = x. The laws of logarithms allow products, quotients and powers to be rewritten.",
          example:
            "Solve 2ˣ = 32. Since 32 = 2⁵, x = 5. Also, log₂(8) = 3 because 2³ = 8.",
          questions: [
            { q: "Evaluate log₂(64).", a: ["4", "5", "6", "8"], correct: 2, explain: "2⁶ = 64, so log₂(64) = 6." },
            { q: "Simplify 3² × 3⁴.", a: ["3⁶", "3⁸", "9⁶", "3²"], correct: 0, explain: "When multiplying powers with the same base, add exponents." },
            { q: "Solve 5ˣ = 125.", a: ["2", "3", "4", "5"], correct: 1, explain: "125 = 5³, so x = 3." }
          ]
        },
        {
          id: "A3",
          name: "Combinatorics",
          hl: false,
          description: "Counting principles, permutations and combinations.",
          explanation:
            "Combinatorics is the mathematics of counting possibilities. Use permutations when order matters and combinations when order does not matter. The factorial notation n! means n × (n−1) × ... × 1.",
          example:
            "The number of ways to choose 2 students from 5 is ⁵C₂ = 5!/(2!3!) = 10. The order of selection does not matter.",
          questions: [
            { q: "Evaluate 5!.", a: ["25", "60", "100", "120"], correct: 3, explain: "5! = 5 × 4 × 3 × 2 × 1 = 120." },
            { q: "How many ways can 2 people be selected from 6?", a: ["12", "15", "30", "36"], correct: 1, explain: "⁶C₂ = 6!/(2!4!) = 15." },
            { q: "How many ways can 3 different books be arranged?", a: ["3", "6", "9", "12"], correct: 1, explain: "There are 3! = 6 arrangements." }
          ]
        },
        {
          id: "A4",
          name: "Complex numbers",
          hl: true,
          description: "The imaginary unit, Cartesian and polar forms, modulus, argument and operations.",
          explanation:
            "A complex number has the form z = a + bi, where i² = −1. Its real part is a and its imaginary part is b. On an Argand diagram, it is represented by the point (a,b). The modulus is |z| = √(a²+b²).",
          example:
            "For z = 3 + 4i, |z| = √(3² + 4²) = 5. Its conjugate is 3 − 4i.",
          questions: [
            { q: "Evaluate i².", a: ["1", "−1", "i", "−i"], correct: 1, explain: "By definition, i² = −1." },
            { q: "Find the modulus of 5 + 12i.", a: ["12", "13", "15", "17"], correct: 1, explain: "|z| = √(25 + 144) = 13." },
            { q: "Find the conjugate of 2 − 7i.", a: ["−2 + 7i", "2 + 7i", "−2 − 7i", "7 + 2i"], correct: 1, explain: "The conjugate changes the sign of the imaginary part." }
          ]
        },
        {
          id: "A5",
          name: "Proof and algebraic manipulation",
          hl: true,
          description: "Mathematical proof, induction, contradiction, partial fractions and systems of equations.",
          explanation:
            "A mathematical proof is a logical argument establishing that a statement is true. Mathematical induction proves a statement for all positive integers by establishing a base case and then showing that truth for n implies truth for n+1. Proof by contradiction assumes the opposite and derives an impossibility.",
          example:
            "To prove 1 + 2 + ... + n = n(n+1)/2, first check n=1. Then assume the formula holds for n and add n+1. The result simplifies to (n+1)(n+2)/2, proving the next case.",
          questions: [
            { q: "What is the first step in a proof by induction?", a: ["Assume the conclusion", "Check the base case", "Find a counterexample", "Differentiate"], correct: 1, explain: "The base case establishes that the statement is true for the starting integer." },
            { q: "Solve x + y = 7 and x − y = 1.", a: ["x=3, y=4", "x=4, y=3", "x=5, y=2", "x=2, y=5"], correct: 1, explain: "Adding the equations gives 2x=8, so x=4 and y=3." },
            { q: "Express 1/(x²−1) using partial fractions.", a: ["1/(x−1) + 1/(x+1)", "½/(x−1) − ½/(x+1)", "½/(x−1) + ½/(x+1)", "1/(x−1)"], correct: 1, explain: "Factor x²−1=(x−1)(x+1), then solve for the two coefficients." }
          ]
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Representations, polynomial functions and transformations",
      hours: 46,
      color: "#876b91",
      units: [
        {
          id: "B1",
          name: "Representation of functions",
          hl: false,
          description: "Domain, range, inverse functions, composite functions and notation.",
          explanation:
            "A function assigns exactly one output to each permitted input. The domain is the set of permitted inputs and the range is the set of outputs. Composite functions apply one function after another: (f ∘ g)(x) = f(g(x)).",
          example:
            "If f(x)=2x+1 and g(x)=x², then f(g(x))=2x²+1.",
          questions: [
            { q: "If f(x)=3x−2, find f(4).", a: ["8", "10", "12", "14"], correct: 1, explain: "f(4)=3(4)−2=10." },
            { q: "If f(x)=x+5, what is f⁻¹(x)?", a: ["x−5", "x+5", "5−x", "1/(x+5)"], correct: 0, explain: "Swap x and y, then rearrange: y=x−5." },
            { q: "If f(x)=x² and g(x)=x+1, find f(g(2)).", a: ["5", "6", "8", "9"], correct: 3, explain: "g(2)=3 and f(3)=9." }
          ]
        },
        {
          id: "B2",
          name: "Polynomial functions",
          hl: true,
          description: "Polynomial structure, roots, factors, division and the factor and remainder theorems.",
          explanation:
            "A polynomial is an expression made from terms with non-negative integer powers of x. Its degree is the greatest power. If f(a)=0, then (x−a) is a factor of f(x). The remainder theorem states that the remainder when dividing by x−a is f(a).",
          example:
            "For f(x)=x²−5x+6, factorise to (x−2)(x−3). The roots are x=2 and x=3.",
          questions: [
            { q: "Which is a factor of x²−9?", a: ["x−2", "x−3", "x+2", "x−9"], correct: 1, explain: "x²−9=(x−3)(x+3)." },
            { q: "What is the degree of 4x⁵−2x²+7?", a: ["2", "3", "4", "5"], correct: 3, explain: "The highest power is 5." },
            { q: "If f(2)=0, which must be a factor?", a: ["x+2", "x−2", "x²−2", "2x−1"], correct: 1, explain: "The factor theorem gives (x−2)." }
          ]
        },
        {
          id: "B3",
          name: "Functions with asymptotes",
          hl: true,
          description: "Rational functions, vertical and horizontal asymptotes and end behaviour.",
          explanation:
            "An asymptote is a line that a graph approaches. For a rational function, vertical asymptotes often occur where the denominator is zero and the numerator is non-zero. Horizontal asymptotes can be found by comparing the degrees and leading coefficients.",
          example:
            "For f(x)=1/(x−2), the vertical asymptote is x=2 and the horizontal asymptote is y=0.",
          questions: [
            { q: "Find the vertical asymptote of f(x)=3/(x−4).", a: ["x=0", "x=3", "x=4", "y=4"], correct: 2, explain: "The denominator is zero at x=4." },
            { q: "What is the horizontal asymptote of 5/(x+1)?", a: ["x=5", "y=5", "y=0", "x=−1"], correct: 2, explain: "The numerator has lower degree than the denominator, so y=0." },
            { q: "For f(x)=2x/(x+3), find the vertical asymptote.", a: ["x=−3", "x=0", "y=2", "y=−3"], correct: 0, explain: "The denominator is zero at x=−3." }
          ]
        },
        {
          id: "B4",
          name: "Trigonometric functions",
          hl: false,
          description: "Sine, cosine and tangent functions, identities, equations and periodicity.",
          explanation:
            "Trigonometric functions describe relationships involving angles. The sine and cosine functions have period 2π in radians. The tangent function has period π. Important identities include sin²x + cos²x = 1.",
          example:
            "Solve sin x = 1/2 for 0 ≤ x ≤ 2π. The solutions are x=π/6 and x=5π/6.",
          questions: [
            { q: "What is the period of sin x?", a: ["π/2", "π", "2π", "4π"], correct: 2, explain: "Sine repeats every 2π radians." },
            { q: "Evaluate cos(π).", a: ["−1", "0", "1", "½"], correct: 0, explain: "The cosine of π radians is −1." },
            { q: "Which identity is always true?", a: ["sin x + cos x = 1", "sin²x + cos²x = 1", "tan x = sin x + cos x", "sin²x − cos²x = 1"], correct: 1, explain: "This is the fundamental Pythagorean identity." }
          ]
        },
        {
          id: "B5",
          name: "Transformations of graphs and functions",
          hl: false,
          description: "Translations, reflections, stretches, dilations and combinations of transformations.",
          explanation:
            "Transformations change the position or shape of a graph. f(x)+a moves a graph vertically by a units. f(x−a) moves it horizontally to the right by a units. Multiplying f(x) by a constant changes its vertical scale.",
          example:
            "The graph y=(x−3)² is the graph y=x² translated 3 units to the right.",
          questions: [
            { q: "What does y=f(x)+4 do?", a: ["Moves right 4", "Moves left 4", "Moves up 4", "Moves down 4"], correct: 2, explain: "Adding 4 outside the function translates it upwards." },
            { q: "What does y=f(x−2) do?", a: ["Moves right 2", "Moves left 2", "Moves up 2", "Moves down 2"], correct: 0, explain: "Subtracting inside the input translates the graph to the right." },
            { q: "What is the effect of y=−f(x)?", a: ["Reflection in x-axis", "Reflection in y-axis", "Translation up", "Horizontal stretch"], correct: 0, explain: "Every output changes sign, reflecting the graph in the x-axis." }
          ]
        }
      ]
    },

    {
      id: "C",
      name: "Geometry",
      subtitle: "Measurement, trigonometry and three-dimensional vectors",
      hours: 35,
      color: "#7f9db6",
      units: [
        {
          id: "C1",
          name: "Surface areas, volumes and circles",
          hl: false,
          description: "Measurement, circle geometry, arc length, sectors, surface area and volume.",
          explanation:
            "Geometry connects lengths, angles, areas and volumes. For a circle, circumference is 2πr and area is πr². For an angle θ measured in radians, arc length is rθ and sector area is ½r²θ.",
          example:
            "A sector has radius 4 cm and angle π/3. Its arc length is 4π/3 cm and its area is ½ × 16 × π/3 = 8π/3 cm².",
          questions: [
            { q: "Find the circumference of a circle with radius 5.", a: ["5π", "10π", "20π", "25π"], correct: 1, explain: "C=2πr=10π." },
            { q: "Find the area of a circle with radius 3.", a: ["3π", "6π", "9π", "12π"], correct: 2, explain: "A=πr²=9π." },
            { q: "Find the arc length when r=6 and θ=π/2.", a: ["2π", "3π", "6π", "12π"], correct: 1, explain: "s=rθ=6 × π/2 = 3π." }
          ]
        },
        {
          id: "C2",
          name: "Trigonometry and its applications",
          hl: false,
          description: "Sine rule, cosine rule, triangle area, bearings and applied trigonometry.",
          explanation:
            "The sine rule relates a side to the sine of its opposite angle. The cosine rule is useful when two sides and the included angle are known, or when all three sides are known. Triangle area can be calculated using ½ab sin C.",
          example:
            "For a triangle with sides 5 and 8 and included angle 30°, area = ½ × 5 × 8 × sin 30° = 10.",
          questions: [
            { q: "Evaluate sin(30°).", a: ["0", "½", "√3/2", "1"], correct: 1, explain: "sin 30° = ½." },
            { q: "Which rule is useful when two sides and the included angle are known?", a: ["Sine rule", "Cosine rule", "Binomial theorem", "Chain rule"], correct: 1, explain: "The cosine rule connects two sides and their included angle to the third side." },
            { q: "Find the area of a triangle with sides 4 and 6 and included angle 90°.", a: ["6", "10", "12", "24"], correct: 2, explain: "Area = ½ × 4 × 6 × sin 90° = 12." }
          ]
        },
        {
          id: "C3",
          name: "Vectors",
          hl: true,
          description: "Vector notation, magnitude, operations, lines and planes in three dimensions.",
          explanation:
            "A vector has both magnitude and direction. In three dimensions, a vector can be written as (a,b,c). Its magnitude is √(a²+b²+c²). Vectors can represent points, directions, lines and planes in space.",
          example:
            "For vector v=(2,3,6), its magnitude is √(4+9+36)=7. A line can be written r=a+λd, where a is a position vector and d is a direction vector.",
          questions: [
            { q: "Find the magnitude of vector (3,4).", a: ["3", "4", "5", "7"], correct: 2, explain: "Magnitude = √(3²+4²)=5." },
            { q: "Find (2,1,3)+(1,4,−1).", a: ["(3,5,2)", "(1,3,4)", "(2,4,−3)", "(3,4,3)"], correct: 0, explain: "Add corresponding components: (3,5,2)." },
            { q: "What does a direction vector describe?", a: ["A line's direction", "A circle's area", "A point's temperature", "A scalar length only"], correct: 0, explain: "A direction vector gives the orientation of a line." }
          ]
        }
      ]
    },

    {
      id: "D",
      name: "Probability and statistics",
      subtitle: "Univariate data, probability and probability distributions",
      hours: 28,
      color: "#b79b70",
      units: [
        {
          id: "D1",
          name: "Univariate data",
          hl: false,
          description: "Measures of centre and spread, quartiles, variance and standard deviation.",
          explanation:
            "Univariate data involves one variable. Measures of centre include mean, median and mode. Measures of spread include range, interquartile range, variance and standard deviation. Standard deviation describes typical distance from the mean.",
          example:
            "For the data 2, 4, 6, 8, 10, the mean is 6. The range is 10−2=8.",
          questions: [
            { q: "Find the mean of 2, 4, 6, 8.", a: ["4", "5", "6", "8"], correct: 1, explain: "(2+4+6+8)/4=5." },
            { q: "Find the median of 3, 5, 7, 9, 11.", a: ["5", "7", "8", "9"], correct: 1, explain: "The middle value is 7." },
            { q: "Find the range of 4, 8, 10, 15.", a: ["7", "9", "11", "15"], correct: 2, explain: "Range = 15−4 = 11." }
          ]
        },
        {
          id: "D2",
          name: "Probability",
          hl: true,
          description: "Events, conditional probability, independence, mutually exclusive events and Bayes' theorem.",
          explanation:
            "Probability measures how likely an event is. For events A and B, P(A∪B)=P(A)+P(B)−P(A∩B). Conditional probability is P(A|B)=P(A∩B)/P(B), provided P(B)>0. Independent events satisfy P(A∩B)=P(A)P(B).",
          example:
            "If P(A)=0.4, P(B)=0.5 and P(A∩B)=0.2, then P(A|B)=0.2/0.5=0.4.",
          questions: [
            { q: "If P(A)=0.3 and P(B)=0.4 and the events are independent, find P(A∩B).", a: ["0.12", "0.35", "0.7", "0.1"], correct: 0, explain: "For independent events, multiply: 0.3 × 0.4 = 0.12." },
            { q: "If P(A∩B)=0.2 and P(B)=0.5, find P(A|B).", a: ["0.1", "0.25", "0.4", "0.7"], correct: 2, explain: "P(A|B)=0.2/0.5=0.4." },
            { q: "What is the probability of an impossible event?", a: ["−1", "0", "0.5", "1"], correct: 1, explain: "An impossible event has probability zero." }
          ]
        },
        {
          id: "D3",
          name: "Probability distributions",
          hl: true,
          description: "Discrete and continuous random variables, binomial and normal distributions, expected value and variance.",
          explanation:
            "A probability distribution describes the possible values of a random variable and their probabilities. A binomial distribution models a fixed number of independent trials with two outcomes and constant success probability. A normal distribution is continuous, symmetric and bell-shaped.",
          example:
            "For X~B(5,0.2), the expected value is np=5×0.2=1. The variance is np(1−p)=5×0.2×0.8=0.8.",
          questions: [
            { q: "For X~B(10,0.3), find the expected value.", a: ["0.3", "2", "3", "7"], correct: 2, explain: "The binomial expected value is np=10×0.3=3." },
            { q: "What is the mean of the standard normal distribution?", a: ["−1", "0", "1", "2"], correct: 1, explain: "The standard normal distribution has mean 0 and standard deviation 1." },
            { q: "For X~B(8,0.5), find the variance.", a: ["1", "2", "4", "8"], correct: 2, explain: "Variance=np(1−p)=8×0.5×0.5=2. The correct answer is 2." }
          ]
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Differentiation, integration and advanced HL applications",
      hours: 59,
      color: "#8eaa91",
      units: [
        {
          id: "E1",
          name: "Principles of differential calculus",
          hl: false,
          description: "Limits, continuity, derivatives and the meaning of the derivative.",
          explanation:
            "Differential calculus studies how functions change. The derivative represents the instantaneous rate of change and the gradient of a tangent. A derivative can be introduced as the limit of the difference quotient.",
          example:
            "For f(x)=x², the derivative is f'(x)=2x. At x=3, the gradient is 6.",
          questions: [
            { q: "Differentiate x².", a: ["x", "2x", "2", "x³"], correct: 1, explain: "Using the power rule, d(x²)/dx=2x." },
            { q: "Differentiate 5x³.", a: ["5x²", "10x", "15x²", "15x³"], correct: 2, explain: "Bring down the power and subtract one: 5×3x²=15x²." },
            { q: "What does f'(a) represent geometrically?", a: ["Area", "Gradient of tangent at x=a", "The y-intercept", "The maximum value"], correct: 1, explain: "The derivative gives the gradient of the tangent at that point." }
          ]
        },
        {
          id: "E2",
          name: "Techniques of differential calculus",
          hl: true,
          description: "Chain rule, product rule, quotient rule, implicit differentiation and related rates.",
          explanation:
            "Advanced differentiation techniques allow more complicated functions to be differentiated. The product rule is (uv)'=u'v+uv'. The chain rule differentiates a composite function by multiplying the derivative of the outer function by the derivative of the inner function.",
          example:
            "For y=(3x+1)⁴, use the chain rule: dy/dx=4(3x+1)³ × 3 = 12(3x+1)³.",
          questions: [
            { q: "Differentiate (2x+1)³.", a: ["3(2x+1)²", "6(2x+1)²", "6(2x+1)³", "2(2x+1)²"], correct: 1, explain: "Apply the chain rule: 3(2x+1)² × 2." },
            { q: "What is the product rule for uv?", a: ["u'v'", "u'v+uv'", "u/v", "u'−v'"], correct: 1, explain: "Differentiate the first times the second, plus the first times the derivative of the second." },
            { q: "Differentiate sin x.", a: ["−sin x", "cos x", "−cos x", "tan x"], correct: 1, explain: "The derivative of sin x is cos x." }
          ]
        },
        {
          id: "E3",
          name: "Techniques of integral calculus",
          hl: true,
          description: "Antiderivatives, definite integrals, substitution and integration by parts.",
          explanation:
            "Integration reverses differentiation. An indefinite integral includes a constant of integration. Definite integrals calculate signed area between a curve and the x-axis over an interval. Substitution and integration by parts extend integration techniques.",
          example:
            "∫(3x²) dx = x³ + C. For a definite integral, ∫₀² 3x² dx = [x³]₀² = 8.",
          questions: [
            { q: "Evaluate ∫2x dx.", a: ["x²+C", "2x²+C", "x+C", "2+C"], correct: 0, explain: "The antiderivative of 2x is x²+C." },
            { q: "Evaluate ∫₀² x dx.", a: ["1", "2", "3", "4"], correct: 1, explain: "[x²/2]₀² = 4/2 = 2." },
            { q: "What is the purpose of the constant C?", a: ["To represent any constant of integration", "To show the gradient", "To represent the upper limit", "To remove the variable"], correct: 0, explain: "Differentiating any constant gives zero, so an indefinite integral includes +C." }
          ]
        },
        {
          id: "E4",
          name: "Problem-solving using calculus",
          hl: true,
          description: "Optimisation, curve behaviour, rates of change, areas and volumes of revolution.",
          explanation:
            "Calculus can solve optimisation problems by finding stationary points and analysing the second derivative or sign changes. Integration can calculate areas and volumes. The context of a problem determines which mathematical model and method are appropriate.",
          example:
            "For f(x)=x²−4x+7, f'(x)=2x−4. The stationary point occurs at x=2. Since f''(x)=2>0, it is a minimum.",
          questions: [
            { q: "At a stationary point, what is usually true about f'(x)?", a: ["f'(x)=0", "f'(x)=1", "f''(x)=0 always", "f(x)=0"], correct: 0, explain: "A differentiable stationary point has a zero first derivative." },
            { q: "If f''(x)>0 at a stationary point, what type of point is it?", a: ["Local maximum", "Local minimum", "Point of inflection always", "Vertical asymptote"], correct: 1, explain: "A positive second derivative indicates a local minimum." },
            { q: "Which operation is used to find the area under a curve?", a: ["Differentiation", "Integration", "Factorisation", "Logarithms"], correct: 1, explain: "A definite integral gives signed area under a curve." }
          ]
        },
        {
          id: "E5",
          name: "Differential equations",
          hl: true,
          description: "Forming and solving first-order differential equations and interpreting solutions.",
          explanation:
            "A differential equation relates a function to one or more of its derivatives. A separable equation can be rearranged so that terms involving y and dy are on one side and terms involving x and dx are on the other.",
          example:
            "For dy/dx=2x, integrate both sides to obtain y=x²+C. An initial condition such as y(0)=3 gives C=3.",
          questions: [
            { q: "Solve dy/dx=4x.", a: ["y=4x+C", "y=2x²+C", "y=x⁴+C", "y=4x²+C"], correct: 1, explain: "Integrating 4x gives 2x²+C." },
            { q: "If y=x²+C and y(0)=5, find C.", a: ["0", "2", "5", "10"], correct: 2, explain: "Substitute x=0 and y=5 to obtain C=5." },
            { q: "What does an initial condition determine?", a: ["The degree", "The constant of integration", "The x-intercept always", "The derivative rule"], correct: 1, explain: "It identifies the particular solution from a family of solutions." }
          ]
        },
        {
          id: "E6",
          name: "Maclaurin series",
          hl: true,
          description: "Maclaurin expansions, standard series and approximations using series.",
          explanation:
            "A Maclaurin series is a Taylor series centred at x=0. It expresses a function as an infinite sum of powers of x, using derivatives evaluated at zero. Common expansions include eˣ, sin x and cos x.",
          example:
            "The Maclaurin series for eˣ begins 1+x+x²/2!+x³/3!+... . For small x, the first few terms can approximate eˣ.",
          questions: [
            { q: "What is the constant term in the Maclaurin series for eˣ?", a: ["0", "1", "e", "x"], correct: 1, explain: "The first term is 1." },
            { q: "What is the coefficient of x² in the Maclaurin series for eˣ?", a: ["1", "1/2", "1/3", "2"], correct: 1, explain: "The x² term is x²/2! = x²/2." },
            { q: "A Maclaurin series is centred at which value?", a: ["x=−1", "x=0", "x=1", "x=π"], correct: 1, explain: "A Maclaurin series is a Taylor series centred at zero." }
          ]
        }
      ]
    }
  ];

  const defaultProgress = {
    completed: [],
    mistakes: [],
    answered: 0,
    correct: 0,
    unlocked: ["A1"],
    quizScores: {}
  };

  let progress = loadProgress();
  let mountElement = null;
  let currentTopic = null;
  let currentUnit = null;
  let currentQuestion = null;
  let currentMode = "home";
  let quizQuestions = [];
  let quizIndex = 0;
  let quizCorrect = 0;
  let quizAnswers = [];

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved ? { ...defaultProgress, ...saved } : { ...defaultProgress };
    } catch (error) {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn("Could not save Mathematics AA HL progress.", error);
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[character];
    });
  }

  function getUnit(id) {
    for (const topic of topics) {
      const unit = topic.units.find(item => item.id === id);
      if (unit) return unit;
    }
    return null;
  }

  function getTopic(id) {
    return topics.find(topic => topic.id === id);
  }

  function allUnits() {
    return topics.flatMap(topic => topic.units);
  }

  function isCompleted(id) {
    return progress.completed.includes(id);
  }

  function completionPercent(topic) {
    const done = topic.units.filter(unit => isCompleted(unit.id)).length;
    return Math.round((done / topic.units.length) * 100);
  }

  function totalPercent() {
    const units = allUnits();
    return Math.round(
      (units.filter(unit => isCompleted(unit.id)).length / units.length) * 100
    );
  }

  function markComplete(id) {
    if (!isCompleted(id)) {
      progress.completed.push(id);

      const units = allUnits();
      const index = units.findIndex(unit => unit.id === id);
      const next = units[index + 1];

      if (next && !progress.unlocked.includes(next.id)) {
        progress.unlocked.push(next.id);
      }

      saveProgress();
    }
  }

  function isUnlocked(id) {
    return progress.unlocked.includes(id) || isCompleted(id);
  }

  function styles() {
    return `
      <style>
        #ib-aa-hl {
          color: #383447;
          font-family: Nunito, sans-serif;
          width: 100%;
          box-sizing: border-box;
        }

        #ib-aa-hl * {
          box-sizing: border-box;
        }

        #ib-aa-hl .hl-shell {
          max-width: 1000px;
          margin: 0 auto;
        }

        #ib-aa-hl .hl-panel {
          background: #fff;
          border: 1px solid #eee7ed;
          border-radius: 20px;
          padding: 22px;
          margin-bottom: 18px;
        }

        #ib-aa-hl .hl-hero {
          background: linear-gradient(135deg,#f8eaf2,#f0eafa);
          border: 1px solid #eee0eb;
          border-radius: 22px;
          padding: 25px;
          margin-bottom: 20px;
        }

        #ib-aa-hl h2,
        #ib-aa-hl h3,
        #ib-aa-hl h4 {
          font-family: "Patrick Hand", cursive;
          color: #383447;
          margin-top: 0;
        }

        #ib-aa-hl h2 {
          font-size: 30px;
          margin-bottom: 6px;
        }

        #ib-aa-hl h3 {
          font-size: 24px;
        }

        #ib-aa-hl p {
          line-height: 1.65;
        }

        #ib-aa-hl .hl-muted {
          color: #777286;
        }

        #ib-aa-hl .hl-progress {
          height: 10px;
          background: #eee7ed;
          border-radius: 20px;
          overflow: hidden;
          margin-top: 10px;
        }

        #ib-aa-hl .hl-progress-fill {
          height: 100%;
          background: #876b91;
          border-radius: 20px;
          transition: width .25s ease;
        }

        #ib-aa-hl .hl-stats {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 10px;
          margin: 18px 0;
        }

        #ib-aa-hl .hl-stat {
          padding: 14px;
          background: #fff;
          border: 1px solid #eee7ed;
          border-radius: 15px;
          text-align: center;
        }

        #ib-aa-hl .hl-stat strong {
          display: block;
          font-size: 24px;
          color: #876b91;
        }

        #ib-aa-hl .hl-topic {
          border: 1px solid #eee7ed;
          background: #fff;
          border-radius: 18px;
          padding: 18px;
          margin-bottom: 15px;
        }

        #ib-aa-hl .hl-topic-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        #ib-aa-hl .hl-topic-letter {
          display: inline-flex;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          color: #fff;
          font-weight: 900;
          font-size: 21px;
          flex-shrink: 0;
        }

        #ib-aa-hl .hl-topic-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        #ib-aa-hl .hl-button {
          border: 0;
          border-radius: 13px;
          background: #876b91;
          color: #fff;
          padding: 12px 18px;
          font-family: Nunito, sans-serif;
          font-weight: 800;
          cursor: pointer;
          font-size: 14px;
          transition: transform .15s, opacity .15s;
        }

        #ib-aa-hl .hl-button:hover {
          transform: translateY(-1px);
          opacity: .92;
        }

        #ib-aa-hl .hl-button.secondary {
          background: #f1eaf3;
          color: #594966;
        }

        #ib-aa-hl .hl-button.light {
          background: #fff;
          border: 1px solid #eee7ed;
          color: #594966;
        }

        #ib-aa-hl .hl-button:disabled {
          opacity: .45;
          cursor: not-allowed;
          transform: none;
        }

        #ib-aa-hl .hl-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 16px;
        }

        #ib-aa-hl .hl-badge {
          display: inline-block;
          background: #f1eaf3;
          color: #684f73;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 800;
          margin: 3px 4px 3px 0;
        }

        #ib-aa-hl .hl-badge.hl-only {
          background: #f9e9f1;
          color: #9c5279;
        }

        #ib-aa-hl .hl-path {
          max-width: 620px;
          margin: 25px auto;
          position: relative;
        }

        #ib-aa-hl .hl-path:before {
          content: "";
          position: absolute;
          left: 50%;
          top: 20px;
          bottom: 20px;
          width: 5px;
          background: #eee7ed;
          transform: translateX(-50%);
          border-radius: 10px;
        }

        #ib-aa-hl .hl-path-row {
          position: relative;
          display: flex;
          margin: 15px 0;
          min-height: 100px;
          align-items: center;
        }

        #ib-aa-hl .hl-path-row:nth-child(odd) {
          justify-content: flex-start;
          padding-right: 52%;
        }

        #ib-aa-hl .hl-path-row:nth-child(even) {
          justify-content: flex-end;
          padding-left: 52%;
        }

        #ib-aa-hl .hl-node {
          position: relative;
          z-index: 1;
          width: 100%;
          border: 1px solid #eee7ed;
          border-radius: 17px;
          background: #fff;
          padding: 13px;
          text-align: left;
          cursor: pointer;
          color: #383447;
          font-family: Nunito, sans-serif;
        }

        #ib-aa-hl .hl-node:disabled {
          opacity: .55;
          cursor: not-allowed;
        }

        #ib-aa-hl .hl-node.done {
          border-color: #b7d4bd;
          background: #f3faf4;
        }

        #ib-aa-hl .hl-node .node-icon {
          font-size: 20px;
          margin-right: 5px;
        }

        #ib-aa-hl .hl-node small {
          display: block;
          color: #777286;
          margin-top: 4px;
        }

        #ib-aa-hl .hl-lesson {
          background: #fff;
          border: 1px solid #eee7ed;
          border-radius: 18px;
          padding: 22px;
          margin: 18px 0;
        }

        #ib-aa-hl .hl-example {
          background: #f7f3f8;
          border-left: 4px solid #876b91;
          border-radius: 10px;
          padding: 15px;
          margin: 16px 0;
          line-height: 1.7;
        }

        #ib-aa-hl .hl-question {
          font-size: 18px;
          font-weight: 800;
          line-height: 1.5;
          margin: 18px 0;
        }

        #ib-aa-hl .hl-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: 13px 15px;
          margin: 9px 0;
          background: #fff;
          border: 1px solid #eee7ed;
          border-radius: 12px;
          color: #383447;
          cursor: pointer;
          font-family: Nunito, sans-serif;
          font-size: 15px;
        }

        #ib-aa-hl .hl-option:hover {
          border-color: #876b91;
          background: #faf6fb;
        }

        #ib-aa-hl .hl-option:disabled {
          cursor: default;
          opacity: .8;
        }

        #ib-aa-hl .hl-feedback {
          padding: 14px;
          border-radius: 12px;
          margin-top: 14px;
          line-height: 1.6;
        }

        #ib-aa-hl .hl-feedback.good {
          background: #edf7ef;
          color: #315b3b;
        }

        #ib-aa-hl .hl-feedback.bad {
          background: #fbf0f3;
          color: #85445f;
        }

        #ib-aa-hl .hl-breadcrumb {
          margin-bottom: 15px;
        }

        #ib-aa-hl .hl-breadcrumb button {
          border: 0;
          background: transparent;
          color: #876b91;
          font-weight: 800;
          cursor: pointer;
          padding: 5px 0;
        }

        #ib-aa-hl .hl-mistake {
          border-bottom: 1px solid #eee7ed;
          padding: 13px 0;
        }

        #ib-aa-hl .hl-footer {
          color: #777286;
          font-size: 12px;
          text-align: center;
          padding: 20px 5px;
        }

        @media(max-width:600px) {
          #ib-aa-hl .hl-panel,
          #ib-aa-hl .hl-hero {
            padding: 17px;
          }

          #ib-aa-hl .hl-stats {
            grid-template-columns: repeat(3,minmax(0,1fr));
          }

          #ib-aa-hl .hl-stat {
            padding: 10px 5px;
          }

          #ib-aa-hl .hl-stat strong {
            font-size: 20px;
          }

          #ib-aa-hl .hl-path-row:nth-child(odd) {
            padding-right: 30%;
          }

          #ib-aa-hl .hl-path-row:nth-child(even) {
            padding-left: 30%;
          }
        }
      </style>
    `;
  }

  function renderHome() {
    currentMode = "home";

    const totalUnits = allUnits().length;
    const completed = progress.completed.length;

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-hero">
          <span class="hl-badge">IB Mathematics AA HL</span>
          <span class="hl-badge">First assessment 2029</span>
          <h2>Your Mathematics AA HL pathway</h2>
          <p>
            Build your understanding one lesson at a time.
            Follow the five syllabus topics, practise your skills
            and track your progress as you go.
          </p>
          <div class="hl-progress">
            <div class="hl-progress-fill" style="width:${totalPercent()}%"></div>
          </div>
          <p class="hl-muted">${completed} of ${totalUnits} subtopics completed · ${totalPercent()}%</p>
        </div>

        <div class="hl-stats">
          <div class="hl-stat">
            <strong>${completed}</strong>
            <span class="hl-muted">Completed</span>
          </div>
          <div class="hl-stat">
            <strong>${progress.answered}</strong>
            <span class="hl-muted">Answered</span>
          </div>
          <div class="hl-stat">
            <strong>${progress.mistakes.length}</strong>
            <span class="hl-muted">Mistakes saved</span>
          </div>
        </div>

        <div class="hl-panel">
          <h3>Your learning path</h3>
          <p class="hl-muted">
            Work through each topic in order. HL-only sections are marked.
            Complete a subtopic to unlock the next one.
          </p>
          ${topics.map(renderTopicCard).join("")}
        </div>

        <div class="hl-panel">
          <h3>Your revision tools</h3>
          <p>Review questions you previously answered incorrectly.</p>
          <div class="hl-actions">
            <button class="hl-button" data-action="mistakes">
              Review my mistakes (${progress.mistakes.length})
            </button>
            <button class="hl-button secondary" data-action="reset-confirm">
              Reset HL progress
            </button>
          </div>
        </div>

        <div class="hl-footer">
          Independent study resource · Original questions and explanations
        </div>
      </div>
    `;

    attachEvents();
  }

  function renderTopicCard(topic) {
    const percent = completionPercent(topic);
    const done = topic.units.filter(unit => isCompleted(unit.id)).length;

    return `
      <div class="hl-topic">
        <div class="hl-topic-top">
          <div class="hl-topic-title">
            <span class="hl-topic-letter" style="background:${topic.color}">
              ${topic.id}
            </span>
            <div>
              <h3 style="margin:0">${escapeHTML(topic.name)}</h3>
              <div class="hl-muted">${escapeHTML(topic.subtitle)}</div>
            </div>
          </div>
          <span class="hl-badge">${topic.hours} hours</span>
        </div>
        <div class="hl-progress">
          <div class="hl-progress-fill" style="width:${percent}%"></div>
        </div>
        <p class="hl-muted">${done}/${topic.units.length} subtopics completed</p>
        <button class="hl-button" data-action="topic" data-topic="${topic.id}">
          Explore topic ${topic.id}
        </button>
      </div>
    `;
  }

  function renderTopic(topicId) {
    currentMode = "topic";
    currentTopic = getTopic(topicId);

    if (!currentTopic) return renderHome();

    const topic = currentTopic;

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="home">← All topics</button>
        </div>

        <div class="hl-hero">
          <span class="hl-badge">Topic ${topic.id}</span>
          <span class="hl-badge">${topic.hours} recommended hours</span>
          <h2>${escapeHTML(topic.name)}</h2>
          <p>${escapeHTML(topic.subtitle)}</p>
          <div class="hl-progress">
            <div class="hl-progress-fill" style="width:${completionPercent(topic)}%"></div>
          </div>
          <p class="hl-muted">${completionPercent(topic)}% completed</p>
        </div>

        <div class="hl-panel">
          <h3>Follow the learning path</h3>
          <p class="hl-muted">
            Each subtopic includes an explanation, a worked example
            and two practice activities.
          </p>

          <div class="hl-path">
            ${topic.units.map((unit, index) => `
              <div class="hl-path-row">
                <button
                  class="hl-node ${isCompleted(unit.id) ? "done" : ""}"
                  data-action="unit"
                  data-unit="${unit.id}"
                  ${isUnlocked(unit.id) ? "" : "disabled"}
                >
                  <span class="node-icon">
                    ${isCompleted(unit.id) ? "✓" : isUnlocked(unit.id) ? "●" : "🔒"}
                  </span>
                  <strong>${escapeHTML(unit.id)} · ${escapeHTML(unit.name)}</strong>
                  ${unit.hl ? '<span class="hl-badge hl-only">HL only</span>' : ""}
                  <small>${escapeHTML(unit.description)}</small>
                </button>
              </div>
            `).join("")}
          </div>

          <div class="hl-actions">
            <button class="hl-button" data-action="assessment" data-topic="${topic.id}">
              Take topic assessment
            </button>
          </div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function renderUnit(unitId) {
    currentMode = "unit";
    currentUnit = getUnit(unitId);

    if (!currentUnit) return renderHome();

    const unit = currentUnit;
    const topic = topics.find(item => item.units.some(u => u.id === unit.id));

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="topic" data-topic="${topic.id}">← Back to ${topic.id}</button>
        </div>

        <div class="hl-hero">
          <span class="hl-badge">${topic.id} · ${unit.id}</span>
          ${unit.hl ? '<span class="hl-badge hl-only">Higher Level content</span>' : ""}
          <h2>${escapeHTML(unit.name)}</h2>
          <p>${escapeHTML(unit.description)}</p>
        </div>

        <div class="hl-panel">
          <h3>Your lesson sequence</h3>
          <div class="hl-path">
            ${[
              ["learn", "Learn the concept", "📖", "Understand the key ideas"],
              ["example", "Worked example", "✏️", "See the method step by step"],
              ["practice1", "Practice 1", "⭐", "Check your understanding"],
              ["practice2", "Practice 2", "⭐", "Try another question"],
              ["complete", "Complete subtopic", "🏁", "Finish this learning section"]
            ].map((item, index) => `
              <div class="hl-path-row">
                <button class="hl-node ${index === 0 ? "done" : ""}"
                  data-action="lesson"
                  data-lesson="${item[0]}"
                  data-unit="${unit.id}">
                  <span class="node-icon">${item[2]}</span>
                  <strong>${item[1]}</strong>
                  <small>${item[3]}</small>
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function renderLesson(unitId, lessonType) {
    currentMode = "lesson";
    currentUnit = getUnit(unitId);

    const unit = currentUnit;
    if (!unit) return renderHome();

    const topic = topics.find(item => item.units.some(u => u.id === unit.id));

    if (lessonType === "learn") {
      mountElement.innerHTML = `
        ${styles()}
        <div id="ib-aa-hl" class="hl-shell">
          <div class="hl-breadcrumb">
            <button data-action="unit" data-unit="${unit.id}">← Back to lesson path</button>
          </div>
          <div class="hl-lesson">
            <span class="hl-badge">${unit.id} · Explanation</span>
            ${unit.hl ? '<span class="hl-badge hl-only">HL only</span>' : ""}
            <h2>${escapeHTML(unit.name)}</h2>
            <p>${escapeHTML(unit.explanation)}</p>
            <div class="hl-actions">
              <button class="hl-button" data-action="lesson" data-unit="${unit.id}" data-lesson="example">
                Continue to worked example →
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (lessonType === "example") {
      mountElement.innerHTML = `
        ${styles()}
        <div id="ib-aa-hl" class="hl-shell">
          <div class="hl-breadcrumb">
            <button data-action="unit" data-unit="${unit.id}">← Back to lesson path</button>
          </div>
          <div class="hl-lesson">
            <span class="hl-badge">${unit.id} · Worked example</span>
            <h2>Let's work through it</h2>
            <div class="hl-example">${escapeHTML(unit.example)}</div>
            <p class="hl-muted">
              Make sure you understand each step before moving on.
            </p>
            <div class="hl-actions">
              <button class="hl-button" data-action="lesson" data-unit="${unit.id}" data-lesson="practice1">
                Start practice →
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (lessonType === "practice1" || lessonType === "practice2") {
      const questionIndex = lessonType === "practice1" ? 0 : 1;
      const question = unit.questions[questionIndex % unit.questions.length];
      renderPractice(unit, question, lessonType);
      return;
    }

    if (lessonType === "complete") {
      markComplete(unit.id);
      renderCompletion(unit, topic);
      return;
    }

    attachEvents();
  }

  function renderPractice(unit, question, lessonType) {
    currentMode = "practice";
    currentQuestion = question;

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="unit" data-unit="${unit.id}">← Back to lesson path</button>
        </div>
        <div class="hl-lesson">
          <span class="hl-badge">${unit.id} · ${lessonType === "practice1" ? "Practice 1" : "Practice 2"}</span>
          <h2>Check your understanding</h2>
          <div class="hl-question">${escapeHTML(question.q)}</div>
          <div id="hl-options">
            ${question.a.map((option, index) => `
              <button class="hl-option" data-action="answer"
                data-index="${index}" data-unit="${unit.id}"
                data-lesson="${lessonType}">
                ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
              </button>
            `).join("")}
          </div>
          <div id="hl-feedback"></div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function answerPractice(unitId, lessonType, answerIndex) {
    const unit = getUnit(unitId);
    const question = currentQuestion;

    if (!unit || !question) return;

    const correct = answerIndex === question.correct;

    progress.answered += 1;
    if (correct) {
      progress.correct += 1;
    } else {
      progress.mistakes.push({
        unitId,
        question: question.q,
        options: question.a,
        correct: question.correct,
        explanation: question.explain,
        date: new Date().toISOString()
      });
    }

    saveProgress();

    const options = mountElement.querySelectorAll(".hl-option");
    options.forEach((button, index) => {
      button.disabled = true;
      if (index === question.correct) {
        button.style.borderColor = "#8ab696";
        button.style.background = "#edf7ef";
      } else if (index === answerIndex && !correct) {
        button.style.borderColor = "#d89aaf";
        button.style.background = "#fbf0f3";
      }
    });

    const feedback = mountElement.querySelector("#hl-feedback");

    feedback.innerHTML = `
      <div class="hl-feedback ${correct ? "good" : "bad"}">
        <strong>${correct ? "Correct! Well done." : "Not quite — let's learn from it."}</strong>
        <p>${escapeHTML(question.explain)}</p>
        <button class="hl-button" data-action="lesson"
          data-unit="${unit.id}"
          data-lesson="${lessonType === "practice1" ? "practice2" : "complete"}">
          ${lessonType === "practice1" ? "Next practice question →" : "Complete this subtopic →"}
        </button>
      </div>
    `;

    attachEvents();
  }

  function renderCompletion(unit, topic) {
    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-hero">
          <h2>Subtopic completed!</h2>
          <p>You've completed ${escapeHTML(unit.id)} · ${escapeHTML(unit.name)}.</p>
          <p>Your progress has been saved on this device.</p>
          <div class="hl-actions">
            <button class="hl-button" data-action="topic" data-topic="${topic.id}">
              Back to topic path
            </button>
            <button class="hl-button secondary" data-action="next-unit" data-unit="${unit.id}">
              Continue learning →
            </button>
          </div>
        </div>
      </div>
    `;
    attachEvents();
  }

  function makeAssessment(topic) {
    const questions = topic.units.flatMap(unit =>
      unit.questions.map(question => ({
        ...question,
        unitId: unit.id
      }))
    );

    // Create a 30-question assessment by varying the selection order.
    // The question bank is drawn from every subtopic in this topic.
    const result = [];
    for (let i = 0; i < 30; i++) {
      result.push({ ...questions[i % questions.length] });
    }

    return result;
  }

  function renderAssessment(topicId) {
    currentMode = "assessment";
    currentTopic = getTopic(topicId);

    if (!currentTopic) return renderHome();

    quizQuestions = makeAssessment(currentTopic);
    quizIndex = 0;
    quizCorrect = 0;
    quizAnswers = [];

    showAssessmentQuestion();
  }

  function showAssessmentQuestion() {
    const question = quizQuestions[quizIndex];

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="topic" data-topic="${currentTopic.id}">← Exit assessment</button>
        </div>
        <div class="hl-hero">
          <span class="hl-badge">Topic ${currentTopic.id} assessment</span>
          <h2>Question ${quizIndex + 1} of ${quizQuestions.length}</h2>
          <div class="hl-progress">
            <div class="hl-progress-fill"
              style="width:${((quizIndex + 1) / quizQuestions.length) * 100}%"></div>
          </div>
        </div>
        <div class="hl-lesson">
          <div class="hl-question">${escapeHTML(question.q)}</div>
          <div id="hl-options">
            ${question.a.map((option, index) => `
              <button class="hl-option" data-action="quiz-answer"
                data-index="${index}">
                ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
              </button>
            `).join("")}
          </div>
          <div id="hl-feedback"></div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function answerAssessment(answerIndex) {
    const question = quizQuestions[quizIndex];
    const correct = answerIndex === question.correct;

    quizAnswers.push({
      question,
      answerIndex,
      correct
    });

    if (correct) quizCorrect++;

    if (!correct) {
      progress.mistakes.push({
        unitId: question.unitId,
        question: question.q,
        options: question.a,
        correct: question.correct,
        explanation: question.explain,
        date: new Date().toISOString()
      });
    }

    progress.answered++;
    if (correct) progress.correct++;
    saveProgress();

    const buttons = mountElement.querySelectorAll(".hl-option");
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === question.correct) {
        button.style.background = "#edf7ef";
        button.style.borderColor = "#8ab696";
      } else if (index === answerIndex && !correct) {
        button.style.background = "#fbf0f3";
        button.style.borderColor = "#d89aaf";
      }
    });

    const feedback = mountElement.querySelector("#hl-feedback");
    feedback.innerHTML = `
      <div class="hl-feedback ${correct ? "good" : "bad"}">
        <strong>${correct ? "Correct!" : "Incorrect."}</strong>
        <p>${escapeHTML(question.explain)}</p>
        <button class="hl-button" data-action="quiz-next">
          ${quizIndex === quizQuestions.length - 1 ? "See my result" : "Next question →"}
        </button>
      </div>
    `;

    attachEvents();
  }

  function nextAssessmentQuestion() {
    quizIndex++;
    if (quizIndex >= quizQuestions.length) {
      finishAssessment();
    } else {
      showAssessmentQuestion();
    }
  }

  function finishAssessment() {
    const percentage = Math.round((quizCorrect / quizQuestions.length) * 100);

    progress.quizScores[currentTopic.id] = {
      score: quizCorrect,
      total: quizQuestions.length,
      percentage,
      date: new Date().toISOString()
    };

    saveProgress();

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-hero">
          <span class="hl-badge">Assessment complete</span>
          <h2>Your result</h2>
          <div class="hl-stats">
            <div class="hl-stat">
              <strong>${quizCorrect}/${quizQuestions.length}</strong>
              <span class="hl-muted">Correct</span>
            </div>
            <div class="hl-stat">
              <strong>${percentage}%</strong>
              <span class="hl-muted">Score</span>
            </div>
            <div class="hl-stat">
              <strong>${quizQuestions.length - quizCorrect}</strong>
              <span class="hl-muted">To review</span>
            </div>
          </div>
          <p>
            ${percentage >= 80
              ? "Excellent work. Keep building on this understanding."
              : percentage >= 60
                ? "Good effort. Review the questions you missed and practise again."
                : "Keep practising. Use the learning path and mistakes review to strengthen your understanding."}
          </p>
          <div class="hl-actions">
            <button class="hl-button" data-action="topic" data-topic="${currentTopic.id}">
              Back to topic
            </button>
            <button class="hl-button secondary" data-action="mistakes">
              Review mistakes
            </button>
          </div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function renderMistakes() {
    currentMode = "mistakes";

    const mistakes = progress.mistakes.slice().reverse();

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="home">← Back to pathway</button>
        </div>
        <div class="hl-hero">
          <span class="hl-badge">Revision notebook</span>
          <h2>Your mistakes</h2>
          <p>
            Questions answered incorrectly are saved here so you can
            revisit the explanations and practise the concepts again.
          </p>
        </div>
        <div class="hl-panel">
          ${mistakes.length === 0
            ? "<p>You haven't saved any mistakes yet. Keep practising!</p>"
            : mistakes.map((item, index) => `
              <div class="hl-mistake">
                <span class="hl-badge">${escapeHTML(item.unitId)}</span>
                <strong>${escapeHTML(item.question)}</strong>
                <p class="hl-muted">${escapeHTML(item.explanation)}</p>
                <p>
                  Correct answer:
                  <strong>${escapeHTML(item.options[item.correct])}</strong>
                </p>
                <button class="hl-button secondary"
                  data-action="retry-mistake" data-index="${index}">
                  Practise this question
                </button>
              </div>
            `).join("")}
          ${mistakes.length
            ? '<div class="hl-actions"><button class="hl-button light" data-action="clear-mistakes">Clear mistake notebook</button></div>'
            : ""}
        </div>
      </div>
    `;

    attachEvents();
  }

  function retryMistake(index) {
    const mistakes = progress.mistakes.slice().reverse();
    const item = mistakes[index];

    if (!item) return;

    const question = {
      q: item.question,
      a: item.options,
      correct: item.correct,
      explain: item.explanation
    };

    currentQuestion = question;
    currentMode = "retry";

    mountElement.innerHTML = `
      ${styles()}
      <div id="ib-aa-hl" class="hl-shell">
        <div class="hl-breadcrumb">
          <button data-action="mistakes">← Back to mistakes</button>
        </div>
        <div class="hl-lesson">
          <span class="hl-badge">Mistake review · ${escapeHTML(item.unitId)}</span>
          <h2>Try it again</h2>
          <div class="hl-question">${escapeHTML(question.q)}</div>
          <div id="hl-options">
            ${question.a.map((option, i) => `
              <button class="hl-option" data-action="retry-answer" data-index="${i}">
                ${String.fromCharCode(65 + i)}. ${escapeHTML(option)}
              </button>
            `).join("")}
          </div>
          <div id="hl-feedback"></div>
        </div>
      </div>
    `;

    attachEvents();
  }

  function answerRetry(index) {
    const question = currentQuestion;
    const correct = index === question.correct;

    const buttons = mountElement.querySelectorAll(".hl-option");
    buttons.forEach((button, i) => {
      button.disabled = true;
      if (i === question.correct) {
        button.style.background = "#edf7ef";
        button.style.borderColor = "#8ab696";
      }
    });

    if (correct) {
      progress.correct++;
      progress.answered++;
      saveProgress();
    }

    mountElement.querySelector("#hl-feedback").innerHTML = `
      <div class="hl-feedback ${correct ? "good" : "bad"}">
        <strong>${correct ? "Correct this time!" : "Keep reviewing."}</strong>
        <p>${escapeHTML(question.explain)}</p>
        <button class="hl-button" data-action="mistakes">Back to mistakes</button>
      </div>
    `;

    attachEvents();
  }

  function attachEvents() {
    const root = mountElement.querySelector("#ib-aa-hl");
    if (!root) return;

    root.onclick = function (event) {
      const button = event.target.closest("[data-action]");
      if (!button || button.disabled) return;

      const action = button.dataset.action;

      if (action === "home") renderHome();

      if (action === "topic") {
        renderTopic(button.dataset.topic);
      }

      if (action === "unit") {
        renderUnit(button.dataset.unit);
      }

      if (action === "lesson") {
        renderLesson(button.dataset.unit, button.dataset.lesson);
      }

      if (action === "answer") {
        answerPractice(
          button.dataset.unit,
          button.dataset.lesson,
          Number(button.dataset.index)
        );
      }

      if (action === "complete") {
        markComplete(button.dataset.unit);
        renderUnit(button.dataset.unit);
      }

      if (action === "next-unit") {
        const units = allUnits();
        const index = units.findIndex(unit => unit.id === button.dataset.unit);
        const next = units[index + 1];

        if (next) {
          if (!progress.unlocked.includes(next.id)) {
            progress.unlocked.push(next.id);
            saveProgress();
          }
          renderUnit(next.id);
        } else {
          renderHome();
        }
      }

      if (action === "assessment") {
        renderAssessment(button.dataset.topic);
      }

      if (action === "quiz-answer") {
        answerAssessment(Number(button.dataset.index));
      }

      if (action === "quiz-next") {
        nextAssessmentQuestion();
      }

      if (action === "mistakes") {
        renderMistakes();
      }

      if (action === "retry-mistake") {
        retryMistake(Number(button.dataset.index));
      }

      if (action === "retry-answer") {
        answerRetry(Number(button.dataset.index));
      }

      if (action === "clear-mistakes") {
        if (window.confirm("Clear your saved Mathematics AA HL mistakes?")) {
          progress.mistakes = [];
          saveProgress();
          renderMistakes();
        }
      }

      if (action === "reset-confirm") {
        if (window.confirm("Reset all Mathematics AA HL progress and saved mistakes?")) {
          progress = {
            ...defaultProgress,
            completed: [],
            mistakes: [],
            answered: 0,
            correct: 0,
            unlocked: ["A1"],
            quizScores: {}
          };
          saveProgress();
          renderHome();
        }
      }
    };
  }

  function open(selector) {
    mountElement = typeof selector === "string"
      ? document.querySelector(selector)
      : selector;

    if (!mountElement) {
      console.error("Mathematics AA HL mount element not found:", selector);
      return;
    }

    renderHome();
  }

  window.IBMathsAAHL = {
    open,
    getProgress: function () {
      return JSON.parse(JSON.stringify(progress));
    },
    reset: function () {
      progress = {
        ...defaultProgress,
        completed: [],
        mistakes: [],
        answered: 0,
        correct: 0,
        unlocked: ["A1"],
        quizScores: {}
      };
      saveProgress();
      if (mountElement) renderHome();
    }
  };

})();
