import { getNeighbors, getNodesInShortestPathOrder } from './utils';

export const dfs = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];
  const stack = [startNode];

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.isVisited = false;
      node.previousNode = null;
      node.distance = Infinity;
    }
  }

  startNode.distance = 0;

  while (stack.length > 0) {
    const currentNode = stack.pop();

    if (currentNode.isWall || currentNode.isVisited) continue;

    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    if (currentNode === targetNode) {
      const shortestPath = getNodesInShortestPathOrder(targetNode);
      return { visitedNodesInOrder, shortestPath, totalCost: targetNode.distance };
    }

    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited && !neighbor.isWall) {
        neighbor.previousNode = currentNode;
        neighbor.distance = currentNode.distance + 1;
        stack.push(neighbor);
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [], totalCost: Infinity };
};
