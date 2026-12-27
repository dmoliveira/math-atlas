import type { Investigation } from './model.ts'

export default {
  introduction:
    'Fit a constant and a straight line to the training pairs (0, 1), (1, 3) and (2, 5). Freeze both rules before using the held-out pairs (3, 8) and (4, 8). Explore how the evaluation changes when a prediction becomes a decision.',
  stages: {
    centres: {
      idea: 'A constant predictor makes the same forecast for every input. Squared error gives extra weight to a large miss, so the best constant is the training mean. For the values 1, 3 and 5, shifting a constant away from three adds the same squared shift to the mean squared error.',
      decision: [
        'Which constant should be fitted before examining the held-out targets?',
        ['(1 + 3 + 5)/3', 'The training mean is three. It balances the three signed residuals.'],
        [
          '(1 + 3 + 5 + 8 + 8)/5',
          'This uses the two held-out targets. The resulting predictor would have information from its evaluation set.',
        ],
        ['(5 − 1)/2', 'This is half the range. It describes spread around the centre for these data.'],
      ],
      task: [
        'Score the constant baseline',
        'The constant predictor is three. Find its mean squared error on the training targets 1, 3 and 5.',
        'Square each residual and average over the three observations.',
        [
          'The target minus prediction residuals are −2, 0 and 2. Their sum is zero.',
          'The squared residuals sum to 4 + 0 + 4 = 8. The mean squared error is 8/3.',
          'Trying the constant four gives losses 9, 1 and 1. The average increases by one, the square of the one-unit shift.',
        ],
        8 / 3,
      ],
    },
    covariance: {
      idea: 'Centre each coordinate using its training mean. The x values become −1, 0 and 1. The y values become −2, 0 and 2. The covariance averages products of paired deviations. The correlation divides that average by the product of two positive standard deviations.',
      decision: [
        'Which products should be averaged for the population covariance of the training pairs?',
        [
          '(−1)(−2), 0 × 0 and 1 × 2',
          'Each pair contributes its centred x and y values. Their matching signs give a positive covariance.',
        ],
        [
          '0 × 1, 1 × 3 and 2 × 5',
          'These are raw products. Subtract each coordinate’s mean before multiplying.',
        ],
        [
          '(−1)(2), 0 × 0 and 1 × (−2)',
          'This reverses the order of the y observations. Pairing carries the information about association.',
        ],
      ],
      task: [
        'Normalise the covariance',
        'The population covariance is 4/3 and the variances are 2/3 and 8/3. Find the correlation of the training x and y values.',
        'The product of the standard deviations is the square root of the product of the variances.',
        [
          'The variance product is (2/3)(8/3) = 16/9. Its square root is 4/3.',
          'The correlation is (4/3)/(4/3) = 1, a perfect positive linear association in this sample.',
          'All three points satisfy y = 1 + 2x. Three points on a line do not guarantee that later observations will follow it.',
        ],
        1,
      ],
    },
    'least-squares': {
      idea: 'Fitting an intercept and slope minimises the sum of squared vertical residuals. The line goes through the point of training means (1, 3). The slope is covariance divided by the variance of x, provided x varies. Using the variance of y instead would fit x as a function of y.',
      decision: [
        'Which formula gives the least-squares slope for predicting y from x?',
        ['(4/3)/(2/3)', 'The denominator measures the spread of the input x. The slope is two.'],
        ['(4/3)/(8/3)', 'This gives the slope for the reverse problem, predicting x from y.'],
        [
          '(4/3)/(4/3)',
          'This is the correlation. It measures association without retaining the slope’s units.',
        ],
      ],
      task: [
        'Recover the intercept',
        'A fitted line has slope two and passes through the training means (1, 3). Find its intercept.',
        'Write 3 = 2 × 1 + b and solve for b.',
        [
          'The intercept is 3 − 2 = 1. The prediction is 1 + 2x.',
          'For x = 0, 1 and 2 the line gives 1, 3 and 5, so all training residuals vanish.',
          'The squared error cannot be negative. Zero therefore certifies an optimal fit, and the distinct input values make the line unique.',
        ],
        1,
      ],
    },
    validation: {
      idea: 'Now evaluate both frozen predictors on (3, 8) and (4, 8). The constant forecasts three twice. The line forecasts seven and nine. The signed residuals of the line cancel, so an average signed error would disguise the size of each miss. Mean squared error preserves both contributions.',
      decision: [
        'How should you evaluate the fitted line on the held-out pairs?',
        [
          'Keep the coefficients fixed and score the two predictions',
          'This measures how well the fitted rule handles observations excluded from fitting.',
        ],
        [
          'Refit the slope on both held-out pairs',
          'This would use the answers to improve the rule before measuring performance.',
        ],
        [
          'Average the signed residuals first and square that average',
          'The residuals +1 and −1 would disappear. Mean squared error squares each one first.',
        ],
      ],
      task: [
        'Compare the held-out losses',
        'How much lower is the line’s mean squared error than the constant’s on the two test targets of eight? The constant gives three twice and the line gives seven and nine.',
        'Calculate both mean squared errors and subtract the smaller from the larger.',
        [
          'Both constant residuals are five, giving mean squared error 25.',
          'The line’s residuals are one and −1, giving mean squared error one. The improvement is 25 − 1 = 24 squared target units.',
          'This comparison describes two observations. A decision about future performance needs more representative data.',
        ],
        24,
      ],
    },
    classification: {
      idea: 'Suppose a case requires action when its true target is at least eight. Trigger an alert when the line predicts at least eight. The held-out cases are both positive, but only the prediction of nine triggers an alert. Precision and recall answer different questions about this same decision.',
      decision: [
        'What counts as a missed positive with this threshold?',
        [
          'A prediction of seven when the target is eight',
          'The actual target meets the threshold. The prediction falls below it, so this is a false negative.',
        ],
        [
          'A prediction of nine when the target is eight',
          'Both values meet the threshold. This is a true positive despite the numerical error.',
        ],
        [
          'A prediction of seven when the target is six',
          'Both values are below the threshold. This is a true negative.',
        ],
      ],
      task: [
        'Measure recall on the test cases',
        'Both test targets are eight and the predictions are seven and nine. Treat a value of eight or more as positive. What fraction of actual positives receive an alert?',
        'Count the true positives and divide by the number of actual positives.',
        [
          'Both targets meet the condition. Only nine triggers an alert, so there is one true positive and one false negative.',
          'Recall is 1/(1 + 1) = 1/2. Precision is one because the single alert is correct.',
          'The two test cases provide no negative examples. These data cannot estimate the false-positive rate for this policy.',
        ],
        1 / 2,
      ],
    },
    pca: {
      idea: 'For an exploratory plot, treat each training pair as a point in the plane. The centred cloud lies on the line in direction (1, 2), so one principal direction retains all its variance. A new point may lie off that line. Its squared distance from the line measures what a one-coordinate representation loses.',
      decision: [
        'Which unit vector measures the part of a centred point discarded by projection onto (1, 2)?',
        [
          '(−2, 1)/√5',
          'Its dot product with (1, 2) is zero and its length is one. It spans the perpendicular direction.',
        ],
        [
          '(1, 2)/√5',
          'This is the retained direction. Its projection gives the coordinate along the fitted line.',
        ],
        [
          '(−2, 1)',
          'This vector is perpendicular, but its length is √5. The projection score requires a unit vector.',
        ],
      ],
      task: [
        'Check a new point against the training direction',
        'Centre the test point (3, 8) using the training mean (1, 3). What squared reconstruction error results from retaining only the direction (1, 2)?',
        'Project the centred point onto the perpendicular unit direction (−2, 1)/√5 and square the result.',
        [
          'The centred point is (2, 5). Its component perpendicular to the line is (−4 + 5)/√5 = 1/√5.',
          'The squared reconstruction error is 1/5. The projection keeps the rest of the point’s squared length.',
          'The vertical residual from the regression line is one. The perpendicular distance used here is smaller because the closest point can move horizontally too.',
        ],
        1 / 5,
      ],
    },
  },
  conclusion: [
    'Challenge the ranking with an outlier',
    'A third test observation arrives at (5, 0). Keep both predictors fixed and recompute their mean squared errors over all three held-out points. Does the ranking change? Explain what you would check before declaring either model better for future data.',
    'Add the new squared error to each previous total. The line predicts eleven at five.',
    [
      'The constant now has squared errors 25, 25 and 9. Its mean squared error is 59/3 ≈ 19.667.',
      'The line has squared errors 1, 1 and 121. Its mean squared error is 123/3 = 41. The constant now wins on this sample.',
      'Inspect the new observation and its collection process. A valid rare event could expose poor extrapolation. Use a larger representative evaluation set. If this comparison guides model selection, reserve fresh data for a final test.',
    ],
  ],
} satisfies Investigation
