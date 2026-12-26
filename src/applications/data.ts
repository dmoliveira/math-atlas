import { task, type ChapterTasks } from './task.ts'

export default {
  centres: task(
    'Choose a constant prediction',
    'Three training observations have target values 1, 3 and 5. A constant predictor uses their mean. A later test value of 15 must stay unseen. What constant should the predictor use?',
    'prediction',
    3,
    'Separate the observations used to fit the model from those reserved for checking it.',
    'The training sum is 1 + 3 + 5 = 9. Dividing by the three training observations gives 3. Including the test value would leak information into the fit.',
  ),
  covariance: task(
    'Measure co-movement',
    'The training pairs are (0, 1), (1, 3) and (2, 5). Compute the population covariance, dividing by the number of pairs.',
    'covariance',
    4 / 3,
    'Subtract each coordinate’s own mean. Multiply the two centred values within each pair.',
    'The means are 1 and 3. The centred products are (−1)(−2), 0 and 1 × 2. Their sum is 4, and dividing by 3 gives 4/3.',
  ),
  'least-squares': task(
    'Find the fitted slope',
    'Fit a line with an intercept to the training pairs (0, 1), (1, 3) and (2, 5) by least squares. What slope minimises squared error?',
    'slope',
    2,
    'Look for a line passing through every point. No sum of squares can be smaller than zero.',
    'The output increases by 2 whenever the input increases by 1. The line y = 1 + 2x goes through all three points. With zero residual error its slope of 2 is optimal.',
  ),
  validation: task(
    'Score the held-out pairs',
    'A line fitted on training data is y = 1 + 2x. Evaluate its mean squared error on the separate test pairs (3, 8) and (4, 8).',
    'MSE',
    1,
    'Write down the two predictions, subtract the recorded values, then square before averaging.',
    'Predictions are 7 and 9. The errors are −1 and +1. Their squares average to (1 + 1)/2 = 1. Averaging the signed errors directly would conceal both misses.',
  ),
  classification: task(
    'Audit positive predictions',
    'A model labels 16 cases positive. Twelve are actually positive and four are false alarms. It also misses three positives. What is the precision as a fraction of predicted positives?',
    'precision',
    0.75,
    'Precision conditions on a positive prediction. Use the number of predicted positives as the denominator.',
    'Of 16 predicted positives, 12 are correct. Precision is 12/16 = 0.75. The three missed positives enter a different measure, recall.',
  ),
  pca: task(
    'Find the main axis',
    'Centring the training pairs gives (−1, −2), (0, 0) and (1, 2). Choose the unit principal direction with a positive first coordinate. What is its second coordinate?',
    'coordinate',
    2 / Math.sqrt(5),
    'All three points lie on a single line. Normalise the direction from the origin to (1, 2).',
    'The direction (1, 2) has length √5. Dividing both coordinates by √5 gives a unit vector. Its second coordinate is 2/√5 ≈ 0.894. All variation is along this line.',
  ),
} satisfies ChapterTasks
