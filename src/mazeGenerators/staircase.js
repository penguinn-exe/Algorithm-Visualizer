export const staircase = (grid, startNode, targetNode) => {
  const wallsToAnimate = [];
  const numRows = grid.length;
  const numCols = grid[0].length;

  let row = numRows - 1;
  let col = 0;

  while (row > 0 && col < numCols) {
    const node = grid[row][col];
    if (!(node.row === startNode.row && node.col === startNode.col) &&
        !(node.row === targetNode.row && node.col === targetNode.col)) {
      wallsToAnimate.push(node);
    }
    row--;
    col++;
  }

  while (row < numRows - 1 && col < numCols) {
    const node = grid[row][col];
    if (!(node.row === startNode.row && node.col === startNode.col) &&
        !(node.row === targetNode.row && node.col === targetNode.col)) {
      wallsToAnimate.push(node);
    }
    row++;
    col++;
  }

  return wallsToAnimate;
};
