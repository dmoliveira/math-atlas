export default function twoStates(leave, enter, start, steps) {
  let p = start
  for (let i = 0; i < steps; i++) {
    const stays = p * (1 - leave)
    const arrives = (1 - p) * enter
    p = stays + arrives
  }
  const total = leave + enter
  const stationaryA = total === 0 ? 'Any mixture' : enter / total
  return { stateA: p, stateB: 1 - p, stationaryA }
}
