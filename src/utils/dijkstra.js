export function dijkstra(graph, start, end) {
  const distances = {};
  const prev = {};
  const visited = new Set();

  Object.keys(graph).forEach(n => distances[n] = Infinity);
  distances[start] = 0;

  while (true) {
    let closest = null;
    for (let node in distances) {
      if (!visited.has(node) && (closest === null || distances[node] < distances[closest])) {
        closest = node;
      }
    }

    if (!closest || closest === end) break;
    visited.add(closest);

    for (let neighbor in graph[closest]) {
      const dist = distances[closest] + graph[closest][neighbor];
      if (dist < distances[neighbor]) {
        distances[neighbor] = dist;
        prev[neighbor] = closest;
      }
    }
  }

  const path = [];
  let curr = end;
  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }
  return path;
}
