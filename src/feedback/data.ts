export default {
  centres: {
    Mean: 'If the maximum increases by 1,000, the sum grows by 1,000. Divide this increase by five and compare it with what happened to the middle position.',
    Maximum:
      'The maximum is the observation being changed. Write the ordered list and inspect the third entry instead.',
  },
  covariance: {
    'The variables have different units':
      'Converting metres to centimetres changes the covariance and a standard deviation by the same factor. What would cause a denominator of zero?',
    'The covariance is negative':
      'A negative covariance is a valid indication of opposite movement. Check which standard deviations appear in the denominator.',
  },
  'least-squares': {
    'Every line then fits perfectly':
      'Draw a line through two points and place a third point above it. Squaring that third residual leaves a positive contribution to the loss.',
    'It removes all outliers':
      'An error of 10 contributes 100 after squaring. Large misses have more influence. Compare errors of +2 and −2 instead.',
  },
  validation: {
    'Fitting the model on training rows':
      'The training rows are exactly the rows a fitting procedure may inspect. Look for a statistic calculated before separating the held-out data.',
    'Freezing a model before testing':
      'Freezing the model prevents later adjustments to its parameters. Check whether the test observations influenced an earlier preprocessing step.',
  },
  classification: {
    'All predicted positive cases':
      'Predicted positives form the denominator of precision. Recall asks how many of the real positive cases were recovered, including those the classifier missed.',
    'All negative cases':
      'Imagine an evaluation set with only positive cases. You can still measure how many the model caught. Which group contains both hits and misses?',
  },
  pca: {
    'Yes, it becomes negative':
      'Reversing the axis changes the signs of projected scores. What happens to those signs when the centred scores are squared?',
    'Yes, it becomes zero':
      'Reflect the projected points across zero. Their separations do not shrink. A zero variance would require them all to coincide.',
  },
}
