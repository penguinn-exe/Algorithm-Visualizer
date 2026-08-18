import { getNeighbors, getNodesInShortestPathOrder } from './utils';

export const bfs = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];
  const queue = [startNode];

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.isVisited = false;
      node.previousNode = null;
      node.distance = Infinity;
    }
  }

  startNode.isVisited = true;
  startNode.distance = 0;

  while (queue.length > 0) {
    const currentNode = queue.shift();

    if (currentNode.isWall) continue;
    visitedNodesInOrder.push(currentNode);

    if (currentNode === targetNode) {
      const shortestPath = getNodesInShortestPathOrder(targetNode);
      return { visitedNodesInOrder, shortestPath, totalCost: targetNode.distance };
    }

    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !neighbor.isWall) {
        neighbor.isVisited = true;
        neighbor.previousNode = currentNode;
        neighbor.distance = currentNode.distance + 1;
        queue.push(neighbor);
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [], totalCost: Infinity };
};
