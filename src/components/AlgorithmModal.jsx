import React from 'react';
import { X, CheckCircle, AlertTriangle, Cpu } from 'lucide-react';

const AlgorithmModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={20} />
            <h2 className="modal-title">Algorithm Guide & Reference</h2>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p>
            This application visualizes graph traversal and pathfinding algorithms on 2D grid environments with obstacles (walls) and custom terrain weights.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div>
              <strong>Dijkstra's Algorithm:</strong> Weighted algorithm. Guarantees shortest path. Explores nodes in order of minimum distance from start node using a Priority Queue.
            </div>

            <div>
              <strong>A* Search:</strong> Weighted algorithm. Guarantees shortest path using distance heuristics $f(n) = g(n) + h(n)$ to prioritize node exploration towards the destination.
            </div>

            <div>
              <strong>Breadth-First Search (BFS):</strong> Unweighted algorithm. Guarantees shortest path on unweighted graphs by exploring all neighbor nodes at current depth level.
            </div>

            <div>
              <strong>Depth-First Search (DFS):</strong> Unweighted algorithm. Explores along each branch as far as possible before backtracking; does not guarantee shortest path.
            </div>

            <div>
              <strong>Greedy Best-First Search:</strong> Weighted algorithm using heuristic $h(n)$ (Manhattan Distance) to prioritize nearest node to target. Extremely fast but non-optimal.
            </div>

            <div>
              <strong>Bidirectional BFS:</strong> Unweighted algorithm. Runs two simultaneous BFS traversals from start and target until frontier nodes intersect.
            </div>
          </div>

          <div className="complexity-grid">
            <div>
              <strong>Start Node:</strong> White Arrow
            </div>
            <div>
              <strong>Target Node:</strong> White Ring
            </div>
            <div>
              <strong>Wall Node:</strong> Slate Fill (Impassable)
            </div>
            <div>
              <strong>Weight Node:</strong> Cost = 5
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(AlgorithmModal);
