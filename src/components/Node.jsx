import React from 'react';
import { Navigation, Target } from 'lucide-react';

const Node = ({
  row,
  col,
  isStart,
  isTarget,
  isWall,
  isWeight,
  isVisited,
  isShortestPath,
  onMouseDown,
  onMouseEnter,
  onMouseUp
}) => {
  const extraClassName = isStart
    ? 'node-start'
    : isTarget
    ? 'node-target'
    : isWall
    ? 'node-wall'
    : isWeight
    ? 'node-weight'
    : '';

  return (
    <div
      id={`node-${row}-${col}`}
      className={`node ${extraClassName}`}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
    >
      {isStart && <Navigation size={13} style={{ transform: 'rotate(90deg)', color: '#ffffff' }} />}
      {isTarget && <Target size={13} style={{ color: '#fafafa' }} />}
    </div>
  );
};

export default React.memo(Node);
