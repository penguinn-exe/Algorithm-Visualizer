import { MinHeap, getNeighbors, getNodesInShortestPathOrder, manhattanDistance } from './utils';

export const greedyBestFirst = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];
  const minHeap = new MinHeap();

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.isVisited = false;
      node.previousNode = null;
      node.distance = Infinity;
    }
  }

  startNode.distance = 0;
  minHeap.push({ node: startNode, priority: manhattanDistance(startNode, targetNode) });

  while (!minHeap.isEmpty()) {
    const { node: currentNode } = minHeap.pop();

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
        const weightCost = neighbor.isWeight ? 5 : 1;
        neighbor.distance = currentNode.distance + weightCost;
        const h = manhattanDistance(neighbor, targetNode);
        minHeap.push({ node: neighbor, priority: h });
      }
    }
  }

  return { visitedNodesInOrder, shortestPath: [], totalCost: Infinity };
};
