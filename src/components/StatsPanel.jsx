import React from 'react';

const ALGO_METADATA = {
  dijkstra: {
    name: "Dijkstra's Algorithm",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    guaranteed: "Yes (Weighted & Unweighted)"
  },
  astar: {
    name: "A* Search Algorithm",
    timeComplexity: "O(E)",
    spaceComplexity: "O(V)",
    guaranteed: "Yes (Admissible Heuristic)"
  },
  bfs: {
    name: "Breadth-First Search (BFS)",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    guaranteed: "Yes (Unweighted Graph)"
  },
  dfs: {
    name: "Depth-First Search (DFS)",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    guaranteed: "No (Exploratory)"
  },
  greedyBestFirst: {
    name: "Greedy Best-First Search",
    timeComplexity: "O(V log V)",
    spaceComplexity: "O(V)",
    guaranteed: "No (Heuristic Only)"
  },
  bidirectionalBfs: {
    name: "Bidirectional BFS",
    timeComplexity: "O(b^(d/2))",
    spaceComplexity: "O(b^(d/2))",
    guaranteed: "Yes (Unweighted Graph)"
  }
};

const StatsPanel = ({ selectedAlgorithm, visitedCount, pathLength, totalCost, executionTime }) => {
  const meta = ALGO_METADATA[selectedAlgorithm] || ALGO_METADATA.dijkstra;

  return (
    <div className="stats-panel">
      <div className="stat-card">
        <span className="stat-title">Nodes Visited</span>
        <span className="stat-value">{visitedCount !== null ? visitedCount : '—'}</span>
      </div>

      <div className="stat-card">
        <span className="stat-title">Path Length</span>
        <span className="stat-value">{pathLength !== null ? `${pathLength} nodes` : '—'}</span>
      </div>

      <div className="stat-card">
        <span className="stat-title">Total Cost</span>
        <span className="stat-value">{totalCost !== null ? totalCost : '—'}</span>
      </div>

      <div className="stat-card">
        <span className="stat-title">Compute Time</span>
        <span className="stat-value">{executionTime !== null ? `${executionTime} ms` : '—'}</span>
      </div>

      <div className="stat-card">
        <span className="stat-title">Time Complexity</span>
        <span className="stat-value">{meta.timeComplexity}</span>
      </div>

      <div className="stat-card">
        <span className="stat-title">Shortest Path Guaranteed</span>
        <span className="stat-value">{meta.guaranteed}</span>
      </div>
    </div>
  );
};

export default React.memo(StatsPanel);
