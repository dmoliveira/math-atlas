export default {
  vectors: {
    'A vector with negative entries':
      'Try (−3, 4). Squaring the entries gives a positive length, so you can divide each entry by it.',
    'Any vector longer than one':
      'Divide (6, 8) by its length, 10. The operation shrinks a long vector. Which length would make division impossible?',
  },
  'dot-product': {
    'Equal lengths':
      'Compare (1, 0) with (−4, 0). Their dot product is negative although the lengths differ. Look at their directions.',
    'An acute angle':
      'An acute angle has positive cosine. Since both lengths are positive, which angle range gives the required sign?',
  },
  'matrix-products': {
    'A acts on x':
      'Insert parentheses around Bx. Matrix multiplication is associative, so A receives the result of that inner calculation.',
    'The two maps must commute':
      'A rotation and a stretch along one axis can give different results in reverse order. Read from the vector outwards.',
  },
  determinants: {
    '1': 'The identity matrix has this determinant and preserves the whole plane. A collapse must flatten a square to zero area.',
    '−1': 'A negative sign reverses orientation. Its absolute value here is one, so a unit square still has area one.',
  },
  elimination: {
    'One free variable':
      'A row such as 0 = 0 can be redundant. Here the two sides disagree even if you vary every unknown freely.',
    'Unique solution':
      'Substitute any proposed solution. The row still demands that zero equal seven, regardless of which numbers you chose.',
  },
  eigenvectors: {
    'It is never mapped to zero':
      'Multiplying a matrix by the zero vector gives zero in every row. Compare that result with any scalar times zero.',
    'It has length one':
      'Its squared entries sum to zero. Try the equation Av = λv using v = 0 and two different values of λ.',
  },
}
