export const recursiveDivision = (grid, startNode, targetNode) => {
  const wallsToAnimate = [];
  const numRows = grid.length;
  const numCols = grid[0].length;

  // Add outer boundary walls optionally or operate within boundary
  const addWalls = (rowStart, rowEnd, colStart, colEnd, orientation) => {
    if (rowEnd < rowStart || colEnd < colStart) return;

    if (orientation === 'horizontal') {
      const possibleRows = [];
      for (let r = rowStart; r <= rowEnd; r += 2) possibleRows.push(r);
      const possibleCols = [];
      for (let c = colStart - 1; c <= colEnd + 1; c += 2) possibleCols.push(c);

      if (possibleRows.length === 0 || possibleCols.length === 0) return;

      const randomRowIndex = Math.floor(Math.random() * possibleRows.length);
      const currentRow = possibleRows[randomRowIndex];

      const randomColIndex = Math.floor(Math.random() * possibleCols.length);
      const passageCol = possibleCols[randomColIndex];

      for (let col = colStart - 1; col <= colEnd + 1; col++) {
        if (col !== passageCol) {
          const node = grid[currentRow][col];
          if (!isStartOrTarget(node, startNode, targetNode)) {
            wallsToAnimate.push(node);
          }
        }
      }

      if (currentRow - 2 - rowStart > colEnd - colStart) {
        addWalls(rowStart, currentRow - 2, colStart, colEnd, 'horizontal');
      } else {
        addWalls(rowStart, currentRow - 2, colStart, colEnd, 'vertical');
      }

      if (rowEnd - (currentRow + 2) > colEnd - colStart) {
        addWalls(currentRow + 2, rowEnd, colStart, colEnd, 'horizontal');
      } else {
        addWalls(currentRow + 2, rowEnd, colStart, colEnd, 'vertical');
      }
    } else {
      const possibleCols = [];
      for (let c = colStart; c <= colEnd; c += 2) possibleCols.push(c);
      const possibleRows = [];
      for (let r = rowStart - 1; r <= rowEnd + 1; r += 2) possibleRows.push(r);

      if (possibleCols.length === 0 || possibleRows.length === 0) return;

      const randomColIndex = Math.floor(Math.random() * possibleCols.length);
      const currentCol = possibleCols[randomColIndex];

      const randomRowIndex = Math.floor(Math.random() * possibleRows.length);
      const passageRow = possibleRows[randomRowIndex];

      for (let row = rowStart - 1; row <= rowEnd + 1; row++) {
        if (row !== passageRow) {
          const node = grid[row][currentCol];
          if (!isStartOrTarget(node, startNode, targetNode)) {
            wallsToAnimate.push(node);
          }
        }
      }

      if (rowEnd - rowStart > currentCol - 2 - colStart) {
        addWalls(rowStart, rowEnd, colStart, currentCol - 2, 'horizontal');
      } else {
        addWalls(rowStart, rowEnd, colStart, currentCol - 2, 'vertical');
      }

      if (rowEnd - rowStart > colEnd - (currentCol + 2)) {
        addWalls(rowStart, rowEnd, currentCol + 2, colEnd, 'horizontal');
      } else {
        addWalls(rowStart, rowEnd, currentCol + 2, colEnd, 'vertical');
      }
    }
  };

  addWalls(2, numRows - 3, 2, numCols - 3, 'horizontal');
  return wallsToAnimate;
};

const isStartOrTarget = (node, startNode, targetNode) => {
  return (node.row === startNode.row && node.col === startNode.col) ||
         (node.row === targetNode.row && node.col === targetNode.col);
};
