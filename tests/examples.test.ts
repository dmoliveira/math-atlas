import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { Script } from 'node:vm'
import { chapters } from '../src/content/catalog.ts'
import { comparisons } from '../src/content/comparisons.ts'
import { films } from '../src/content/films.ts'
import { experiments } from '../src/labs/index.ts'
import { initial } from '../src/labs/plot.tsx'
import { snippet, type Example } from '../src/lib/snippet.ts'

// Compare independent computations with the values actually printed below each figure.
// The figures round to a display precision. The downloadable program retains precision.
function compare(id: string, values: number[], result: ReturnType<Example>) {
  const readings = experiments[id].draw(values).readings.map(([, v]) => String(v))
  const near = (i: number, key: string, decimals = 3) => {
    const diff = Math.abs(parseFloat(readings[i]) - Number(result[key]))
    assert.ok(diff <= 0.501 * 10 ** -decimals, id + ' ' + key + ' ' + readings[i] + ' vs ' + result[key])
  }
  switch (id) {
    case 'numbers':
      assert.equal(readings[1], result.shaded + '/' + result.piecesPerWhole)
      return near(2, 'value', 4)
    case 'algebra':
      if (result.points)
        return assert.equal(readings[2], result.points === 'None' ? 'Parallel' : 'Same line')
      return assert.equal(
        readings[2],
        '(' + [result.x, result.y].map((v) => Number(Number(v).toFixed(3))).join(', ') + ')',
      )
    case 'geometry':
      near(1, 'x')
      near(2, 'y')
      return result.tangent === 'Undefined'
        ? assert.equal(readings[3], result.tangent)
        : near(3, 'tangent')
    case 'functions':
      return near(2, 'atShift')
    case 'derivatives':
      near(2, 'tangent')
      return result.secant === 'Undefined' ? assert.equal(readings[1], result.secant) : near(1, 'secant')
    case 'integrals':
      near(0, 'estimate', 5)
      near(1, 'exact', 5)
      return near(2, 'error', 5)
    case 'linear':
      near(0, 'determinant', 4)
      near(1, 'area', 4)
      return assert.equal(readings[2], result.orientation)
    case 'probability':
      near(0, 'chance', 5)
      near(1, 'mean')
      return near(2, 'variance')
    case 'logic':
      return assert.equal(readings[1].startsWith('True'), result.output)
    case 'graphs':
      assert.equal(readings[0].replaceAll(' → ', ''), result.path)
      return near(1, 'cost')
    case 'algorithms':
      near(0, 'quadratic')
      return near(1, 'logLinear', 1)
    case 'numerical':
      near(1, 'x', 6)
      return near(2, 'residual', 6)
    case 'data':
      near(0, 'sumOfSquares')
      return near(1, 'meanSquare')
    case 'complex':
      near(0, 'radius')
      near(1, 'degrees')
      near(2, 'real')
      return near(3, 'imaginary')
    case 'fields':
      near(0, 'height')
      return near(2, 'steepestRate')
    case 'dynamics':
      return near(1, 'displacement', 4)
    case 'signals':
      near(1, 'nyquist')
      return near(2, 'apparent')
    case 'control':
      near(0, 'equilibrium')
      near(2, 'factor')
      return assert.ok(
        Math.abs(
          Number(result.afterFive) - Number(result.equilibrium) * (1 - Number(result.factor) ** 5),
        ) < 1e-10,
      )
    case 'optimization':
      return near(1, 'loss', 5)
    case 'stochastic':
      near(0, 'stateA', 4)
      near(1, 'stateB', 4)
      return result.stationaryA === 'Any mixture'
        ? assert.equal(readings[2], result.stationaryA)
        : near(2, 'stationaryA', 4)
    default:
      assert.fail('Add a comparison for ' + id)
  }
}

for (const { id } of chapters) {
  test('standalone JavaScript and live readouts agree · ' + id, async () => {
    const file = new URL('../src/examples/' + id + '.js', import.meta.url)
    const raw = await readFile(file, 'utf8')
    const model: Example = (await import(file.href)).default
    const exp = experiments[id]
    const base = initial(exp)
    const [, a, b] = comparisons[id]
    assert.equal(a[1].length, model.length)
    assert.equal(b[1].length, model.length)
    assert.equal(a[1].filter((v, i) => v !== b[1][i]).length, 1)
    const edges = exp.knobs.flatMap(([, lo, hi, , , options], i) =>
      (options ? options.map((_, j) => j) : [lo, hi]).map((v) => base.with(i, v)),
    )
    const cases = [
      base,
      ...edges,
      ...films[id].map(([, v]) => v),
      ...[a, b].map(([, args]) => [...args, ...base.slice(args.length)]),
      exp.knobs.map((k) => k[1]),
      exp.knobs.map((k) => k[2]),
    ]
    for (const values of cases) {
      const { source, inputs, parameters } = snippet(raw, values)
      assert.equal(parameters.length, model.length)
      for (const [i, value] of inputs.entries()) {
        const [, lo, hi, step] = exp.knobs[i]
        assert.ok(value >= lo && value <= hi)
        assert.ok(Math.abs((value - lo) / step - Math.round((value - lo) / step)) < 1e-7)
      }
      const result = model(...inputs)
      assert.ok(Object.values(result).every((n) => typeof n !== 'number' || Number.isFinite(n)))
      compare(id, values, result)
      // Only the repository's own example files run here, never user input.
      const printed: unknown[] = []
      new Script(source).runInNewContext({ console: { log: (o: unknown) => printed.push(o) } })
      assert.equal(JSON.stringify(printed), JSON.stringify([result]))
    }
  })
}
