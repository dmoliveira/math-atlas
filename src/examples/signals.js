export default function sampleWave(frequency, rate) {
  const nyquist = rate / 2
  // Find the distance to the nearest multiple of the sample rate.
  const multiple = Math.round(frequency / rate)
  const apparent = Math.abs(frequency - multiple * rate)
  return { nyquist, apparent }
}
