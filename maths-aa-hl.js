(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Analysis and Approaches HL
   * First assessment: 2029
   *
   * Mount:
   *   window.IBMathsAAHL.open("#ib-maths-aa-mount")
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

  const STORAGE_KEY = "ibhelper.mathsAA.hl.2029.pathway.v3";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Sequences and series, exponents and logarithms, complex numbers, counting and proof",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Arithmetic and geometric sequences and series",
          explanation: `An arithmetic sequence has a constant common difference d.

The nth term is:
uₙ = a + (n − 1)d

The sum of the first n terms is:
Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l)

where l is the last term.

A geometric sequence has a constant common ratio r.

The nth term is:
uₙ = arⁿ⁻¹

The sum of the first n terms is:
Sₙ = a(1 − rⁿ)/(1 − r), for r ≠ 1.

When |r| < 1, the sum to infinity is:
S∞ = a/(1 − r).

Sigma notation, Σuᵣ, represents a sum.

Example:
2, 5, 8, 11, ... has a = 2 and d = 3, so u₁₀ = 2 + 9 × 3 = 29.

HL technique: when a problem mixes arithmetic and geometric conditions, translate each condition into an equation in a and d (or a and r), then solve simultaneously. Always state the first term, common difference or ratio, and the number of terms before substituting.`
        },
        {
          title: "Exponents, logarithms and their laws",
          explanation: `Index laws:

aᵐ × aⁿ = aᵐ⁺ⁿ
aᵐ ÷ aⁿ = aᵐ⁻ⁿ
(aᵐ)ⁿ = aᵐⁿ
a⁰ = 1, for a ≠ 0
a⁻ⁿ = 1/aⁿ
a^(m/n) = ⁿ√(aᵐ)

A logarithm is the inverse of an exponential:

aˣ = b  ⇔  logₐ b = x

Logarithm laws (for positive arguments):

logₐ(xy) = logₐ x + logₐ y
logₐ(x/y) = logₐ x − logₐ y
logₐ(xⁿ) = n logₐ x
logₐ x = log_b x / log_b a  (change of base)

Also:
logₐ a = 1,  logₐ 1 = 0,  logₐ aˣ = x,  a^(logₐ x) = x

Example:
2ˣ = 32 ⇒ x = 5, since 2⁵ = 32.

HL requirements: the argument of a logarithm must be strictly positive, and the base must be positive and not equal to 1. When solving exponential equations, take logarithms of both sides and give answers in exact or 3 significant figures form as requested. When solving logarithmic equations, always check that every solution satisfies the domain conditions.`
        },
        {
          title: "Complex numbers",
          explanation: `A complex number is written z = a + bi, where a, b ∈ ℝ and i² = −1.

The real part is Re(z) = a and the imaginary part is Im(z) = b.

The conjugate is z* = a − bi, and
z z* = a² + b² = |z|².

The modulus is |z| = √(a² + b²).

Arithmetic:
(a + bi) + (c + di) = (a + c) + (b + d)i
(a + bi)(c + di) = (ac − bd) + (ad + bc)i

To divide, multiply numerator and denominator by the conjugate of the denominator.

Polar (modulus–argument) form:
z = r(cos θ + i sin θ) = re^(iθ)
where r = |z| > 0 and θ = arg z.

De Moivre's theorem:
[r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)

Roots of a complex number: the nth roots of z are equally spaced on a circle of radius |z|^(1/n), separated by angle 2π/n.

Example:
(1 + i)² = 1 + 2i + i² = 2i.

HL technique: when solving zⁿ = w, express w in polar form, then use
z = |w|^(1/n) [cos((θ + 2kπ)/n) + i sin((θ + 2kπ)/n)], k = 0, 1, ..., n − 1.
State the principal argument in the interval −π < arg z ≤ π unless told otherwise.`
        },
        {
          title: "Counting principles and the binomial theorem",
          explanation: `Factorial notation:
n! = n(n − 1)(n − 2) … 2 × 1,  with 0! = 1.

Permutations (order matters):
ⁿPᵣ = n!/(n − r)!

Combinations (order does not matter):
ⁿCᵣ = n!/[r!(n − r)!]

Example:
The number of ways to choose 2 people from 5 is
⁵C₂ = 10.

The binomial theorem:
(a + b)ⁿ = Σ(r=0 to n) ⁿCᵣ aⁿ⁻ʳ bʳ

The general term is ⁿCᵣ aⁿ⁻ʳ bʳ.

Useful results:
The number of subsets of a set of n elements is 2ⁿ.
The number of terms in (a + b)ⁿ is n + 1.

HL technique: for "find the coefficient of xᵏ" questions, write the general term, simplify its powers of x, set the exponent equal to k, solve for r, then evaluate the coefficient. Do not expand the whole bracket. When a counting problem involves restrictions, count the unrestricted case first and subtract the excluded cases, or split into disjoint cases and add.`
        },
        {
          title: "Proof and mathematical induction",
          explanation: `A proof must show that a statement holds for every value in its stated domain, using only valid logical steps.

Methods you must be able to use:

Direct proof: begin from known facts and deduce the result.

Proof by contradiction: assume the negation of the statement and derive a contradiction.

Proof by contrapositive: prove "not Q ⇒ not P" instead of "P ⇒ Q".

Proof by exhaustion: check every possible case.

Counterexample: a single counterexample disproves a general statement.

Mathematical induction (HL):
To prove a statement P(n) for all n ≥ 1:
1. Basis: show P(1) is true.
2. Assumption: assume P(k) is true for some k ≥ 1.
3. Inductive step: prove P(k + 1) is true, using the assumption.
4. Conclusion: therefore P(n) is true for all n ≥ 1.

Example:
Prove 1 + 2 + … + n = n(n + 1)/2.
Basis: n = 1 gives 1 = 1. ✓
Assume 1 + … + k = k(k + 1)/2.
Then 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the statement for k + 1. ∎

HL technique: always write the basis, the assumption and the conclusion explicitly. In the inductive step, start from the expression for n = k + 1 and use the assumption to replace the sum up to k.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Functions and graphs, quadratics, rational functions, transformations and modelling",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Functions, domain, range and composite functions",
          explanation: `A function maps each permitted input to exactly one output.

The domain is the set of permitted inputs; the range is the set of outputs.

For f(x) = 2x + 3, f(4) = 11.

A composite function is (f ∘ g)(x) = f(g(x)).
The domain of f ∘ g is the set of x in the domain of g for which g(x) lies in the domain of f.

The inverse function f⁻¹ reverses f.
To find it: write y = f(x), rearrange to make x the subject, then interchange x and y.
The graph of y = f⁻¹(x) is the reflection of y = f(x) in the line y = x.

A function has an inverse only if it is one-to-one on its domain. Restricting the domain can make a function one-to-one — for example, f(x) = x² on x ≥ 0 has inverse f⁻¹(x) = √x.

HL technique: state domains and ranges using correct notation (interval or set notation). When a function is defined piecewise, check which branch applies to the given input before substituting.`
        },
        {
          title: "Quadratic functions and equations",
          explanation: `A quadratic function has the form f(x) = ax² + bx + c, a ≠ 0.

Its graph is a parabola. The vertex is at
x = −b/(2a),
and the axis of symmetry is x = −b/(2a).

Completing the square gives vertex form:
f(x) = a(x − h)² + k, with vertex (h, k).

The roots of ax² + bx + c = 0 are
x = [−b ± √(b² − 4ac)]/(2a).

The discriminant Δ = b² − 4ac determines the nature of the roots:
Δ > 0: two distinct real roots
Δ = 0: one repeated real root
Δ < 0: no real roots (two complex conjugate roots)

The sum and product of the roots are:
α + β = −b/a,  αβ = c/a.

The quadratic formula is also valid for complex roots.

HL technique: for "find the range of a quadratic on a restricted domain", find the vertex, then evaluate f at the vertex (if it lies in the domain) and at the endpoints, and compare. For intersecting curves, form a quadratic and use the discriminant to find conditions for tangency.`
        },
        {
          title: "Rational functions and asymptotes",
          explanation: `A rational function is a quotient of polynomials.

For f(x) = 1/x, the asymptotes are x = 0 and y = 0.

For f(x) = 1/(x − 2) + 3, the asymptotes are x = 2 and y = 3; the graph is translated 2 right and 3 up.

Vertical asymptotes occur where the denominator is zero and the numerator is not zero.

Horizontal asymptotes describe behaviour as x → ±∞. Compare degrees:
• numerator degree < denominator degree: y = 0
• degrees equal: y = ratio of leading coefficients
• numerator degree = denominator degree + 1: an oblique (slant) asymptote

If a factor cancels from numerator and denominator, the graph has a removable discontinuity (a hole) at that x-value, not an asymptote.

Example:
f(x) = (x² − 1)/(x − 1) = x + 1 for x ≠ 1, so there is a hole at (1, 2).

HL technique: factorise numerator and denominator fully before identifying asymptotes and holes. To find where a graph crosses its horizontal asymptote, solve f(x) = asymptote value.`
        },
        {
          title: "Transformations of graphs",
          explanation: `For y = f(x) + a: translation a units upwards.

For y = f(x − a): translation a units to the right.

For y = af(x): vertical stretch by factor a.

For y = f(ax): horizontal stretch by factor 1/a.

A negative multiplier outside the function reflects in the x-axis.

A negative multiplier inside the function reflects in the y-axis.

For the general form
y = af(b(x − c)) + d:
a gives vertical stretch and possible reflection,
b gives horizontal stretch by 1/b and possible reflection,
c gives horizontal translation,
d gives vertical translation.

Example:
y = 3f(2(x − 1)) + 4 is f stretched horizontally by factor 1/2, stretched vertically by factor 3, translated 1 right and 4 up.

HL technique: when several transformations are combined, apply them in a consistent order and track key points and asymptotes individually. Remember that horizontal transformations act on x directly, so they behave "inside out".`
        },
        {
          title: "Modelling with functions",
          explanation: `Functions are used to model real situations. A good model must fit the data and make sense in context.

Key steps:
1. Identify the variables and their units.
2. Choose a suitable family of functions (linear, quadratic, exponential, sinusoidal).
3. Use the given information to determine the parameters.
4. Interpret the parameters in context.
5. Check the model against the domain of the problem.

Exponential models have the form
y = A·bˣ  or  y = A·e^(kx),
where A is the initial value and b (or k) determines growth or decay.

Sinusoidal models have the form
y = a sin(b(x − c)) + d,
where |a| is the amplitude, d is the vertical shift, and the period is 2π/b.

Example:
A population of 500 grows by 8% per year: P(t) = 500(1.08)ᵗ.

HL technique: in modelling questions, state the model, the meaning of each parameter, and the valid domain. When asked to "find when", solve the equation and reject solutions outside the domain. Round answers to a sensible number of significant figures and include units.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry and trigonometry",
      subtitle: "Vectors, trigonometry, circular functions and identities",
      color: "#c5dce9",
      lessons: [
        {
          title: "Vectors in two and three dimensions",
          explanation: `A vector has magnitude and direction. In component form:
v = (v₁, v₂, v₃).

The magnitude is
|v| = √(v₁² + v₂² + v₃²).

The scalar (dot) product is
a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ.

Therefore
cos θ = (a · b)/(|a||b|).

Two non-zero vectors are perpendicular exactly when a · b = 0.
They are parallel when one is a scalar multiple of the other.

Example:
a = (1, 2, 2), b = (2, 0, 1).
a · b = 2 + 0 + 2 = 4.
|a| = 3, |b| = √5, so cos θ = 4/(3√5).

HL technique: use the dot product to find angles and to prove perpendicularity. For the vector equation of a line, r = a + tb where a is a position vector on the line and b is a direction vector. To find the angle between two lines, use their direction vectors. Do not confuse a position vector with a direction vector.`
        },
        {
          title: "Trigonometric ratios, equations and the sine and cosine rules",
          explanation: `The sine rule:
a/sin A = b/sin B = c/sin C.

The cosine rule:
a² = b² + c² − 2bc cos A,
or cos A = (b² + c² − a²)/(2bc).

The area of a triangle is
Area = 1/2 ab sin C.

Angles in a triangle sum to 180° (π radians).

The sine rule can give the ambiguous case: when given two sides and a non-included angle, there may be 0, 1 or 2 possible triangles.

For general trigonometric equations, find all solutions in the required interval. Use the symmetry of the trigonometric functions and the periodic nature of the graphs.

Example:
Solve sin x = 1/2 for 0 ≤ x ≤ 2π.
Solutions: x = π/6 and x = 5π/6.

HL technique: always work in radians unless degrees are specified. When solving equations such as sin(kx + c) = d, first solve for the whole argument and then adjust for the range of kx + c. Check whether the question asks for all solutions or only those in a given interval.`
        },
        {
          title: "Circular functions and their graphs",
          explanation: `For y = sin x and y = cos x:
• Range: −1 ≤ y ≤ 1
• Period: 2π radians (360°)
• sin x = 0 at x = kπ
• cos x = 0 at x = π/2 + kπ

For y = tan x:
• Range: all real numbers
• Period: π radians (180°)
• Undefined where cos x = 0

For y = a sin(bx) + d:
• Amplitude = |a|
• Period = 2π/b
• Vertical shift = d
• Maximum value = d + |a|, minimum = d − |a|

The reciprocal functions are sec x = 1/cos x, cosec x = 1/sin x and cot x = cos x/sin x.

Example:
y = 3 sin(2x) + 1 has amplitude 3, period π, maximum 4 and minimum −2.

HL technique: sketch one full period using the amplitude, period and shift, and mark the key points (maxima, minima, intercepts). Use the graph to count solutions of an equation in a given interval — the number of solutions is the number of intersections.`
        },
        {
          title: "Trigonometric identities",
          explanation: `Pythagorean identity:
sin²θ + cos²θ = 1
1 + tan²θ = sec²θ
1 + cot²θ = cosec²θ

Double-angle identities:
sin 2θ = 2 sin θ cos θ
cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ
tan 2θ = 2 tan θ/(1 − tan²θ)

Compound-angle identities:
sin(A ± B) = sin A cos B ± cos A sin B
cos(A ± B) = cos A cos B ∓ sin A sin B
tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B)

Example:
Simplify sin 2θ/(1 + cos 2θ).
Using the identities: = 2 sin θ cos θ/(2cos²θ) = tan θ.

HL technique: when proving an identity, work on one side only until it matches the other, and keep the more complicated side for manipulation. Choose the form of cos 2θ that matches the other side of the identity. Do not treat an identity as an equation to be solved — never move terms across the equals sign.`
        },
        {
          title: "Geometry in three dimensions",
          explanation: `Three-dimensional problems are solved by identifying a suitable right-angled or general triangle within the figure.

Useful results:
• Volume of a prism = cross-sectional area × length
• Volume of a pyramid or cone = 1/3 × base area × height
• Volume of a sphere = 4/3 πr³
• Surface area of a sphere = 4πr²
• Volume of a cylinder = πr²h
• Curved surface area of a cone = πrl, where l is the slant height

The angle between a line and a plane is the angle between the line and its projection on the plane.

The angle between two planes is found using the normals to the planes, or by constructing a perpendicular section.

Example:
In a cuboid with sides 3, 4 and 12, the space diagonal is
√(3² + 4² + 12²) = √169 = 13.

HL technique: draw a clear diagram, mark right angles, and identify the triangle containing the required length or angle. Use Pythagoras' theorem repeatedly in 3D. When asked for an angle between a line and a plane, drop a perpendicular from the end of the line to the plane and use the resulting right-angled triangle.`
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and probability",
      subtitle: "Data analysis, probability, distributions and hypothesis testing",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Descriptive statistics and data analysis",
          explanation: `Univariate data can be displayed using histograms, box plots, cumulative frequency graphs and stem-and-leaf diagrams.

Measures of central tendency:
Mean = Σx/n
Median = middle value of ordered data
Mode = most frequent value

For grouped data, estimate the mean using class midpoints:
Mean ≈ Σ(f × midpoint)/Σf.

Measures of spread:
Range = max − min
Interquartile range IQR = Q₃ − Q₁
Standard deviation s measures spread about the mean.

A box plot shows the minimum, Q₁, median, Q₃ and maximum, and reveals skewness and outliers.

Example:
Data 2, 4, 4, 6, 9: mean = 5, median = 4, mode = 4.

HL technique: when comparing two distributions, compare both a measure of centre and a measure of spread, and comment on shape. For grouped data, use the class midpoints and state that the mean is an estimate. Use IQR, not range, when outliers may be present.`
        },
        {
          title: "Probability and conditional probability",
          explanation: `A probability lies between 0 and 1.

Complement: P(A') = 1 − P(A).

Addition rule:
P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

Mutually exclusive events: P(A ∩ B) = 0.

Independent events: P(A ∩ B) = P(A) × P(B).

Conditional probability:
P(A | B) = P(A ∩ B)/P(B), for P(B) > 0.

Bayes' theorem:
P(A | B) = P(B | A)P(A)/P(B).

Example:
If P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2, then
P(A | B) = 0.2/0.5 = 0.4.

HL technique: use Venn diagrams for two events and tree diagrams for multi-stage problems. In tree diagrams, multiply along branches and add across branches. Do not assume independence — test it by checking whether P(A ∩ B) = P(A)P(B). For conditional probability, restrict the sample space to the given event.`
        },
        {
          title: "Discrete random variables and distributions",
          explanation: `A discrete random variable takes countable values, each with a probability.

The probabilities must sum to 1.

Expected value:
E(X) = Σ x P(X = x)

Variance:
Var(X) = E(X²) − [E(X)]²

Standard deviation is the square root of the variance.

For a linear transformation:
E(aX + b) = aE(X) + b
Var(aX + b) = a²Var(X)

The binomial distribution models the number of successes in n independent trials, each with the same probability p of success:
X ~ B(n, p)
P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ
E(X) = np,  Var(X) = np(1 − p)

Example:
For X ~ B(10, 0.3), E(X) = 3 and Var(X) = 2.1.

HL technique: check the binomial conditions (fixed n, independent trials, constant p, two outcomes) before using the model. When asked for "at least" or "at most", use the complement where it is quicker. Remember Var(aX) = a²Var(X), not aVar(X).`
        },
        {
          title: "The normal distribution",
          explanation: `The normal distribution is continuous, symmetric and bell-shaped, described by mean μ and standard deviation σ:
X ~ N(μ, σ²).

The standardised variable is
Z = (X − μ)/σ, with Z ~ N(0, 1).

Approximately:
68% of values lie within 1σ of the mean,
95% within 2σ,
99.7% within 3σ.

The normal distribution is used to model continuous data and to approximate the binomial distribution when n is large and p is not close to 0 or 1.

Example:
If X ~ N(50, 16), then σ = 4 and
P(X > 58) = P(Z > 2) ≈ 0.0228.

HL technique: for continuous variables, P(X = a) = 0, so P(X < a) = P(X ≤ a). Use the calculator's normal CDF for probabilities and inverse normal for finding a value given a probability. When approximating a binomial with a normal distribution, use a continuity correction, and check np > 5 and n(1 − p) > 5.`
        },
        {
          title: "Hypothesis testing",
          explanation: `A hypothesis test assesses evidence against a null hypothesis H₀, using a significance level α.

Steps:
1. State H₀ and the alternative H₁.
2. Choose the significance level α (commonly 0.05 or 0.01).
3. Calculate the test statistic or p-value.
4. Compare the p-value with α, or the test statistic with the critical value.
5. State the conclusion in context.

If p-value < α, reject H₀; otherwise do not reject H₀.

A Type I error is rejecting a true H₀; a Type II error is failing to reject a false H₀.

For a binomial test, the test statistic is the observed number of successes, and the p-value is the probability of a result at least as extreme, in the direction of H₁.

Example:
Testing whether a coin is biased after 20 tosses giving 15 heads, with H₁: p ≠ 0.5, the p-value is the probability of 15 or more heads, or 5 or fewer, under H₀.

HL technique: always define the parameter in words, state H₀ and H₁ in terms of the parameter, and write the conclusion in the context of the problem. Distinguish clearly between one-tailed and two-tailed tests. Never say "accept H₀" — say "do not reject H₀" or "insufficient evidence".`
        }
      ]
    },

    {
      id: "E",
      name: "Calculus",
      subtitle: "Differential calculus, integration, kinematics and further techniques",
      color: "#d3d8b7",
      lessons: [
        {
          title: "Principles of differential calculus",
          explanation: `The derivative measures the instantaneous rate of change of a function.

It is defined as the limit of the gradient of a secant:
f'(x) = lim(h→0) [f(x + h) − f(x)]/h

Standard derivatives:
d/dx (xⁿ) = nxⁿ⁻¹
d/dx (eˣ) = eˣ
d/dx (ln x) = 1/x, for x > 0
d/dx (sin x) = cos x
d/dx (cos x) = −sin x
d/dx (tan x) = sec²x

The derivative of a constant is zero.

Example:
If f(x) = x³, then f'(x) = 3x², so f'(2) = 12.

The derivative gives the gradient of the tangent at a point, and the normal has gradient −1/f'(a).

HL technique: be able to recognise the derivative as a limit and use it to find the gradient at a point. The equation of the tangent at x = a is y − f(a) = f'(a)(x − a). The normal is perpendicular, so its gradient is the negative reciprocal of f'(a).`
        },
        {
          title: "Techniques of differentiation",
          explanation: `Rules for differentiation:

Product rule:
d/dx [u(x)v(x)] = u'v + uv'

Quotient rule:
d/dx [u/v] = (u'v − uv')/v²

Chain rule:
d/dx f(g(x)) = f'(g(x)) · g'(x)

Example:
Differentiate y = (3x + 1)⁵.
Using the chain rule: y' = 5(3x + 1)⁴ × 3 = 15(3x + 1)⁴.

Example:
Differentiate y = x²eˣ.
Using the product rule: y' = 2xeˣ + x²eˣ = eˣ(2x + x²).

HL technique: identify which rule applies before differentiating. For nested functions, apply the chain rule repeatedly. Simplify the result, and check that the derivative is consistent with the expected form. When differentiating a quotient with a constant numerator, the result is negative and decreasing.`
        },
        {
          title: "Stationary points, optimisation and curve sketching",
          explanation: `A stationary point occurs where f'(x) = 0.

To find and classify stationary points:
1. Solve f'(x) = 0 for x.
2. Substitute into f(x) to find y.
3. Use the second derivative:
   f''(x) > 0 gives a local minimum,
   f''(x) < 0 gives a local maximum,
   f''(x) = 0 is inconclusive — use the first-derivative sign change test.

A point of inflexion occurs where the concavity changes; at such a point f''(x) = 0 may hold, but f''(x) = 0 alone is not sufficient.

For optimisation problems:
1. Define the quantity to be optimised.
2. Express it as a function of one variable, using any constraint.
3. Find stationary points and check the domain and endpoints.
4. Interpret the result in context.

Example:
f(x) = x³ − 3x has f'(x) = 3x² − 3 = 0 at x = ±1.
f''(x) = 6x, so x = 1 is a minimum and x = −1 is a maximum.

HL technique: always check the endpoints of a closed domain as well as stationary points. For a point of inflexion, verify that the sign of f'' changes on either side. State the answer in the form the question requires (e.g. "maximum area is 36 m²").`
        },
        {
          title: "Techniques of integration",
          explanation: `Integration is the reverse of differentiation.

Standard integrals:
∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, for n ≠ −1
∫(1/x) dx = ln|x| + C
∫eˣ dx = eˣ + C
∫cos x dx = sin x + C
∫sin x dx = −cos x + C

Integration by substitution:
∫f(g(x))g'(x) dx = ∫f(u) du, where u = g(x).

Integration by parts:
∫u dv = uv − ∫v du

For a definite integral:
∫ₐᵇ f(x) dx = F(b) − F(a), where F'(x) = f(x).

Example:
∫₀¹ (2x + 1)³ dx. Let u = 2x + 1, du = 2 dx.
= 1/2 ∫₁³ u³ du = 1/2 × [u⁴/4]₁³ = 1/2 × (81 − 1)/4 = 10.

HL technique: choose substitution when you see a function and its derivative; choose integration by parts when the integrand is a product of different types of functions (e.g. x·eˣ). Always include + C for indefinite integrals. For definite integrals, change the limits when you substitute, or substitute back before evaluating.`
        },
        {
          title: "Kinematics and problem-solving with calculus",
          explanation: `Kinematics uses calculus to describe motion.

If s(t) is displacement:
velocity v(t) = ds/dt
acceleration a(t) = dv/dt = d²s/dt²

Conversely:
displacement = ∫v dt
velocity = ∫a dt

The total distance travelled is the integral of |v(t)|, so split the interval wherever v(t) = 0.

The definite integral ∫ₐᵇ f(x) dx gives the signed area between the curve and the x-axis. Geometric area requires splitting at x-intercepts and adding the magnitudes.

Example:
If v(t) = 6t − 2, then s(t) = 3t² − 2t + C, and C is found from an initial condition such as s(0) = 5.

HL technique: for total distance, find when v(t) = 0 and integrate |v| over each sub-interval. For area between two curves, integrate (upper − lower) between intersection points. Always interpret the final answer in context, with correct units, and check that it is reasonable.`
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
          `An arithmetic sequence has first term ${a} and common difference ${d}. Find its ${term}th term.`,
          answer,
          `Use uₙ = a + (n − 1)d.

u${term} = ${a} + (${term} − 1) × ${d} = ${answer}.`,
          "Arithmetic sequences"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + (k % 5);
        const r = 2 + (k % 2);
        const term = 3 + (k % 4);
        const answer = a * r ** (term - 1);

        return makeQuestion(
          `A geometric sequence has first term ${a} and common ratio ${r}. Find its ${term}th term.`,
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
          "Counting principles"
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
        "Proof and algebra"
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
          "Functions"
        );
      }

      if (lessonIndex === 1) {
        const r1 = 1 + (k % 5);
        const r2 = r1 + 2;
        const answer = r1 + r2;

        return makeQuestion(
          `A quadratic has roots ${r1} and ${r2}. What is the sum of its roots?`,
          answer,
          `Using α + β = −b/a, add the roots:

${r1} + ${r2} = ${answer}.`,
          "Quadratic functions"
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
          "Rational functions"
        );
      }

      if (lessonIndex === 3) {
        const shift = 1 + (k % 6);

        return makeQuestion(
          `The graph y = f(x) is translated ${shift} units to the right. What value of a is used in y = f(x − a)?`,
          shift,
          `A translation ${shift} units to the right is represented by:

y = f(x − ${shift}).`,
          "Transformations"
        );
      }

      const initial = 100 + (k % 5) * 10;
      const rate = 5 + (k % 4);
      const answer = Number((initial * (1 + rate / 100)).toFixed(2));

      return makeQuestion(
        `A quantity starts at ${initial} and grows by ${rate}% per year. Find its value after 1 year, to 2 decimal places.`,
        answer,
        `Use the exponential model y = A(1 + r)ᵗ.

After 1 year: ${initial} × (1 + ${rate}/100) = ${answer}.`,
        "Modelling with functions",
        0.011
      );
    }

    if (topicId === "C") {
      if (lessonIndex === 0) {
        const a = [1, 2, 3][k % 3];
        const b = [2, 1, 2][k % 3];
        const c = [2, 2, 1][k % 3];
        const answer = a * a + b * b + c * c;

        return makeQuestion(
          `Find |v|² for the vector v = (${a}, ${b}, ${c}).`,
          answer,
          `|v|² = v₁² + v₂² + v₃²

= ${a}² + ${b}² + ${c}² = ${answer}.`,
          "Vectors"
        );
      }

      if (lessonIndex === 1) {
        const r = 2 + (k % 6);
        const theta = 2;
        const answer = r * theta;

        return makeQuestion(
          `A sector has radius ${r} cm and angle 2 radians. Find its arc length.`,
          answer,
          `Use s = rθ.

s = ${r} × 2 = ${answer} cm.`,
          "Trigonometry"
        );
      }

      if (lessonIndex === 2) {
        const angle = 30 + (k % 4) * 15;
        const answer = Number(
          Math.sin(angle * Math.PI / 180).toFixed(3)
        );

        return makeQuestion(
          `Find sin(${angle}°), to 3 decimal places.`,
          answer,
          `sin(${angle}°) ≈ ${answer}.`,
          "Circular functions",
          0.0011
        );
      }

      if (lessonIndex === 3) {
        const theta = 15 + (k % 4) * 10;
        const answer = Number(
          (2 * Math.sin(theta * Math.PI / 180) *
            Math.cos(theta * Math.PI / 180)).toFixed(3)
        );

        return makeQuestion(
          `Using sin 2θ = 2 sin θ cos θ, find sin(2 × ${theta}°), to 3 decimal places.`,
          answer,
          `sin(2 × ${theta}°) = sin(${2 * theta}°) ≈ ${answer}.`,
          "Trigonometric identities",
          0.0011
        );
      }

      const a = 3 + (k % 5);
      const b = 4;
      const c = 12;
      const answer = Math.sqrt(a * a + b * b + c * c);

      return makeQuestion(
        `A cuboid has sides ${a}, ${b} and ${c}. Find its space diagonal, to 3 decimal places.`,
        Number(answer.toFixed(3)),
        `Use the 3D Pythagorean theorem:

d = √(${a}² + ${b}² + ${c}²) = √${a * a + b * b + c * c} ≈ ${answer.toFixed(3)}.`,
        "Geometry in 3D",
        0.0011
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
          "Descriptive statistics"
        );
      }

      if (lessonIndex === 1) {
        const pA = 2 + (k % 5);
        const pB = 3 + (k % 4);
        const pAB = 1 + (k % 2);
        const answer = Number(((pA + pB - pAB) / 10).toFixed(2));

        return makeQuestion(
          `P(A) = ${pA}/10, P(B) = ${pB}/10 and P(A ∩ B) = ${pAB}/10. Find P(A ∪ B).`,
          answer,
          `Use the addition rule:

P(A ∪ B) = P(A) + P(B) − P(A ∩ B)

= ${pA}/10 + ${pB}/10 − ${pAB}/10 = ${answer}.`,
          "Probability",
          0.0011
        );
      }

      if (lessonIndex === 2) {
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
          "Discrete distributions",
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
          `z = (x − μ)/σ

z = (${x} − ${mean})/${sd} = 1.`,
          "Normal distribution"
        );
      }

      const nValue = 20;
      const observed = 15 + (k % 3);
      const answer = 0.05;

      return makeQuestion(
        `A hypothesis test uses significance level α = 0.05 and gives p-value 0.03. What is the correct decision value (1 = reject H₀, 0 = do not reject H₀)?`,
        1,
        `Since p-value 0.03 < α = 0.05, reject H₀.`,
        "Hypothesis testing"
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
          "Principles of differentiation"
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
        "Kinematics and calculus"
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
              IB Mathematics · Analysis and Approaches · HL
            </div>

            <h1 class="math-main-title">2029 Learning Pathway</h1>

            <div class="math-muted">
              Build understanding topic by topic, practise, and track your progress on this device.
            </div>
          </div>

          <span class="math-topic-pill">Higher Level</span>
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
              Reset HL progress
            </button>
          </div>
        </div>

        <div class="math-topic-grid">
          ${cards}
        </div>

        <p class="math-muted" style="text-align:center;margin:24px 0 0">
          IB Mathematics AA HL · Your progress is saved on this device.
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
          "Reset all Mathematics AA HL progress, scores and saved mistakes?"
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
        "IB Mathematics AA HL mount element was not found."
      );
      return;
    }

    mountElement = element;

    injectStyles();
    attachEvents();
    renderPath();
  }

  window.IBMathsAAHL = {
    open,

    getProgress() {
      return JSON.parse(JSON.stringify(progress));
    },

    reset() {
      if (!confirm("Reset all Mathematics AA HL pathway progress?")) {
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
