export const randomWalls = (grid, startNode, targetNode, density = 0.3) => {
  const wallsToAnimate = [];
  const numRows = grid.length;
  const numCols = grid[0].length;

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const node = grid[r][c];
      if ((r === startNode.row && c === startNode.col) || (r === targetNode.row && c === targetNode.col)) {
        continue;
      }
      if (Math.random() < density) {
        wallsToAnimate.push(node);
      }
    }
  }

  return wallsToAnimate;
};
