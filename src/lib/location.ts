export function currentRoute() {
  return location.hash.replace(/^#\/?/, '').replace(/\/+$/, '')
}
