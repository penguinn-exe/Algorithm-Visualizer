import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from './components/Navbar';
import Grid from './components/Grid';
import StatsPanel from './components/StatsPanel';
import AlgorithmModal from './components/AlgorithmModal';

import { dijkstra } from './algorithms/dijkstra';
import { astar } from './algorithms/astar';
import { bfs } from './algorithms/bfs';
import { dfs } from './algorithms/dfs';
import { greedyBestFirst } from './algorithms/greedyBestFirst';
import { bidirectionalBfs } from './algorithms/bidirectionalBfs';

import { recursiveDivision } from './mazeGenerators/recursiveDivision';
import { randomWalls } from './mazeGenerators/randomWalls';
import { randomWeights } from './mazeGenerators/randomWeights';
import { staircase } from './mazeGenerators/staircase';

const DEFAULT_ROWS = 21;
const DEFAULT_COLS = 45;
const DEFAULT_START_ROW = 10;
const DEFAULT_START_COL = 8;
const DEFAULT_TARGET_ROW = 10;
const DEFAULT_TARGET_COL = 36;

const App = () => {
  const [grid, setGrid] = useState([]);
  const [startNodePos, setStartNodePos] = useState({ row: DEFAULT_START_ROW, col: DEFAULT_START_COL });
  const [targetNodePos, setTargetNodePos] = useState({ row: DEFAULT_TARGET_ROW, col: DEFAULT_TARGET_COL });
  
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('dijkstra');
  const [selectedMaze, setSelectedMaze] = useState('none');
  const [activeTool, setActiveTool] = useState('wall'); // 'wall', 'weight', 'erase'
  const [speed, setSpeed] = useState(10); // 0 (instant), 10 (fast), 25 (med), 50 (slow)
  const [isRunning, setIsRunning] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Stats state
  const [visitedCount, setVisitedCount] = useState(null);
  const [pathLength, setPathLength] = useState(null);
  const [totalCost, setTotalCost] = useState(null);
  const [executionTime, setExecutionTime] = useState(null);

  // Dragging state
  const mouseIsPressed = useRef(false);
  const isDraggingStart = useRef(false);
  const isDraggingTarget = useRef(false);
  const timeoutsRef = useRef([]);

  // Initialize empty grid
  const createInitialGrid = useCallback((sPos = startNodePos, tPos = targetNodePos) => {
    const newGrid = [];
    for (let r = 0; r < DEFAULT_ROWS; r++) {
      const currentRow = [];
      for (let c = 0; c < DEFAULT_COLS; c++) {
        currentRow.push({
          row: r,
          col: c,
          isStart: r === sPos.row && c === sPos.col,
          isTarget: r === tPos.row && c === tPos.col,
          isWall: false,
          isWeight: false,
          isVisited: false,
          isShortestPath: false,
          distance: Infinity,
          previousNode: null
        });
      }
      newGrid.push(currentRow);
    }
    return newGrid;
  }, [startNodePos, targetNodePos]);

  useEffect(() => {
    const initialGrid = createInitialGrid();
    setGrid(initialGrid);
  }, []);

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  // Clear visual animations from DOM
  const clearVisualClasses = () => {
    for (let r = 0; r < DEFAULT_ROWS; r++) {
      for (let c = 0; c < DEFAULT_COLS; c++) {
        const nodeEl = document.getElementById(`node-${r}-${c}`);
        if (nodeEl) {
          nodeEl.classList.remove('node-visited', 'node-visited-weight', 'node-shortest-path');
        }
      }
    }
  };

  // Mouse Interaction handlers
  const handleMouseDown = (row, col) => {
    if (isRunning) return;
    mouseIsPressed.current = true;

    if (row === startNodePos.row && col === startNodePos.col) {
      isDraggingStart.current = true;
      return;
    }

    if (row === targetNodePos.row && col === targetNodePos.col) {
      isDraggingTarget.current = true;
      return;
    }

    toggleNodeProperty(row, col);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed.current || isRunning) return;

    if (isDraggingStart.current) {
      if (row === targetNodePos.row && col === targetNodePos.col) return;
      setStartNodePos({ row, col });
      setGrid((prevGrid) =>
        prevGrid.map((r) =>
          r.map((node) => ({
            ...node,
            isStart: node.row === row && node.col === col
          }))
        )
      );
      return;
    }

    if (isDraggingTarget.current) {
      if (row === startNodePos.row && col === startNodePos.col) return;
      setTargetNodePos({ row, col });
      setGrid((prevGrid) =>
        prevGrid.map((r) =>
          r.map((node) => ({
            ...node,
            isTarget: node.row === row && node.col === col
          }))
        )
      );
      return;
    }

    toggleNodeProperty(row, col);
  };

  const handleMouseUp = () => {
    mouseIsPressed.current = false;
    isDraggingStart.current = false;
    isDraggingTarget.current = false;
  };

  const toggleNodeProperty = (row, col) => {
    if ((row === startNodePos.row && col === startNodePos.col) ||
        (row === targetNodePos.row && col === targetNodePos.col)) {
      return;
    }

    setGrid((prevGrid) => {
      const newGrid = prevGrid.slice();
      const node = newGrid[row][col];
      const newNode = { ...node };

      if (activeTool === 'wall') {
        newNode.isWall = !node.isWall;
        newNode.isWeight = false;
      } else if (activeTool === 'weight') {
        newNode.isWeight = !node.isWeight;
        newNode.isWall = false;
      } else if (activeTool === 'erase') {
        newNode.isWall = false;
        newNode.isWeight = false;
      }

      newGrid[row][col] = newNode;
      return newGrid;
    });
  };

  // Clear Path Only
  const handleClearPath = () => {
    if (isRunning) return;
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    clearVisualClasses();

    setVisitedCount(null);
    setPathLength(null);
    setTotalCost(null);
    setExecutionTime(null);

    setGrid((prevGrid) =>
      prevGrid.map((row) =>
        row.map((node) => ({
          ...node,
          isVisited: false,
          isShortestPath: false,
          distance: Infinity,
          previousNode: null
        }))
      )
    );
  };

  // Clear Entire Board
  const handleClearBoard = () => {
    if (isRunning) return;
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    clearVisualClasses();

    setSelectedMaze('none');
    setVisitedCount(null);
    setPathLength(null);
    setTotalCost(null);
    setExecutionTime(null);

    setGrid(createInitialGrid());
  };

  // Automated Maze Generation
  const handleGenerateMaze = (mazeType) => {
    if (isRunning) return;
    handleClearBoard();

    let wallsToAnimate = [];
    let weightsToAnimate = [];

    const startNode = grid[startNodePos.row][startNodePos.col];
    const targetNode = grid[targetNodePos.row][targetNodePos.col];

    if (mazeType === 'recursiveDivision') {
      wallsToAnimate = recursiveDivision(grid, startNode, targetNode);
    } else if (mazeType === 'randomWalls') {
      wallsToAnimate = randomWalls(grid, startNode, targetNode);
    } else if (mazeType === 'randomWeights') {
      weightsToAnimate = randomWeights(grid, startNode, targetNode);
    } else if (mazeType === 'staircase') {
      wallsToAnimate = staircase(grid, startNode, targetNode);
    }

    if (wallsToAnimate.length === 0 && weightsToAnimate.length === 0) return;

    setIsRunning(true);

    if (wallsToAnimate.length > 0) {
      wallsToAnimate.forEach((node, idx) => {
        const timeout = setTimeout(() => {
          setGrid((prevGrid) => {
            const newGrid = prevGrid.slice();
            newGrid[node.row][node.col] = {
              ...newGrid[node.row][node.col],
              isWall: true,
              isWeight: false
            };
            return newGrid;
          });
          if (idx === wallsToAnimate.length - 1) {
            setIsRunning(false);
          }
        }, idx * 10);
        timeoutsRef.current.push(timeout);
      });
    } else if (weightsToAnimate.length > 0) {
      weightsToAnimate.forEach((node, idx) => {
        const timeout = setTimeout(() => {
          setGrid((prevGrid) => {
            const newGrid = prevGrid.slice();
            newGrid[node.row][node.col] = {
              ...newGrid[node.row][node.col],
              isWeight: true,
              isWall: false
            };
            return newGrid;
          });
          if (idx === weightsToAnimate.length - 1) {
            setIsRunning(false);
          }
        }, idx * 10);
        timeoutsRef.current.push(timeout);
      });
    }
  };

  // Algorithm Visualization Execution
  const handleVisualize = () => {
    if (isRunning) return;
    handleClearPath();

    const startNode = grid[startNodePos.row][startNodePos.col];
    const targetNode = grid[targetNodePos.row][targetNodePos.col];

    const startTime = performance.now();
    let result = null;

    if (selectedAlgorithm === 'dijkstra') {
      result = dijkstra(grid, startNode, targetNode);
    } else if (selectedAlgorithm === 'astar') {
      result = astar(grid, startNode, targetNode);
    } else if (selectedAlgorithm === 'bfs') {
      result = bfs(grid, startNode, targetNode);
    } else if (selectedAlgorithm === 'dfs') {
      result = dfs(grid, startNode, targetNode);
    } else if (selectedAlgorithm === 'greedyBestFirst') {
      result = greedyBestFirst(grid, startNode, targetNode);
    } else if (selectedAlgorithm === 'bidirectionalBfs') {
      result = bidirectionalBfs(grid, startNode, targetNode);
    }

    const endTime = performance.now();
    const duration = (endTime - startTime).toFixed(2);

    if (!result) return;

    const { visitedNodesInOrder, shortestPath, totalCost: pathCost } = result;

    setVisitedCount(visitedNodesInOrder.length);
    setPathLength(shortestPath.length > 0 ? shortestPath.length : 0);
    setTotalCost(pathCost !== Infinity ? pathCost : 'No Path');
    setExecutionTime(duration);

    setIsRunning(true);

    if (speed === 0) {
      // Instant visualization mode
      visitedNodesInOrder.forEach((node) => {
        if (!node.isStart && !node.isTarget) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.classList.add(node.isWeight ? 'node-visited-weight' : 'node-visited');
        }
      });

      shortestPath.forEach((node) => {
        if (!node.isStart && !node.isTarget) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.classList.add('node-shortest-path');
        }
      });

      setIsRunning(false);
      return;
    }

    // Animated visualization mode
    visitedNodesInOrder.forEach((node, idx) => {
      const timeout = setTimeout(() => {
        if (!node.isStart && !node.isTarget) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.classList.add(node.isWeight ? 'node-visited-weight' : 'node-visited');
        }
        if (idx === visitedNodesInOrder.length - 1) {
          animateShortestPath(shortestPath);
        }
      }, idx * speed);
      timeoutsRef.current.push(timeout);
    });
  };

  const animateShortestPath = (shortestPath) => {
    if (shortestPath.length === 0) {
      setIsRunning(false);
      return;
    }

    shortestPath.forEach((node, idx) => {
      const timeout = setTimeout(() => {
        if (!node.isStart && !node.isTarget) {
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.classList.add('node-shortest-path');
        }
        if (idx === shortestPath.length - 1) {
          setIsRunning(false);
        }
      }, idx * (speed * 2));
      timeoutsRef.current.push(timeout);
    });
  };

  return (
    <div className="app-container">
      <Navbar
        selectedAlgorithm={selectedAlgorithm}
        setSelectedAlgorithm={setSelectedAlgorithm}
        selectedMaze={selectedMaze}
        setSelectedMaze={setSelectedMaze}
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        speed={speed}
        setSpeed={setSpeed}
        isRunning={isRunning}
        onVisualize={handleVisualize}
        onGenerateMaze={handleGenerateMaze}
        onClearPath={handleClearPath}
        onClearBoard={handleClearBoard}
        onOpenModal={() => setIsModalOpen(true)}
      />

      <div className="legend-bar">
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-swatch swatch-start" />
            <span>Start Node</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-target" />
            <span>Target Node</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-unvisited" />
            <span>Unvisited Node</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-visited" />
            <span>Visited Node</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-path" />
            <span>Shortest Path</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-wall" />
            <span>Wall (Obstacle)</span>
          </div>
          <div className="legend-item">
            <div className="legend-swatch swatch-weight" />
            <span>Weight Node (Cost 5)</span>
          </div>
        </div>
      </div>

      <Grid
        grid={grid}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseUp={handleMouseUp}
      />

      <StatsPanel
        selectedAlgorithm={selectedAlgorithm}
        visitedCount={visitedCount}
        pathLength={pathLength}
        totalCost={totalCost}
        executionTime={executionTime}
      />

      <AlgorithmModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;
