import { MinHeap, getNeighbors, getNodesInShortestPathOrder } from './utils';

export const dijkstra = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];
  const minHeap = new MinHeap();

  // Reset grid nodes distance and previous properties for path calculation
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.distance = Infinity;
      node.isVisited = false;
      node.previousNode = null;
    }
  }

  startNode.distance = 0;
  minHeap.push({ node: startNode, priority: 0 });

  while (!minHeap.isEmpty()) {
    const { node: closestNode } = minHeap.pop();

    if (closestNode.isWall) continue;
    if (closestNode.isVisited) continue;

    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    if (closestNode === targetNode) {
      const shortestPath = getNodesInShortestPathOrder(targetNode);
      return { visitedNodesInOrder, shortestPath, totalCost: targetNode.distance };
    }

    const neighbors = getNeighbors(closestNode, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isVisited || neighbor.isWall) continue;

      const weightCost = neighbor.isWeight ? 5 : 1;
      const tentativeDistance = closestNode.distance + weightCost;

      if (tentativeDistance < neighbor.distance) {
        neighbor.distance = tentativeDistance;
        neighbor.previousNode = closestNode;
        minHeap.push({ node: neighbor, priority: neighbor.distance });
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [], totalCost: Infinity };
};
