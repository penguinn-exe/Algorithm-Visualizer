export const randomWeights = (grid, startNode, targetNode, density = 0.25) => {
  const weightsToAnimate = [];
  const numRows = grid.length;
  const numCols = grid[0].length;

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const node = grid[r][c];
      if ((r === startNode.row && c === startNode.col) || (r === targetNode.row && c === targetNode.col)) {
        continue;
      }
      if (Math.random() < density) {
        weightsToAnimate.push(node);
      }
    }
  }

  return weightsToAnimate;
};
