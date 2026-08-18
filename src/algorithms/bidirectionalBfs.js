import { getNeighbors } from './utils';

export const bidirectionalBfs = (grid, startNode, targetNode) => {
  const visitedNodesInOrder = [];

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      const node = grid[r][c];
      node.visitedFromStart = false;
      node.visitedFromTarget = false;
      node.previousNodeStart = null;
      node.previousNodeTarget = null;
    }
  }

  const queueStart = [startNode];
  const queueTarget = [targetNode];

  startNode.visitedFromStart = true;
  targetNode.visitedFromTarget = true;

  let intersectionNode = null;

  while (queueStart.length > 0 && queueTarget.length > 0) {
    // Step forward from start
    const currentStart = queueStart.shift();
    if (!currentStart.isWall) {
      visitedNodesInOrder.push(currentStart);
      if (currentStart.visitedFromTarget) {
        intersectionNode = currentStart;
        break;
      }
      const neighborsStart = getNeighbors(currentStart, grid);
      for (const neighbor of neighborsStart) {
        if (!neighbor.visitedFromStart && !neighbor.isWall) {
          neighbor.visitedFromStart = true;
          neighbor.previousNodeStart = currentStart;
          queueStart.push(neighbor);
        }
      }
    }

    // Step backward from target
    const currentTarget = queueTarget.shift();
    if (!currentTarget.isWall) {
      visitedNodesInOrder.push(currentTarget);
      if (currentTarget.visitedFromStart) {
        intersectionNode = currentTarget;
        break;
      }
      const neighborsTarget = getNeighbors(currentTarget, grid);
      for (const neighbor of neighborsTarget) {
        if (!neighbor.visitedFromTarget && !neighbor.isWall) {
          neighbor.visitedFromTarget = true;
          neighbor.previousNodeTarget = currentTarget;
          queueTarget.push(neighbor);
        }
      }
    }
  }

  const shortestPath = [];
  if (intersectionNode) {
    let curr = intersectionNode;
    while (curr !== null) {
      shortestPath.unshift(curr);
      curr = curr.previousNodeStart;
    }
    curr = intersectionNode.previousNodeTarget;
    while (curr !== null) {
      shortestPath.push(curr);
      curr = curr.previousNodeTarget;
    }
  }

  return { visitedNodesInOrder, shortestPath, totalCost: shortestPath.length > 0 ? shortestPath.length - 1 : Infinity };
};
