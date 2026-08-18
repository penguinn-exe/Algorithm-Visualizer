# Algorithm Visualizer

A responsive, high-performance web application built with React to visualize graph pathfinding algorithms and automated maze generation in real time. Designed with a clean, monochromatic minimalist user interface.

## Features

- **6 Pathfinding Algorithms**:
  - **Dijkstra's Algorithm**: Weighted algorithm guaranteeing the shortest path using a Min-Heap Priority Queue.
  - **A* Search**: Heuristic-based weighted algorithm ($f(n) = g(n) + h(n)$) guaranteeing optimal shortest path with Manhattan distance.
  - **Breadth-First Search (BFS)**: Unweighted algorithm guaranteeing the shortest path via level-order traversal.
  - **Depth-First Search (DFS)**: Unweighted exploratory algorithm traversing deeply along each branch.
  - **Greedy Best-First Search**: Heuristic-driven algorithm prioritizing nodes closest to the target.
  - **Bidirectional BFS**: Dual-ended search executing simultaneous traversals from start and target nodes.

- **4 Automated Maze & Terrain Generators**:
  - **Recursive Division**: Generates clean recursive wall mazes with single openings.
  - **Random Scatter Walls**: Random obstacle distribution with configurable noise.
  - **Random Terrain Weights**: Places high-cost terrain nodes ($cost = 5$) across the grid.
  - **Staircase Pattern**: Generates diagonal wall patterns.

- **Interactive Canvas & Controls**:
  - Drag-and-drop Start and Target nodes across the grid.
  - Interactive click-and-drag drawing tools for Walls, Weight nodes, and Erase mode.
  - Speed-adjustable animation pipeline (Instant, Fast, Medium, Slow).
  - Real-time statistics: Visited node counts, path length, total path cost, compute duration, and theoretical time/space complexity.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Custom Monochromatic Design System)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Installation

```bash
git clone https://github.com/penguinn-exe/Algorithm-Visualizer.git
cd Algorithm-Visualizer
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your web browser.

### Production Build

```bash
npm run build
```

The compiled assets will be placed in the `dist/` directory.

## License

MIT License
