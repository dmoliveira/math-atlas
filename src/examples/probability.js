export default function binomial(trials, p, count) {
  // Count the ways to place the successes among the trials.
  let ways = 1
  for (let i = 1; i <= count; i++) {
    ways = (ways * (trials - i + 1)) / i
  }
  const mean = trials * p
  const variance = mean * (1 - p)
  if (count > trials) return { chance: 0, mean, variance }
  const chance = ways * p ** count * (1 - p) ** (trials - count)
  return { chance, mean, variance }
}
