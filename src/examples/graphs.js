export default function cheapestRoute(bd, cd, bc, ad) {
  // With positive costs, removing a loop always saves money.
  // The five routes below never visit a node twice.
  const routes = {
    AD: ad,
    ABD: 2 + bd,
    ACD: 5 + cd,
    ABCD: 2 + bc + cd,
    ACBD: 5 + bc + bd,
  }
  let path = 'AD'
  for (const name of Object.keys(routes)) {
    if (routes[name] < routes[path]) path = name
  }
  return { path, cost: routes[path] }
}
