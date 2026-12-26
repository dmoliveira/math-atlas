export default {
  'sample-spaces': {
    'The events must be independent':
      'Take two identical events of probability one half. They are dependent, yet the union rule still has to work. Count each contribution.',
    'It removes all shared outcomes':
      'A shared outcome belongs in the union. Start with its two appearances in the separate counts and subtract just one.',
  },
  conditional: {
    'They cannot overlap':
      'If the events cannot overlap, learning that B happened rules out A. For an event A of positive probability that is new information.',
    'Their probabilities must match':
      'Two events can both have probability one half and be identical. Learning that one happened would then settle the other completely.',
  },
  bayes: {
    'Only false alarms':
      'A true detection can also produce the observation. Sketch a branch for each possible cause and gather every route to the observed result.',
    'Only the prior':
      'The prior comes before seeing the evidence. For each cause, multiply its prior by its chance of producing the observation.',
  },
  expectation: {
    'It rises by 7':
      'The mean moves up by seven too. Subtract the new mean from a shifted score and see what happens to the gap.',
    'It rises by 49':
      'The square applies to a deviation from the mean. Add seven to both the observation and its mean before taking that deviation.',
  },
  binomial: {
    'A fixed number of trials':
      'A fixed trial count is part of the usual model. Look for a setup where one outcome changes the probability of the next one.',
    'Identical independent flips':
      'These flips already have a common probability and independent outcomes. Ask which experiment changes its contents after each draw.',
  },
  sampling: {
    'Yes, by averaging':
      'Suppose every reading is exactly two units too high. Add ten such readings and divide by ten. How much of that extra two survives?',
    'Only for odd sample sizes':
      'Try averaging three identical readings, each one unit high. Repeat with four. Does the parity affect that shared error?',
  },
}
