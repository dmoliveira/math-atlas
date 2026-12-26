import {
  type ChapterGuides,
  quantity,
  guide,
  frame,
  graph,
  numberLine,
  teal,
  blue,
  orange,
  ink,
  mist,
  box,
  ball,
  text,
  times,
  line,
  round,
  pi,
} from './paper.tsx'
export default {
  centres: guide(
    'Move a single outlier',
    ['Largest value', 6, 30, 1, 19],
    (n) => {
      const values = [1, 2, 4, 5, n],
        mean = (12 + n) / 5,
        { axisLine, X } = numberLine(0, 30, 141, 5)
      return frame(
        <>
          {axisLine}
          {times(5, (i) => ball(X(values[i]), 125, 6.5, i === 4 ? orange : teal))}
          {line(X(mean), 56, X(mean), 107, blue, 3)}
          {text(X(mean), 35, 'Mean', blue, 17)}
          {line(X(4), 173, X(4), 189, teal, 3)}
          {text(X(4), 210, 'Median', teal, 17)}
        </>,
        'Mean ' + round(mean) + ' · median 4',
        'The five observations are ' +
          values.join(', ') +
          '. Increasing the last point by one moves the mean by one fifth. The middle observation stays put.',
      )
    },
    'Order the observations so the smallest is first. The median divides this ordered list into two halves. The mean pools the total and redistributes it equally. Either can be useful, depending on what errors cost.',
    'Move a proposed centre slightly to the right. Distances to points on the right shrink, while distances to those on the left grow. The sum of absolute distances is minimised when neither side has more than half the observations. Squaring distances gives large errors extra influence and moves the optimum to the mean.',
    'With an even number of observations every point between the two middle values minimises absolute loss. The reported median is usually their midpoint. A resistant centre can still hide several distinct clusters.',
    'For observations 1, 2, 4, 5 and 28, compare mean and median as constant predictions using both total absolute error and total squared error. Which centre wins each comparison?',
    'Find both centres. Make a list of residuals for each before taking magnitudes or squares.',
    [
      'The sum is 40 and the mean is 8. The median is 4. Absolute errors at 8 sum to 7 + 6 + 4 + 3 + 20 = 40.',
      'At 4 the absolute errors sum to 3 + 2 + 0 + 1 + 24 = 30. The median wins under absolute loss.',
      'Squared totals are 49 + 36 + 16 + 9 + 400 = 510 at 8 and 9 + 4 + 0 + 1 + 576 = 590 at 4. The mean wins under squared loss.',
    ],
  ),
  covariance: guide(
    'Tilt a centred point cloud',
    ['Linear trend', -1.5, 1.5, 0.1, 0.7],
    (b) => {
      const p = graph(-4, 4, -6, 6, 1, 2),
        xs = [-3, -2, -1, 0, 1, 2, 3],
        ys = xs.map((x, i) => b * x + [1, -1, 0, 0, 0, -1, 1][i])
      return frame(
        p.draw(
          <>
            {p.curve((x) => b * x, blue, -4, 4, true, 2)}
            {times(7, (i) => p.dot(xs[i], ys[i], xs[i] * ys[i] < 0 ? orange : teal, 7))}
          </>,
        ),
        'Population covariance = ' + round(4 * b),
        'Both means are zero. Products from opposite signs pull the average down, and matching signs push it up. The line shows the chosen trend.',
      )
    },
    'Subtract each variable’s own mean. An observation above both means contributes a positive product. A point below both also contributes a positive product. Points on opposite sides contribute negatively. Average these products to get population covariance.',
    'Changing units multiplies the products. Standardising by both standard deviations gives correlation when neither is zero. The resulting number lies between −1 and 1, and its sign records the direction of linear association. For a sample estimate of covariance the usual unbiased denominator is n − 1.',
    'Zero covariance can hide a perfect nonlinear relationship. A symmetric U-shaped cloud has positive and negative products that cancel. A scatterplot can reveal the pattern that a single summary misses.',
    'Let X be equally likely to be −2, −1, 0, 1 or 2 and let Y = X². Find their covariance. Demonstrate dependence by comparing the chance of Y = 0 before and after observing X = 0.',
    'Symmetry makes both the mean of X and the mean of X³ simple.',
    [
      'The mean of X is zero. The mean of Y is (4 + 1 + 0 + 1 + 4)/5 = 2.',
      'The product XY = X³ has mean zero by symmetry. Subtracting the product of the means still gives covariance zero.',
      'The unconditional chance of Y = 0 is 1/5. Knowing X = 0 raises it to 1. The variables are dependent.',
    ],
  ),
  'least-squares': guide(
    'Turn a line about the sample mean',
    ['Slope', -1, 3, 0.1, 0.5],
    (m) => {
      const p = graph(0, 6, -2, 10, 1, 2),
        ys = [2, 2, 5, 6, 5],
        fit = (x: number) => 4 + m * (x - 3)
      const sse = ys.reduce((s, y, i) => s + (y - fit(i + 1)) ** 2, 0)
      return frame(
        p.draw(
          <>
            {p.curve(fit)}
            {times(5, (i) => (
              <>
                {p.ray(i + 1, ys[i], i + 1, fit(i + 1), orange, true, 2.4)}
                {p.dot(i + 1, ys[i])}
              </>
            ))}
            {p.dot(3, 4, blue)}
          </>,
        ),
        'Sum of squared errors = ' + round(sse),
        'The blue pivot is (3, 4), the point of means. Compare the squared vertical gaps as you rotate the line. The best slope here is 1.',
      )
    },
    'A fitted line predicts an output from an input. The observed output minus the prediction is its residual. Least squares chooses the line with the smallest sum of squared residuals. Vertical distances make sense when the target is predicting y from x.',
    'For any fixed slope, shifting the intercept until the residuals sum to zero minimises the squared total. The resulting line passes through the means. Centre both variables and the remaining slope is the sum of cross-products divided by the sum of squared x deviations, provided the inputs vary.',
    'A small residual on the training points gives no guarantee far from their input range. A single observation at an extreme x can substantially change the fitted slope. Check the data before interpreting it.',
    'For the five points (1, 2), (2, 2), (3, 5), (4, 6), (5, 5), derive the least-squares line and verify that the residuals sum to zero. Predict at x = 6 and explain one limitation.',
    'Centre x at 3 and y at 4. Use the cross-products of the centred pairs.',
    [
      'Centred x values are −2, −1, 0, 1, 2. Centred y values are −2, −2, 1, 2, 1. The cross-products sum to 10 and the squared x deviations also sum to 10.',
      'The slope is 1 and the intercept is 4 − 3 = 1. Residuals are 0, −1, 1, 1, −1, summing to zero. Their squared sum is 4.',
      'The prediction is 7. This is an extrapolation beyond the largest observed input of 5.',
    ],
  ),
  validation: guide(
    'Choose complexity before testing',
    ['Model complexity', 1, 9, 1, 7],
    (n) => {
      const p = graph(1, 9, 0, 10, 1, 2),
        train = (x: number) => 8 / x,
        valid = (x: number) => 2 + 0.32 * (x - 4) ** 2
      return frame(
        p.draw(
          <>
            {p.curve(train)}
            {p.curve(valid, blue)}
            {p.dot(n, train(n), teal)}
            {p.dot(n, valid(n), blue)}
          </>,
        ),
        'Training ' + round(train(n)) + ' · validation ' + round(valid(n)),
        'These illustrative errors have different minima. The green training curve keeps falling. Blue validation error is lowest at complexity four. The test set remains unseen.',
      )
    },
    'Learning a model involves more decisions than fitting coefficients. You might select features, choose a polynomial degree or stop an iterative algorithm. Any data used to make those choices has influenced the model.',
    'Use the training split to fit candidates, validation to choose among them and an untouched test split to estimate performance after the choices are fixed. Preprocessing that learns from data belongs inside the training step. For time-dependent tasks, preserve the direction from past to future.',
    'Randomly splitting rows can leak information when multiple records belong to the same person or device. If deployment concerns new devices, keep each device in a single split. Repeatedly tuning on the test score also erodes its independence.',
    'A dataset has 100 machines with 20 readings each. You must predict failures on unseen machines. Design a 60/20/20 evaluation. Where should you compute means for scaling and choose the model size?',
    'Identify the independent deployment unit. Decide what can be reused after model selection.',
    [
      'Split by machine into 60, 20 and 20 machines. This gives 1,200 training, 400 validation and 400 test readings with disjoint machine identities.',
      'During selection estimate scaling parameters only from the training machines. Apply them unchanged to validation data and choose model size using the validation score.',
      'After freezing the procedure you may refit it on the 80 development machines. Evaluate once on the 20 test machines and describe uncertainty at machine level.',
    ],
  ),
  classification: guide(
    'Move a decision threshold',
    ['Threshold', 0, 1, 0.01, 0.55],
    (t) => {
      const s = [0.05, 0.15, 0.24, 0.34, 0.42, 0.51, 0.61, 0.75, 0.87, 0.96],
        actual = [0, 0, 1, 0, 0, 1, 0, 1, 1, 1]
      const tp = s.filter((v, i) => v >= t && actual[i]).length,
        fp = s.filter((v, i) => v >= t && !actual[i]).length,
        X = (x: number) => 44 + 432 * x
      return frame(
        <>
          {box(X(t), 50, X(1) - X(t), 113, mist, 0)}
          {text(44, 28, 'Actual negatives', blue, 17, 'start')}
          {text(476, 28, 'Actual positives', teal, 17, 'end')}
          {times(10, (i) => ball(X(s[i]), actual[i] ? 79 : 134, 12, actual[i] ? teal : blue))}
          {line(44, 175, 476, 175, ink, 1.5)}
          {line(X(t), 46, X(t), 183, orange, 3)}
          {times(6, (i) => text(X(i / 5), 199, round(i / 5), ink, 16))}
        </>,
        quantity(tp, 'true positive') + ' · ' + quantity(fp, 'false positive'),
        'Scores at or above the orange threshold are predicted positive. Precision ' +
          (tp + fp ? round(tp / (tp + fp), 3) : 'is undefined with no alerts') +
          '. Recall ' +
          round(tp / 5, 3) +
          '.',
      )
    },
    'A classifier can produce a score. A threshold turns it into a yes or no decision. Cross the predicted and actual labels to get four counts. They tell you which kinds of errors a single accuracy figure combines.',
    'Precision asks how many alerts are correct. Recall asks how many real positives were found. Lowering a fixed score threshold can only add predictions to the positive group. Recall cannot decrease, while precision may rise or fall depending on which points cross the boundary.',
    'When a classifier raises no alerts, precision has a zero denominator. Report this explicitly. High accuracy on a rare class can coexist with missing every positive case.',
    'Scores for positive cases are 0.24, 0.51, 0.75, 0.87 and 0.96. Negative cases score 0.05, 0.15, 0.34, 0.42 and 0.61. Alert at or above the threshold. Compare thresholds 0.50 and 0.70. Each missed positive costs five units and each false alert costs one. Which of these thresholds has lower cost? Is it best among all possible thresholds?',
    'How high can the threshold go before it misses even one positive? Compare the cost with your two starting choices.',
    [
      'At 0.50 there are four true positives, one false alert and one miss. Cost is 1 + 5 = 6.',
      'At 0.70 there are three true positives and two misses with no false alerts. Cost is 10.',
      'At 0.24 all five positives are found with three false alerts. Cost is 3. Missing even one costs at least 5, and lowering the threshold further cannot remove false alerts.',
    ],
  ),
  pca: guide(
    'Turn the projection axis',
    ['Axis angle (°)', 0, 180, 5, 25],
    (n) => {
      const a = (n * pi) / 180,
        c = Math.cos(a),
        s = Math.sin(a),
        p = graph(-5, 5, -4, 4, 2, 2, [137, 13, 240, 192])
      const points = [
          [-3, -2],
          [-2, -3],
          [-1, 0],
          [1, 0],
          [2, 3],
          [3, 2],
        ],
        v = points.map(([x, y]) => x * c + y * s)
      return frame(
        p.draw(
          <>
            {p.ray(-5 * c, -5 * s, 5 * c, 5 * s, blue)}
            {times(points.length, (i) => {
              const [x, y] = points[i],
                u = v[i] * c,
                w = v[i] * s
              return (
                <>
                  {p.ray(x, y, u, w, orange, true, 1.7)}
                  {p.dot(u, w, blue, 4)}
                  {p.dot(x, y, teal, 5)}
                </>
              )
            })}
          </>,
        ),
        'Projected variance ≈ ' + round(v.reduce((sum, x) => sum + x * x, 0) / v.length, 3),
        'Centred observations are green. Their projections onto the line are blue. Rotate to maximise spread along the line and minimise squared perpendicular distances.',
      )
    },
    'Suppose two measured quantities tend to change together. A single coordinate along the long direction of the point cloud can retain much of their variation. Subtract the mean before looking for that direction.',
    'Project each centred point onto a unit vector. The average squared projection is the variance along that direction. Pythagoras splits total squared length into the squared projection and squared reconstruction error. Maximising retained variation therefore minimises squared reconstruction loss. The leading covariance eigenvector achieves this maximum.',
    'Changing units can change the leading component. Decide whether raw variation or standardised variation fits the question. PCA uses no target labels, so a direction with little variance can still matter for prediction.',
    'Centred data have covariance matrix with rows (5, 3) and (3, 5). Find its two principal directions, the share of variance explained by the first, and the reconstruction of (3, 1) using just that component.',
    'Try the sum and difference directions (1, 1) and (1, −1). Normalise before projecting.',
    [
      'Multiplication gives 8(1, 1) and 2(1, −1). Divide each direction by √2 to obtain orthonormal eigenvectors.',
      'Total variance is 8 + 2 = 10. The first component explains 8/10 = 80%.',
      'The projection onto (1, 1)/√2 has coefficient 4/√2. Multiplying back gives (2, 2), leaving residual (1, −1).',
    ],
  ),
} satisfies ChapterGuides
