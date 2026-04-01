import { AlgorithmWorld, Level } from "../types/index";

// Sorting Levels
export const sortingLevels: Level[] = [
  {
    id: "sorting-1",
    algorithmType: "sorting" as any,
    levelNumber: 1,
    title: "Bubble Sort visualizer",
    description: "Watch how elements bubble up to their correct positions. Smallest/Largest values move like bubbles!",
    difficulty: "Easy",
    intro: {
      title: "Bubble Sort",
      description: "Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly swapping adjacent elements if they are in the wrong order.",
      complexity: "Time: O(n²) | Space: O(1)",
      realWorldUse: "Simple data organization, educational visualization",
      learnPoints: [
        "In-place sorting (O(1) extra space)",
        "Stable sorting algorithm",
        "Multiple passes over the array"
      ]
    },
    data: { array: [50, 20, 40, 10, 30] },
    expectedSolution: ["10", "20", "30", "40", "50"], // Store as strings for consistency
    learningOutcomes: [
      "Understand the mechanics of adjacent swaps",
      "Learn how values gradually reach their final positions",
      "Observe the quadratic time complexity in action"
    ],
    hints: [
      "Consider the loop invariant: After the k-th outer iteration, the k largest elements are partitioned to their correct, global O(N) resting states at the array tail.",
      "Track your adjacent swaps. To optimize typical O(n²) time down to O(n) for nearly sorted data, visualize utilizing a 'swapped' boolean flag to break early if no swaps trigger during a full inner loop execution."
    ]
  },
  {
    id: "sorting-2",
    algorithmType: "sorting" as any,
    levelNumber: 2,
    title: "Selection Strike",
    description: "Find the minimum element and swap it into place. Precise and calculated!",
    difficulty: "Medium",
    intro: { 
      title: "Selection Sort",
      description: "Selection sort finds the minimum element from the unsorted sublist and moves it to the sorted sublist.",
      complexity: "Time: O(n²) | Space: O(1)",
      realWorldUse: "Small datasets, memory-constrained environments",
      learnPoints: ["Min-finding logic", "In-place swapping", "Consistent performance"]
    },
    data: { array: [15, 8, 22, 4, 12, 18] },
    expectedSolution: ["4", "8", "12", "15", "18", "22"],
    learningOutcomes: ["Master selection logic", "Understand swap efficiency"],
    hints: [
      "Unlike Bubble Sort's high mutation rate, Selection Sort minimizes memory writes. Maintain two sub-arrays visually: sorted and unsorted. During iteration 'i', iteratively scan [i...n] to capture the index of the absolute minimum.",
      "Always resolve the minimum element lookup before triggering the swap. The theoretical upper bound strictly executes O(N) swaps globally instead of O(N^2), optimizing memory bus bandwidth on large datasets."
    ]
  }
];

