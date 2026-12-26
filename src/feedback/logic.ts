export default {
  booleans: {
    'Both true':
      'Inclusive OR accepts both inputs at once. Imagine a door that opens when either of two buttons is pressed.',
    'Exactly one false':
      'With exactly one false input the other is true. Is that single true signal enough to open an OR gate?',
  },
  implications: {
    'Every even integer is divisible by 4':
      'Test 6 against this proposed converse. It is even, yet division by four leaves a remainder. Reverse the implication and negate both statements.',
    'All integers are even':
      'The premise only talks about multiples of four. Try an odd number such as 5 and ask whether it even meets the premise.',
  },
  sets: {
    'A ∩ B':
      'An intersection keeps the elements that belong to both sets. The question asks you to cross those shared elements out of A.',
    'B ∖ A':
      'Set subtraction depends on order. Start with A = {1, 2} and B = {2, 3}. Which set must you start from to leave just 1?',
  },
  'direct-proof': {
    '1': 'A prime needs exactly two positive divisors. Count the positive divisors of 1 before using it as a counterexample.',
    '9': 'Nine is odd and has a factor of three. A counterexample must satisfy the prime condition while failing the odd condition.',
  },
  induction: {
    'A list of all integers':
      'An infinite list cannot be checked entry by entry. Picture a row of dominoes arranged so each falling tile would knock down the next. What starts the motion?',
    'The converse implication':
      'Knowing how to step backwards still leaves you without a fact known to hold. Try applying both directions to a claim that is false at every index.',
  },
  invariants: {
    'The sum always grows':
      'A counter can grow forever. What bounded quantity measures the work still to be processed, even when the array includes negative numbers?',
    'The array is sorted':
      'Sorted values do not force a loop index to advance. Compare the index with the length of the array after each pass.',
  },
}
