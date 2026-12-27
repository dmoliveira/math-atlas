import type { Investigation } from './model.ts'

export default {
  introduction:
    'Four depots A, B, C and D are joined by six undirected roads. Their costs are AB = 2, AC = 5, BC = 1, BD = 6, CD = 2 and AD = 9. Count the possible routes, find a cheap connected network and compare the fastest message with the cheapest delivery.',
  stages: {
    counting: {
      idea: 'A simple delivery route visits each depot at most once. From A to D a courier can go directly, use one intermediate depot or use both B and C. Count each case separately. If both intermediate depots are used, their visiting order matters because it determines the road sequence.',
      decision: [
        'Which expression counts all simple routes from A to D in this complete four-depot network?',
        [
          '1 + 2 + 2 × 1',
          'One direct route, two single stops and two orders for the pair exhaust the cases.',
        ],
        [
          '3 × 3 × 3',
          'This allows repeated depots and forces every route to have three hops. Simple routes can be shorter.',
        ],
        [
          '1 + 2 + 1',
          'The pair B and C can be visited in either order. Treating them as an unordered group misses one route.',
        ],
      ],
      task: [
        'List the possible deliveries',
        'Each pair of depots A, B, C and D has a direct road. How many routes from A to D visit no depot twice?',
        'Group the routes by zero, one or two intermediate depots.',
        [
          'With no intermediate depot the only route is AD. With one, the routes are ABD and ACD.',
          'With both, the routes are ABCD and ACBD. These are distinct because the visits occur in opposite orders.',
          'The total is 1 + 2 + 2 = 5. Every route is in exactly one group.',
        ],
        5,
      ],
    },
    combinations: {
      idea: 'A maintenance planner wants to test outages of two roads at once. The order in which the roads are listed has no effect on the resulting map. Choosing one road first and another second counts each outage twice, once in each order.',
      decision: [
        'How should two closed roads be selected from the six roads?',
        [
          'Choose an unordered pair without replacement',
          'Each road can fail only once in a given scenario. Reversing the order gives the same pair.',
        ],
        [
          'Choose an ordered pair without replacement',
          'This counts two test cases for every outage, even though the roads are closed simultaneously.',
        ],
        [
          'Choose two roads with replacement',
          'This allows the same road to be selected twice, leaving only one distinct road closed.',
        ],
      ],
      task: [
        'Count the outage tests',
        'How many different two-road closures can be tested on a six-road map?',
        'Count the ordered choices and divide by the two orders of each pair.',
        [
          'There are six possibilities for the first closure and five for the second, giving 30 ordered choices.',
          'Every pair appears twice. The number of distinct tests is 30/2 = 15.',
          'The same answer comes from fixing a road order and counting only pairs where the second road appears later. The counts are 5, 4, 3, 2 and 1.',
        ],
        15,
      ],
    },
    degree: {
      idea: 'Every depot initially has three incident roads. Closing BC removes one road end from B and one from C. Since the network is undirected, summing degrees counts each surviving road at both ends. This provides a quick check on a drawn map.',
      decision: [
        'Which degrees in the order A, B, C, D describe the network after closing BC?',
        [
          '3, 2, 2, 3',
          'Only B and C lose a neighbour. A and D still reach all three of the other depots directly.',
        ],
        [
          '2, 2, 2, 2',
          'The closure does not affect roads at A or D. Only its two endpoints lose degree.',
        ],
        ['3, 3, 2, 3', 'This removes one end of BC. An undirected road contributes to both endpoints.'],
      ],
      task: [
        'Check the altered map',
        'The post-closure degrees are 3, 2, 2 and 3. How many undirected roads remain?',
        'Sum the degrees and divide by two.',
        [
          'The total degree is 3 + 2 + 2 + 3 = 10. Each road contributes two, so five remain.',
          'The surviving roads are AB, AC, AD, BD and CD. This verifies the count directly.',
          'Every vertex has at least two neighbours here. The map is still connected, and there are multiple routes from A to D.',
        ],
        5,
      ],
    },
    trees: {
      idea: 'The planner wants a network that connects all four depots at minimum total road cost. A tree needs exactly three roads. Choosing the three cheapest roads works if they already connect every vertex. Their cost then matches a lower bound for any connected network, which must contain at least three roads.',
      decision: [
        'Which three roads form a connected tree of minimum total cost?',
        [
          'AB, BC and CD',
          'They form the chain A–B–C–D. Their costs are the three smallest, so no connected network can cost less.',
        ],
        [
          'AB, AC and BC',
          'These form a triangle through A, B and C. D is isolated despite there being three roads.',
        ],
        [
          'AB, AC and AD',
          'This star is connected and has no cycles, but it includes two more expensive roads than the chain.',
        ],
      ],
      task: [
        'Find the minimum network cost',
        'Find the total cost of the cheapest tree using the roads AB = 2, AC = 5, BC = 1, BD = 6, CD = 2 and AD = 9.',
        'Check whether the three smallest costs belong to roads that form a tree.',
        [
          'The three smallest costs are one, two and two. They belong to BC, AB and CD.',
          'Together the roads connect all four depots without a cycle. Their cost is 1 + 2 + 2 = 5.',
          'Any connected network needs at least three roads. All costs are positive, so adding another road cannot improve this total.',
        ],
        5,
      ],
    },
    'breadth-first': {
      idea: 'A message crosses one road per time step, regardless of the road’s cost. Breadth-first search visits neighbours in increasing hop count. With AD closed, B and C form the first layer from A. Both have a direct road to D, so D belongs to the next layer.',
      decision: [
        'If the search queues B before C, what should happen when C later finds D already marked?',
        [
          'Keep D at its recorded distance and do not enqueue it again',
          'B already discovered D at distance two. C offers another shortest route of the same length.',
        ],
        [
          'Queue a second copy of D at distance three',
          'C is at distance one, so its offer is also two. A second queue entry would repeat work.',
        ],
        [
          'Replace the distance by the cost of CD',
          'A message uses hop count. A road’s price does not measure how many time steps it takes here.',
        ],
      ],
      task: [
        'Count the quickest message routes',
        'With AD closed and all other roads open, how many distinct minimum-hop routes lead from A to D?',
        'Look for depots that are neighbours of both A and D.',
        [
          'The direct route is closed. B and C are both one hop from A and one hop from D.',
          'The two shortest routes are ABD and ACD. Each uses two roads.',
          'Using BC as well would introduce a third hop. A search can record both shortest predecessors of D without enqueuing D twice.',
        ],
        2,
      ],
    },
    'shortest-paths': {
      idea: 'Reopen AD and close BC. For a delivery, use total price as the distance. The direct road to D costs nine, but a route found later may improve it. Dijkstra’s method settles the smallest unsettled cost and tests whether extending that route improves a neighbour.',
      decision: [
        'After exploring A and then B, which depot should be settled next?',
        [
          'C at cost five',
          'B offers a route to D of cost eight. C still has the lower tentative cost of five.',
        ],
        [
          'D at cost nine',
          'The direct connection is already beaten by the route through B. It cannot be settled at nine.',
        ],
        [
          'D at cost eight',
          'The route through B is better than the direct route, but C can still lead to a cheaper one.',
        ],
      ],
      task: [
        'Reroute around a closure',
        'With BC closed, use AB = 2, AC = 5, BD = 6, CD = 2 and AD = 9. What is the cheapest cost from A to D?',
        'Compare the three simple routes that remain.',
        [
          'The direct road costs nine. Going through B costs 2 + 6 = 8.',
          'Going through C costs 5 + 2 = 7. This is the minimum.',
          'A route that revisits a depot contains a positive-cost loop. Removing it would improve the route, so no such route can beat the best simple route.',
        ],
        7,
      ],
    },
  },
  conclusion: [
    'Choose a backup road',
    'The company maintains only the minimum-cost tree AB, BC and CD. It can add just one of AC, BD and AD. Choose the cheapest addition that keeps all four depots connected even if any one road then closes. Explain the difference between this goal and keeping a cheap route from A to D.',
    'A new edge creates a cycle with the unique path between its endpoints. Any tree edge outside that cycle remains a single point of failure.',
    [
      'Adding AC closes the cycle A–B–C–A. It leaves CD as the only link to D. Adding BD leaves AB as the only link to A.',
      'Adding AD makes the four-depot cycle A–B–C–D–A. Removing any one edge leaves a path through all four depots. The only qualifying addition costs nine.',
      'The maintained network now costs 5 + 9 = 14. The cheapest route from A to D still costs five while all links are open. Network resilience and single-trip price answer different questions.',
    ],
  ],
} satisfies Investigation
