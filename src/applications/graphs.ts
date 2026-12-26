import { task, type ChapterTasks } from './task.ts'

export default {
  counting: task(
    'Assemble a delivery plan',
    'A dispatcher chooses one of three couriers, one of four departure slots and one of two allowed routes. Every combination is available. How many distinct plans are possible?',
    'plans',
    24,
    'For a fixed courier, count the slot and route pairs. Repeat that count for each courier.',
    'Each courier has 4 × 2 = 8 slot and route pairs. With three separate couriers, there are 3 × 8 = 24 plans. Each plan selects one item from every category.',
  ),
  combinations: task(
    'Choose two stops',
    'A courier must visit exactly two of six distinct depots. The dispatcher records the pair without a visiting order. How many possible pairs are there?',
    'pairs',
    15,
    'Count ordered choices first. How many orders correspond to the same pair?',
    'There are 6 × 5 = 30 ordered selections. Each unordered pair appears twice. Dividing by 2 gives 15 pairs.',
  ),
  degree: task(
    'Count roads from a log',
    'A simple undirected delivery network has five depots with degrees 4, 3, 3, 2 and 2. How many roads does it have?',
    'roads',
    7,
    'Every road contributes to the degree at each of its two endpoints.',
    'The degree sum is 4 + 3 + 3 + 2 + 2 = 14. Each road contributed twice, so there are 14/2 = 7 roads.',
  ),
  trees: task(
    'Repair a disconnected map',
    'Nine depots are joined by five undirected roads with no cycles. A new road may join any two separate components. What is the minimum number of roads to add to connect the network?',
    'roads',
    3,
    'Start with nine isolated depots. Each existing forest edge reduced the number of components by one.',
    'There are 9 − 5 = 4 components. A road can merge at most two components, reducing the count by one. Three suitable new roads leave a connected tree with eight edges.',
  ),
  'breadth-first': task(
    'Find the earliest delivery round',
    'A network has undirected roads AB, AC, BD, CE, DF and EF. A message begins at A and crosses one road per round. In which round can it first reach F?',
    'rounds',
    3,
    'List the new vertices in each breadth-first layer. Start with A at distance zero.',
    'Layer one contains B and C. Layer two contains D and E. Both can send to F in round three, and F has no neighbour in an earlier layer.',
  ),
  'shortest-paths': task(
    'Minimise route cost',
    'Undirected roads have costs AB = 2, AC = 5, BC = 1, BD = 6, CD = 2 and AD = 9. What is the minimum cost from A to D?',
    'cost units',
    5,
    'Compare direct travel with reaching C through B. Relax the outgoing edges of the cheapest known depot.',
    'From A the cheapest new depot is B at 2. It improves C to 3 and D to 8. From C, reaching D costs 3 + 2 = 5. The route A–B–C–D wins.',
  ),
} satisfies ChapterTasks