// BFS Levels
export const bfsLevels: Level[] = [
  {
    id: "bfs-1",
    algorithmType: "bfs",
    levelNumber: 1,
    title: "Find the Shortest Path",
    description: "Navigate from node A to node F using BFS.",
    difficulty: "Easy",
    intro: {
      title: "Breadth-First Search (BFS)",
      description: "BFS explores a graph level by level.",
      complexity: "Time: O(V+E) | Space: O(V)",
      realWorldUse: "GPS navigation, web crawling",
      learnPoints: ["Queue usage", "Layered exploration"]
    },
    data: {
      nodes: [
        { id: "A", x: 200, y: 50 }, { id: "B", x: 100, y: 150 }, { id: "C", x: 300, y: 150 },
        { id: "D", x: 50, y: 250 }, { id: "E", x: 150, y: 250 }, { id: "F", x: 300, y: 250 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" },
        { source: "B", target: "D" }, { source: "B", target: "E" },
        { source: "C", target: "F" }
      ]
    },
    expectedSolution: ["A", "B", "C", "D", "E", "F"],
    learningOutcomes: ["Shortest path logic"],
    hints: [
      "Initialize your queue Q with the start node 'A'. BFS guarantees the shortest unweighted path because elements are enqueued in non-decreasing order of distance. Q.push(A) => Q.pop(A), Q.push(neighbors).",
      "Enforce O(1) state lookups iteratively. Remember that unweighted tree paths propagate equidistantly—process B and C at depth d=1 before resolving deeper layers at d=2 (D, E, F) to strictly prevent depth-overflow."
    ]
  },
  {
    id: "bfs-2",
    algorithmType: "bfs",
    levelNumber: 2,
    title: "The Labyrinth Expansion",
    description: "A larger graph. Find the most efficient way to reach I.",
    difficulty: "Medium",
    intro: {
        title: "Large Scale BFS",
        description: "Scale your skills to larger networks.",
        complexity: "O(V+E)",
        realWorldUse: "Social graphs",
        learnPoints: ["Layered search", "Optimal pathing"]
    },
    data: {
      nodes: [
        { id: "A", x: 250, y: 50 }, { id: "B", x: 150, y: 150 }, { id: "C", x: 350, y: 150 },
        { id: "D", x: 100, y: 250 }, { id: "E", x: 200, y: 250 }, { id: "F", x: 350, y: 250 },
        { id: "G", x: 50, y: 350 }, { id: "H", x: 150, y: 350 }, { id: "I", x: 350, y: 350 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" },
        { source: "B", target: "D" }, { source: "B", target: "E" },
        { source: "C", target: "F" }, { source: "D", target: "G" },
        { source: "D", target: "H" }, { source: "F", target: "I" }
      ]
    },
    expectedSolution: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    learningOutcomes: ["Master larger graph traversal"],
    hints: [
      "Maintain strict FIFO semantics: queue = [start_node_root]. Pop the head node and iterate over the adjacency list `adj[u]`. Push all unvisited adjacent vertices `v` to the queue and mark `visited[v] = true`.",
      "Beware of cyclical graphs traversing locally dense hubs. Node 'E' offers high connectivity degree, but verify its distance offset. Shortest structural integrity must be validated via shortest-path tree reconstruction from the target 'I' backward."
    ]
  }
];

// DFS Levels
export const dfsLevels: Level[] = [
  {
    id: "dfs-1",
    algorithmType: "dfs",
    levelNumber: 1,
    title: "Deep Dive",
    description: "Explore from node A to node G using DFS.",
    difficulty: "Easy",
    intro: {
      title: "Depth-First Search (DFS)",
      description: "DFS goes deep before backtracking.",
      complexity: "Time: O(V+E)",
      realWorldUse: "Maze solving, cycle detection",
      learnPoints: ["Stack usage", "Backtracking"]
    },
    data: {
      nodes: [
        { id: "A", x: 200, y: 50 }, { id: "B", x: 100, y: 150 }, { id: "C", x: 50, y: 250 },
        { id: "D", x: 150, y: 250 }, { id: "E", x: 300, y: 150 }, { id: "F", x: 250, y: 250 },
        { id: "G", x: 350, y: 250 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "E" },
        { source: "B", target: "C" }, { source: "B", target: "D" },
        { source: "E", target: "F" }, { source: "E", target: "G" }
      ]
    },
    expectedSolution: ["A", "B", "C", "D", "E", "F", "G"],
    learningOutcomes: ["Master depth-first logic"],
    hints: [
      "Implement a Last-In-First-Out (LIFO) stack mechanism. Whether implicit via the call stack (recursion) or explicitly managing `std::stack`, DFS forces deep topological exploration before examining lateral sibling branches.",
      "Track the discovery and finishing times if determining back edges. When you hit a leaf node (e.g. C), pop the stack and backtrack. At Node B, since C is exhausted, D is pushed onto the stack. Space complexity maps exactly to the maximum tree depth: O(h)."
    ]
  },
  {
    id: "dfs-2",
    algorithmType: "dfs",
    levelNumber: 2,
    title: "The Spider's Web",
    description: "A dense graph. Find the exit at Node J.",
    difficulty: "Medium",
    intro: {
        title: "Complex DFS",
        description: "Backtrack through a web of nodes.",
        complexity: "O(V+E)",
        realWorldUse: "Topological sorting",
        learnPoints: ["Deep exploration"]
    },
    data: {
      nodes: [
        { id: "A", x: 250, y: 50 }, { id: "B", x: 150, y: 150 }, { id: "C", x: 350, y: 150 }, 
        { id: "D", x: 100, y: 250 }, { id: "E", x: 200, y: 250 }, { id: "F", x: 300, y: 250 },
        { id: "G", x: 400, y: 250 }, { id: "H", x: 50, y: 350 }, { id: "I", x: 150, y: 350 },
        { id: "J", x: 300, y: 350 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" },
        { source: "B", target: "D" }, { source: "B", target: "E" },
        { source: "D", target: "H" }, { source: "D", target: "I" },
        { source: "C", target: "F" }, { source: "C", target: "G" },
        { source: "F", target: "J" }
      ]
    },
    expectedSolution: ["A", "B", "D", "H", "I", "E", "C", "F", "J", "G"],
    learningOutcomes: ["Handle complex backtracking"],
    hints: [
      "Visualizing topological sorts requires understanding structural bottlenecks here. The traversal sequence A->B->D forces you down to the low-level nodes H and I. Only fully pop D when Adj(D) is entirely traversed: Adj(D) = {H, I}.",
      "After unraveling the deep subgraphs of B, the recursion naturally unwinds to process the root A's next hierarchical branch which is C. Managing cycle detection requires tracking 'visiting' (grey) and 'visited' (black) states effectively."
    ]
  }
];

// A* Levels
export const astarLevels: Level[] = [
  {
    id: "astar-1",
    algorithmType: "astar",
    levelNumber: 1,
    title: "Optimal Pathfinding",
    description: "Find the route using A* heuristic search.",
    difficulty: "Easy",
    intro: {
      title: "A* Algorithm",
      description: "Heuristic-guided optimal search.",
      complexity: "Time: O(E log V)",
      realWorldUse: "Video games",
      learnPoints: ["Heuristics", "Optimal pathfinding"]
    },
    data: {
      startNode: "A",
      endNode: "F",
      nodes: [
        { id: "A", x: 200, y: 50, f: 5 }, { id: "B", x: 100, y: 150, f: 8 },
        { id: "C", x: 300, y: 150, f: 5 }, { id: "D", x: 50, y: 250, f: 10 },
        { id: "E", x: 150, y: 250, f: 9 }, { id: "F", x: 150, y: 350, f: 5 }
      ],
      edges: [
        { source: "A", target: "B", weight: 1 }, { source: "A", target: "C", weight: 3 },
        { source: "B", target: "D", weight: 2 }, { source: "B", target: "E", weight: 1 },
        { source: "C", target: "F", weight: 4 }, { source: "E", target: "F", weight: 2 }
      ]
    },
    expectedSolution: ["A", "C", "F"],
    learningOutcomes: ["Understand A* logic"],
    hints: [
      "In this variation, the f(n) score is pre-calculated for you representing the estimated total optimal cost. f(n) = g(n) + h(n).",
      "From Start Node A (f=5), evaluate neighbors B and C. C natively retains f=5, creating a consistent optimal trajectory directly to F (f=5)."
    ]
  },
  {
    id: "astar-2",
    algorithmType: "astar",
    levelNumber: 2,
    title: "Mountain Pass",
    description: "Navigate through weighted mountains to find G.",
    difficulty: "Medium",
    intro: {
        title: "Weighted A*",
        description: "Terrain costs matter.",
        complexity: "O(E log V)",
        realWorldUse: "Logistics",
        learnPoints: ["Weighted optimization"]
    },
    data: {
      startNode: "A",
      endNode: "G",
      nodes: [
        { id: "A", x: 200, y: 50, f: 7 }, { id: "B", x: 100, y: 150, f: 8 },
        { id: "C", x: 300, y: 150, f: 5 }, { id: "D", x: 50, y: 250, f: 10 },
        { id: "E", x: 150, y: 250, f: 5 }, { id: "F", x: 300, y: 250, f: 6 },
        { id: "G", x: 300, y: 350, f: 6 }
      ],
      edges: [
        { source: "A", target: "B", weight: 2 }, { source: "A", target: "C", weight: 1 },
        { source: "B", target: "D", weight: 3 }, { source: "B", target: "E", weight: 1 },
        { source: "C", target: "F", weight: 4 }, { source: "E", target: "G", weight: 3 },
        { source: "F", target: "G", weight: 1 }
      ]
    },
    expectedSolution: ["A", "C", "F", "G"],
    learningOutcomes: ["Distance-based optimization"],
    hints: [
      "The f(n) scores are mapped. C (f=5) initially looks better than B (f=8). From C, we must traverse the mountain edge to F (f=6) and finally G (f=6).",
      "If you expanded towards E (f=5), you would find the edge to G is heavy (weight 3), proving that heuristic estimations f(n) seamlessly guide you through C instead of B!"
    ]
  }
];

// N-Queens Levels
export const nqueensLevels: Level[] = [
  {
    id: "nqueens-1",
    algorithmType: "nqueens",
    levelNumber: 1,
    title: "Four Queens Challenge",
    description: "Place 4 queens on a 4x4 board.",
    difficulty: "Easy",
    intro: {
      title: "N-Queens",
      description: "Backtracking challenge.",
      complexity: "O(N!)",
      realWorldUse: "Constraint solving",
      learnPoints: ["State search"]
    },
    data: { boardSize: 4 },
    expectedSolution: ["1", "3", "0", "2"], // Store as strings for consistency
    learningOutcomes: ["Understand backtracking"],
    hints: [
      "Implement a state-space tree traversal. Each row layer represents a decision depth. You validate board safety constraints O(N) by checking if `columns[c] == true`, `diagonals1[r+c] == true`, or `diagonals2[r-c+N-1] == true`.",
      "When a conflict is detected at `board[r][c]`, prune the recursion immediately. Do not extend invalid intermediate states. If row `i` has no valid columns, propagate the failure back to `i-1` and iteratively increment its column."
    ]
  },
  {
    id: "nqueens-2",
    algorithmType: "nqueens",
    levelNumber: 2,
    title: "The Grand Council",
    description: "Place 8 queens on an 8x8 board.",
    difficulty: "Hard",
    intro: { 
      title: "8-Queens",
      description: "Large scale backtracking.",
      complexity: "O(N!)",
      realWorldUse: "Scheduling",
      learnPoints: ["Search space"]
    },
    data: { boardSize: 8 },
    expectedSolution: ["0", "4", "7", "5", "2", "6", "1", "3"],
    learningOutcomes: ["Handle large search spaces"],
    hints: [
      "For an 8x8 configuration, the unoptimized search space is 8^8. Utilizing combinatorial backtracking drastically scales this down by terminating dead branches. Using bitmasking (e.g. `col_mask | (1 << c)`) optimizes constant factors.",
      "If the algorithm stalls deeply, track the call stack. A failure at depth 7 invariably means the foundational placement at depth 0, 1, or 2 constrained the remaining available safe cells completely zeroing the configuration array."
    ]
  }
];

// Constraint levels (Knapsack & Coloring)
export const constraintLevels: Level[] = [
  {
    id: "knapsack-1",
    algorithmType: "constraint",
    levelNumber: 1,
    title: "Master the Knapsack",
    description: "Select items to maximize value within 10kg.",
    difficulty: "Medium",
    intro: {
      title: "0/1 Knapsack",
      description: "Capacity optimization.",
      complexity: "O(nW)",
      realWorldUse: "Resource allocation",
      learnPoints: ["Optimization tradeoffs"]
    },
    data: {
      capacity: 10,
      items: [
        { id: 'laptop', name: 'Laptop', value: 1000, weight: 5, emoji: '💻' },
        { id: 'book', name: 'Book', value: 100, weight: 2, emoji: '📚' },
        { id: 'headphones', name: 'Headphones', value: 200, weight: 1, emoji: '🎧' },
        { id: 'camera', name: 'Camera', value: 800, weight: 4, emoji: '📷' },
        { id: 'phone', name: 'Phone', value: 600, weight: 2, emoji: '📱' },
      ]
    },
    expectedSolution: ['laptop', 'headphones', 'camera'],
    learningOutcomes: ["Learn value density"],
    hints: [
      "To solve the 0/1 Knapsack problem optimally, employ Dynamic Programming over a simple Greedy heuristic. Define `dp[i][w]` as the maximum value achievable with the first `i` items and weight limit `w`.",
      "While evaluating the Laptop vs. the Camera and Headphones, the state transition equation is `dp[i][w] = Math.max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])`. Density (value/weight ratio) is deceptive for discrete constraints!"
    ]
  },
  {
    id: "knapsack-2",
    algorithmType: "constraint",
    levelNumber: 2,
    title: "Art Gallery Heist",
    description: "Collect artifacts (up to 15kg).",
    difficulty: "Hard",
    intro: {
        title: "Heist Optimization",
        description: "Multiple artifacts, limited space.",
        complexity: "O(nW)",
        realWorldUse: "Portfolio optimization",
        learnPoints: ["Discrete choices"]
    },
    data: {
      capacity: 15,
      items: [
        { id: 'statue', name: 'Golden Statue', value: 5000, weight: 10, emoji: '🗿' },
        { id: 'painting', name: 'Masterpiece', value: 3000, weight: 5, emoji: '🖼️' },
        { id: 'vase', name: 'Ancient Vase', value: 2000, weight: 4, emoji: '🏺' },
        { id: 'mask', name: 'Tribal Mask', value: 1500, weight: 3, emoji: '🎭' },
        { id: 'gem', name: 'Giant Ruby', value: 4000, weight: 6, emoji: '💎' },
      ]
    },
    expectedSolution: ['painting', 'vase', 'gem'],
    learningOutcomes: ["Handle combinatorial search"],
    hints: [
      "A purely bottom-up DP tabulation matrix `T[n][W]` has dimensions 5 x 15. The capacity is high, making the inclusion of the 10kg Statue heavily constrain subsequent artifacts.",
      "Examine the overlapping subproblems. The combination of Painting, Vase, and Gem requires exactly 15kg (5+4+6) and yields 9000, which strictly maxes the `Math.max` capacity comparison. Discard the heavy outlier via branch-and-bound logic."
    ]
  },
  {
    id: "coloring-1",
    algorithmType: "constraint",
    levelNumber: 3,
    title: "Map Coloring Master",
    description: "Color map nodes so neighbors don't match.",
    difficulty: "Hard",
    intro: {
        title: "Graph Coloring",
        description: "Adjacency constraints.",
        complexity: "O(V^2)",
        realWorldUse: "Scheduling",
        learnPoints: ["Chromatic sets"]
    },
    data: {
      nodes: [
        { id: 'A', x: 200, y: 80 }, { id: 'B', x: 350, y: 80 },
        { id: 'C', x: 275, y: 200 }, { id: 'D', x: 425, y: 200 },
        { id: 'E', x: 125, y: 200 },
      ],
      edges: [
        { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
        { source: 'A', target: 'E' }, { source: 'B', target: 'C' },
        { source: 'B', target: 'D' }, { source: 'C', target: 'D' },
        { source: 'C', target: 'E' },
      ]
    },
    expectedSolution: ["A:red", "B:green", "C:blue", "D:red", "E:green"], // Store as strings for consistency
    learningOutcomes: ["Learn adjacency logic"]
  }
];

// Algorithm Worlds Configuration
export const algorithmWorlds: AlgorithmWorld[] = [
  {
    id: "bfs",
    name: "BFS (Breadth-First Search)",
    description: "Explore level by level to find shortest paths",
    icon: "🌊",
    color: "from-green-300 to-green-500",
    levels: bfsLevels,
    unlocked: true
  },
  {
    id: "dfs",
    name: "DFS (Depth-First Search)",
    description: "Go deep to explore all paths and detect cycles",
    icon: "🕳️",
    color: "from-green-300 to-green-500",
    levels: dfsLevels,
    unlocked: true
  },
  {
    id: "astar",
    name: "A* Search",
    description: "Find optimal paths efficiently with heuristics",
    icon: "🎯",
    color: "from-amber-500 to-amber-700",
    levels: astarLevels,
    unlocked: true
  },
  {
    id: "nqueens",
    name: "N-Queens Logic",
    description: "Master constraint satisfaction with backtracking",
    icon: "♛",
    color: "from-pink-500 to-pink-700",
    levels: nqueensLevels,
    unlocked: true
  },
  {
    id: "constraint",
    name: "Constraint Satisfaction",
    description: "Solve real-world optimization and map coloring problems",
    icon: "⚙️",
    color: "from-green-300 to-green-500",
    levels: constraintLevels,
    unlocked: true
  },
  {
    id: "sorting",
    name: "Sorting Algorithms",
    description: "Watch how elements bubble, select, and insert into place",
    icon: "📊",
    color: "from-green-300 to-green-500",
    levels: sortingLevels,
    unlocked: true
  }
];
