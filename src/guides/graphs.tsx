import {
  type ChapterGuides,
  quantity,
  type Point,
  guide,
  frame,
  teal,
  blue,
  orange,
  ink,
  ivory,
  axis,
  mist,
  peach,
  lilac,
  jade,
  box,
  ball,
  line,
  text,
  times,
  range,
  tau,
} from './paper.tsx'
function node(x: number, y: number, name: string, color = teal) {
  return (
    <>
      {ball(x, y, 19, color, ivory, 2)}
      {text(x, y + 1, name, ivory, 17)}
    </>
  )
}
const tree: Point[] = [
  [63, 120],
  [190, 56],
  [190, 184],
  [319, 35],
  [319, 102],
  [319, 184],
  [456, 120],
]
const edges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [4, 6],
]
const names = 'ABCDEFG'
function network(n: number, search = false) {
  const coords = search ? [...edges, [5, 6]] : edges
  const levels = [0, 1, 1, 2, 2, 2, 3]
  return (
    <>
      {times(coords.length, (i) => {
        const [a, b] = coords[i],
          on = search ? levels[b] <= n : i < n - 1
        return line(...tree[a], ...tree[b], on ? teal : '#becac2', on ? 4 : 2, !on)
      })}
      {times(7, (i) =>
        node(
          ...tree[i],
          names[i],
          search
            ? levels[i] === n
              ? orange
              : levels[i] < n
                ? teal
                : axis
            : i === n - 1
              ? orange
              : i < n
                ? teal
                : axis,
        ),
      )}
    </>
  )
}
export default {
  counting: guide(
    'Build every two-part code',
    ['Choices for first symbol', 1, 6, 1, 3],
    (n) =>
      frame(
        <>
          {times(n, (i) =>
            times(4, (j) => (
              <>
                {box(
                  260 - 37 * n + i * 74,
                  18 + j * 53,
                  66,
                  44,
                  [mist, '#ffdfc8', '#e2e6ff', '#e2efdb'][j],
                )}
                {text(293 - 37 * n + i * 74, 41 + j * 53, 'ABCDEF'[i] + (j + 1), ink, 21)}
              </>
            )),
          )}
        </>,
        n + ' × 4 = ' + n * 4 + ' codes',
        'Each column fixes one first symbol. Every first symbol can pair with the same four digits. A new column adds four possibilities.',
      ),
    'Draw one branch for each first choice. From the end of every branch draw one branch for each second choice. Every complete route through this tree specifies one outcome. A rectangular grid records the same information more compactly.',
    'If every first choice allows the same number of continuations, multiply those counts. When different first choices allow different counts, group the routes by the first choice and add the group sizes. The groups must be disjoint so that no route is counted twice.',
    'When choices are made without replacement, the available count often falls at each step. Three different prizes given to different students from a group of five have 5 × 4 × 3 assignments.',
    'How many three-digit even numbers have distinct digits? Include numbers ending in zero. Explain why excluding zero from the hundreds place affects the count differently depending on the last digit.',
    'Split the outcomes into those ending in zero and those ending in a nonzero even digit.',
    [
      'With zero last, the first digit has nine choices. The middle digit has eight remaining choices, giving 72 numbers.',
      'With a nonzero even digit last there are four final choices and eight legal first digits. The middle can use zero and has eight choices left. This gives 4 × 8 × 8 = 256.',
      'The two cases cannot overlap. Their total is 72 + 256 = 328.',
    ],
  ),
  combinations: guide(
    'Keep one copy of each pair',
    ['Number of items', 2, 8, 1, 5],
    (n) => {
      const w = 184 / n
      return frame(
        <>
          {times(n, (i) => (
            <>
              {text(49, 37 + (i + 0.5) * w, names.concat('H')[i], teal, 15)}
              {text(67 + (i + 0.5) * w, 22, names.concat('H')[i], teal, 15)}
              {times(n, (j) =>
                box(67 + j * w, 37 + i * w, w - 2, w - 2, j === i ? '#dfe5de' : j > i ? jade : lilac, 3),
              )}
            </>
          ))}
          {text(293, 69, 'One order', teal, 19, 'start')}
          {text(293, 112, 'Reverse order', blue, 19, 'start')}
          {text(293, 155, 'Same item', ink, 19, 'start')}
        </>,
        n + ' choose 2 = ' + (n * (n - 1)) / 2,
        'The grey diagonal repeats one item. The green and purple halves contain the same pairs in opposite orders. Keep one triangle.',
      )
    },
    'Selecting two people for a team differs from naming a captain and a deputy. For two roles there are n choices followed by n − 1. For a team, reversing the selection gives the same result. Each team appears twice in the ordered count.',
    'For a group of k, first multiply the descending counts for k labelled positions. Any selected group can fill those positions in k! ways. Dividing by that many orders gives the binomial coefficient. Choosing the people left out gives the same count as choosing those included.',
    'Decide whether repetition is allowed before using the formula. Choosing two distinct books from a shelf differs from choosing two scoops when both may be the same flavour.',
    'A team of three is chosen from five programmers and four designers. How many teams include at least one of each? Verify by counting the unwanted teams instead.',
    'Split valid teams by whether they contain one or two programmers. For the second method start with all teams of three.',
    [
      'One programmer and two designers give 5 × 6 = 30. Two programmers and one designer give 10 × 4 = 40.',
      'Together that is 70 teams. The total without restrictions is 9 choose 3 = 84.',
      'Remove 5 choose 3 = 10 all-programmer teams and 4 choose 3 = 4 all-designer teams. The result is again 70.',
    ],
  ),
  degree: guide(
    'Count edges by their ends',
    ['Number of vertices', 2, 9, 1, 5],
    (n) => {
      const pts: Point[] = range(n).map((i) => [
        177 + 92 * Math.sin((tau * i) / n),
        120 - 92 * Math.cos((tau * i) / n),
      ])
      return frame(
        <>
          {times(n, (i) =>
            times(i, (j) => line(...pts[i], ...pts[j], j === 0 ? orange : '#9ab4ab', j === 0 ? 3 : 1.5)),
          )}
          {times(n, (i) => ball(...pts[i], 11, i ? teal : orange, ivory))}
          {text(319, 66, 'Degree ' + (n - 1), teal, 21, 'start')}
          {text(319, 118, 'Ends ' + n * (n - 1), ink, 21, 'start')}
          {text(319, 170, 'Edges ' + (n * (n - 1)) / 2, blue, 21, 'start')}
        </>,
        'Sum of degrees = ' + n * (n - 1) + ' = 2 × ' + (n * (n - 1)) / 2,
        'Every pair of vertices is joined. Orange highlights the edges incident to one chosen vertex. Each edge contributes to two degrees.',
      )
    },
    'Represent people as vertices and two-way connections as edges. The degree of a vertex counts the edge ends attached to it. An isolated vertex has degree zero. Crossings in a drawing create no new vertices unless explicitly marked.',
    'Count all edge ends in two ways. Add the degrees across vertices or take two ends for every edge. Since these totals are equal, the degree sum must be even. Each odd degree flips the parity of the running sum, so the number of odd-degree vertices is even.',
    'An even total is necessary but can still describe an impossible simple graph. Four vertices with degrees 3, 3, 0, 0 would force an isolated vertex to be adjacent to one of the degree-three vertices.',
    'Can a simple graph on six vertices have degrees 4, 3, 3, 2, 2, 2? Construct one or prove it impossible. How many edges must it have?',
    'Name the vertices A through F in order. Connect A to the next four. Track the residual degrees.',
    [
      'The degree sum is 16, so any realisation has eight edges. Add AB, AC, AD and AE.',
      'The remaining degrees for B, C, D, E and F are 2, 2, 1, 1 and 2. Join B to C and F.',
      'Finish with CD and EF. The eight distinct edges realise exactly the requested degrees.',
    ],
  ),
  trees: guide(
    'Grow a tree one edge at a time',
    ['Vertices in the tree', 1, 7, 1, 5],
    (n) =>
      frame(
        network(n),
        quantity(n, 'vertex', 'vertices') +
          ' · ' +
          quantity(n - 1, 'edge') +
          ' · ' +
          quantity(8 - n, 'component') +
          ' overall',
        'Count the coloured vertices as the growing tree. Each grey vertex is still isolated. A new solid edge joins a new vertex without closing a loop.',
      ),
    'A tree is a connected graph with no cycles. Starting with a single vertex, add one new vertex and connect it to the existing graph by one edge. Connectivity is preserved and a new cycle is impossible because the new vertex has only one neighbour.',
    'Any finite tree with at least two vertices has a leaf. Take a longest simple path. An extra neighbour of an endpoint would either extend the path or create a cycle. Remove a leaf and its edge and repeat. This proves there is one fewer edge than vertices. A forest applies the rule once per component.',
    'Having n − 1 edges alone does not imply a tree. A triangle and an isolated vertex have four vertices and three edges, but one component contains a cycle.',
    'A tree has twelve vertices. Exactly three vertices have degree three, and all others have degree one or two. How many leaves are there? Generalise to any tree with only these three possible degrees.',
    'Write the degree sum and twice the edge count in terms of the number of leaves and branching vertices.',
    [
      'The tree has eleven edges, so the degree sum is 22. If L vertices are leaves, the remaining 9 − L have degree two.',
      'Then 9 + L + 2(9 − L) = 22 gives L = 5. Four vertices have degree two.',
      'For B degree-three vertices and D degree-two vertices, L + 2D + 3B = 2(L + D + B − 1). Cancelling yields L = B + 2.',
    ],
  ),
  'breadth-first': guide(
    'Visit one distance layer at a time',
    ['Hops from A', 0, 3, 1, 2],
    (n) =>
      frame(
        network(n, true),
        'Distance ' + n + ' · ' + ['A', 'B, C', 'D, E, F', 'G'][n],
        'Orange marks the current frontier. Green vertices were reached earlier. Each unweighted edge can advance at most one layer.',
      ),
    'Start at the source and put its neighbours in a queue. A queue serves the oldest waiting vertex first. When a vertex is removed, append each unseen neighbour and record the vertex that found it. Mark it immediately to keep it out of the queue a second time.',
    'All distance-one vertices are processed before any distance-two vertex. Repeating the argument layer by layer proves the first visit uses the fewest edges. Follow parent pointers backwards to recover a route. With adjacency lists, each vertex and each edge is examined only a bounded number of times.',
    'Fewest edges and smallest total weight can lead to different routes. Breadth-first search minimises hop count. If the edges carry unequal costs, the queue order alone gives no cheapest-cost guarantee.',
    'An undirected graph has edges AB, AC, BD, BE, CF, EG and FG. Count the shortest paths from A to G. How would you count shortest paths to every vertex in one breadth-first search without listing all routes?',
    'Assign a count of one to A. Each vertex receives contributions only from neighbours exactly one layer earlier.',
    [
      'The shortest routes are A–B–E–G and A–C–F–G, each using three edges. D is a dead end.',
      'When discovering a vertex, assign its distance and copy the count from its predecessor. For another predecessor one layer earlier, add its count.',
      'Breadth-first order completes all contributions before a vertex passes its count onwards. G receives one from E and one from F, giving two.',
    ],
  ),
  'shortest-paths': guide(
    'Trade a shortcut for a detour',
    ['Direct edge cost', 1, 12, 1, 8],
    (w) => {
      const direct = w <= 6
      return frame(
        <>
          {line(67, 181, 452, 181, direct ? teal : axis, direct ? 5 : 2, !direct)}
          {line(67, 181, 259, 48, direct ? axis : teal, direct ? 2 : 5, direct)}
          {line(259, 48, 452, 181, direct ? axis : teal, direct ? 2 : 5, direct)}
          {node(67, 181, 'A')}
          {node(259, 48, 'B', blue)}
          {node(452, 181, 'C', orange)}
          {text(143, 88, '2', ink, 21)}
          {text(378, 88, '4', ink, 21)}
          {box(235, 163, 50, 36, peach)}
          {text(260, 183, w, ink, 21)}
        </>,
        'Cost from A to C = ' + Math.min(w, 6),
        w === 6
          ? 'Both paths have cost six. The direct path uses fewer edges.'
          : direct
            ? 'The direct edge is cheaper than the two-edge route.'
            : 'Taking two edges through B costs six. A single edge can be more expensive.',
      )
    },
    'A path cost adds the weights along the route. Keep a best known distance to each vertex. When you reach a neighbour through a cheaper route, replace its distance and predecessor. This update is called relaxation.',
    'With nonnegative weights, the smallest tentative distance can be settled safely. Any competing route must first enter the unsettled region. Its cost at that crossing is at least the chosen distance, and further edges cannot reduce the total. This is the key argument behind Dijkstra’s algorithm.',
    'First discovery is provisional in a weighted graph. Settle the vertex with the lowest tentative cost. A negative edge can invalidate the reasoning even if there is no negative cycle.',
    'A directed graph has A→B of cost 5, A→C of cost 2, C→B of cost 1, B→D of cost 2 and C→D of cost 8. Trace the settled order from A and recover the cheapest path to D.',
    'After settling C, compare its route to B with the old distance to B.',
    [
      'Settle A at zero. Assign B = 5 and C = 2. The next settled vertex is C.',
      'Through C, improve B to 3 and assign D = 10. Settle B at 3 and improve D to 5.',
      'Settle D last. Its predecessors give D ← B ← C ← A. The path A→C→B→D costs 2 + 1 + 2 = 5.',
    ],
  ),
} satisfies ChapterGuides
