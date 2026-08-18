import React from 'react';
import Node from './Node';

const Grid = ({
  grid,
  onMouseDown,
  onMouseEnter,
  onMouseUp
}) => {
  if (!grid || grid.length === 0) return null;

  const numCols = grid[0].length;

  return (
    <div className="canvas-wrapper" onMouseLeave={onMouseUp}>
      <div
        className="grid-board"
        style={{
          gridTemplateColumns: `repeat(${numCols}, 25px)`
        }}
      >
        {grid.map((row, rowIdx) => {
          return row.map((node, colIdx) => {
            const { row, col, isStart, isTarget, isWall, isWeight, isVisited, isShortestPath } = node;
            return (
              <Node
                key={`${rowIdx}-${colIdx}`}
                row={row}
                col={col}
                isStart={isStart}
                isTarget={isTarget}
                isWall={isWall}
                isWeight={isWeight}
                isVisited={isVisited}
                isShortestPath={isShortestPath}
                onMouseDown={(r, c) => onMouseDown(r, c)}
                onMouseEnter={(r, c) => onMouseEnter(r, c)}
                onMouseUp={() => onMouseUp()}
              />
            );
          });
        })}
      </div>
    </div>
  );
};

export default React.memo(Grid);
