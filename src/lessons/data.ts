import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  centres: {
    goal: 'Choose a centre and a measure of spread for a dataset, and explain how the choice responds to an unusually large observation.',
    recall: [
      'What is the average of 3, 5 and 7? Which value sits in the middle when they are sorted?',
      'Their sum is fifteen, so the mean is five. Their sorted middle value is also five. These two descriptions of centre can disagree for other data.',
    ],
    concept: [
      'Ask what a typical observation should represent',
      'The mean shares the total equally across observations. It changes when any one value changes. The median splits a sorted list into two halves. A large value can move farther away without changing that central position. For an even number of observations, average the two middle values to report the median.',
      'For a constant prediction, squared errors give large misses more weight. Moving the prediction towards the mean reduces their total. Absolute errors give each extra unit of distance the same cost. A median balances the counts on the two sides, so moving in either direction cannot reduce the total absolute error.',
    ],
    comparison: {
      caption: 'Change only the largest value in a five-reading sample',
      columns: ['Sorted readings', 'Mean', 'Median'],
      rows: [
        ['2, 3, 4, 5, 6', '4', '4'],
        ['2, 3, 4, 5, 16', '6', '4'],
        ['2, 3, 4, 5, 46', '12', '4'],
      ],
      observation:
        'The median stays at four. The mean rises as the largest reading grows. The range rises from four to 44, so a centre alone would hide the change in spread.',
    },
    example: {
      title: 'Summarise five job runtimes',
      problem:
        'A task finishes in 4, 5, 5, 6 and 20 seconds in five trials. Give the mean, median and range. Which centre better describes the typical run, and which predicts the total time for five similar jobs?',
      steps: [
        [
          'Sum the observations',
          'The total is 40 seconds. The mean divides that total equally between the five jobs.',
          tex`\bar x=\tfrac{4+5+5+6+20}{5}=8`,
        ],
        [
          'Locate the centre and spread',
          'The middle value of the sorted list is five. Subtract the first value from the last to find the range.',
          tex`\operatorname{median}=5,\quad \operatorname{range}=20-4=16`,
        ],
        [
          'Match the statistic to the goal',
          'Four runs are between four and six seconds. Five seconds describes that cluster. Eight seconds per job reproduces the observed total and is useful for estimating aggregate time.',
        ],
      ],
      check:
        'Using the median for every job would predict only 25 seconds for this batch. The long run contributes half the actual total. Investigate its cause before assuming future batches behave similarly.',
    },
    exercises: [
      [
        'Find an even-sample median',
        'Find the median of 14, 3, 9, 5, 7 and 20.',
        'Sort the values and locate the third and fourth positions.',
        [
          'The sorted list is 3, 5, 7, 9, 14, 20. The middle pair is seven and nine.',
          'Their average is eight.',
        ],
        8,
      ],
      [
        'Recover a missing observation',
        'Four observations have mean 12. Three are 8, 11 and 15. What is the fourth?',
        'Use the mean to find the required total.',
        [
          'The total must be 4 × 12 = 48. The known values sum to 34.',
          'The missing value is 48 − 34 = 14.',
        ],
        14,
      ],
      [
        'Compare spread',
        'The samples (4, 5, 6) and (0, 5, 10) both have mean and median five. Which has greater spread? Show it with the range and the squared deviations.',
        'Measure every observation from the common mean.',
        [
          'The ranges are two and ten. The second sample extends much farther from the centre.',
          'The squared deviations sum to 1 + 0 + 1 = 2 in the first sample and 25 + 0 + 25 = 50 in the second. Both measures show greater spread in the second.',
        ],
      ],
    ],
    connection: [
      'least-squares',
      'The mean minimises squared error for a constant prediction. A least-squares line allows the prediction to change with a measured input.',
    ],
  },
  covariance: {
    goal: 'Compute covariance from paired deviations, interpret its sign and compare correlation after a change of units.',
    recall: [
      'Two measurements are 3 and 9, with mean 6. What are their signed deviations from the mean?',
      'Subtract six from each value to get −3 and +3. The deviations sum to zero. Their signs show which side of the centre each reading lies on.',
    ],
    concept: [
      'Keep the observations paired',
      'For each pair (x, y), subtract the mean of x from x and the mean of y from y. Multiply those two deviations. Pairs on the same side of their respective means give positive products. Pairs on opposite sides give negative products. The average of these products is the population covariance.',
      'Covariance has the product of the two measurement units. If you double every y value, you also double every y deviation and the covariance. Dividing by the two standard deviations removes this change of scale. The resulting correlation is defined when both variables have positive spread.',
    ],
    comparison: {
      caption: 'Pair x = (1, 2, 3) with three different lists',
      columns: ['Values of y in order', 'Population covariance', 'Correlation'],
      rows: [
        ['2, 4, 6', '4/3', '+1'],
        ['6, 4, 2', '−4/3', '−1'],
        ['4, 4, 4', '0', 'Undefined'],
      ],
      observation:
        'The first two lists have the same mean and spread. Their pairing with x determines the sign. The constant third list has zero standard deviation, so the correlation denominator vanishes.',
    },
    example: {
      title: 'Compare two measuring scales',
      problem:
        'Three paired readings are (1, 2), (2, 5) and (3, 5). Treat them as the full population. Compute covariance and correlation. What changes if y is recorded in centimetres instead of metres?',
      steps: [
        [
          'Centre both lists',
          'The means are two and four. The centred pairs are (−1, −2), (0, 1) and (1, 1). Their products are two, zero and one.',
          tex`\operatorname{Cov}(X,Y)=\tfrac{2+0+1}{3}=1`,
        ],
        [
          'Measure the two spreads',
          'The average squared x deviation is 2/3. For y it is 6/3 = 2. Use their square roots in the denominator.',
          tex`r=\frac{1}{\sqrt{2/3}\sqrt2}=\frac{\sqrt3}{2}`,
        ],
        [
          'Change the units',
          'Multiplying y by 100 also multiplies its standard deviation and the covariance by 100. The two factors cancel in the correlation.',
          tex`r\approx0.866`,
        ],
      ],
      check:
        'The positive value agrees with the overall upward trend. The last two y readings coincide, so the points do not lie exactly on one increasing straight line.',
    },
    exercises: [
      [
        'Compute a signed covariance',
        'For the population of two pairs (1, 6) and (3, 2), find the covariance.',
        'The two means are two and four.',
        [
          'The deviations are (−1, 2) and (1, −2). Each product is −2.',
          'The population average of the two products is −2.',
        ],
        -2,
      ],
      [
        'Recognise linear association',
        'Find the correlation for x = (1, 2, 3) and y = (7, 5, 3), paired in order.',
        'Write y as an exact linear function of x.',
        [
          'The data satisfy y = 9 − 2x. Each centred y value equals −2 times the matching centred x value.',
          'The covariance is −2 times the x variance and the y standard deviation is twice the x standard deviation. The correlation is −1.',
        ],
        -1,
      ],
      [
        'Check what zero means',
        'The pairs (−1, 1), (0, 0) and (1, 1) have zero covariance. Does that establish independence?',
        'Look for a deterministic expression for the second coordinate.',
        [
          'The first and last centred products cancel, and the middle product is zero. This establishes zero covariance.',
          'The second coordinate is the square of the first. Knowing x fixes y, so they are dependent despite the zero covariance.',
        ],
      ],
    ],
    connection: [
      'pca',
      'A covariance matrix places variances on its diagonal and paired covariances off the diagonal. Its eigenvectors describe the directions of greatest and least spread.',
    ],
  },
  'least-squares': {
    goal: 'Fit a straight line with an intercept, check its residuals and explain why the least-squares slope uses centred data.',
    recall: [
      'A fitted line predicts 7 when the observed value is 10. What is the residual if it is defined as observed minus predicted?',
      'The residual is 10 − 7 = 3. It is positive because the observed point lies above the fitted line. Its square is nine.',
    ],
    concept: [
      'Fit the centre before choosing the slope',
      'For a line with fixed slope m, shifting the intercept up moves every residual down by the same amount. The sum of their squares is smallest when the mean residual is zero. This makes the line pass through the point of means, with intercept b = mean(y) − m mean(x).',
      'After centring the pairs, the problem becomes fitting the vector of centred y values along the vector of centred x values. The best coefficient is the dot product of those two vectors divided by the squared length of the centred x vector. The remaining residual vector is perpendicular to the centred x vector.',
    ],
    comparison: {
      caption: 'Predict y for (0, 1), (1, 3) and (2, 4)',
      columns: ['Candidate rule', 'Residuals in order', 'Squared error sum'],
      rows: [
        ['y = 3', '−2, 0, 1', '5'],
        ['y = 1 + x', '0, 1, 1', '2'],
        ['y = 1 + 1.5x', '0, 0.5, 0', '0.25'],
      ],
      observation:
        'The third line looks close, but its residuals sum to 0.5. Lifting it by 1/6 would set the mean residual to zero and lower the squared error further.',
    },
    example: {
      title: 'Fit a line and check both conditions',
      problem:
        'Fit a line to the three observations (1, 2), (2, 5) and (3, 5). Find its predicted values and verify the two conditions on the residuals.',
      steps: [
        [
          'Centre the observations',
          'The means are two and four. The centred x values are −1, 0 and 1. The centred y values are −2, 1 and 1.',
          tex`m=\frac{2+0+1}{1+0+1}=\frac32`,
        ],
        [
          'Recover the intercept',
          'The line must pass through (2, 4). Subtract the slope times two from four to get the intercept.',
          tex`b=4-\tfrac32(2)=1`,
        ],
        [
          'Inspect the residuals',
          'The predictions are 2.5, 4 and 5.5. Subtracting from the observed outputs gives −0.5, 1 and −0.5.',
          tex`\sum r_i=0,\quad \sum x_i r_i=0`,
        ],
      ],
      check:
        'The residuals sum to zero and their dot product with (1, 2, 3) is −0.5 + 2 − 1.5 = 0. The squared error sum is 1.5. The data have distinct x values, so this fit is unique.',
    },
    exercises: [
      [
        'Fit a slope',
        'Find the least-squares slope for the pairs (0, 2), (1, 4) and (2, 8) with an intercept.',
        'Centre the x values at one. The middle point then contributes zero to the numerator.',
        [
          'The centred x values are −1, 0 and 1. The cross-product sum is 8 − 2 = 6 because the mean terms cancel.',
          'The squared x deviations sum to two. The fitted slope is 6/2 = 3.',
        ],
        3,
      ],
      [
        'Find a fitted value',
        'A line with slope two fits a dataset by least squares with an intercept. The mean x is 4 and mean y is 11. What does the line predict at x = 6?',
        'The fitted line goes through (4, 11).',
        ['The intercept is 11 − 2 × 4 = 3.', 'At six the prediction is 2 × 6 + 3 = 15.'],
        15,
      ],
      [
        'Inspect a zero denominator',
        'All three input values are two, with outputs 3, 4 and 8. Can a least-squares fit determine a unique slope and intercept?',
        'Find the only input at which the data constrain the line.',
        [
          'The prediction at x = 2 should equal the mean of the outputs, which is five. The centred input vector is zero.',
          'Every line with 2m + b = 5 makes the same predictions. The slope and intercept cannot be determined separately.',
        ],
      ],
    ],
    connection: [
      'dot-product',
      'The condition that residuals are perpendicular to the input directions is a dot-product statement. It is the same condition used to find the closest point on a line.',
    ],
  },
  validation: {
    goal: 'Design a data split that matches the prediction task, compute held-out error and identify information leaking from future or test records.',
    recall: [
      'A model predicts 5 and 2 for observations 6 and 4. What are the two squared errors?',
      'The residuals are one and two. Their squares are one and four, giving a mean squared error of 2.5.',
    ],
    concept: [
      'Match the split to the future use',
      'Training data determine fitted parameters such as the slope of a line. Validation data help choose features, settings and model complexity. The test set estimates performance after those choices are made. Repeatedly choosing models by their test results turns the test set into another validation set.',
      'For a forecast, ensure that all information used at prediction time was available then. Split by time and fit scaling or imputation on the training portion. When the task concerns unseen machines or people, keep all records from a given subject in one partition. This prevents nearly identical examples from crossing the split.',
    ],
    comparison: {
      caption: 'A forecasting experiment with twelve months of readings',
      columns: ['Months', 'Role', 'Allowed use'],
      rows: [
        ['1–8', 'Training', 'Fit parameters and scaling'],
        ['9–10', 'Validation', 'Choose a model'],
        ['11–12', 'Test', 'Evaluate the chosen model'],
      ],
      observation:
        'The test months lie after the training and selection months. This imitates the direction of the intended forecast.',
    },
    example: {
      title: 'Choose a forecast and evaluate it once',
      problem:
        'Two models are trained on past data. On validation targets 5, 8 and 9, A predicts 4, 7 and 9, while B predicts 5, 6 and 11. Choose by mean squared error. On the final targets 10 and 13, the chosen model predicts 9 and 15. Report its test error.',
      steps: [
        [
          'Evaluate A',
          'The three residuals are one, one and zero. Average the squared residuals.',
          tex`\mathrm{MSE}_A=(1+1+0)/3=2/3`,
        ],
        [
          'Compare B',
          'Its residuals are zero, two and −2. The validation score is larger, so choose A.',
          tex`\mathrm{MSE}_B=(0+4+4)/3=8/3`,
        ],
        [
          'Evaluate the chosen model',
          'The test errors are one and −2. Report the mean squared error on the two unseen targets.',
          tex`\mathrm{MSE}_{\mathrm{test}}=(1+4)/2=2.5`,
        ],
      ],
      check:
        'The test error exceeds the validation error. With only two test observations the estimate is sensitive to a single miss. Report the sample size with the result.',
    },
    exercises: [
      [
        'Evaluate held-out errors',
        'Test targets are 3, 7 and 11. Predictions are 2, 9 and 13. Compute the mean squared error.',
        'Square each residual before averaging.',
        ['The residuals are 1, −2 and −2. Their squares are 1, 4 and 4.', 'Their average is 9/3 = 3.'],
        3,
      ],
      [
        'Split by subject',
        'A study has 50 subjects and six records per subject. A grouped test set contains 20% of the subjects. How many records are in that set?',
        'Find the subject count before multiplying by six.',
        [
          'Twenty percent of 50 is ten. Keep all six records from each selected subject together.',
          'The test set contains 60 records. The other 40 subjects supply the remaining 240 records.',
        ],
        60,
      ],
      [
        'Find leakage',
        'A forecast uses the average reading over an entire year to scale each month, including months reserved for testing. Explain the problem and repair the procedure.',
        'Consider what is known at the start of the forecast period.',
        [
          'The scaling mean includes future measurements. It carries information from the test period into the training inputs.',
          'Compute the mean from training months alone. Apply that fixed transformation to validation and test months, using the same process at prediction time.',
        ],
      ],
    ],
    connection: [
      'regularisation',
      'Regularisation changes the fitted coefficients. Compare penalty strengths on validation data before using an untouched test set to assess the selected model.',
    ],
  },
  classification: {
    goal: 'Build a confusion table, compute precision and recall, and choose a threshold using explicit costs for false positives and missed positives.',
    recall: [
      'A system raises eight alerts. Six are correct. What fraction of its alerts are correct?',
      'Six of eight alerts are correct, so the fraction is 6/8 = 3/4. This is precision because the denominator is the number of alerts.',
    ],
    concept: [
      'Start with the question the metric answers',
      'A true positive is a correctly flagged positive case. A false positive is a flag on a negative case. A false negative is a missed positive case. Precision divides true positives by all flagged cases. Recall divides the same numerator by all actual positives.',
      'A threshold turns scores into decisions. Lowering it includes more cases and can recover missed positives. It can also admit extra false alarms. Compare candidate thresholds using a validation set. If each type of mistake has a known cost, multiply the counts by those costs and add them.',
    ],
    comparison: {
      caption: 'Three thresholds on the same 20 positive and 80 negative cases',
      columns: ['Threshold', 'True and false positives', 'Precision and recall'],
      rows: [
        ['0.8', '10 true, 2 false', '10/12 and 10/20'],
        ['0.5', '16 true, 8 false', '16/24 and 16/20'],
        ['0.2', '19 true, 21 false', '19/40 and 19/20'],
      ],
      observation:
        'Lowering the threshold recovers more of the twenty positives in this dataset. Precision falls here because the extra alerts include many false positives.',
    },
    example: {
      title: 'Choose a threshold for an inspection queue',
      problem:
        'A validation set has 50 actual faults. A strict filter catches 40 faults and flags 5 good parts. A relaxed filter catches 47 faults and flags 20 good parts. Each missed fault costs four units and each false alert costs one. Compare the filters.',
      steps: [
        [
          'Find the missed faults',
          'The strict filter misses ten faults and the relaxed one misses three. Their recall values are 0.8 and 0.94.',
          tex`50-40=10,\quad 50-47=3`,
        ],
        [
          'Compare precision',
          'The strict filter makes 45 alerts and the relaxed one makes 67. Their fractions of correct alerts are about 0.889 and 0.701.',
          tex`P_{\mathrm{strict}}=\tfrac{40}{45},\quad P_{\mathrm{relaxed}}=\tfrac{47}{67}`,
        ],
        [
          'Apply the cost model',
          'The strict filter costs 45 units. The relaxed one costs 32. Choose the relaxed filter under the given costs.',
          tex`4(10)+5=45,\quad 4(3)+20=32`,
        ],
      ],
      check:
        'Relaxing catches seven extra faults and generates fifteen additional false alerts. The avoided missed-fault cost is 28, leaving a net saving of thirteen units.',
    },
    exercises: [
      [
        'Find recall',
        'A model correctly flags 18 cases, misses six positives and produces four false positives. What is its recall?',
        'Use the number of actual positives as the denominator.',
        [
          'The actual positives are 18 detected cases plus six missed cases, giving 24.',
          'Recall is 18/24 = 0.75. The four false positives matter when calculating precision.',
        ],
        0.75,
      ],
      [
        'Compute the cost',
        'A filter misses five faults and produces twelve false alerts. A missed fault costs seven units and a false alert costs two. Find the total error cost.',
        'Multiply each count by its own cost.',
        [
          'Misses contribute 5 × 7 = 35 units and false alerts contribute 12 × 2 = 24.',
          'The total is 59 units.',
        ],
        59,
      ],
      [
        'Inspect a perfect-looking score',
        'A model flags no cases on a dataset with ten actual positives. How should you report precision and recall?',
        'Look at the two denominators separately.',
        [
          'There are zero true positives and ten false negatives. Recall is zero divided by ten, which is zero.',
          'There are no predicted positives, so precision has denominator zero and is undefined. Report the counts along with the metrics.',
        ],
      ],
    ],
    connection: [
      'bayes',
      'Precision asks how likely the true condition is given an alert. Bayes’ rule explains how that probability can change when the underlying frequency of the condition changes.',
    ],
  },
  pca: {
    goal: 'Find the leading direction of a centred cloud, calculate its share of variance and reconstruct a point from its projection.',
    recall: [
      'Which of the vectors (1, 1) and (1/√2, 1/√2) has unit length?',
      'The first has squared length two. Each squared component of the second is 1/2, so its squared length is one. Both point in the same direction.',
    ],
    concept: [
      'Find an axis through the centre of the data',
      'Principal component analysis begins by subtracting the mean of each feature. With centred observations, a unit vector u defines a projected coordinate for each point through the dot product with u. The variance of those coordinates is uᵀΣu, where Σ is the covariance matrix.',
      'The first principal direction maximises that variance among unit vectors. It is an eigenvector for the largest eigenvalue. For a two-dimensional cloud the sum of both eigenvalues is the total variance. Keeping one component retains the fraction given by its eigenvalue divided by this sum.',
    ],
    comparison: {
      caption: 'Covariance with rows (4, 0) and (0, 1)',
      columns: ['Unit direction', 'Projected variance', 'Share of total'],
      rows: [
        ['(1, 0)', '4', '80%'],
        ['(0, 1)', '1', '20%'],
        ['(1, 1)/√2', '2.5', '50%'],
      ],
      observation:
        'The horizontal direction captures four of the five variance units. Using a diagonal direction gives equal weight to the high- and low-variance coordinates.',
    },
    example: {
      title: 'Compress a point onto a diagonal',
      problem:
        'A centred cloud has covariance matrix with rows (5, 4) and (4, 5). Find its leading unit direction and explained fraction. Reconstruct the centred point (4, 2) from that component alone.',
      steps: [
        [
          'Test the diagonal directions',
          'The matrix sends (1, 1) to (9, 9) and (1, −1) to (1, −1). The leading eigenvalue is nine, so normalise the first direction.',
          tex`u=\tfrac1{\sqrt2}(1,1)`,
        ],
        [
          'Calculate the retained variance',
          'The two eigenvalues sum to ten. The first component explains nine tenths of the total.',
          tex`\frac{9}{9+1}=0.9`,
        ],
        [
          'Project and reconstruct',
          'The score is the dot product of the point with u. Multiply the score by u to recover a point in the original coordinate system.',
          tex`s=\tfrac6{\sqrt2},\quad su=(3,3)`,
        ],
      ],
      check:
        'The residual (1, −1) is perpendicular to the retained direction. For uncentred data, add the original mean back after reconstruction. Reversing the sign of u changes the score’s sign but leaves the projection fixed.',
    },
    exercises: [
      [
        'Find the retained share',
        'A covariance matrix has eigenvalues eight and two. What fraction of its variance is retained by the leading component?',
        'Divide the larger eigenvalue by their sum.',
        ['Total variance is 8 + 2 = 10.', 'The leading component retains 8/10 = 0.8, or 80%.'],
        0.8,
      ],
      [
        'Project a point',
        'The first component of centred two-dimensional data is horizontal. For the point (−3, 4), what is the squared reconstruction error after retaining only that component?',
        'A horizontal projection sets the vertical coordinate to zero.',
        [
          'The reconstructed point is (−3, 0). The residual is (0, 4).',
          'Its squared length is 0² + 4² = 16.',
        ],
        16,
      ],
      [
        'Check uniqueness',
        'A centred cloud has covariance matrix with rows (2, 0) and (0, 2). Does it have a unique leading direction?',
        'Apply the matrix to an arbitrary unit vector.',
        [
          'The matrix doubles every vector. Every unit vector is an eigenvector with eigenvalue two.',
          'All directions retain half of the total variance. The data give no preferred leading direction.',
        ],
      ],
    ],
    connection: [
      'eigenvectors',
      'A symmetric covariance matrix has an orthonormal basis of eigenvectors. If an eigenvalue repeats, several choices of axes can work. Each eigenvalue gives the variance along its unit direction.',
    ],
  },
} satisfies ChapterText
