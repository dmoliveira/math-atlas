import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  counting: {
    goal: 'Count choices by multiplying along stages and adding across disjoint cases, even when the available choices vary.',
    recall: [
      'A menu lists two soups and three sandwiches. How many meals contain one soup and one sandwich?',
      'For each soup there are three possible sandwiches. Listing the choices gives two groups of three, or six meals.',
    ],
    concept: [
      'Draw a branching diagram',
      'Start with the first decision. Draw one branch for each option. From each branch draw the choices still available. One path from the start to a finished choice represents one outcome. If every first choice has four continuations, three first choices produce 3 × 4 finished outcomes.',
      'When branches have different numbers of continuations, count each branch separately. Add the finished counts only when each outcome occurs in exactly one branch. A condition such as “contains at least one red item” can overlap another condition, so classify by the first position of the red item instead.',
    ],
    comparison: {
      caption: 'Choose a starter and a compatible main dish',
      columns: ['Starter', 'Available mains', 'Meals from that starter'],
      rows: [
        ['Salad', 'Pasta, rice, beans', '3'],
        ['Soup', 'Rice, beans', '2'],
        ['Bread', 'Pasta', '1'],
      ],
      observation:
        'The starter identifies the branch, so adding 3 + 2 + 1 gives six meals. Multiplying three starters by three mains would include unavailable combinations.',
    },
    example: {
      title: 'Count three-symbol labels with a restriction',
      problem:
        'A label has two letters followed by a digit. The letters come from A, B and C, with no letter repeated. Digits are 0 through 4. If the first letter is A, only an even digit is allowed. How many labels are possible?',
      steps: [
        [
          'Count labels starting with A',
          'There are two choices for the second letter. The allowed digits are 0, 2 and 4, giving three continuations for each second letter.',
          tex`1\cdot2\cdot3=6`,
        ],
        [
          'Count the other starts',
          'The first letter is B or C. The second letter has two remaining choices and all five digits are available.',
          tex`2\cdot2\cdot5=20`,
        ],
        [
          'Add disjoint branches',
          'The first letter places every label in exactly one of the two cases.',
          tex`6+20=26`,
        ],
      ],
      check:
        'Ignoring the restriction would give 3 × 2 × 5 = 30 labels. The four forbidden labels start with A and end in 1 or 3. Removing them leaves 26.',
    },
    exercises: [
      [
        'Multiply choices',
        'A device has three sizes, two colours and four memory options. Every combination is available. How many configurations are possible?',
        'Count the choices at each stage.',
        [
          'Each size and colour pair gives four memory choices. There are 3 × 2 = 6 pairs.',
          'Multiplying by four gives 24 configurations.',
        ],
        24,
      ],
      [
        'Respect a restriction',
        'A two-letter code uses A, B, C and D. Repeated letters are allowed. A code starting with A must end with B or C. How many codes are possible?',
        'Separate the first letter A from the other three starts.',
        [
          'Starting with A gives two possibilities. Each of the other three starts allows four endings.',
          'The disjoint counts sum to 2 + 3 × 4 = 14.',
        ],
        14,
      ],
      [
        'Find the double count',
        'A student counts all three-letter strings over A and B containing at least one A by adding four strings for each possible position of A. Why is twelve too large?',
        'Check how many times AAA appears.',
        [
          'AAA appears in all three groups, and strings with two As appear in two groups. The position groups overlap.',
          'There are 2³ = 8 strings in total. Only BBB has no A. The desired count is seven.',
        ],
      ],
    ],
    connection: [
      'combinations',
      'A sequence of choices records their order. When only the final group matters, each group can appear on several branches and you need to count those repetitions.',
    ],
  },
  combinations: {
    goal: 'Decide when order matters, count selections without replacement and use complements to handle restrictions.',
    recall: [
      'How many different orders can you make from the three distinct letters A, B and C?',
      'Choose one of three first letters, then one of two remaining letters. The last is fixed. There are 3 × 2 × 1 = 6 orders.',
    ],
    concept: [
      'Count the same group in every possible order',
      'To choose a chair and a secretary from five people, pick the chair first and the secretary second. There are 5 × 4 = 20 outcomes. If the two people form an unlabelled pair, exchanging their positions gives the same pair. Each pair appears twice, giving ten pairs.',
      'For a group of k people, each selection occurs in k! orders, where the factorial multiplies the integers from one to k. First count the ordered choices and divide by k!. The number of ways to choose k objects from n equals the number of ways to leave out n − k objects.',
    ],
    comparison: {
      caption: 'Select from five distinct objects without replacement',
      columns: ['Number chosen', 'Ordered selections', 'Unordered groups'],
      rows: [
        ['1', '5', '5'],
        ['2', '5 × 4 = 20', '20/2 = 10'],
        ['3', '5 × 4 × 3 = 60', '60/6 = 10'],
      ],
      observation:
        'Choosing three objects is equivalent to specifying which two are left out. The two unordered counts agree even though the number of orders differs.',
    },
    example: {
      title: 'Choose a review group with a required skill',
      problem:
        'Six students are available, including two who know a particular programming language. Select a group of three with at least one of the two specialists. How many groups meet the requirement?',
      steps: [
        [
          'Count all groups',
          'There are six choices for the first member, five for the second and four for the third. Each group occurs in six orders.',
          tex`\binom63=\frac{6\cdot5\cdot4}{3\cdot2\cdot1}=20`,
        ],
        [
          'Count the excluded groups',
          'A group with no specialist consists entirely of the other four students. Choosing three of the four is equivalent to leaving one out.',
          tex`\binom43=4`,
        ],
        [
          'Subtract the excluded groups',
          'Everything left has one or two specialists. Each valid group appears once in the count.',
          tex`20-4=16`,
        ],
      ],
      check:
        'With one specialist, choose one of the two and a pair from the remaining four, giving 2 × 6 = 12. With both specialists, choose one other student in four ways. The sum is 16.',
    },
    exercises: [
      [
        'Assign distinct roles',
        'Seven people are available for a chair, a secretary and a treasurer. No person can hold two roles. How many assignments are possible?',
        'The roles distinguish different orders of the same three people.',
        [
          'There are seven options for chair, six remaining for secretary and five for treasurer.',
          'The product is 7 × 6 × 5 = 210.',
        ],
        210,
      ],
      [
        'Choose an unlabelled team',
        'How many teams of four can be formed from eight distinct students?',
        'Count ordered selections, then divide by 4!.',
        [
          'The four positions have 8, 7, 6 and 5 choices in order. Their product is 1,680.',
          'Each team gives 24 orders. The number of teams is 1,680/24 = 70.',
        ],
        70,
      ],
      [
        'Decide whether to divide',
        'A photographer chooses three of six people to stand in a row. A friend divides 6 × 5 × 4 by six. When would that division be appropriate?',
        'Compare a photograph with a list of names.',
        [
          'The arrangement matters for the photograph. A different order gives a different image, so there are 120 arrangements.',
          'For a list recording only who was selected, each group occurs in six orders. Dividing by six gives 20 groups.',
        ],
      ],
    ],
    connection: [
      'binomial',
      'For independent identical trials, the number of orders with exactly k successes equals the number of ways to choose their k positions. That count weights the probability of one order.',
    ],
  },
  degree: {
    goal: 'Use incident edge counts to recover the number of edges, test a degree sequence and construct a graph meeting given constraints.',
    recall: [
      'A road connects two different towns. How many town-road incidences does it create?',
      'It touches each of the two towns once. Counting roads at every town therefore counts this road twice.',
    ],
    concept: [
      'Count edge ends instead of edges',
      'The degree of a vertex is the number of edge ends attached to it. In a finite undirected graph every edge contributes two ends. Summing degrees and dividing by two counts the edges. If the graph is simple, a vertex among n vertices can have at most n − 1 neighbours.',
      'The degree sum has to be even. That means the number of odd-degree vertices is even too. These tests can rule out proposed graphs. Passing them leaves a construction problem. A high degree may force several edges and make it impossible for the remaining vertices to have their requested degrees.',
    ],
    comparison: {
      caption: 'Three requests for a simple graph on four vertices',
      columns: ['Degrees', 'Sum', 'Can it work?'],
      rows: [
        ['2, 2, 2, 2', '8', 'Yes, a four-cycle'],
        ['3, 2, 2, 2', '9', 'No, odd sum'],
        ['3, 3, 1, 1', '8', 'No, forced edges'],
      ],
      observation:
        'In the final row, each vertex of degree three must meet both vertices of degree one. That would already give each of those vertices two neighbours.',
    },
    example: {
      title: 'Build a network from a degree list',
      problem:
        'Five vertices A, B, C, D and E should have degrees 4, 3, 2, 2 and 1 respectively. Find a simple undirected graph with those degrees, or explain why none exists.',
      steps: [
        [
          'Check the total',
          'The sum is twelve, so a solution must have six edges. No degree exceeds four.',
          tex`|E|=(4+3+2+2+1)/2=6`,
        ],
        [
          'Place the forced edges',
          'A needs all four other vertices as neighbours. Add AB, AC, AD and AE. The remaining required degrees of B, C, D and E are 2, 1, 1 and 0.',
        ],
        [
          'Complete the list',
          'B still needs two neighbours. Connect it to C and D. These two edges meet the remaining needs without repeating a pair.',
          tex`\{AB,AC,AD,AE,BC,BD\}`,
        ],
      ],
      check:
        'The neighbours of B are A, C and D. C and D each meet A and B, and E meets A alone. The degree list and the six-edge count both agree.',
    },
    exercises: [
      [
        'Count the edges',
        'A simple undirected graph has degrees 3, 3, 2, 2, 2 and 2. How many edges does it have?',
        'Add the degrees and account for the two ends of each edge.',
        ['The sum is 3 + 3 + 2 + 2 + 2 + 2 = 14.', 'Each edge supplies two ends, giving seven edges.'],
        7,
      ],
      [
        'Find a missing degree',
        'A simple undirected graph on five vertices has six edges. Four of its degrees are 4, 3, 2 and 2. Find the remaining degree.',
        'The sum of all degrees must equal twice the edge count.',
        [
          'Six edges contribute twelve ends. The four given degrees total eleven.',
          'The remaining vertex has degree one. This is the network constructed in the worked example.',
        ],
        1,
      ],
      [
        'Prove impossibility',
        'Can a simple graph on five vertices have degrees 4, 4, 2, 2 and 0? Explain despite the even total.',
        'What neighbours must a vertex of degree four have?',
        [
          'Each vertex of degree four must meet all other vertices. In particular, it must meet the proposed isolated vertex.',
          'The vertex of degree zero would then have at least two neighbours. The requirements contradict each other.',
        ],
      ],
    ],
    connection: [
      'trees',
      'In a tree, the sum of degrees is twice the number of edges. Combining this with the tree edge count lets you determine how many leaves a network must have.',
    ],
  },
  trees: {
    goal: 'Use connectivity and the absence of cycles to count edges, identify bridges and determine what an added edge changes.',
    recall: [
      'A chain joins four vertices in order A, B, C, D. How many edges does the chain contain?',
      'The edges are AB, BC and CD. A chain of four vertices uses three edges, one for each gap between consecutive vertices.',
    ],
    concept: [
      'Every tree edge is essential',
      'A tree joins every pair of vertices by exactly one simple path. If an edge is removed, its endpoints can no longer reach each other. An alternative route would have formed a cycle with the removed edge. An edge whose removal increases the number of components is called a bridge.',
      'Starting with isolated vertices, add an edge only when its endpoints belong to different components. Each addition merges two components into one. After n − 1 additions there is a single connected component. This proves the edge count for a tree and gives n − c edges for a forest with c components.',
    ],
    comparison: {
      caption: 'Networks on five vertices',
      columns: ['Shape', 'Edges', 'Effect of deleting one edge'],
      rows: [
        ['Chain', '4', 'Disconnects the chain'],
        ['Star', '4', 'Isolates a leaf'],
        ['Cycle', '5', 'Leaves a connected chain'],
      ],
      observation:
        'A chain and a star are both trees. The cycle has a spare route around each edge, which is why it can remain connected after a deletion.',
    },
    example: {
      title: 'Repair a broken network',
      problem:
        'A tree on eight vertices has edges AB, AC, BD, BE, CF, FG and FH. The edge AC fails. Which vertices can still reach A? Can one new edge restore a tree without using AC?',
      steps: [
        [
          'Separate the components',
          'Removing AC breaks the unique path between A and C. The vertices reachable from A are A, B, D and E. The other component contains C, F, G and H.',
        ],
        [
          'Choose a replacement',
          'Add an edge between the components, such as EG. A path between E and G would have required AC, so adding EG cannot form a cycle.',
        ],
        [
          'Check the tree count',
          'There were seven edges originally. One deletion gives six edges and two components. The replacement gives a connected graph with seven edges.',
          tex`8-2=6,\quad8-1=7`,
        ],
      ],
      check:
        'The new path from A to C is A, B, E, G, F, C. It connects the two former components, and all their internal paths remain unique.',
    },
    exercises: [
      [
        'Count forest edges',
        'A forest has 18 vertices in four connected components. How many edges does it have?',
        'Sum the vertex count minus one for each component.',
        [
          'Each component is a tree, including any isolated vertex with zero edges.',
          'The total is the vertex count minus the component count, 18 − 4 = 14.',
        ],
        14,
      ],
      [
        'Count possible repairs',
        'A forest has two components with five and three vertices. How many distinct single edges could connect them without making a cycle?',
        'Choose one endpoint from each component.',
        [
          'Every vertex in the first component can be joined to any of the three in the second.',
          'There are 5 × 3 = 15 such pairs. Each edge connects separate components, so none closes a cycle.',
        ],
        15,
      ],
      [
        'Explain the extra edge',
        'A new edge joins two previously nonadjacent vertices in a tree. Why is there exactly one cycle afterwards?',
        'Find the old path between the endpoints.',
        [
          'The unique old path and the new edge form a cycle. Any new cycle must contain that edge because the tree had none.',
          'Removing the new edge from such a cycle would leave a path between the same endpoints. The tree has just one such path, so there is only one cycle.',
        ],
      ],
    ],
    connection: [
      'breadth-first',
      'When breadth-first search records the first edge used to reach each vertex, these edges form a tree rooted at the starting vertex. Its paths have the smallest hop counts.',
    ],
  },
  'breadth-first': {
    goal: 'Trace a first-in, first-out search queue, record distances and recover a shortest path by following predecessors.',
    recall: [
      'Three messages enter a first-in, first-out queue in order A, B, C. Remove the first and append D. What is the queue now?',
      'The oldest message A leaves first. B and C stay in order and D goes to the back. The queue is B, C, D.',
    ],
    concept: [
      'Explore one distance layer at a time',
      'Start with the source at distance zero. Every unseen neighbour reached from a vertex at distance d is assigned distance d + 1. Mark it as soon as it enters the queue. This prevents two vertices in the same layer from adding the same neighbour twice.',
      'The queue removes the oldest item first. Every distance-d vertex already waiting comes out before its newly discovered distance-(d + 1) neighbours. If a shorter route to a newly discovered vertex existed, its preceding vertex would have been processed earlier. Record the first predecessor to reconstruct a shortest route.',
    ],
    comparison: {
      caption: 'Search from A along AB, AC, BD, CE and DE',
      columns: ['Vertex removed', 'New discoveries', 'Queue afterwards'],
      rows: [
        ['A', 'B and C', 'B, C'],
        ['B', 'D', 'C, D'],
        ['C', 'E', 'D, E'],
        ['D', 'None', 'E'],
      ],
      observation:
        'D also touches E, but E is already marked. Each vertex is enqueued once. The final step removes E and empties the queue.',
    },
    example: {
      title: 'Find the first arrival time of a message',
      problem:
        'A message starts at S in an undirected network with edges SA, SB, AC, BC, BD, CT and DT. Every edge takes one round. Use alphabetical order for neighbours. When can T first receive the message, and by which path?',
      steps: [
        [
          'Build the first layer',
          'S goes into the queue at distance zero. Removing S discovers A and B in that order. Both are one hop away.',
          tex`L_1=\{A,B\}`,
        ],
        [
          'Process the next layer',
          'A discovers C. B sees the already marked C, then discovers D. The queue now holds C followed by D.',
          tex`L_2=\{C,D\}`,
        ],
        [
          'Recover the path',
          'C first discovers T at distance three. Following the recorded predecessors backwards gives T, C, A, S. Reverse this order to read the route.',
          tex`S\to A\to C\to T`,
        ],
      ],
      check:
        'T has only the neighbours C and D, neither adjacent to S. A two-hop route is therefore impossible. The three-hop route through B and D is equally short.',
    },
    exercises: [
      [
        'Count hops',
        'An undirected graph has edges AB, AC, BC, BD, DE and EF. How many hops are needed to reach F from A?',
        'Build layers starting with A, then B and C.',
        [
          'The layers after A are {B, C}, {D}, {E} and {F}.',
          'The first discovery of F occurs at distance four. A shortest route is A, B, D, E, F.',
        ],
        4,
      ],
      [
        'Count distinct discoveries',
        'In a graph with edges AB, AC, BD, CD and DE, start at A. How many vertices are enqueued in total, including A?',
        'Mark a vertex at discovery, before processing its neighbours.',
        [
          'Start with A. Its neighbours B and C enter once. The first of them to be processed adds D.',
          'The other sees D already marked. D adds E. The queue receives five distinct vertices in total.',
        ],
        5,
      ],
      [
        'Compare possible trees',
        'In the square AB, BC, CD, DA, search from A. Can the predecessor of C change with the order of neighbours? What stays fixed?',
        'Try processing B first, then try D first.',
        [
          'If B is processed first it discovers C through BC. If D is processed first it discovers C through DC.',
          'Both routes have two edges. The predecessor can change while the shortest distance remains two.',
        ],
      ],
    ],
    connection: [
      'shortest-paths',
      'Breadth-first search counts edges. With different costs per edge, choosing the next vertex by its cheapest known distance leads to Dijkstra’s algorithm.',
    ],
  },
  'shortest-paths': {
    goal: 'Trace tentative distances, replace a more expensive route and reconstruct the cheapest path in a graph with nonnegative costs.',
    recall: [
      'A direct trip costs nine tokens. Two successive legs cost three and four. Which route is cheaper?',
      'The two legs cost 3 + 4 = 7 tokens. Their total is two tokens below the direct fare, even though they use more edges.',
    ],
    concept: [
      'Distinguish a known route from a settled distance',
      'Keep the cheapest cost found so far for each vertex. At the start the source has cost zero and the others have no known route. Select the smallest unsettled cost. For each outgoing edge, add its weight to the selected cost. Replace a neighbour’s current estimate only when the new route is cheaper.',
      'A settled vertex has its final shortest distance. To see why, imagine a cheaper route that passes through an unsettled vertex. At the first unsettled vertex on that route, the preceding settled vertex would already have supplied a tentative cost no larger than the cost of that prefix. With nonnegative weights the prefix cannot cost more than the whole route.',
    ],
    comparison: {
      caption: 'Compare routes from A to D',
      columns: ['Path', 'Number of edges', 'Total cost'],
      rows: [
        ['A → D', '1', '12'],
        ['A → B → D', '2', '3 + 7 = 10'],
        ['A → B → C → D', '3', '3 + 2 + 1 = 6'],
      ],
      observation:
        'The path with the fewest edges costs the most here. The cheapest path uses all three of the smaller weights.',
    },
    example: {
      title: 'Update an expensive first discovery',
      problem:
        'A directed network has edges S→P of cost 6, S→Q of cost 2, Q→P of cost 1, P→T of cost 4, Q→T of cost 8 and S→T of cost 12. Find the cheapest route from S to T.',
      steps: [
        [
          'Settle the source',
          'After processing S, the known routes to P, Q and T cost 6, 2 and 12. The smallest is Q.',
          tex`d(P)=6,\quad d(Q)=2,\quad d(T)=12`,
        ],
        [
          'Extend the path through Q',
          'Going from Q to P costs only one more. Going directly from Q to T yields a cost of ten. Both improve the previous estimates.',
          tex`d(P)=2+1=3,\quad d(T)=2+8=10`,
        ],
        [
          'Settle P and then T',
          'The edge P→T improves the cost again. T now has the smallest remaining estimate. Its predecessor is P, whose predecessor is Q.',
          tex`d(T)=3+4=7`,
        ],
      ],
      check:
        'The route S→Q→P→T costs 2 + 1 + 4 = 7. The other complete paths cost 12, 10 and 10. Stopping when T was first discovered would have selected the costly direct edge.',
    },
    exercises: [
      [
        'Compare two costs',
        'The directed edges are A→B of cost 8, A→C of cost 3 and C→B of cost 2. Find the cheapest cost from A to B.',
        'Compare the direct route to the one through C.',
        ['The route via C costs 3 + 2 = 5.', 'The direct edge costs eight. The minimum is five.'],
        5,
      ],
      [
        'Update a tentative distance',
        'Edges are S→A of cost 4, S→B of cost 1, B→A of cost 2, A→T of cost 3 and B→T of cost 9. What is the cheapest distance to T from S?',
        'Settle B before A and update both estimates.',
        [
          'B is reached at cost one, so the estimate for A falls to three. The route through B directly to T costs ten.',
          'From A, the final edge adds three to the updated cost of three. The shortest route costs six.',
        ],
        6,
      ],
      [
        'Identify a failed assumption',
        'A graph has S→A of cost 2, S→B of cost 5 and B→A of cost −6. Explain why settling A before B can give the wrong answer.',
        'Calculate the cost of the path through B.',
        [
          'The first estimates give A cost two and B cost five. A would be settled first.',
          'The route S→B→A costs 5 − 6 = −1. The negative edge allows an expensive prefix to lead to a cheaper complete route, invalidating the settling argument.',
        ],
      ],
    ],
    connection: [
      'invariants',
      'Dijkstra’s algorithm preserves a claim about the settled distances. Proving that claim after each update is an example of reasoning with a loop invariant.',
    ],
  },
} satisfies ChapterText
