type Source = [title: string, host: string, url: string]
export type Reading = { source: Source; focus: string }
const openstax = (title: string, book: string): Source => [
  title,
  'OpenStax',
  'https://openstax.org/details/books/' + book,
]
const mit = (title: string, course: string): Source => [
  title,
  'MIT OpenCourseWare',
  'https://ocw.mit.edu/courses/' + course + '/',
]
const prealgebra = openstax('Prealgebra 2e', 'prealgebra-2e')
const algebra = openstax('Algebra and Trigonometry 2e', 'algebra-and-trigonometry-2e')
const precalculus = openstax('Precalculus 2e', 'precalculus-2e')
const calculus = mit('Single Variable Calculus', '18-01sc-single-variable-calculus-fall-2010')
const probability = mit(
  'Probabilistic Systems Analysis and Applied Probability',
  '6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013',
)
const discrete = mit(
  'Mathematics for Computer Science',
  '6-042j-mathematics-for-computer-science-spring-2015',
)

function read(source: Source, focus: string): Reading {
  return { source, focus }
}

// Each reading links to the publisher or course. The study prompts are original.
export const readings: Record<string, Reading> = {
  numbers: read(
    prealgebra,
    'Try the sections on fractions and percentages. Use two different wholes to explain why a 20% fall followed by a 20% rise leaves a shortfall.',
  ),
  algebra: read(
    algebra,
    'Compare elimination with substitution for the same system. Explain what the two lines look like if elimination leaves 0 = 0.',
  ),
  geometry: read(
    algebra,
    'Look for the unit circle. Draw a right triangle twice as large, then use it to explain why the sine stays the same.',
  ),
  functions: read(
    precalculus,
    'Compare exponential and logarithmic models. Sketch the same growth story once for amount and once for elapsed time.',
  ),
  derivatives: read(
    calculus,
    'Find an example of implicit differentiation. Use the equation of a circle to predict the points where a slope becomes vertical.',
  ),
  integrals: read(
    calculus,
    'Revisit accumulation and the fundamental theorem. Draw a rate that changes sign, then compare the net change and the total distance.',
  ),
  linear: read(
    mit('Linear Algebra', '18-06sc-linear-algebra-fall-2011'),
    'Study the four fundamental subspaces. Build a two-row matrix with proportional rows and find an input that vanishes.',
  ),
  probability: read(
    probability,
    'Draw a tree for two successive observations. Compare independent trials with draws from a bag without replacement.',
  ),
  logic: read(
    discrete,
    'Compare induction and the well-ordering principle. Rewrite one induction proof by assuming a smallest counterexample.',
  ),
  graphs: read(
    discrete,
    'Investigate connectivity and trees. Explain why removing an edge on a cycle preserves connectivity while removing a tree edge cannot.',
  ),
  algorithms: read(
    mit('Introduction to Algorithms', '6-006-introduction-to-algorithms-spring-2020'),
    'Pick a dynamic programming example. Write the subproblems, recurrence and evaluation order before looking at the implementation.',
  ),
  numerical: read(
    ['Fundamentals of Numerical Computation', 'Driscoll & Braun', 'https://fncbook.com/'],
    'Read about conditioning and stability. Compare a small residual with the actual error in a nearly singular system.',
  ),
  data: read(
    ['An Introduction to Statistical Learning', 'Statistical Learning', 'https://www.statlearning.com/'],
    'Study resampling. Design a cross-validation split for repeated observations of the same people and explain what leakage would mean.',
  ),
  complex: read(
    precalculus,
    'Try the polar representation of complex numbers. Draw all solutions of z⁴ = −1 and explain why their sum vanishes.',
  ),
  fields: read(
    mit('Multivariable Calculus', '18-02sc-multivariable-calculus-fall-2010'),
    'Use the gradient and level curves to plan a walk of constant height. Explain what changes at a critical point.',
  ),
  dynamics: read(
    mit('Differential Equations', '18-03sc-differential-equations-fall-2011'),
    'Compare the phase portraits of damped and undamped oscillators. Identify what energy loss looks like in each picture.',
  ),
  signals: read(
    mit('Signals and Systems', '6-003-signals-and-systems-fall-2011'),
    'Read about linear time-invariant systems. Test a two-tap moving average on an impulse, a constant and an alternating input.',
  ),
  control: read(
    mit('Feedback Systems', '6-302-feedback-systems-spring-2007'),
    'Study closed-loop stability. Sketch how changing a controller gain might move a pole, then compare with the feedback lab.',
  ),
  optimization: read(
    ['Convex Optimization', 'Boyd & Vandenberghe', 'https://web.stanford.edu/~boyd/cvxbook/'],
    'Start with convex sets and functions. Use a line segment to show why any local minimum of a convex function on a convex set is global.',
  ),
  stochastic: read(
    probability,
    'Study Markov chains and the Poisson process. Explain what information from the past matters in each model.',
  ),
}
