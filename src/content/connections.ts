// Short map labels plus one reason for each incoming arrow in the syllabus.
export const connections: Record<string, { label: string; from: Record<string, string> }> = {
  numbers: { label: 'Arithmetic', from: {} },
  algebra: {
    label: 'Algebra',
    from: {
      numbers: 'Use signs, fractions and grouping to undo operations without changing an equality.',
    },
  },
  geometry: {
    label: 'Geometry',
    from: {
      algebra: 'Solve a length or area formula for the one measurement you cannot take directly.',
    },
  },
  functions: {
    label: 'Functions',
    from: {
      algebra: 'Rearrange the rule connecting two variables so one becomes an output for each input.',
    },
  },
  derivatives: {
    label: 'Derivatives',
    from: {
      functions: 'Calculate the slope between two points on a graph, then bring the points together.',
    },
  },
  integrals: {
    label: 'Integrals',
    from: {
      derivatives: 'Recognise when a known rate is the derivative of the quantity you want to recover.',
    },
  },
  linear: {
    label: 'Linear algebra',
    from: {
      geometry: 'Use lengths and angles to interpret projections, distances and rotations.',
      functions: 'Treat a matrix as a rule with a vector input and a vector output.',
    },
  },
  probability: {
    label: 'Probability',
    from: {
      functions: 'Turn an outcome into a number, then weight each value by its chance of occurring.',
    },
  },
  logic: {
    label: 'Logic & proof',
    from: {
      algebra:
        'Express a claim for every integer with a variable and manipulate it without assuming the conclusion.',
    },
  },
  graphs: {
    label: 'Graph theory',
    from: {
      logic:
        'Represent vertices and edges as sets, and prove that a traversal visits exactly the reachable vertices.',
    },
  },
  algorithms: {
    label: 'Algorithms',
    from: {
      graphs: 'Use counting to estimate work, then use trees and paths to trace a search.',
      functions: 'Compare how logarithmic, linear and quadratic costs change as inputs grow.',
    },
  },
  numerical: {
    label: 'Numerical methods',
    from: {
      integrals: 'Compare area estimates with known integrals to measure how fast errors shrink.',
      linear:
        'Arrange simultaneous equations into rows and study the effect of rounding during elimination.',
    },
  },
  data: {
    label: 'Data & learning',
    from: {
      probability: 'Use expectation and conditional probability to interpret model errors.',
      linear: 'Represent data as vectors and use projection to reduce dimension.',
      derivatives: 'Find where changing a coefficient stops reducing the fitting error.',
    },
  },
  complex: {
    label: 'Complex numbers',
    from: {
      geometry: 'Use the unit circle to turn a complex product into a rotation.',
      functions: 'Read the exponential form of a number and compose successive transformations.',
    },
  },
  fields: {
    label: 'Vector calculus',
    from: {
      integrals: 'Extend sums of strips to sums of columns over a region.',
      linear: 'Combine directional components with a dot product to predict a change in height.',
    },
  },
  dynamics: {
    label: 'Dynamics',
    from: {
      integrals: 'Accumulate a changing rate from an initial condition to recover a trajectory.',
      linear: 'Use characteristic directions and growth factors to interpret coupled motion.',
      complex: 'Read a complex root as an oscillation with a growing or decaying envelope.',
    },
  },
  signals: {
    label: 'Signals',
    from: {
      complex: 'Encode amplitude and phase together, then combine rotations at the same frequency.',
      integrals: 'Measure the overlap of two continuous waves over one period.',
      linear: 'Project a sampled waveform onto basis vectors to find its frequency components.',
    },
  },
  control: {
    label: 'Feedback control',
    from: {
      dynamics: 'Predict how a system responds over time before adding a controller.',
      signals: 'Track how the loop changes the gain and phase of a periodic input.',
    },
  },
  optimization: {
    label: 'Optimisation',
    from: {
      fields: 'Use the gradient and second derivatives to distinguish a minimum from a saddle.',
      numerical: 'Choose an update size and test whether successive approximations are converging.',
    },
  },
  stochastic: {
    label: 'Random processes',
    from: {
      probability: 'Translate independent events into expected counts, waiting times and uncertainty.',
      linear: 'Multiply a distribution by a transition matrix to predict the next state.',
      algorithms: 'Track the state of a simulation and reason about the cost of generating more samples.',
    },
  },
}
