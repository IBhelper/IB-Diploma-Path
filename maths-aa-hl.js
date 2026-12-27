(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Analysis and Approaches HL
   * First assessment: May 2029
   *
   * Mount:
   *   window.IBMathsAAHL.open("#ib-maths-aa-mount")
   *
   * STRUCTURE
   *   Five official IB topics
   *   HL-only material integrated into the relevant topics
   *   Five or six lessons per topic
   *   Each lesson:
   *      Detailed explanation
   *      Worked examples
   *      Formula reference
   *      Examination advice
   *      Two 20-question tests
   *   Each topic:
   *      30-question cumulative assessment
   *
   * FEATURES
   *   Sequential unlocking
   *   Local progress saving
   *   Saved mistakes notebook
   *   Explanations after every question
   *   Score tracking
   *   Assessment history
   *   Topic progress
   *   Revision and retesting
   *   HL examination preparation
   *
   * CURRICULUM
   *   IB Mathematics AA HL
   *   First teaching: August 2027
   *   First assessment: May 2029
   *
   * Official syllabus:
   *   https://www.ibo.org/programmes/diploma-programme/
   *   curriculum/mathematics/
   */

  const STORAGE_KEY = "ibhelper.mathsAA.hl.2029.pathway.v1";

  const topics = [

    // =====================================================
    // TOPIC A — NUMBER AND ALGEBRA
    // =====================================================

    {
      id: "A",
      name: "Number and algebra",
      subtitle:
        "Sequences, series, exponents, logarithms, combinatorics, complex numbers and proof",
      color: "#e9c5d5",

      lessons: [

        {
          title: "Arithmetic sequences and series",

          explanation: `A sequence is an ordered list of numbers following a mathematical pattern.

An arithmetic sequence has a constant difference between consecutive terms. This is called the common difference, d.

GENERAL TERM

uₙ = a + (n − 1)d

where:
a = first term
d = common difference
n = position of the term

WORKED EXAMPLE

Find the 15th term of:

5, 9, 13, 17, ...

a = 5
d = 4

u₁₅ = 5 + (15 − 1)(4)
u₁₅ = 5 + 56
u₁₅ = 61

SUM OF AN ARITHMETIC SERIES

Sₙ = n/2 [2a + (n − 1)d]

Alternatively:

Sₙ = n/2 (a + l)

where l is the last term.

SIGMA NOTATION

Σ represents a sum.

For example:

Σᵣ₌₁⁵ r = 1 + 2 + 3 + 4 + 5 = 15.

HIGHER LEVEL THINKING

You may be given two non-consecutive terms rather than the first term and common difference.

Set up simultaneous equations using:

uₘ = a + (m − 1)d
uₙ = a + (n − 1)d

Then solve for a and d.

EXAMINATION ADVICE

• Distinguish between a term and a sum.
• Check whether the question asks for the nth term or the first n terms.
• Keep the indexing consistent.
• Show the substitution into the formula.
• Interpret the answer in context.`,

          formulas: [
            "uₙ = a + (n − 1)d",
            "Sₙ = n/2 [2a + (n − 1)d]",
            "Sₙ = n(a + l)/2",
            "Σᵣ₌₁ⁿ r = n(n + 1)/2"
          ],

          examples: [
            "Find the 20th term of 7, 11, 15, ...",
            "Find the sum of the first 25 terms of an arithmetic sequence.",
            "Given u₄ = 14 and u₁₀ = 38, determine a and d."
          ],

          mistakes: [
            "Using nd instead of (n − 1)d.",
            "Using the nth-term formula when the question asks for a sum.",
            "Confusing the number of terms with the final term."
          ]
        },

        {
          title: "Geometric sequences and series",

          explanation: `A geometric sequence has a constant ratio between consecutive terms.

The common ratio is:

r = uₙ₊₁/uₙ

GENERAL TERM

uₙ = arⁿ⁻¹

where:
a = first term
r = common ratio

WORKED EXAMPLE

Find the sixth term of:

3, 6, 12, 24, ...

a = 3
r = 2

u₆ = 3 × 2⁵
u₆ = 96

FINITE SUM

Sₙ = a(1 − rⁿ)/(1 − r)

for r ≠ 1.

SUM TO INFINITY

When |r| < 1:

S∞ = a/(1 − r)

This is possible because successive terms become progressively smaller.

GEOMETRIC MODELLING

Geometric sequences can model:
• Repeated percentage growth.
• Depreciation.
• Repeated scaling.
• Certain population models.
• Infinite recurring structures.

HIGHER LEVEL PROBLEMS

You may need to determine an unknown ratio from information about two terms, or use a geometric sum in a multi-stage model.

EXAMINATION ADVICE

• Identify whether the ratio is positive or negative.
• Check the condition |r| < 1 before using the infinite sum.
• Distinguish between a finite and infinite series.
• Be careful with alternating signs.`,

          formulas: [
            "uₙ = arⁿ⁻¹",
            "Sₙ = a(1 − rⁿ)/(1 − r)",
            "S∞ = a/(1 − r), |r| < 1"
          ],

          examples: [
            "Find the eighth term of a geometric sequence.",
            "Determine the sum of the first ten terms.",
            "Find the infinite sum when a = 12 and r = 0.4."
          ],

          mistakes: [
            "Using n instead of n − 1 in the general term.",
            "Using the infinite sum when |r| ≥ 1.",
            "Incorrectly handling a negative common ratio."
          ]
        },

        {
          title: "Exponents and logarithms",

          explanation: `Exponential and logarithmic functions are inverse operations.

INDEX LAWS

aᵐ × aⁿ = aᵐ⁺ⁿ

aᵐ/aⁿ = aᵐ⁻ⁿ

(aᵐ)ⁿ = aᵐⁿ

a⁻ⁿ = 1/aⁿ

a⁰ = 1

LOGARITHMS

If:

aˣ = b

then:

logₐ(b) = x

Example:

3ˣ = 81

3⁴ = 81

Therefore x = 4.

LOGARITHM LAWS

logₐ(xy) = logₐx + logₐy

logₐ(x/y) = logₐx − logₐy

logₐ(xⁿ) = n logₐx

CHANGE OF BASE

logₐx = ln(x)/ln(a)

This is particularly useful when using a calculator.

SOLVING EXPONENTIAL EQUATIONS

Example:

5 × 2ˣ = 40

2ˣ = 8

x = 3.

When the bases cannot be made equal, take logarithms.

SOLVING LOGARITHMIC EQUATIONS

Example:

log₂(x) = 5

x = 2⁵ = 32.

DOMAIN RESTRICTIONS

The argument of a logarithm must be positive.

logₐ(x) requires x > 0.

HIGHER LEVEL APPLICATIONS

Exponential models can be rearranged to find an unknown time, growth rate or parameter.

Always check the original equation after solving.

EXAMINATION ADVICE

• Check logarithmic domains.
• Never split log(x + y) into log x + log y.
• Remember that logarithms are only defined for positive arguments.
• Check for extraneous solutions.`,

          formulas: [
            "aᵐaⁿ = aᵐ⁺ⁿ",
            "logₐ(xy) = logₐx + logₐy",
            "logₐ(x/y) = logₐx − logₐy",
            "logₐ(xⁿ) = n logₐx",
            "logₐx = ln(x)/ln(a)"
          ],

          examples: [
            "Solve 2ˣ = 64.",
            "Solve 3 × 5ˣ = 375.",
            "Solve log₂(x − 1) = 3."
          ],

          mistakes: [
            "Applying logarithm laws to sums.",
            "Ignoring the positive-domain restriction.",
            "Forgetting to check the original equation."
          ]
        },

        {
          title: "Combinatorics and the binomial theorem",

          explanation: `Combinatorics studies the number of possible arrangements and selections.

FACTORIALS

n! = n(n − 1)(n − 2)...1

0! = 1

PERMUTATIONS

Order matters.

ⁿPᵣ = n!/(n − r)!

COMBINATIONS

Order does not matter.

ⁿCᵣ = n!/[r!(n − r)!]

WORKED EXAMPLE

Select three students from eight.

⁸C₃ = 8!/(3!5!)

= 56.

THE BINOMIAL THEOREM

(a + b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ aⁿ⁻ʳbʳ

Example:

(x + 2)³

= x³ + 6x² + 12x + 8.

GENERAL TERM

Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳbʳ

This formula is useful when finding a particular coefficient without expanding the entire expression.

COMBINATORIAL REASONING

For more complicated problems:
1. Identify whether order matters.
2. Determine whether repetition is allowed.
3. Identify restrictions.
4. Choose the appropriate counting method.
5. Check whether cases overlap.

EXAMINATION ADVICE

• Do not automatically use combinations.
• Carefully interpret words such as arrange, select and repeat.
• For a particular binomial coefficient, identify the correct general term.
• Show factorial simplification clearly.`,

          formulas: [
            "n! = n(n − 1)...1",
            "ⁿPᵣ = n!/(n − r)!",
            "ⁿCᵣ = n!/[r!(n − r)!]",
            "(a + b)ⁿ = Σ ⁿCᵣaⁿ⁻ʳbʳ"
          ],

          examples: [
            "How many arrangements can be formed from six different objects?",
            "Find the coefficient of x³ in (2x + 1)⁶.",
            "Determine the number of ways to select four people from ten."
          ],

          mistakes: [
            "Using permutations when order does not matter.",
            "Using combinations when order matters.",
            "Selecting the wrong term in a binomial expansion."
          ]
        },

        {
          title: "Complex numbers and their properties — HL",

          explanation: `Complex numbers extend the real number system.

The imaginary unit is defined by:

i² = −1

A complex number is written:

z = a + bi

where a and b are real numbers.

REAL AND IMAGINARY PARTS

Re(z) = a

Im(z) = b

Example:

z = 4 + 3i

Re(z) = 4
Im(z) = 3

EQUALITY

Two complex numbers are equal if their real parts and imaginary parts are separately equal.

ADDITION AND SUBTRACTION

(3 + 2i) + (4 − 5i)
= 7 − 3i

MULTIPLICATION

(2 + 3i)(1 − i)

= 2 − 2i + 3i − 3i²

= 5 + i.

COMPLEX CONJUGATES

If:

z = a + bi

then:

z̄ = a − bi.

A useful identity is:

z z̄ = a² + b².

DIVISION

Multiply the numerator and denominator by the conjugate of the denominator.

MODULUS

|z| = √(a² + b²).

ARGUMENT

The argument is the angle made by the complex number with the positive real axis.

arg(z) = θ.

POLAR FORM

z = r(cos θ + i sin θ)

or:

z = r cis θ.

Here r = |z|.

DE MOIVRE'S THEOREM

[r(cos θ + i sin θ)]ⁿ
= rⁿ(cos nθ + i sin nθ).

This allows powers of complex numbers to be calculated efficiently.

ROOTS OF COMPLEX NUMBERS

To find nth roots, use:

zₖ = r¹/ⁿ cis[(θ + 2kπ)/n]

where k = 0, 1, ..., n − 1.

EXAMINATION ADVICE

• Always simplify i² to −1.
• Distinguish between modulus and argument.
• State the argument in the correct interval.
• Remember that nth roots give n distinct values when the number is non-zero.
• Draw an Argand diagram when it helps explain the geometry.`,

          formulas: [
            "i² = −1",
            "z = a + bi",
            "z̄ = a − bi",
            "|z| = √(a² + b²)",
            "z = r cis θ",
            "zⁿ = rⁿ cis(nθ)"
          ],

          examples: [
            "Simplify (3 + 2i)(2 − i).",
            "Find the modulus of 5 − 12i.",
            "Express a complex number in polar form.",
            "Find the cube roots of a complex number."
          ],

          mistakes: [
            "Treating i as a real number.",
            "Forgetting that i² = −1.",
            "Using the wrong quadrant for an argument.",
            "Giving only one root when several are required."
          ]
        },

        {
          title: "Proof and algebraic manipulation",

          explanation: `Mathematical proof establishes that a statement is true for every value in its specified domain.

IDENTITIES

An identity is true for all permitted values.

For example:

(x + 2)(x + 3)
= x² + 5x + 6.

DIRECT PROOF

Start from established facts and use valid mathematical steps to reach the required result.

PROOF BY CONTRADICTION

1. Assume the opposite of the required statement.
2. Use logical mathematical steps.
3. Obtain a contradiction.
4. Conclude that the original statement is true.

MATHEMATICAL INDUCTION

Induction is used to prove statements involving positive integers.

Step 1: Base case.

Verify the statement for n = 1.

Step 2: Inductive hypothesis.

Assume the statement is true for n = k.

Step 3: Inductive step.

Use the assumption to prove the statement for n = k + 1.

Step 4: Conclusion.

Therefore the statement is true for all positive integers n.

ALGEBRAIC MANIPULATION

You should be able to:
• Expand and factorise expressions.
• Simplify algebraic fractions.
• Rearrange formulae.
• Manipulate surds.
• Establish equivalence.
• Work with inequalities.

INEQUALITIES

When multiplying or dividing an inequality by a negative number, reverse its direction.

EXAMINATION ADVICE

• Clearly identify the statement being proved.
• State the inductive hypothesis.
• Do not assume the conclusion.
• Explain why each important step follows.
• Finish with a clear conclusion.

Proof by counterexample is not part of the revised 2029 HL content.`,

          formulas: [
            "P(1): establish the base case",
            "P(k): assume the inductive hypothesis",
            "P(k) ⇒ P(k + 1)",
            "Negative multiplication reverses inequality"
          ],

          examples: [
            "Prove a formula for the sum of the first n odd integers.",
            "Prove divisibility using mathematical induction.",
            "Establish an algebraic identity."
          ],

          mistakes: [
            "Not establishing the base case.",
            "Assuming the statement to be proved.",
            "Failing to demonstrate the k + 1 case.",
            "Forgetting to reverse an inequality."
          ]
        }
      ]
    },

    // =====================================================
    // TOPIC B — FUNCTIONS
    // =====================================================

    {
      id: "B",
      name: "Functions",
      subtitle:
        "Representations, polynomial functions, asymptotes, trigonometric functions and transformations",
      color: "#d8c8ed",

      lessons: [

        {
          title: "Representation and composition of functions",

          explanation: `A function assigns exactly one output to every permitted input.

FUNCTION NOTATION

f(x) = 2x + 3.

For x = 4:

f(4) = 11.

DOMAIN

The domain is the set of permitted inputs.

RANGE

The range is the set of possible outputs.

COMPOSITE FUNCTIONS

(f ∘ g)(x) = f(g(x)).

Example:

f(x) = 2x + 1
g(x) = x²

f(g(x)) = 2x² + 1.

ORDER MATTERS.

INVERSE FUNCTIONS

An inverse reverses the action of a function.

To find an inverse:

1. Write y = f(x).
2. Interchange x and y.
3. Rearrange for y.
4. Write f⁻¹(x).

A function must be one-to-one on its domain to possess an inverse function.

THE HORIZONTAL LINE TEST

If a horizontal line intersects the graph more than once, the function is not one-to-one on that domain.

RESTRICTIONS

For example:

f(x) = x²

is not one-to-one over all real numbers.

However, if the domain is restricted to x ≥ 0, its inverse is:

f⁻¹(x) = √x.

EXAMINATION ADVICE

• Always state the domain when it matters.
• Check composite-function order.
• Remember that f⁻¹(x) does not mean 1/f(x).
• Verify inverse functions through composition.`,

          formulas: [
            "(f ∘ g)(x) = f(g(x))",
            "f⁻¹(f(x)) = x",
            "f(f⁻¹(x)) = x"
          ],

          examples: [
            "Find f(g(x)) for two given functions.",
            "Determine the inverse of a linear function.",
            "Find a suitable domain restriction for a quadratic."
          ],

          mistakes: [
            "Reversing the order of composition.",
            "Confusing inverse and reciprocal functions.",
            "Ignoring domain restrictions."
          ]
        },

        {
          title: "Polynomial functions and equations",

          explanation: `A polynomial is an expression containing non-negative integer powers of x.

GENERAL FORM

f(x) = aₙxⁿ + ... + a₁x + a₀.

The highest power is the degree.

QUADRATIC FUNCTIONS

f(x) = ax² + bx + c.

ROOTS

Solve:

ax² + bx + c = 0.

Quadratic formula:

x = [−b ± √(b² − 4ac)]/(2a).

DISCRIMINANT

Δ = b² − 4ac.

Δ > 0: two distinct real roots.

Δ = 0: one repeated real root.

Δ < 0: no real roots.

AXIS OF SYMMETRY

x = −b/(2a).

ROOTS AND FACTORS

If x = p is a root, then (x − p) is a factor.

THE FACTOR THEOREM

If f(p) = 0, then (x − p) is a factor of f(x).

THE REMAINDER THEOREM

The remainder when f(x) is divided by (x − p) is f(p).

POLYNOMIAL GRAPH BEHAVIOUR

The degree and leading coefficient determine the end behaviour.

A polynomial of odd degree has opposite end behaviour.

A polynomial of even degree has matching end behaviour.

MULTIPLICITY

An even-multiplicity root generally touches the x-axis.

An odd-multiplicity root generally crosses the x-axis.

HIGHER LEVEL PRACTICE

Be prepared to factorise higher-degree polynomials, use the factor theorem and establish relationships between roots and coefficients.

EXAMINATION ADVICE

• Check all possible factors.
• Verify roots by substitution.
• Distinguish repeated roots from distinct roots.
• Use the degree to check the maximum possible number of roots.`,

          formulas: [
            "x = (−b ± √Δ)/(2a)",
            "Δ = b² − 4ac",
            "x = −b/(2a)",
            "f(p) = 0 ⇒ (x − p) is a factor"
          ],

          examples: [
            "Solve a quadratic using the discriminant.",
            "Factorise a cubic polynomial.",
            "Determine unknown coefficients using the factor theorem."
          ],

          mistakes: [
            "Incorrectly calculating the discriminant.",
            "Using the wrong signs in the quadratic formula.",
            "Confusing roots with y-intercepts."
          ]
        },

        {
          title: "Rational functions and asymptotes",

          explanation: `A rational function is a quotient of polynomial expressions.

f(x) = P(x)/Q(x).

VERTICAL ASYMPTOTES

These may occur at excluded values where the denominator is zero and the function becomes unbounded.

HORIZONTAL ASYMPTOTES

Describe the behaviour as x approaches positive or negative infinity.

For:

f(x) = 1/x

the asymptotes are:

x = 0
y = 0.

TRANSLATIONS

For:

f(x) = 1/(x − 2) + 3

the vertical asymptote is x = 2.

The horizontal asymptote is y = 3.

OBLIQUE ASYMPTOTES

Polynomial division can identify an oblique asymptote when the numerator has degree exactly one greater than the denominator.

REMOVABLE DISCONTINUITIES

If a common factor cancels, the original function may have a hole rather than an asymptote.

GRAPH ANALYSIS

Identify:
• Domain.
• Intercepts.
• Asymptotes.
• Turning points where applicable.
• Sign of the function.
• Behaviour near excluded values.

EXAMINATION ADVICE

Do not assume every denominator root creates a vertical asymptote. Check for cancelled factors and the behaviour of the original function.`,

          formulas: [
            "f(x) = P(x)/Q(x)",
            "Vertical asymptote: Q(x) = 0, subject to cancellation",
            "Horizontal asymptote: compare polynomial degrees"
          ],

          examples: [
            "Find the asymptotes of a translated reciprocal function.",
            "Identify a removable discontinuity.",
            "Use polynomial division to find an oblique asymptote."
          ],

          mistakes: [
            "Confusing a hole with an asymptote.",
            "Ignoring excluded domain values.",
            "Assuming every rational function has a horizontal asymptote."
          ]
        },

        {
          title: "Trigonometric functions and equations",

          explanation: `Trigonometric functions describe relationships between angles and ratios.

RADIANS

π radians = 180°.

ANGLE CONVERSION

Degrees to radians:

θ × π/180.

Radians to degrees:

θ × 180/π.

SINE AND COSINE

sin x and cos x have period 2π.

Their range is:

−1 ≤ y ≤ 1.

TANGENT

tan x = sin x/cos x.

Its period is π.

It is undefined when cos x = 0.

TRIGONOMETRIC IDENTITIES

sin²x + cos²x = 1.

tan x = sin x/cos x.

DOUBLE ANGLE IDENTITIES

sin 2x = 2sin x cos x.

cos 2x = cos²x − sin²x.

Also:

cos 2x = 1 − 2sin²x.

cos 2x = 2cos²x − 1.

TRIGONOMETRIC EQUATIONS

To solve an equation:
1. Isolate the trigonometric expression.
2. Find the principal angle.
3. Identify all solutions in the specified interval.
4. Check the period and symmetry.

HIGHER LEVEL EXPECTATIONS

Be prepared to use identities to simplify expressions, prove identities and solve equations involving multiple angles.

EXAMINATION ADVICE

• Check calculator mode.
• State solutions in the requested interval.
• Do not omit additional solutions.
• Use exact values where possible.`,

          formulas: [
            "π radians = 180°",
            "sin²x + cos²x = 1",
            "tan x = sin x/cos x",
            "sin 2x = 2sin x cos x",
            "cos 2x = cos²x − sin²x"
          ],

          examples: [
            "Convert 225° to radians.",
            "Solve sin x = 1/2 over a full revolution.",
            "Prove a trigonometric identity."
          ],

          mistakes: [
            "Using degrees instead of radians.",
            "Missing solutions within an interval.",
            "Applying identities incorrectly."
          ]
        },

        {
          title: "Transformations and modelling with functions",

          explanation: `Transformations alter the position, size or orientation of a graph.

VERTICAL TRANSLATION

y = f(x) + a.

Moves the graph a units upwards.

HORIZONTAL TRANSLATION

y = f(x − a).

Moves the graph a units right.

VERTICAL STRETCH

y = af(x).

Changes vertical scale by |a|.

HORIZONTAL SCALE

y = f(ax).

Changes horizontal scale by factor 1/|a|.

REFLECTIONS

y = −f(x): reflection in the x-axis.

y = f(−x): reflection in the y-axis.

GENERAL TRANSFORMATION

y = af(b(x − c)) + d.

a: vertical scale/reflection.

b: horizontal scale/reflection.

c: horizontal translation.

d: vertical translation.

MODELLING

Functions can describe:
• Periodic motion.
• Growth and decay.
• Optimisation.
• Physical relationships.
• Repeated transformations.

EXAMINATION ADVICE

Track transformations in the correct order.

Pay particular attention to the negative sign inside brackets: horizontal transformations are easily reversed.`,

          formulas: [
            "y = f(x) + d",
            "y = f(x − c)",
            "y = af(x)",
            "y = f(bx)",
            "y = af(b(x − c)) + d"
          ],

          examples: [
            "Describe transformations from y = x² to a translated quadratic.",
            "Determine the equation after a reflection and stretch.",
            "Sketch a transformed trigonometric function."
          ],

          mistakes: [
            "Reversing horizontal translations.",
            "Confusing horizontal and vertical scale factors.",
            "Forgetting reflections."
          ]
        }
      ]
    },

    // =====================================================
    // TOPIC C — GEOMETRY
    // =====================================================

    {
      id: "C",
      name: "Geometry",
      subtitle:
        "Circles, surface area, volume, trigonometry and three-dimensional vectors",
      color: "#c5dce9",

      lessons: [

        {
          title: "Circles, arcs, sectors and measurement",

          explanation: `A circle has radius r and diameter 2r.

CIRCUMFERENCE

C = 2πr.

AREA

A = πr².

ARC LENGTH

For θ in radians:

s = rθ.

SECTOR AREA

A = 1/2 r²θ.

CHORD LENGTH

For a central angle θ:

c = 2r sin(θ/2).

ANGLE CONVERSION

A complete revolution is 2π radians.

AREA AND VOLUME UNITS

Area uses squared units.

Volume uses cubed units.

COMPOSITE SHAPES

Divide a complex shape into simpler components.

Calculate each component and combine the results.

EXAMINATION ADVICE

• Use radians in the arc and sector formulas.
• Identify whether an angle is central or at the circumference.
• Keep units consistent.
• Distinguish between an arc and a chord.`,

          formulas: [
            "C = 2πr",
            "A = πr²",
            "s = rθ",
            "Asector = 1/2 r²θ",
            "c = 2r sin(θ/2)"
          ],

          examples: [
            "Find the arc length of a sector.",
            "Calculate the area of a sector.",
            "Determine a chord length."
          ],

          mistakes: [
            "Using degrees without conversion.",
            "Confusing arc length with chord length.",
            "Using an incorrect area unit."
          ]
        },

        {
          title: "Surface area and volume",

          explanation: `Surface area measures the outside covering of a solid.

Volume measures the space occupied.

CYLINDER

Curved surface area = 2πrh.

Total surface area = 2πr² + 2πrh.

Volume = πr²h.

SPHERE

Surface area = 4πr².

Volume = 4/3 πr³.

CONE

Curved surface area = πrl.

Total surface area = πrl + πr².

Volume = 1/3 πr²h.

PYRAMID

Volume = 1/3 × base area × perpendicular height.

PRISM

Volume = cross-sectional area × length.

SIMILAR SOLIDS

If the linear scale factor is k:

Area scale factor = k².

Volume scale factor = k³.

UNIT CONVERSIONS

1 cm³ = 1000 mm³.

1 m³ = 1 000 000 cm³.

EXAMINATION ADVICE

• Use perpendicular height for volume.
• Use slant height where required for a cone's surface area.
• Distinguish curved and total surface area.
• Do not mix units in a single calculation.`,

          formulas: [
            "V cylinder = πr²h",
            "V sphere = 4πr³/3",
            "V cone = πr²h/3",
            "SA sphere = 4πr²",
            "SA cone curved = πrl",
            "Area scale = k²",
            "Volume scale = k³"
          ],

          examples: [
            "Calculate the volume of a composite solid.",
            "Find the total surface area of a cone.",
            "Use a scale factor to determine a new volume."
          ],

          mistakes: [
            "Using slant height in a volume formula.",
            "Confusing square and cubic units.",
            "Forgetting the circular base of a cone."
          ]
        },

        {
          title: "Trigonometry and its applications",

          explanation: `Trigonometry extends beyond right-angled triangles.

PYTHAGORAS

a² + b² = c².

RIGHT-ANGLED RATIOS

sin θ = opposite/hypotenuse.

cos θ = adjacent/hypotenuse.

tan θ = opposite/adjacent.

SINE RULE

a/sin A = b/sin B = c/sin C.

COSINE RULE

a² = b² + c² − 2bc cos A.

AREA OF A TRIANGLE

Area = 1/2 ab sin C.

BEARINGS AND ELEVATION

Draw a labelled diagram before selecting a formula.

THREE-DIMENSIONAL GEOMETRY

Use coordinates and vector methods where appropriate.

EXAMINATION ADVICE

• Match each side to its opposite angle.
• Check whether the cosine rule or sine rule is appropriate.
• Consider the ambiguous sine-rule case.
• Keep angle units consistent.`,

          formulas: [
            "a/sin A = b/sin B = c/sin C",
            "a² = b² + c² − 2bc cos A",
            "Area = 1/2 ab sin C"
          ],

          examples: [
            "Find an unknown side using the cosine rule.",
            "Find an angle using the sine rule.",
            "Calculate the area of a non-right-angled triangle."
          ],

          mistakes: [
            "Pairing a side with the wrong opposite angle.",
            "Using the wrong included angle.",
            "Ignoring the possible ambiguous case."
          ]
        },

        {
          title: "Vectors in two and three dimensions — HL",

          explanation: `Vectors describe quantities with both magnitude and direction.

POSITION VECTORS

A point P(x, y, z) has position vector:

OP = (x, y, z).

VECTOR ADDITION

Add corresponding components.

SCALAR MULTIPLICATION

Multiply every component by the scalar.

MAGNITUDE

For vector a = (x, y, z):

|a| = √(x² + y² + z²).

UNIT VECTOR

a/|a|.

DOT PRODUCT

a · b = a₁b₁ + a₂b₂ + a₃b₃.

ANGLE BETWEEN VECTORS

cos θ = (a · b)/(|a||b|).

PERPENDICULAR VECTORS

a · b = 0.

VECTOR EQUATION OF A LINE

r = a + λd.

Here:
a is a position vector on the line.
d is a direction vector.
λ is a real parameter.

INTERSECTIONS

Equate corresponding components of two line equations.

Solve the resulting simultaneous equations.

GEOMETRIC APPLICATIONS

Vectors can describe:
• Lines in three dimensions.
• Parallel and perpendicular directions.
• Distances.
• Angles.
• Geometric relationships.

EXAMINATION ADVICE

• Keep components aligned.
• Use the dot product to establish perpendicularity.
• Do not confuse a position vector with a direction vector.
• Check all coordinates when solving intersections.`,

          formulas: [
            "|a| = √(a₁² + a₂² + a₃²)",
            "a · b = Σaᵢbᵢ",
            "cos θ = (a · b)/(|a||b|)",
            "a · b = 0 for perpendicular vectors",
            "r = a + λd"
          ],

          examples: [
            "Calculate the magnitude of a 3D vector.",
            "Find the angle between two vectors.",
            "Determine whether two vectors are perpendicular.",
            "Find the intersection of two lines."
          ],

          mistakes: [
            "Forgetting the square root in a magnitude.",
            "Using the wrong components in a dot product.",
            "Equating only some components when finding an intersection.",
            "Confusing parallel and perpendicular vectors."
          ]
        },

        {
          title: "Vector geometry and applications — HL",

          explanation: `This lesson develops vector methods for solving more complex geometrical problems.

COLLINEARITY

Two direction vectors are parallel when one is a scalar multiple of the other.

COPLANARITY

Three-dimensional vectors can be used to establish whether points lie in the same plane.

SCALAR PROJECTION

The scalar projection of a onto b is:

(a · b)/|b|.

VECTOR PROJECTION

proj_b(a) = [(a · b)/|b|²]b.

DISTANCE FROM A POINT TO A LINE

Use the perpendicular component between the point and the line.

CROSS PRODUCT

Where included in the applicable mathematical treatment, the cross product gives a vector perpendicular to two input vectors.

For a = (a₁,a₂,a₃) and b = (b₁,b₂,b₃):

a × b =
(a₂b₃ − a₃b₂,
 a₃b₁ − a₁b₃,
 a₁b₂ − a₂b₁).

The cross product magnitude is:

|a × b| = |a||b|sin θ.

It can be used to find the area of a parallelogram.

EXAMINATION ADVICE

Explain the geometric meaning of a result.

Do not stop after calculating a parameter: state what the result means in the original problem.`,

          formulas: [
            "proj_b(a) = [(a · b)/|b|²]b",
            "Scalar projection = (a · b)/|b|",
            "|a × b| = |a||b|sin θ"
          ],

          examples: [
            "Find the projection of one vector onto another.",
            "Calculate the area of a parallelogram.",
            "Establish a geometrical relationship using vectors."
          ],

          mistakes: [
            "Dividing by |b| rather than |b|² in vector projection.",
            "Confusing scalar and vector projections.",
            "Failing to interpret a vector result geometrically."
          ]
        }
      ]
    },

    // =====================================================
    // TOPIC D — PROBABILITY AND STATISTICS
    // =====================================================

    {
      id: "D",
      name: "Probability and statistics",
      subtitle:
        "Univariate data, probability, conditional probability and probability distributions",
      color: "#f0dcb0",

      lessons: [

        {
          title: "Univariate data and representation",

          explanation: `Univariate data involves observations of one variable.

DATA TYPES

Discrete data: countable values.

Continuous data: measurements over an interval.

REPRESENTATIONS

• Frequency tables.
• Histograms.
• Stem-and-leaf diagrams.
• Dot plots.
• Box plots.

CENTRAL TENDENCY

Mean = sum of observations / number of observations.

Median = middle ordered observation.

Mode = most frequent value.

GROUPED DATA

Use class midpoints to estimate the mean:

Estimated mean = Σ(fx)/Σf.

DISTRIBUTION SHAPE

Consider:
• Symmetry.
• Positive skew.
• Negative skew.
• Clusters.
• Gaps.
• Outliers.

HISTOGRAMS

When class widths differ, use frequency density:

Frequency density = frequency/class width.

EXAMINATION ADVICE

• Distinguish a histogram from a bar chart.
• State whether a mean is exact or estimated.
• Consider the effect of outliers.
• Use context when describing distributions.`,

          formulas: [
            "Mean = Σx/n",
            "Estimated mean = Σ(fx)/Σf",
            "Frequency density = f/class width"
          ],

          examples: [
            "Calculate the mean from a frequency table.",
            "Interpret the shape of a distribution.",
            "Calculate a histogram frequency density."
          ],

          mistakes: [
            "Using frequencies as class midpoints.",
            "Ignoring unequal class widths.",
            "Confusing median and mean."
          ]
        },

        {
          title: "Measures of spread and comparison",

          explanation: `Spread measures describe how far observations vary.

RANGE

Maximum − minimum.

QUARTILES

Q1 = lower quartile.

Q2 = median.

Q3 = upper quartile.

INTERQUARTILE RANGE

IQR = Q3 − Q1.

VARIANCE

Population variance:

σ² = Σ(x − μ)²/N.

An alternative expression is:

σ² = E(X²) − [E(X)]².

STANDARD DEVIATION

σ = √variance.

BOX PLOTS

Display the five-number summary.

OUTLIERS

A common rule identifies possible outliers below:

Q1 − 1.5(IQR)

or above:

Q3 + 1.5(IQR).

COMPARISON

When comparing data sets, discuss both central tendency and spread.

EXAMINATION ADVICE

Explain what a larger standard deviation means in context.

Do not conclude that one data set is more consistent using its mean alone.`,

          formulas: [
            "Range = maximum − minimum",
            "IQR = Q3 − Q1",
            "σ² = E(X²) − [E(X)]²",
            "σ = √variance"
          ],

          examples: [
            "Calculate the interquartile range.",
            "Determine a standard deviation.",
            "Compare two distributions using centre and spread."
          ],

          mistakes: [
            "Confusing variance with standard deviation.",
            "Using the wrong quartiles.",
            "Comparing distributions using only one statistic."
          ]
        },

        {
          title: "Probability rules and conditional probability",

          explanation: `Probability measures the likelihood of an event.

0 ≤ P(A) ≤ 1.

COMPLEMENT

P(A') = 1 − P(A).

ADDITION RULE

P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

MUTUALLY EXCLUSIVE EVENTS

P(A ∩ B) = 0.

Therefore:

P(A ∪ B) = P(A) + P(B).

INDEPENDENCE

P(A ∩ B) = P(A)P(B).

CONDITIONAL PROBABILITY

P(A|B) = P(A ∩ B)/P(B).

BAYES' THEOREM

P(A|B) = P(B|A)P(A)/P(B).

TREE DIAGRAMS

Multiply probabilities along a branch.

Add probabilities for mutually exclusive routes leading to the required outcome.

VENN DIAGRAMS

Use regions to organise overlapping events.

EXAMINATION ADVICE

• Never assume independence without justification.
• Identify the condition after the vertical bar.
• Distinguish mutually exclusive and independent events.
• Check that probabilities are between zero and one.`,

          formulas: [
            "P(A') = 1 − P(A)",
            "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
            "P(A|B) = P(A ∩ B)/P(B)",
            "P(A ∩ B) = P(A)P(B), if independent"
          ],

          examples: [
            "Calculate a conditional probability.",
            "Apply the addition rule to overlapping events.",
            "Use Bayes' theorem."
          ],

          mistakes: [
            "Assuming independence.",
            "Adding probabilities along a tree branch.",
            "Confusing P(A|B) with P(B|A)."
          ]
        },

        {
          title: "Discrete random variables and distributions",

          explanation: `A random variable assigns numerical values to outcomes.

A discrete probability distribution gives the probability of each possible value.

TOTAL PROBABILITY

ΣP(X = x) = 1.

EXPECTED VALUE

E(X) = ΣxP(X = x).

SECOND MOMENT

E(X²) = Σx²P(X = x).

VARIANCE

Var(X) = E(X²) − [E(X)]².

STANDARD DEVIATION

σ = √Var(X).

BINOMIAL DISTRIBUTION

X ~ B(n,p).

Conditions:
• Fixed number of trials.
• Two outcomes per trial.
• Independent trials.
• Constant probability of success.

PROBABILITY MASS FUNCTION

P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ.

MEAN

E(X) = np.

VARIANCE

Var(X) = np(1 − p).

EXAMINATION ADVICE

• Check the binomial assumptions.
• Distinguish exactly, at least and at most.
• Use complementary probabilities when convenient.
• Show the random variable and distribution clearly.`,

          formulas: [
            "E(X) = ΣxP(X = x)",
            "Var(X) = E(X²) − [E(X)]²",
            "P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ",
            "E(X) = np",
            "Var(X) = np(1 − p)"
          ],

          examples: [
            "Find the expected value of a distribution.",
            "Calculate the variance of a discrete random variable.",
            "Calculate a binomial probability."
          ],

          mistakes: [
            "Using probabilities that do not total one.",
            "Confusing n and p.",
            "Failing to include all relevant outcomes."
          ]
        },

        {
          title: "The normal distribution",

          explanation: `The normal distribution is continuous, symmetric and bell-shaped.

NOTATION

X ~ N(μ, σ²).

μ = mean.

σ = standard deviation.

STANDARDISATION

Z = (X − μ)/σ.

The standard normal distribution has mean 0 and standard deviation 1.

PROBABILITY

P(X < a), P(X > a) and P(a < X < b) can be calculated using normal distribution functions.

SYMMETRY

P(Z < −a) = P(Z > a).

INVERSE NORMAL

An inverse normal calculation determines the value corresponding to a specified cumulative probability.

CONTINUITY

For a continuous variable:

P(X = a) = 0.

Therefore:

P(X < a) = P(X ≤ a).

NORMAL APPROXIMATION

When applicable, a binomial distribution can be approximated using a normal distribution, with appropriate conditions and continuity correction.

EXAMINATION ADVICE

• Check whether the given standard deviation or variance is supplied.
• Identify whether the probability is a left tail, right tail or interval.
• Use inverse normal for unknown values.
• Include the continuity correction when required.`,

          formulas: [
            "X ~ N(μ, σ²)",
            "Z = (X − μ)/σ",
            "P(X = a) = 0",
            "Continuity correction: ±0.5 for integer counts"
          ],

          examples: [
            "Calculate a normal probability.",
            "Find a value using inverse normal.",
            "Standardise a normally distributed variable."
          ],

          mistakes: [
            "Using variance instead of standard deviation.",
            "Using the wrong tail.",
            "Forgetting the continuity correction."
          ]
        }
      ]
    },

    // =====================================================
    // TOPIC E — CALCULUS
    // =====================================================

    {
      id: "E",
      name: "Calculus",
      subtitle:
        "Differentiation, integration, optimisation, differential equations and Maclaurin series",
      color: "#d3d8b7",

      lessons: [

        {
          title: "Principles of differential calculus",

          explanation: `Differentiation measures instantaneous rates of change.

THE DERIVATIVE

f'(x) = lim[h→0] [f(x + h) − f(x)]/h.

GEOMETRIC MEANING

The derivative is the gradient of the tangent to the curve.

POWER RULE

d/dx(xⁿ) = nxⁿ⁻¹.

CONSTANT RULE

d/dx(c) = 0.

SUM RULE

Differentiate each term separately.

BASIC TRIGONOMETRIC DERIVATIVES

d/dx(sin x) = cos x.

d/dx(cos x) = −sin x.

d/dx(tan x) = sec²x.

EXPONENTIAL AND LOGARITHMIC DERIVATIVES

d/dx(eˣ) = eˣ.

d/dx(ln x) = 1/x.

APPLICATIONS

The derivative can describe velocity, marginal change and the rate at which a quantity varies.

EXAMINATION ADVICE

• Check the variable of differentiation.
• Remember that trigonometric differentiation uses radians.
• Include appropriate units for applied rates of change.`,

          formulas: [
            "d/dx(xⁿ) = nxⁿ⁻¹",
            "d/dx(eˣ) = eˣ",
            "d/dx(ln x) = 1/x",
            "d/dx(sin x) = cos x",
            "d/dx(cos x) = −sin x"
          ],

          examples: [
            "Differentiate a polynomial.",
            "Find the gradient at a given point.",
            "Determine an instantaneous rate of change."
          ],

          mistakes: [
            "Failing to reduce the power.",
            "Differentiating a constant incorrectly.",
            "Forgetting the negative sign in the cosine derivative."
          ]
        },

        {
          title: "Advanced differentiation techniques",

          explanation: `More complicated functions require additional differentiation rules.

PRODUCT RULE

d/dx(uv) = u'v + uv'.

QUOTIENT RULE

d/dx(u/v) = (vu' − uv')/v².

CHAIN RULE

d/dx[f(g(x))] = f'(g(x))g'(x).

WORKED EXAMPLE

f(x) = (3x + 2)⁴.

f'(x) = 4(3x + 2)³ × 3.

= 12(3x + 2)³.

IMPLICIT DIFFERENTIATION

When x and y are related implicitly, differentiate both sides with respect to x.

Remember:

d/dx(y²) = 2y(dy/dx).

SECOND DERIVATIVE

f''(x) = d²y/dx².

It describes the rate of change of the gradient.

HIGHER DERIVATIVES

Repeated differentiation produces higher-order derivatives.

EXAMINATION ADVICE

• Identify the structure before choosing a rule.
• Apply the chain rule to composite expressions.
• Use brackets carefully.
• In implicit differentiation, remember to differentiate y with respect to x.`,

          formulas: [
            "(uv)' = u'v + uv'",
            "(u/v)' = (vu' − uv')/v²",
            "f(g(x))' = f'(g(x))g'(x)",
            "d(yⁿ)/dx = nyⁿ⁻¹ dy/dx"
          ],

          examples: [
            "Differentiate a product of two functions.",
            "Differentiate a composite function.",
            "Find dy/dx using implicit differentiation."
          ],

          mistakes: [
            "Omitting the inner derivative.",
            "Reversing the quotient rule numerator.",
            "Forgetting dy/dx in implicit differentiation."
          ]
        },

        {
          title: "Stationary points, curve sketching and optimisation",

          explanation: `A stationary point occurs when the first derivative is zero.

f'(x) = 0.

STATIONARY POINTS

1. Differentiate.
2. Solve f'(x) = 0.
3. Find the corresponding y-coordinates.
4. Classify the points.

SECOND DERIVATIVE TEST

f''(x) > 0: local minimum.

f''(x) < 0: local maximum.

f''(x) = 0: test inconclusive.

INCREASING AND DECREASING

f'(x) > 0: increasing.

f'(x) < 0: decreasing.

CONCAVITY

f''(x) > 0: concave upwards.

f''(x) < 0: concave downwards.

POINTS OF INFLECTION

A point where concavity changes.

OPTIMISATION

1. Define variables.
2. Form an expression for the quantity.
3. Use constraints to reduce it to one variable.
4. Differentiate.
5. Find critical points.
6. Verify the required maximum or minimum.
7. Interpret the answer.

EXAMINATION ADVICE

Always consider the domain and endpoints. A stationary point is not automatically a maximum or minimum.`,

          formulas: [
            "f'(x) = 0",
            "f''(x) > 0: local minimum",
            "f''(x) < 0: local maximum",
            "f'(x) > 0: increasing",
            "f'(x) < 0: decreasing"
          ],

          examples: [
            "Find and classify stationary points.",
            "Determine intervals of increase and decrease.",
            "Solve an optimisation problem."
          ],

          mistakes: [
            "Assuming every stationary point is an extremum.",
            "Forgetting endpoints.",
            "Optimising without using the given constraints."
          ]
        },

        {
          title: "Techniques of integration",

          explanation: `Integration reverses differentiation.

INDEFINITE INTEGRALS

∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.

For n ≠ −1.

SPECIAL CASE

∫1/x dx = ln|x| + C.

BASIC INTEGRALS

∫eˣ dx = eˣ + C.

∫cos x dx = sin x + C.

∫sin x dx = −cos x + C.

DEFINITE INTEGRALS

∫ₐᵇ f(x)dx = F(b) − F(a).

SUBSTITUTION

Use substitution when the integrand contains a function and its derivative.

INTEGRATION BY PARTS

∫u dv = uv − ∫v du.

This is useful for products of functions.

AREA

A definite integral gives signed area.

For total geometric area, split the interval at any relevant x-intercepts.

EXAMINATION ADVICE

• Include + C in indefinite integrals.
• Do not include + C in a final definite integral.
• Check the limits.
• Distinguish signed area from total area.`,

          formulas: [
            "∫xⁿ dx = xⁿ⁺¹/(n + 1) + C",
            "∫1/x dx = ln|x| + C",
            "∫eˣ dx = eˣ + C",
            "∫ₐᵇ f(x)dx = F(b) − F(a)",
            "∫u dv = uv − ∫v du"
          ],

          examples: [
            "Integrate a polynomial.",
            "Evaluate a definite integral.",
            "Use substitution.",
            "Apply integration by parts."
          ],

          mistakes: [
            "Forgetting the integration constant.",
            "Increasing the power without dividing.",
            "Confusing signed area and total area."
          ]
        },

        {
          title: "Applications of calculus and modelling",

          explanation: `Calculus can model changing quantities and accumulated amounts.

KINEMATICS

Velocity is the derivative of displacement.

v(t) = s'(t).

Acceleration is the derivative of velocity.

a(t) = v'(t).

DISPLACEMENT

The change in displacement is:

∫v(t)dt.

DISTANCE

Total distance requires accounting for changes in the sign of velocity.

RELATED RATES

When quantities depend on time, differentiate their relationship with respect to time.

AREA BETWEEN CURVES

Find intersections first.

Area = ∫(upper curve − lower curve)dx.

VOLUME OF REVOLUTION

For rotation around the x-axis, where applicable:

V = π∫[f(x)]²dx.

MODELLING

Define assumptions, construct the function, calculate the result and interpret it.

EXAMINATION ADVICE

• Keep units consistent.
• State whether an integral represents displacement or distance.
• Identify which curve is uppermost.
• Interpret the final result in the original context.`,

          formulas: [
            "v = ds/dt",
            "a = dv/dt",
            "Displacement = ∫v(t)dt",
            "Area = ∫(upper − lower)dx",
            "V = π∫[f(x)]²dx"
          ],

          examples: [
            "Find velocity and acceleration.",
            "Calculate total displacement.",
            "Find the area between two curves.",
            "Solve a related-rates problem."
          ],

          mistakes: [
            "Confusing displacement with distance.",
            "Subtracting curves in the wrong order.",
            "Ignoring units in an applied result."
          ]
        },

        {
          title: "Differential equations — HL",

          explanation: `A differential equation relates a function to one or more of its derivatives.

FIRST-ORDER DIFFERENTIAL EQUATIONS

A common form is:

dy/dx = f(x)g(y).

SEPARABLE EQUATIONS

1. Separate the variables.
2. Put y terms with dy.
3. Put x terms with dx.
4. Integrate both sides.
5. Apply an initial condition.

Example:

dy/dx = 2x.

Integrating:

y = x² + C.

INITIAL CONDITIONS

If y = 5 when x = 1:

5 = 1 + C.

C = 4.

Therefore:

y = x² + 4.

EXPONENTIAL GROWTH

dy/dt = ky.

Solution:

y = Aeᵏᵗ.

EXPONENTIAL DECAY

When k is negative, the model describes decay.

LOGISTIC MODELS

A logistic differential equation can describe growth limited by a carrying capacity.

GENERAL SOLUTION

The method depends on the structure of the differential equation.

EXAMINATION ADVICE

• Separate variables correctly.
• Integrate both sides.
• Include the constant of integration.
• Apply the initial condition.
• Check the resulting solution by differentiation.

Euler's numerical method is not part of the revised 2029 HL syllabus.`,

          formulas: [
            "dy/dx = f(x)g(y)",
            "dy/y = f(x)dx",
            "dy/dt = ky",
            "y = Aeᵏᵗ"
          ],

          examples: [
            "Solve a separable differential equation.",
            "Use an initial condition to find C.",
            "Solve an exponential growth model."
          ],

          mistakes: [
            "Separating variables incorrectly.",
            "Losing the integration constant.",
            "Failing to apply the initial condition.",
            "Not checking the solution."
          ]
        },

        {
          title: "Maclaurin series and approximations — HL",

          explanation: `A Maclaurin series expresses a function as an infinite power series centred at x = 0.

GENERAL FORM

f(x) = f(0) + f'(0)x + f''(0)x²/2! + ...

MACLAURIN FORMULA

f(x) = Σ[n=0 to ∞] f⁽ⁿ⁾(0)xⁿ/n!.

IMPORTANT SERIES

eˣ = 1 + x + x²/2! + x³/3! + ...

sin x = x − x³/3! + x⁵/5! − ...

cos x = 1 − x²/2! + x⁴/4! − ...

ln(1 + x) = x − x²/2 + x³/3 − ...

These standard expansions are useful for constructing approximations.

TRUNCATION

A polynomial approximation uses only a finite number of terms.

For example:

eˣ ≈ 1 + x + x²/2

for sufficiently small x.

COEFFICIENTS

To determine an unknown coefficient, compare the relevant derivatives at zero or match coefficients.

APPROXIMATION ERROR

The omitted terms influence accuracy.

The approximation generally becomes better as additional valid terms are included within the interval of convergence.

EXAMINATION ADVICE

• Write the expansion in ascending powers.
• Use factorial denominators correctly.
• Keep the required order clear.
• State the approximation being used.
• Check the interval where the expansion is valid.`,

          formulas: [
            "f(x) = Σ f⁽ⁿ⁾(0)xⁿ/n!",
            "eˣ = 1 + x + x²/2! + ...",
            "sin x = x − x³/3! + ...",
            "cos x = 1 − x²/2! + ...",
            "ln(1 + x) = x − x²/2 + ..."
          ],

          examples: [
            "Write the first four terms of eˣ.",
            "Determine a Maclaurin coefficient.",
            "Approximate a function for a small value of x."
          ],

          mistakes: [
            "Using the wrong derivative order.",
            "Forgetting factorial denominators.",
            "Including powers beyond the required order.",
            "Using an expansion outside its valid interval."
          ]
        }
      ]
    }

  ];

  // =======================================================
  // GLOBAL SETTINGS
  // =======================================================

  const QUESTIONS_PER_ROUND = 20;
  const QUESTIONS_PER_ASSESSMENT = 30;
  const REQUIRED_MASTERY = 80;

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
      totalAnswered: 0,
      bestScores: {},
      attempts: {},
      revisionHistory: []
    };
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      );

      if (!saved || typeof saved !== "object") {
        return freshProgress();
      }

      return {
        ...freshProgress(),
        ...saved,
        completed: Array.isArray(saved.completed)
          ? saved.completed : [],
        mistakes: Array.isArray(saved.mistakes)
          ? saved.mistakes : [],
        scores: saved.scores || {},
        bestScores: saved.bestScores || {},
        attempts: saved.attempts || {},
        revisionHistory: saved.revisionHistory || []
      };

    } catch {
      return freshProgress();
    }
  }

  let progress = loadProgress();

  let mountElement = null;
  let activeNode = null;
  let currentView = "path";
  let currentTopicId = null;
  let quiz = null;

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.warn("Progress could not be saved:", error);
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) return String(value);

    if (Number.isInteger(value)) {
      return String(value);
    }

    return Number(value.toFixed(4)).toString();
  }

  function makeQuestion(
    prompt,
    answer,
    explanation,
    unit,
    tolerance = 0.0001
  ) {
    const correct = Number(answer);

    const offsets = shuffle([
      1, -1, 2, -2, 3, -3,
      4, -4, 5, -5, 0.5, -0.5
    ]);

    const options = [correct];

    for (const offset of offsets) {
      const candidate = Number(
        (correct + offset).toFixed(4)
      );

      if (!options.some(value =>
        Math.abs(value - candidate) <= tolerance
      )) {
        options.push(candidate);
      }

      if (options.length === 4) break;
    }

    let fallback = 1;

    while (options.length < 4) {
      const candidate = Number(
        (correct + fallback * 7).toFixed(4)
      );

      if (!options.includes(candidate)) {
        options.push(candidate);
      }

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

    for (let i = 2; i <= n; i++) {
      result *= i;
    }

    return result;
  }

  function combination(n, r) {
    return factorial(n) /
      (factorial(r) * factorial(n - r));
  }

  function getTopic(id) {
    return topics.find(topic => topic.id === id);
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
      (index > 0 &&
       isComplete(allNodes[index - 1].id));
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

  // =======================================================
  // QUESTION GENERATOR
  // =======================================================

  /*
   * Each lesson has a separate generator.
   * Variations change values, conditions and question forms.
   * Assessments rotate through all lessons.
   */

  function generateQuestion(topicId, lessonIndex, n) {
    const k = n + 1;
    const variant = k % 5;

    if (topicId === "A") {

      if (lessonIndex === 0) {
        const a = 2 + k % 7;
        const d = 2 + k % 5;
        const term = 5 + k % 10;
        const answer = a + (term - 1) * d;

        return makeQuestion(
          `An arithmetic sequence starts at ${a} with common difference ${d}. Find its ${term}th term.`,
          answer,
          `Use uₙ = a + (n − 1)d.

u${term} = ${a} + (${term} − 1)(${d})
= ${answer}.`,
          "Arithmetic sequences"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + k % 5;
        const r = variant % 2 ? 2 : 3;
        const term = 3 + k % 4;
        const answer = a * r ** (term - 1);

        return makeQuestion(
          `A geometric sequence begins with ${a} and common ratio ${r}. Find its ${term}th term.`,
          answer,
          `uₙ = arⁿ⁻¹.

u${term} = ${a} × ${r}⁽${term}⁻¹⁾
= ${answer}.`,
          "Geometric sequences"
        );
      }

      if (lessonIndex === 2) {
        const base = 2 + k % 2;
        const power = 2 + k % 6;

        return makeQuestion(
          `Solve ${base}ˣ = ${base ** power}.`,
          power,
          `The bases are equal.

Therefore x = ${power}.`,
          "Exponents and logarithms"
        );
      }

      if (lessonIndex === 3) {
        const count = 6 + k % 5;
        const choose = 2 + k % 3;
        const answer = combination(count, choose);

        return makeQuestion(
          `How many ways can ${choose} items be selected from ${count} different items if order does not matter?`,
          answer,
          `Use combinations:

${count}C${choose} = ${count}!/[${choose}!(${count}-${choose})!]
= ${answer}.`,
          "Combinatorics"
        );
      }

      if (lessonIndex === 4) {
        if (variant % 2) {
          const a = 3 + k % 5;
          const b = 2 + k % 6;

          return makeQuestion(
            `Find the modulus of z = ${a} + ${b}i.`,
            Math.sqrt(a * a + b * b),
            `|z| = √(a² + b²)

= √(${a}² + ${b}²)
= ${formatNumber(Math.sqrt(a * a + b * b))}.`,
            "Complex numbers",
            0.0011
          );
        }

        const a = 2 + k % 6;
        const b = 1 + k % 5;

        return makeQuestion(
          `Simplify the real part of (${a} + ${b}i)(1 − i).`,
          a + b,
          `Expand:

${a} − ${a}i + ${b}i − ${b}i².

Since i² = −1, the real part is ${a + b}.`,
          "Complex numbers"
        );
      }

      const x = 2 + k % 6;

      return makeQuestion(
        `Evaluate x² + 5x + 6 at x = ${x}.`,
        x * x + 5 * x + 6,
        `Substitute x = ${x}:

${x}² + 5(${x}) + 6
= ${x * x + 5 * x + 6}.`,
        "Proof and algebraic manipulation"
      );
    }

    if (topicId === "B") {

      if (lessonIndex === 0) {
        const a = 2 + k % 5;
        const b = 1 + k % 7;
        const x = 2 + k % 5;

        return makeQuestion(
          `If f(x) = ${a}x + ${b}, find f(${x}).`,
          a * x + b,
          `f(${x}) = ${a}(${x}) + ${b}
= ${a * x + b}.`,
          "Function representation"
        );
      }

      if (lessonIndex === 1) {
        const root1 = 1 + k % 5;
        const root2 = root1 + 2;

        return makeQuestion(
          `A quadratic has roots ${root1} and ${root2}. Find the sum of its roots.`,
          root1 + root2,
          `Add the roots:

${root1} + ${root2}
= ${root1 + root2}.`,
          "Polynomial functions"
        );
      }

      if (lessonIndex === 2) {
        const shift = 2 + k % 6;

        return makeQuestion(
          `Find the x-coordinate of the vertical asymptote of f(x) = 1/(x − ${shift}) + 3.`,
          shift,
          `Set the denominator equal to zero:

x − ${shift} = 0.

Therefore x = ${shift}.`,
          "Asymptotes"
        );
      }

      if (lessonIndex === 3) {
        const angle = 30 + (k % 4) * 15;
        const answer = Math.sin(angle * Math.PI / 180);

        return makeQuestion(
          `Find sin(${angle}°), to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `sin(${angle}°) = ${formatNumber(answer)} approximately.`,
          "Trigonometric functions",
          0.0011
        );
      }

      const shift = 2 + k % 6;

      return makeQuestion(
        `A graph is translated ${shift} units to the right. Find the value of c in y = f(x − c).`,
        shift,
        `A right translation of ${shift} units is represented by:

y = f(x − ${shift}).`,
        "Transformations"
      );
    }

    if (topicId === "C") {

      if (lessonIndex === 0) {
        const r = 2 + k % 6;

        return makeQuestion(
          `Find the arc length of a circle with radius ${r} cm and angle 2 radians.`,
          2 * r,
          `s = rθ.

s = ${r} × 2 = ${2 * r} cm.`,
          "Circles and sectors"
        );
      }

      if (lessonIndex === 1) {
        const r = 2 + k % 5;
        const h = 3 + k % 4;
        const answer = Math.PI * r * r * h;

        return makeQuestion(
          `Find the volume of a cylinder with radius ${r} cm and height ${h} cm, to 2 decimal places.`,
          Number(answer.toFixed(2)),
          `V = πr²h.

= π × ${r}² × ${h}
≈ ${answer.toFixed(2)} cm³.`,
          "Surface area and volume",
          0.011
        );
      }

      if (lessonIndex === 2) {
        const a = 3 + k % 5;
        const b = 4;
        const answer = Math.sqrt(a * a + b * b);

        return makeQuestion(
          `A right-angled triangle has perpendicular sides ${a} and ${b}. Find the hypotenuse.`,
          Number(answer.toFixed(3)),
          `c² = ${a}² + ${b}².

c = √${a * a + b * b}
≈ ${answer.toFixed(3)}.`,
          "Trigonometry"
        );
      }

      if (lessonIndex === 3) {
        const a = 2 + k % 5;
        const b = 3 + k % 4;
        const c = 4;

        return makeQuestion(
          `Find the magnitude of vector (${a}, ${b}, ${c}).`,
          Math.sqrt(a * a + b * b + c * c),
          `|a| = √(${a}² + ${b}² + ${c}²)

= ${formatNumber(Math.sqrt(a * a + b * b + c * c))}.`,
          "Three-dimensional vectors",
          0.0011
        );
      }

      const a = 2 + k % 5;
      const b = 3;

      return makeQuestion(
        `Find the dot product of vectors (${a}, 2, 1) and (1, ${b}, 2).`,
        a + 8,
        `a · b = ${a}(1) + 2(${b}) + 1(2)

= ${a + 8}.`,
        "Vector geometry"
      );
    }

    if (topicId === "D") {

      if (lessonIndex === 0) {
        const a = 2 + k % 5;
        const values = [a, a + 2, a + 4, a + 6];

        return makeQuestion(
          `Find the mean of ${values.join(", ")}.`,
          values.reduce((sum, value) => sum + value, 0) / 4,
          `Mean = (${values.join(" + ")})/4

= ${values.reduce((sum, value) => sum + value, 0) / 4}.`,
          "Univariate data"
        );
      }

      if (lessonIndex === 1) {
        const values = [2, 4, 6, 8, 10].map(
          value => value + k % 3
        );

        return makeQuestion(
          `Find the range of ${values.join(", ")}.`,
          values[4] - values[0],
          `Range = maximum − minimum

= ${values[4]} − ${values[0]}
= ${values[4] - values[0]}.`,
          "Measures of spread"
        );
      }

      if (lessonIndex === 2) {
        const p = 2 + k % 7;

        return makeQuestion(
          `If P(A) = ${p}/10, find P(not A).`,
          (10 - p) / 10,
          `P(A') = 1 − P(A)

= 1 − ${p}/10
= ${(10 - p) / 10}.`,
          "Probability"
        );
      }

      if (lessonIndex === 3) {
        const count = 4 + k % 5;
        const r = 2;
        const p = 0.5;

        const answer =
          combination(count, r) *
          p ** r *
          (1 - p) ** (count - r);

        return makeQuestion(
          `If X ~ B(${count}, 0.5), find P(X = 2), to 3 decimal places.`,
          Number(answer.toFixed(3)),
          `P(X = r) = ⁿCᵣpʳ(1 − p)ⁿ⁻ʳ

= ${formatNumber(answer)} approximately.`,
          "Discrete distributions",
          0.0011
        );
      }

      const mean = 10 + k % 10;
      const sd = 2;
      const x = mean + sd;

      return makeQuestion(
        `A normal distribution has mean ${mean} and standard deviation ${sd}. Find the z-score when x = ${x}.`,
        1,
        `z = (x − μ)/σ

= (${x} − ${mean})/${sd}
= 1.`,
        "Normal distribution"
      );
    }

    if (topicId === "E") {

      if (lessonIndex === 0) {
        const power = 2 + k % 5;
        const x = 2;
        const answer = power * x ** (power - 1);

        return makeQuestion(
          `For f(x) = x${power}, find f'(${x}).`,
          answer,
          `f'(x) = ${power}x${power - 1}

At x = ${x}:

f'(${x}) = ${answer}.`,
          "Differential calculus"
        );
      }

      if (lessonIndex === 1) {
        const a = 2 + k % 5;
        const b = 1 + k % 4;
        const x = 2;

        return makeQuestion(
          `Differentiate f(x) = ${a}x² + ${b}x and evaluate f'(${x}).`,
          2 * a * x + b,
          `f'(x) = ${2 * a}x + ${b}

f'(${x}) = ${2 * a * x + b}.`,
          "Differentiation techniques"
        );
      }

      if (lessonIndex === 2) {
        const a = 2 + k % 6;

        return makeQuestion(
          `Find the x-coordinate of the stationary point of f(x) = x² − ${2 * a}x + ${a * a}.`,
          a,
          `f'(x) = 2x − ${2 * a}.

Set equal to zero:

2x = ${2 * a}.

x = ${a}.`,
          "Optimisation"
        );
      }

      if (lessonIndex === 3) {
        const power = 2 + k % 5;

        return makeQuestion(
          `Evaluate ∫ ${power}x${power - 1} dx. Find the coefficient of x${power}.`,
          1,
          `Increase the power by one and divide by the new power.

∫ ${power}x${power - 1} dx
= x${power} + C.

The coefficient is 1.`,
          "Integration"
        );
      }

      if (lessonIndex === 4) {
        const lower = 1 + k % 4;
        const upper = lower + 2;

        return makeQuestion(
          `Evaluate the definite integral of 2x from ${lower} to ${upper}.`,
          upper * upper - lower * lower,
          `An antiderivative of 2x is x².

[ x² ] from ${lower} to ${upper}

= ${upper}² − ${lower}²
= ${upper * upper - lower * lower}.`,
          "Calculus applications"
        );
      }

      if (lessonIndex === 5) {
        const a = 2 + k % 5;

        return makeQuestion(
          `For dy/dx = ${a}x, find the derivative of the solution function.`,
          a * 2,
          `Integrating:

y = (${a}/2)x² + C.

Differentiating confirms:

dy/dx = ${a}x.`,
          "Differential equations"
        );
      }

      const x = 2 + k % 4;

      return makeQuestion(
        `Using eˣ ≈ 1 + x + x²/2, estimate e${x} using the first three terms.`,
        1 + x + x * x / 2,
        `Substitute x = ${x}:

1 + ${x} + ${x * x}/2

= ${1 + x + x * x / 2}.`,
        "Maclaurin series"
      );
    }

    return makeQuestion(
      "Evaluate 2 + 2.",
      4,
      "2 + 2 = 4.",
      "Mathematics"
    );
  }

  // =======================================================
  // STYLES
  // =======================================================

  function injectStyles() {
    if (document.getElementById("ib-maths-aa-hl-styles")) return;

    const style = document.createElement("style");

    style.id = "ib-maths-aa-hl-styles";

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
        line-height:1.6;
      }

      #ib-maths-aa-mount .math-eyebrow {
        color:#a47798;
        font-size:.76rem;
        letter-spacing:.13em;
        font-weight:900;
        text-transform:uppercase;
      }

      #ib-maths-aa-mount .math-main-title {
        font-size:2.25rem;
        margin:6px 0;
      }

      #ib-maths-aa-mount .math-path-title {
        font-size:2rem;
        line-height:1.2;
        margin:7px 0 12px;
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
        margin:5px 0;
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
        margin:8px 0;
      }

      #ib-maths-aa-mount .math-explanation {
        white-space:pre-line;
        line-height:1.9;
        color:#494456;
        font-size:1rem;
      }

      #ib-maths-aa-mount .math-formula-box {
        background:#f8f4f8;
        border-radius:14px;
        padding:16px;
        margin-top:18px;
        line-height:2;
      }

      #ib-maths-aa-mount .math-question {
        font-size:1.12rem;
        line-height:1.7;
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
        line-height:1.7;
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

  // =======================================================
  // PATHWAY SCREEN
  // =======================================================

  function renderPath() {
    currentView = "path";
    activeNode = null;
    quiz = null;
    currentTopicId = null;

    const percent = completionPercentage();

    const cards = topics.map(topic => {
      const done = topicCompletion(topic.id);
      const nodes = topicNodes(topic.id);

      const completed = nodes.filter(
        node => isComplete(node.id)
      ).length;

      return `
        <article class="math-topic-card">

          <span class="math-topic-pill">
            Topic ${topic.id}
          </span>

          <h3>${escapeHTML(topic.name)}</h3>

          <p class="math-muted">
            ${escapeHTML(topic.subtitle)}
          </p>

          <div class="math-muted">
            ${completed}/${nodes.length} steps completed
          </div>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${done}%">
            </div>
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
              Topic assessment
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

            <h1 class="math-main-title">
              2029 Learning Pathway
            </h1>

            <div class="math-muted">
              Develop advanced mathematical understanding,
              practise examination questions and track your progress.
            </div>
          </div>

          <span class="math-topic-pill">
            Higher Level
          </span>

        </div>

        <div class="math-progress-card">

          <strong>Overall pathway progress</strong>

          <span style="float:right;font-weight:900">
            ${percent}%
          </span>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${percent}%">
            </div>
          </div>

          <div class="math-muted" style="margin-top:9px">
            ${progress.completed.length} of ${TOTAL_STEPS}
            learning steps completed
          </div>

          <div class="math-stat-grid">

            <div class="math-stat">
              <strong>${progress.totalCorrect}</strong>
              <span class="math-small">Correct answers</span>
            </div>

            <div class="math-stat">
              <strong>${progress.totalAnswered}</strong>
              <span class="math-small">Questions answered</span>
            </div>

            <div class="math-stat">
              <strong>${progress.mistakes.length}</strong>
              <span class="math-small">Saved mistakes</span>
            </div>

          </div>

          <div class="math-actions">

            <button class="math-button secondary"
              data-action="mistakes">
              Mistakes notebook
            </button>

            <button class="math-button secondary"
              data-action="reset-confirm">
              Reset HL progress
            </button>

          </div>

        </div>

        <div class="math-topic-grid">
          ${cards}
        </div>

        <p class="math-muted" style="text-align:center;margin:24px 0">
          IB Mathematics AA HL · First assessment May 2029.
        </p>

      </div>`;
  }

  // =======================================================
  // TOPIC SCREEN
  // =======================================================

  function renderTopic(topicId) {
    currentView = "topic";
    activeNode = null;
    quiz = null;
    currentTopicId = topicId;

    const topic = getTopic(topicId);

    if (!topic) return renderPath();

    const done = topicCompletion(topicId);

    let lessonRows = "";

    topic.lessons.forEach((lesson, index) => {
      const lessonId = nodeId(topicId, index, "lesson");
      const p1Id = nodeId(topicId, index, "practice", 1);
      const p2Id = nodeId(topicId, index, "practice", 2);

      const lessonUnlocked =
        isUnlocked(getNodeIndex(lessonId));

      const p1Unlocked =
        isUnlocked(getNodeIndex(p1Id));

      const p2Unlocked =
        isUnlocked(getNodeIndex(p2Id));

      lessonRows += `
        <section class="math-panel" style="margin-bottom:14px">

          <div class="math-step">

            <div>
              <h3>${index + 1}. ${escapeHTML(lesson.title)}</h3>

              <p>
                ${isComplete(lessonId)
                  ? "Explanation completed"
                  : "Detailed lesson, formulas and worked examples"}
              </p>
            </div>

            <div class="math-step-actions">
              <button class="math-button"
                data-action="open-node"
                data-node="${lessonId}"
                ${lessonUnlocked ? "" : "disabled"}>
                ${isComplete(lessonId)
                  ? "Review lesson"
                  : "Study lesson"}
              </button>
            </div>

          </div>

          <div class="math-step ${p1Unlocked ? "" : "locked"}">

            <div>
              <h3>Practice round 1</h3>

              <p>
                20 questions · Worked feedback after each answer
              </p>
            </div>

            <div class="math-step-actions">

              <button class="math-button secondary"
                data-action="open-node"
                data-node="${p1Id}"
                ${p1Unlocked ? "" : "disabled"}>
                ${isComplete(p1Id)
                  ? "Practise again"
                  : "Start practice"}
              </button>

            </div>

          </div>

          <div class="math-step ${p2Unlocked ? "" : "locked"}">

            <div>
              <h3>Practice round 2</h3>

              <p>
                20 additional questions · Reinforcement and mastery
              </p>
            </div>

            <div class="math-step-actions">

              <button class="math-button secondary"
                data-action="open-node"
                data-node="${p2Id}"
                ${p2Unlocked ? "" : "disabled"}>
                ${isComplete(p2Id)
                  ? "Practise again"
                  : "Start practice"}
              </button>

            </div>

          </div>

        </section>`;
    });

    const assessmentId = nodeId(topicId, 0, "assessment");

    const assessmentUnlocked =
      isUnlocked(getNodeIndex(assessmentId));

    const assessmentDone =
      isComplete(assessmentId);

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">

          <button class="math-button secondary"
            data-action="back">
            ← All topics
          </button>

          <button class="math-button secondary"
            data-action="mistakes">
            Mistakes notebook (${progress.mistakes.length})
          </button>

        </div>

        <div class="math-panel">

          <div class="math-topic-heading">

            <div class="math-topic-letter"
              style="background:${topic.color}">
              ${topic.id}
            </div>

            <div style="flex:1">

              <span class="math-topic-pill">
                Topic ${topic.id}
              </span>

              <h2>${escapeHTML(topic.name)}</h2>

              <p class="math-muted">
                ${escapeHTML(topic.subtitle)}
              </p>

            </div>

            <strong>${done}%</strong>

          </div>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${done}%">
            </div>
          </div>

          <p class="math-muted" style="margin-top:8px">
            ${topicNodes(topicId).filter(
              node => isComplete(node.id)
            ).length}/${topicNodes(topicId).length}
            steps completed
          </p>

        </div>

        <div class="math-step-list">
          ${lessonRows}
        </div>

        <section class="math-assessment-box">

          <span class="math-topic-pill">
            End of topic
          </span>

          <h3>
            Final ${escapeHTML(topic.name)} assessment
          </h3>

          <p class="math-muted">
            30 cumulative questions sampling all lessons
            in this topic. Complete all lessons and both
            practice rounds to unlock it.
          </p>

          <div class="math-actions">

            <button class="math-button"
              data-action="open-node"
              data-node="${assessmentId}"
              ${assessmentUnlocked ? "" : "disabled"}>
              ${assessmentDone
                ? "Review assessment"
                : "Start topic assessment"}
            </button>

            <span class="math-small">
              ${assessmentDone
                ? "Assessment completed"
                : assessmentUnlocked
                  ? "Ready"
                  : "Complete the previous steps to unlock"}
            </span>

          </div>

        </section>

      </div>`;
  }

  // =======================================================
  // LESSON SCREEN
  // =======================================================

  function renderLesson(node) {
    currentView = "lesson";
    activeNode = node;
    quiz = null;

    const topic = getTopic(node.topic);
    const lesson = topic.lessons[node.lessonIndex];

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-topbar">

          <button class="math-button secondary"
            data-action="topic-back">
            ← ${escapeHTML(topic.name)}
          </button>

          <span class="math-muted">
            Lesson ${node.lessonIndex + 1}
            of ${topic.lessons.length}
          </span>

        </div>

        <div class="math-panel">

          <span class="math-topic-pill">
            HL lesson explanation
          </span>

          <h2 class="math-path-title">
            ${escapeHTML(lesson.title)}
          </h2>

          <div class="math-explanation">
            ${escapeHTML(lesson.explanation)}
          </div>

          <div class="math-formula-box">

            <strong>Formula reference</strong>

            ${lesson.formulas.map(formula => `
              <div>${escapeHTML(formula)}</div>
            `).join("")}

          </div>

          <div class="math-formula-box">

            <strong>Worked-example practice</strong>

            ${lesson.examples.map((example, index) => `
              <div>${index + 1}. ${escapeHTML(example)}</div>
            `).join("")}

          </div>

          <div class="math-feedback">

            <strong>Common examination mistakes</strong>

            ${lesson.mistakes.map(mistake => `
              <p style="margin:6px 0">
                • ${escapeHTML(mistake)}
              </p>
            `).join("")}

          </div>

          <div class="math-feedback good">

            <strong>Learning strategy</strong>

            <p style="margin:5px 0 0">
              First understand the explanation, then reproduce
              the important derivations without looking.
              Attempt both practice rounds before moving on.
              Record any difficult steps in your own revision notes.
            </p>

          </div>

          <div class="math-actions">

            <button class="math-button"
              data-action="complete-lesson">
              I've studied this lesson →
            </button>

          </div>

        </div>

      </div>`;
  }

  // =======================================================
  // QUIZ ENGINE
  // =======================================================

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
          : node.lessonIndex;

        const questionNumber =
          index +
          (node.round || 1) * 19 +
          (isAssessment ? 31 : 0);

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

          <button class="math-button secondary"
            data-action="topic-back">
            ← ${escapeHTML(topic.name)}
          </button>

          <span class="math-question-count">
            Question ${quiz.index + 1}
            of ${quiz.questions.length}
          </span>

        </div>

        <div class="math-panel">

          <span class="math-topic-pill">
            ${escapeHTML(question.unit)}
          </span>

          <div class="math-progress-track">
            <div class="math-progress-fill"
              style="width:${quiz.index / quiz.questions.length * 100}%">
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
                ${String.fromCharCode(65 + index)}.
                ${escapeHTML(choice)}
              </button>
            `).join("")}

          </div>

          <div id="math-feedback-area"></div>

        </div>

      </div>`;
  }

  function addMistake(question, selectedAnswer) {
    progress.mistakes.unshift({
      id: `${Date.now()}-${Math.random()}`,
      prompt: question.prompt,
      answer: question.answer,
      explanation: question.explanation,
      selectedAnswer,
      unit: question.unit,
      topic: activeNode?.topic || "A",
      date: new Date().toISOString()
    });

    progress.mistakes =
      progress.mistakes.slice(0, 500);
  }

  function answerQuestion(choiceIndex) {
    if (!quiz || quiz.answered) return;

    const question = quiz.questions[quiz.index];

    const selected = Number(
      question.choices[choiceIndex]
    );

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

    mountElement.querySelectorAll(
      ".math-choice"
    ).forEach((button, index) => {

      button.disabled = true;

      if (index === question.correctIndex) {
        button.classList.add("correct");
      } else if (index === choiceIndex) {
        button.classList.add("incorrect");
      }
    });

    const feedback = mountElement.querySelector(
      "#math-feedback-area"
    );

    feedback.innerHTML = `
      <div class="math-feedback ${correct ? "good" : "bad"}">

        <strong>
          ${correct
            ? "Correct!"
            : "Not quite — review the solution."}
        </strong>

        <p style="margin:7px 0">
          ${correct
            ? "Your answer is correct."
            : `The correct answer is ${formatNumber(question.answer)}.`}
        </p>

        <p style="margin:0">
          ${escapeHTML(question.explanation)}
        </p>

        <p class="math-small" style="margin-top:10px">
          ${correct
            ? "Keep building consistency."
            : "This question has been added to your mistakes notebook."}
        </p>

      </div>

      <div class="math-actions">

        <button class="math-button"
          data-action="next-question">
          ${quiz.index + 1 === quiz.questions.length
            ? "See results"
            : "Continue →"}
        </button>

      </div>`;
  }

  // =======================================================
  // RESULTS
  // =======================================================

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

      progress.attempts[node.id] =
        (progress.attempts[node.id] || 0) + 1;

      progress.bestScores[node.id] = Math.max(
        progress.bestScores[node.id] || 0,
        percent
      );

      progress.revisionHistory.unshift({
        node: node.id,
        percent,
        date: new Date().toISOString()
      });

      saveProgress();
    }

    currentView = "result";

    const isReview = quiz.isMistakeReview;

    const mastery = percent >= REQUIRED_MASTERY;

    mountElement.innerHTML = `
      <div class="math-wrap">

        <div class="math-panel" style="text-align:center">

          <div style="font-size:2.8rem">
            ${mastery ? "✓" : "✎"}
          </div>

          <h2 class="math-path-title">
            ${isReview
              ? "Revision complete!"
              : "Activity complete!"}
          </h2>

          <p class="math-muted">
            ${isReview
              ? "You've completed your saved-mistake revision."
              : "Your score and progress have been saved."}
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

          <div class="math-feedback ${mastery ? "good" : "bad"}">

            <strong>
              ${mastery
                ? "Strong progress!"
                : "Further revision recommended."}
            </strong>

            <p style="margin:6px 0 0">
              ${percent >= 90
                ? "Excellent result. Continue practising unfamiliar and multi-step questions."
                : percent >= 80
                  ? "Good mastery of this activity. Review mistakes to strengthen accuracy."
                  : percent >= 70
                    ? "You have a useful foundation. Revisit weaker concepts before progressing."
                    : "Work through the explanations again and repeat the practice."}
            </p>

          </div>

          <div class="math-actions"
            style="justify-content:center">

            <button class="math-button"
              data-action="topic-back">
              Return to topic
            </button>

            ${!isReview ? `
              <button class="math-button secondary"
                data-action="retry">
                Try again
              </button>
            ` : ""}

            <button class="math-button secondary"
              data-action="mistakes">
              Review mistakes
            </button>

          </div>

        </div>

      </div>`;
  }

  // =======================================================
  // MISTAKES NOTEBOOK
  // =======================================================

  function renderMistakes() {
    currentView = "mistakes";
    activeNode = null;
    quiz = null;

    const mistakes = progress.mistakes;

    let html = `
      <div class="math-wrap">

        <div class="math-topbar">

          <button class="math-button secondary"
            data-action="back">
            ← Pathway
          </button>

          <span class="math-muted">
            ${mistakes.length} saved mistakes
          </span>

        </div>

        <div class="math-panel">

          <h2 class="math-path-title">
            Mistakes notebook
          </h2>

          <p class="math-muted">
            Every incorrectly answered question is saved
            here with the correct answer and explanation.
          </p>

          ${mistakes.length ? `

            <div class="math-actions">

              <button class="math-button"
                data-action="review-mistakes">
                Practise saved mistakes
              </button>

              <button class="math-button secondary"
                data-action="clear-mistakes">
                Clear mistakes
              </button>

            </div>

          ` : `

            <div class="math-feedback good">
              <strong>No mistakes saved yet.</strong>

              <p style="margin:5px 0 0">
                Incorrect answers will appear here.
              </p>
            </div>

          `}

        </div>`;

    mistakes.forEach((mistake, index) => {
      html += `
        <div class="math-panel math-mistake">

          <div class="math-small">
            ${escapeHTML(mistake.unit)}
            · Mistake ${index + 1}
          </div>

          <p>
            <strong>
              ${escapeHTML(mistake.prompt)}
            </strong>
          </p>

          <p class="math-small">
            Your answer:
            ${escapeHTML(mistake.selectedAnswer)}
          </p>

          <p>
            <strong>
              Correct answer:
              ${escapeHTML(formatNumber(mistake.answer))}
            </strong>
          </p>

          <p class="math-muted">
            ${escapeHTML(mistake.explanation)}
          </p>

          <p class="math-small">
            ${escapeHTML(new Date(mistake.date).toLocaleString())}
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

  // =======================================================
  // NAVIGATION
  // =======================================================

  function openNode(id) {
    const node = allNodes.find(item => item.id === id);

    if (!node) return;

    if (!isUnlocked(getNodeIndex(id))) return;

    if (node.type === "lesson") {
      renderLesson(node);

    } else if (node.type === "practice") {
      startQuiz(node, QUESTIONS_PER_ROUND, false);

    } else if (node.type === "assessment") {
      startQuiz(node, QUESTIONS_PER_ASSESSMENT, true);
    }
  }

  function handleAction(action, target) {
    switch (action) {

      case "back":
        renderPath();
        break;

      case "topic-back":
        currentTopicId
          ? renderTopic(currentTopicId)
          : renderPath();
        break;

      case "open-topic":
        renderTopic(target.dataset.topic);
        break;

      case "topic-check": {
        const topic = getTopic(target.dataset.topic);

        const id = nodeId(
          topic.id, 0, "assessment"
        );

        if (isUnlocked(getNodeIndex(id))) {
          openNode(id);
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
        answerQuestion(
          Number(target.dataset.choice)
        );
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

        if (confirm("Clear all saved mistakes?")) {
          progress.mistakes = [];
          saveProgress();
          renderMistakes();
        }

        break;

      case "retry":
        if (activeNode) {
          const node = activeNode;

          if (node.type === "assessment") {
            startQuiz(node, QUESTIONS_PER_ASSESSMENT, true);

          } else if (node.type === "practice") {
            startQuiz(node, QUESTIONS_PER_ROUND, false);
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

  // =======================================================
  // EVENT HANDLING
  // =======================================================

  function attachEvents() {
    if (
      mountElement.dataset.mathEventsAttached === "true"
    ) return;

    mountElement.dataset.mathEventsAttached = "true";

    mountElement.addEventListener("click", event => {

      const target = event.target.closest("[data-action]");

      if (!target || !mountElement.contains(target)) {
        return;
      }

      handleAction(target.dataset.action, target);
    });
  }

  // =======================================================
  // PUBLIC API
  // =======================================================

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
      return JSON.parse(
        JSON.stringify(progress)
      );
    },

    getTopics() {
      return topics.map(topic => ({
        id: topic.id,
        name: topic.name,
        lessons: topic.lessons.map(
          lesson => lesson.title
        )
      }));
    },

    getScores() {
      return JSON.parse(
        JSON.stringify(progress.scores)
      );
    },

    getMistakes() {
      return JSON.parse(
        JSON.stringify(progress.mistakes)
      );
    },

    reset() {
      if (!confirm(
        "Reset all Mathematics AA HL progress?"
      )) return;

      progress = freshProgress();
      saveProgress();

      if (mountElement) renderPath();
    }

  };

  // =======================================================
  // AUTOMATIC INITIALISATION
  // =======================================================

  function initialiseIfMounted() {
    const existing = document.querySelector(
      "#ib-maths-aa-mount"
    );

    if (existing) open(existing);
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
