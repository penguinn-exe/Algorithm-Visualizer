import { MinHeap, getNeighbors, getNodesInShortestPathOrder, manhattanDistance } from './utils';

export const astar = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];
  const minHeap = new MinHeap();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.gDistance = Infinity;
      node.fDistance = Infinity;
      node.isVisited = false;
      node.previousNode = null;
    }
  }

  startNode.gDistance = 0;
  startNode.fDistance = manhattanDistance(startNode, targetNode);
  minHeap.push({ node: startNode, priority: startNode.fDistance });

  while (!minHeap.isEmpty()) {
    const { node: currentNode } = minHeap.pop();

    if (currentNode.isWall) continue;
    if (currentNode.isVisited) continue;

    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    if (currentNode === targetNode) {
      const shortestPath = getNodesInShortestPathOrder(targetNode);
      return { visitedNodesInOrder, shortestPath, totalCost: targetNode.gDistance };
    }

    const neighbors = getNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isVisited || neighbor.isWall) continue;

      const weightCost = neighbor.isWeight ? 5 : 1;
      const tentativeG = currentNode.gDistance + weightCost;

      if (tentativeG < neighbor.gDistance) {
        neighbor.previousNode = currentNode;
        neighbor.gDistance = tentativeG;
        neighbor.fDistance = tentativeG + manhattanDistance(neighbor, targetNode);
        minHeap.push({ node: neighbor, priority: neighbor.fDistance });
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [], totalCost: Infinity };
};
