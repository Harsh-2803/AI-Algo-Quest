import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const { messages, context } = await req.json();

    if (!GEMINI_API_KEY) {
      // Advanced Offline Fallback Logic for Algo-Learn
      const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      let reply = '';

      if (lastMessage.includes('bfs') || lastMessage.includes('breadth')) {
        reply = "BFS (Breadth-First Search) guarantees the shortest path on unweighted graphs by exploring the adjacency layers topologically. It utilizes a FIFO queue, resulting in O(V+E) time complexity. Ensure you maintain a visited set to avoid cycles!";
      } else if (lastMessage.includes('dfs') || lastMessage.includes('depth')) {
        reply = "DFS (Depth-First Search) operates via a LIFO stack (or recursion) to explore paths exhaustively until exhaustion or a target is found. It's excellent for cycle detection, topological sorting, and maze traversal. Time: O(V+E), Space: O(V) for the call stack.";
      } else if (lastMessage.includes('a*') || lastMessage.includes('astar') || lastMessage.includes('navigator')) {
        reply = "A* Search utilizes a priority queue driven by f(n) = g(n) + h(n), where g is the exact cost and h is an admissible heuristic (e.g., Manhattan distance). It guarantees the optimal path faster than Dijkstra's by pruning obviously suboptimal paths heuristically.";
      } else if (lastMessage.includes('queen') || lastMessage.includes('backtrack')) {
        reply = "N-Queens optimally utilizes Backtracking. You build the solution iteratively down a state-space tree. If placement at board[i][j] violates constraints (row, col, diagonal checks), you immediately prune the subtree and unravel the call stack to explore lateral options.";
      } else if (lastMessage.includes('knapsack') || lastMessage.includes('dp') || lastMessage.includes('dynamic')) {
        reply = "The 0/1 Knapsack is purely evaluated through Dynamic Programming because the overlapping subproblems scale exponentially. `dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])` tabulates the mathematically maximal value without brute-forcing 2^N combinations.";
      } else if (lastMessage.includes('greedy')) {
        reply = "A Greedy Approach makes locally optimal decisions at every step targeting a global optimum. However, fractional problems suit greedy algorithms, while discrete integers (like 0/1 constraints) cause greedy heuristics to fail, necessitating Dynamic Programming.";
      } else if (lastMessage.includes('sort') && (lastMessage.includes('bubble') || lastMessage.includes('selection'))) {
        reply = "Bubble and Selection structures operate in continuous O(N²) time. Bubble bubbles up larger values structurally, whereas Selection iteratively scans for the absolute minimum. Contrast this with algorithms like Quick Sort or Merge Sort which operate globally in O(N log N) time via divide and conquer.";
      } else if (lastMessage.includes('graph') || lastMessage.includes('node') || lastMessage.includes('edge')) {
        reply = "Graphs are non-linear data structures represented by Vertices (Nodes) and Edges. Use an Adjacency Matrix for dense graphs (O(1) edge lookup but O(V²) space) and an Adjacency List for sparse graphs (O(V+E) traversal). Traversals fundamentally pivot on correctly isolating state loops.";
      } else if (lastMessage.includes('tree') || lastMessage.includes('binary')) {
        reply = "A Tree is a directed acyclic graph. In Binary Trees, operations scale logarithmically O(log N) if balanced natively (e.g. Red-Black or AVL). In-Order, Pre-Order, and Post-Order traversals execute elegantly via DFS recursion mechanics.";
      } else if (lastMessage.includes('time') || lastMessage.includes('space') || lastMessage.includes('complexity') || lastMessage.includes('big o')) {
        reply = "Big O Notation establishes functional upper bounds. O(1) implies constant lookup, O(log N) means halving data (Binary Search), O(N) is linear scans, O(N log N) is optimal sorting, O(N²) implies nested operations, and O(2^N) is unoptimized brute force recursion.";
      } else if (lastMessage.includes('recursive') || lastMessage.includes('recursion')) {
        reply = "Recursion implies self-referential function executions. Make absolutely sure you define a base case terminal condition; otherwise, the runtime stack explodes resulting in a StackOverflowError. Tail-call optimization can alleviate deep recursive overhead in some architectures.";
      } else if (lastMessage.includes('pointer') || lastMessage.includes('memory') || lastMessage.includes('struct')) {
        reply = "Memory manipulation relies on allocating dynamic structures carefully. Pointers map the hardware addressing, vital for LinkedLists or Graph representations. Be extremely meticulous about freeing untracked variables to avoid catastrophic memory leaks during algorithm executions.";
      } else if (lastMessage.includes('hello') || lastMessage.includes('hi')) {
        reply = "Greetings! I am the Algo-Learn Architect. Whether you are seeking insights on LIFO implementations, dynamic programming paradigms, or combinatorial heuristics... I am fully loaded and ready to navigate complex states. State your query.";
      } else if (lastMessage.includes('help') || lastMessage.includes('stuck') || lastMessage.includes('error')) {
        reply = "If an algorithm stalls, step back and evaluate the invariant. Are your pointers crossing? Is the base case configured correctly? Trace the state matrix sequentially with a small N before escalating to larger limits.";
      } else {
        reply = "Fascinating context. As an Algo-Learn guide, I encourage deeper analysis. To fully resolve your algorithmic inquiry, refine your context parameters. Ask me directly about DFS, A* specifics, Dynamic Programming tradeoffs, Time Complexities, or Graph Traversals.";
      }

      return NextResponse.json({ reply });
    }

    const systemPrompt = `You are the lead AI Guide for "Algo-Learn" - a premium gamified algorithm learning platform. 
Your goal is to explain complex computer science concepts with absolute clarity, using 3-5 sentences of high-quality, engaging content.
You know everything about:
- Breadth Finder (BFS): Level-by-level exploration, shortest paths, queue mechanisms.
- Deep Diver (DFS): Path exploration, backtracking, stack/recursion, cycle detection.
- Smart Navigator (A*): Heuristics, f = g + h, efficient pathfinding.
- Queen Master (Backtracking): Constraint satisfaction, pruning search spaces.
- Optimization Expert (Knapsack/Coloring): Value density, greedy vs optimal, adjacency constraints.
- The Organizer (Sorting): Bubble Sort, Selection Sort, Insertion Sort mechanics.

Tone: Professional, expert, encouraging, and slightly futuristic/game-like.
Emojis: Use 1-2 relevant emojis to keep it visual.
Feedback: If a user asks for a hint, don't just give the answer; explain the *logic* they should look for (e.g., "Look at the neighbors of Node B first...").`;

    const contents = [
      {
        role: 'user',
        parts: [{ text: systemPrompt }]
      },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }))
    ];

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 512,
        }
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini API error:', err);
      return NextResponse.json({ reply: "I'm having trouble connecting right now. Try asking me about BFS, DFS, or any algorithm you're working on!" });
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I could not generate a response. Please try again.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('AI Chat error:', error);
    return NextResponse.json({ reply: "Oops! Something went wrong. Ask me about any algorithm and I'll help!" });
  }
}
