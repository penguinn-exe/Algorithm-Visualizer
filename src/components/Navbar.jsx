import React from 'react';
import { Play, RotateCcw, Trash2, Grid, HelpCircle, ShieldAlert, Sliders, Edit3 } from 'lucide-react';

const ALGORITHMS = [
  { id: 'dijkstra', name: "Dijkstra's Algorithm", weighted: true, guaranteed: true },
  { id: 'astar', name: "A* Search Algorithm", weighted: true, guaranteed: true },
  { id: 'bfs', name: "Breadth-First Search (BFS)", weighted: false, guaranteed: true },
  { id: 'dfs', name: "Depth-First Search (DFS)", weighted: false, guaranteed: false },
  { id: 'greedyBestFirst', name: "Greedy Best-First Search", weighted: true, guaranteed: false },
  { id: 'bidirectionalBfs', name: "Bidirectional BFS", weighted: false, guaranteed: true }
];

const MAZES = [
  { id: 'none', name: 'Select Maze / Pattern' },
  { id: 'recursiveDivision', name: 'Recursive Division Maze' },
  { id: 'randomWalls', name: 'Random Scatter Walls' },
  { id: 'randomWeights', name: 'Random Terrain Weights' },
  { id: 'staircase', name: 'Staircase Pattern' }
];

const Navbar = ({
  selectedAlgorithm,
  setSelectedAlgorithm,
  selectedMaze,
  setSelectedMaze,
  activeTool,
  setActiveTool,
  speed,
  setSpeed,
  isRunning,
  onVisualize,
  onGenerateMaze,
  onClearPath,
  onClearBoard,
  onOpenModal
}) => {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-title">
          <Grid size={22} />
          <span>ALGORITHM VISUALIZER</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="brand-tag">PATHFINDING & MAZE ENGINE</span>
          <button className="btn btn-outline" style={{ padding: '0.35rem 0.65rem' }} onClick={onOpenModal}>
            <HelpCircle size={15} />
            <span>Algorithm Guide</span>
          </button>
        </div>
      </div>

      <div className="controls-grid">
        <div className="control-group">
          <label className="control-label">
            <Sliders size={12} />
            Algorithm
          </label>
          <select
            className="select-input"
            value={selectedAlgorithm}
            onChange={(e) => setSelectedAlgorithm(e.target.value)}
            disabled={isRunning}
          >
            {ALGORITHMS.map((algo) => (
              <option key={algo.id} value={algo.id}>
                {algo.name} {!algo.weighted ? '(Unweighted)' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label className="control-label">
            <Grid size={12} />
            Maze & Pattern
          </label>
          <select
            className="select-input"
            value={selectedMaze}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedMaze(val);
              if (val !== 'none') onGenerateMaze(val);
            }}
            disabled={isRunning}
          >
            {MAZES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label className="control-label">
            <Sliders size={12} />
            Animation Speed ({speed === 0 ? 'Instant' : `${speed}ms`})
          </label>
          <select
            className="select-input"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            disabled={isRunning}
          >
            <option value={0}>Instant (0ms)</option>
            <option value={10}>Fast (10ms)</option>
            <option value={25}>Medium (25ms)</option>
            <option value={50}>Slow (50ms)</option>
          </select>
        </div>

        <div className="control-group">
          <label className="control-label">
            <Edit3 size={12} />
            Draw Tool
          </label>
          <div className="btn-group">
            <button
              className={`btn-tool ${activeTool === 'wall' ? 'active' : ''}`}
              onClick={() => setActiveTool('wall')}
              disabled={isRunning}
              title="Click and drag on grid to draw walls"
            >
              Wall
            </button>
            <button
              className={`btn-tool ${activeTool === 'weight' ? 'active' : ''}`}
              onClick={() => setActiveTool('weight')}
              disabled={isRunning}
              title="Click and drag on grid to add weight nodes (cost 5)"
            >
              Weight
            </button>
            <button
              className={`btn-tool ${activeTool === 'erase' ? 'active' : ''}`}
              onClick={() => setActiveTool('erase')}
              disabled={isRunning}
              title="Erase walls and weights"
            >
              Erase
            </button>
          </div>
        </div>
      </div>

      <div className="action-toolbar">
        <button className="btn btn-primary" onClick={onVisualize} disabled={isRunning}>
          <Play size={16} fill="currentColor" />
          <span>Visualize Algorithm</span>
        </button>

        <button className="btn btn-secondary" onClick={onClearPath} disabled={isRunning}>
          <RotateCcw size={15} />
          <span>Clear Path</span>
        </button>

        <button className="btn btn-secondary" onClick={onClearBoard} disabled={isRunning}>
          <Trash2 size={15} />
          <span>Clear Board</span>
        </button>
      </div>
    </header>
  );
};

export default React.memo(Navbar);
