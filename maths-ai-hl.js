(() => {
  "use strict";

  /*
   * IB Helper — Mathematics: Applications and Interpretation HL
   * First assessment: 2029
   *
   * Mount:
   *   window.IBMathsAIHL.open("#ib-maths-ai-mount")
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
   *
   * Curriculum note:
   *   This is a learning-resource outline, not an official IB publication.
   *   Check the official 2029 guide for final content and assessment details.
   */

  const STORAGE_KEY = "ibhelper.mathsAI.hl.2029.pathway.v1";
  const MOUNT_ID = "ib-maths-ai-mount";
  const STYLE_ID = "ib-maths-ai-styles";

  const topics = [
    {
      id: "A",
      name: "Number and algebra",
      subtitle: "Modelling with sequences, finance, logarithms and numerical methods",
      color: "#e9c5d5",
      lessons: [
        {
          title: "Sequences and series in models",
          explanation: `Sequences describe quantities that change in discrete steps.

An arithmetic sequence has a constant difference d:
uₙ = a + (n − 1)d

A geometric sequence has a constant ratio r:
uₙ = arⁿ⁻¹

The sum of the first n terms of a geometric sequence is:
Sₙ = a(1 − rⁿ)/(1 − r), for r ≠ 1

If |r| < 1, the sum to infinity is:
S∞ = a/(1 − r)

Applications include repeated percentage growth, depreciation, population models and recurring payments.

When modelling, define what each term represents, state the time interval, and check whether the model's assumptions make sense in context.`
        },
        {
          title: "Financial mathematics: compound interest",
          explanation: `Compound interest models repeated percentage growth.

If an initial amount P earns an annual rate i, compounded n times per year for t years, then:
A = P(1 + i/n)ⁿᵗ

For continuous compounding:
A = Peᶦᵗ

The effective annual rate allows different compounding frequencies to be compared:
effective rate = (1 + i/n)ⁿ − 1

For depreciation at rate d per period:
V = P(1 − d)ᵗ

Financial models depend on assumptions about rates, fees, timing and compounding. Keep the rate and time units consistent, and interpret the result in the context of the question.`
        },
        {
          title: "Loans, annuities and amortisation",
          explanation: `An annuity is a sequence of equal payments made at regular intervals.

For payments R at the end of each period and interest rate i per period, the present value of n payments is:
PV = R[1 − (1 + i)⁻ⁿ]/i

The future value of regular payments is:
FV = R[(1 + i)ⁿ − 1]/i

For a loan, each payment covers interest and reduces the outstanding principal. An amortisation table tracks:
• Opening balance
• Interest charged
• Payment
• Principal repaid
• Closing balance

Convert the annual interest rate to the rate per payment period. Check whether payments occur at the beginning or end of each period, because this changes the model.`
        },
        {
          title: "Logarithmic and exponential models",
          explanation: `Exponential models describe quantities that change by a constant percentage over equal time intervals.

A common model is:
y = abˣ
or, equivalently:
y = aeᵏˣ

Here a is the initial value and b or k controls the growth or decay.

Logarithms can linearise an exponential relationship:
ln y = ln a + x ln b

If y = aeᵏˣ, then:
ln y = ln a + kx

A straight-line plot of ln y against x can help estimate the parameters.

Use logarithms to solve for an unknown exponent. Interpret the parameter values and consider whether exponential growth or decay is reasonable over the domain being studied.`
        },
        {
          title: "Numerical methods and algorithms",
          explanation: `Numerical methods produce approximate solutions when an exact solution is difficult or unavailable.

A numerical solver can estimate roots of f(x) = 0. A graph or table can help identify an interval containing a root.

The Newton–Raphson iteration is:
xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)

It requires a starting value and can fail if the derivative is zero or the iteration moves away from the desired root.

Algorithms describe a repeatable sequence of steps. A simple iterative model may:
1. Choose an initial value.
2. Apply a rule repeatedly.
3. Stop when a condition is met.

Numerical answers depend on starting values, rounding and stopping criteria. Report suitable accuracy and check the result in the original model.`
        }
      ]
    },

    {
      id: "B",
      name: "Functions",
      subtitle: "Models, regression, transformations and interpreting function behaviour",
      color: "#d8c8ed",
      lessons: [
        {
          title: "Functions as mathematical models",
          explanation: `A function assigns exactly one output to each permitted input.

In a model, the input and output represent quantities from a real situation. State their meanings and units.

Important features include:
• Domain: permitted input values
• Range: possible output values
• Intercepts: where the graph meets an axis
• Maximum and minimum values
• Intersections of two models

A model may fit observed data but still be unsuitable outside the observed domain.

Use a graph, table or equation to interpret the relationship. Check whether predicted values are realistic and whether the assumptions remain valid.`
        },
        {
          title: "Regression and correlation",
          explanation: `Regression produces a model that describes the relationship between variables.

A linear regression model has the form:
y = a + bx

The gradient b describes the predicted change in y for a one-unit increase in x. The intercept a is the predicted y-value when x = 0, though that may not be meaningful in context.

Correlation describes the strength and direction of a linear association. A correlation coefficient near 1 indicates strong positive linear association; near −1 indicates strong negative association; near 0 indicates weak linear association.

Correlation does not establish causation. Inspect the data, residuals and context before deciding whether a model is appropriate. Avoid extrapolating far beyond the observed data.`
        },
        {
          title: "Exponential and logarithmic regression",
          explanation: `Exponential regression is useful when data change by a roughly constant percentage rather than a constant amount.

A model can be written:
y = abˣ
or:
y = aeᵏˣ

Taking logarithms gives a linear relationship:
ln y = ln a + x ln b

A logarithmic model may describe rapid early change followed by slower change. A power model has the form:
y = axᵇ

Technology can estimate model parameters. Compare models using the data, residual patterns and the situation being modelled. A high fit statistic alone does not prove that a model is appropriate.`
        },
        {
          title: "Transformations and composite models",
          explanation: `Transformations change the position, scale or orientation of a graph.

For y = f(x) + d, the graph moves vertically by d.
For y = f(x − c), the graph moves horizontally by c.
For y = af(x), the graph is scaled vertically by a.
For y = f(bx), the horizontal scale factor is 1/b.

A composite function applies one function after another:
(f ∘ g)(x) = f(g(x))

An inverse function reverses a function's input-output relationship. An inverse is a function only when the original function is one-to-one on its domain.

In applied contexts, transformations can represent changes in baseline, scale or timing. Interpret each parameter in context.`
        },
        {
          title: "Piecewise and logistic models",
          explanation: `Piecewise functions use different rules on different parts of the domain. They can model situations with thresholds, changing rates or separate operating conditions.

A logistic model often describes growth that slows as it approaches a limiting value:
P(t) = L/[1 + Ae⁻ᵏᵗ]

Here L is the limiting value, k controls the growth rate, and A depends on the initial condition.

The graph is initially increasing rapidly, then levels off near L. Logistic models can be used for populations, adoption and other constrained growth processes.

Check continuity at piecewise boundaries and interpret the limiting behaviour of any model.`
        }
      ]
    },

    {
      id: "C",
      name: "Geometry and trigonometry",
      subtitle: "Spatial models, vectors, networks, matrices and trigonometric applications",
      color: "#c5dce9",
      lessons: [
        {
          title: "Measurement and three-dimensional geometry",
          explanation: `Geometry is used to measure and model objects in two and three dimensions.

For a cylinder:
V = πr²h
Total surface area = 2πr² + 2πrh

For a sphere:
V = 4πr³/3
Surface area = 4πr²

For a cone:
V = πr²h/3

For a prism:
volume = cross-sectional area × length

Use consistent units. Area is measured in square units and volume in cubic units.

In practical problems, identify whether a measurement is exact or approximate, state any assumptions about shape, and consider how measurement uncertainty affects the result.`
        },
        {
          title: "Right-triangle trigonometry and bearings",
          explanation: `For a right-angled triangle:
sin θ = opposite/hypotenuse
cos θ = adjacent/hypotenuse
tan θ = opposite/adjacent

The Pythagorean theorem is:
a² + b² = c²

Bearings are measured clockwise from north and are usually written as three digits. Draw a north line at each relevant location and label the direction carefully.

Trigonometry can model heights, distances, navigation and angles of elevation or depression.

Check calculator angle mode, include units, and use a labelled diagram to avoid confusing the opposite and adjacent sides.`
        },
        {
          title: "Non-right triangles and trigonometric models",
          explanation: `For any triangle, the sine rule is:
a/sin A = b/sin B = c/sin C

The cosine rule is:
a² = b² + c² − 2bc cos A

The area of a triangle can be found using:
Area = ½ab sin C

Periodic behaviour can be modelled by:
y = A sin(B(x − C)) + D
or
y = A cos(B(x − C)) + D

The amplitude is |A|, the period is 2π/|B| in radians, and D is the vertical midline.

Use a suitable model for repeating phenomena such as tides, daylight or seasonal variation. Interpret parameters using the context and units.`
        },
        {
          title: "Vectors and applications",
          explanation: `A vector has magnitude and direction. A position vector describes a point relative to an origin.

If a = (a₁, a₂) and b = (b₁, b₂), then:
a + b = (a₁ + b₁, a₂ + b₂)
ka = (ka₁, ka₂)

The magnitude of a two-dimensional vector is:
|a| = √(a₁² + a₂²)

A displacement can be represented as a vector. The resultant displacement is the sum of the component vectors.

Vectors can model motion, forces and routes. Keep track of direction, use consistent coordinate conventions, and distinguish a vector from its magnitude.`
        },
        {
          title: "Matrices, transformations and networks",
          explanation: `Matrices organise and transform data.

A two-dimensional transformation can be represented by:
[x′]   [a b][x]
[y′] = [c d][y]

The matrix changes the coordinates of a point. Different matrices represent rotations, reflections, enlargements and shears.

Networks consist of vertices connected by edges. They can represent routes, transport systems and relationships. A weighted network assigns a value, such as distance or cost, to each edge.

Matrices can represent network connections and repeated transitions. Define what rows, columns and entries mean before interpreting a matrix calculation.`
        }
      ]
    },

    {
      id: "D",
      name: "Statistics and probability",
      subtitle: "Data analysis, distributions, inference, probability and statistical modelling",
      color: "#f0dcb0",
      lessons: [
        {
          title: "Data representation and summary statistics",
          explanation: `Statistics helps describe variation and make decisions from data.

Measures of centre include:
Mean = sum of values / number of values
Median = middle ordered value
Mode = most frequent value

Measures of spread include:
Range = maximum − minimum
IQR = Q₃ − Q₁
Standard deviation = typical spread around the mean

Graphs include histograms, box plots, scatter plots and cumulative frequency graphs.

Choose summaries that suit the data. The median and IQR are less affected by extreme values than the mean and standard deviation. Describe shape, clusters and outliers as well as numerical summaries.`
        },
        {
          title: "Probability rules and conditional probability",
          explanation: `Probability lies between 0 and 1.

Complement:
P(not A) = 1 − P(A)

Addition rule:
P(A or B) = P(A) + P(B) − P(A and B)

Conditional probability:
P(A | B) = P(A and B)/P(B), when P(B) > 0

For independent events:
P(A and B) = P(A)P(B)

Tree diagrams, tables and Venn diagrams help organise events. Independence must be justified; it should not be assumed simply because two events are described separately.

In applied problems, identify the sample space and state clearly what each event represents.`
        },
        {
          title: "Discrete and continuous distributions",
          explanation: `A random variable assigns a numerical value to each outcome.

For a discrete random variable X:
E(X) = ΣxP(X = x)

Variance:
Var(X) = E(X²) − [E(X)]²

A binomial model applies when there are a fixed number of independent trials, each with two outcomes and a constant success probability:
X ~ B(n, p)

A normal model is continuous and symmetric:
X ~ N(μ, σ²)

Standardise a normal value using:
z = (x − μ)/σ

Use technology to calculate probabilities and inverse values. Check the model conditions and interpret probability statements in context.`
        },
        {
          title: "Sampling, estimation and confidence intervals",
          explanation: `A sample is used to estimate a population quantity. A sample should represent the population and be collected using a suitable method.

A confidence interval gives a range of plausible values for a population parameter, based on a sample and a specified confidence level.

A larger sample generally reduces sampling variability, while bias can remain even with a large sample.

When interpreting a confidence interval, describe the population parameter and the method used. Do not say that a particular fixed parameter has a probability
