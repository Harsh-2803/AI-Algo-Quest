'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronUp, BookOpen, Network, Target, Crown, Zap, BarChart3, Info } from 'lucide-react';

const LEARNING_SECTIONS = [
  {
    id: 'traversal',
    title: 'Graph Traversal (BFS, DFS)',
    icon: <Network className="w-6 h-6 text-green-300" />,
    intro: 'Graph traversal is the process of visiting all vertices in a graph. The two main strategies are Breadth-First and Depth-First.',
    content: (
      <div className="space-y-4 text-slate-300">
        <p>
          <strong className="text-green-300">Breadth-First Search (BFS)</strong> explores the graph layer by layer. Starting from a source node, it visits all neighbors at distance 1, then distance 2, and so on. It uses a <strong className="text-white">Queue</strong> (FIFO) data structure.
        </p>
        <p>
          <strong className="text-green-300">Depth-First Search (DFS)</strong> explores as far as possible along each branch before backtracking. It goes deep into the network until it hits a leaf or a visited node, then returns to the last unexplored junction. It uses a <strong className="text-white">Stack</strong> (LIFO) or recursion.
        </p>
        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
          <h4 className="text-white font-bold mb-2">Key Comparisons:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><span className="text-green-300">Shortest Path:</span> BFS always finds the shortest path in unweighted graphs.</li>
            <li><span className="text-green-300">Memory:</span> DFS usually requires less memory than BFS for wide graphs.</li>
            <li><span className="text-green-300">Use Cases:</span> BFS is used in GPS and networking; DFS is used in puzzle solving and cycle detection.</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'pathfinding',
    title: 'Pathfinding (A* Algorithm)',
    icon: <Target className="w-6 h-6 text-green-300" />,
    intro: 'A* is an informed search algorithm used in map traversal to find the most efficient path from start to goal.',
    content: (
      <div className="space-y-4 text-slate-300">
        <p>
          The <strong className="text-green-300">A* Algorithm</strong> improves upon Dijkstra by using a <strong className="text-white">Heuristic</strong> to guide its search towards the target. It minimizes the function:
        </p>
        <div className="text-center py-4 font-mono text-2xl text-white bg-slate-900/50 rounded-lg border border-green-300/10">
          f(n) = g(n) + h(n)
        </div>
        <ul className="list-disc list-inside space-y-2">
          <li><strong className="text-green-300">g(n):</strong> The actual cost from the start node to the current node.</li>
          <li><strong className="text-green-300">h(n):</strong> The estimated cost from the current node to the goal (The Heuristic).</li>
        </ul>
        <p>
          Common heuristics include <strong className="text-white">Manhattan Distance</strong> (for grid-based movement) and <strong className="text-white">Euclidean Distance</strong> (straight-line distance).
        </p>
      </div>
    )
  },
  {
    id: 'constraint',
    title: 'Constraint Satisfaction (N-Queens)',
    icon: <Crown className="w-6 h-6 text-green-300" />,
    intro: 'Constraint Satisfaction Problems (CSPs) require finding states that meet a set of limitations or rules.',
    content: (
      <div className="space-y-4 text-slate-300">
        <p>
          The <strong className="text-green-300">N-Queens Problem</strong> is a classic CSP. The goal is to place N chess queens on an N×N board such that no two queens threaten each other.
        </p>
        <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
          <h4 className="text-white font-bold mb-2">Rules of Engagement:</h4>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>No two queens in the same <strong className="text-green-300">row</strong>.</li>
            <li>No two queens in the same <strong className="text-green-300">column</strong>.</li>
            <li>No two queens on the same <strong className="text-green-300">diagonal</strong>.</li>
          </ol>
        </div>
        <p>
          We solve this using <strong className="text-white">Backtracking Search</strong>. If a placement leads to a state where no more queens can be legally placed, we Undo (backtrack) and try a different position for the previous queen.
        </p>
      </div>
    )
  },
  {
    id: 'optimization',
    title: 'Combinatorial Optimization',
    icon: <BarChart3 className="w-6 h-6 text-green-300" />,
    intro: 'Optimization involves finding the "best" solution from a finite set of possibilities, often under constraints.',
    content: (
      <div className="space-y-4 text-slate-300">
        <p>
          In the <strong className="text-green-300">Knapsack Problem</strong>, you are given a set of items, each with a weight and a value. You must determine the number of each item to include in a collection so that the total weight is less than a limit and the total value is maximized.
        </p>
        <p>
          <strong className="text-white">0/1 Knapsack:</strong> You either take an item or leave it; you cannot take a fraction of an item. This is often solved using <strong className="text-green-300">Dynamic Programming</strong>, where we build a table of optimal values for smaller capacities.
        </p>
        <p>
          <strong className="text-white">Graph Coloring:</strong> Another optimization challenge where you attempt to color nodes so that no adjacent nodes share the same color, using the minimum number of colors possible (the Chromatic Number).
        </p>
      </div>
    )
  },
  {
    id: 'complexity',
    title: 'Algorithm Complexity Analysis',
    icon: <Info className="w-6 h-6 text-green-300" />,
    intro: 'Understanding how an algorithm scales as the input grows is critical for software engineering.',
    content: (
      <div className="space-y-4 text-slate-300">
        <p>
          <strong className="text-green-300">Big O Notation</strong> describes the upper bound of the growth rate of an algorithm.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <p className="text-green-300 font-bold">O(1)</p>
            <p className="text-xs">Constant Time</p>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <p className="text-green-300 font-bold">O(log n)</p>
            <p className="text-xs">Logarithmic Time</p>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <p className="text-green-300 font-bold">O(n)</p>
            <p className="text-xs">Linear Time</p>
          </div>
          <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <p className="text-green-300 font-bold">O(n²)</p>
            <p className="text-xs">Quadratic Time</p>
          </div>
        </div>
        <p>
          Complexity is measured in <strong className="text-white">Time</strong> (how many operations are performed) and <strong className="text-white">Space</strong> (how much memory is used).
        </p>
      </div>
    )
  }
];

export default function LearningPage() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-green-300 transition-colors mb-12 group">
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Command Center
      </Link>

      <div className="mb-16">
        <h1 className="text-5xl font-black bg-gradient-to-r from-green-300 to-white bg-clip-text text-transparent mb-6 tracking-tighter">
          Learning Content
        </h1>
        <p className="text-xl text-slate-400 font-light leading-relaxed">
          Deep dive into the core concepts powering modern Artificial Intelligence and Computer Science. 
          Understanding these patterns is the first step toward mastering algorithmic thought.
        </p>
      </div>

      <div className="space-y-4">
        {LEARNING_SECTIONS.map((section) => (
          <div 
            key={section.id} 
            className={`glass-panel rounded-2xl overflow-hidden transition-all duration-500 border ${openSection === section.id ? 'border-green-300/30' : 'border-white/5'}`}
          >
            <button 
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-slate-900 border ${openSection === section.id ? 'border-green-300/20' : 'border-white/5'}`}>
                  {section.icon}
                </div>
                <div>
                  <h3 className={`text-xl font-bold transition-colors ${openSection === section.id ? 'text-green-300' : 'text-white'}`}>
                    {section.title}
                  </h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">Detailed Introduction</p>
                </div>
              </div>
              {openSection === section.id ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />}
            </button>
            
            <div 
              className={`transition-all duration-500 ease-in-out ${openSection === section.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
            >
              <div className="p-8 pt-2 border-t border-white/5">
                <p className="text-slate-400 mb-6 font-medium italic border-l-2 border-green-300/30 pl-4">
                  {section.intro}
                </p>
                {section.content}
                <div className="mt-8 flex justify-end">
                  <Link 
                    href="/worlds"
                    className="text-xs font-black uppercase tracking-widest text-green-300 hover:text-white transition-colors"
                  >
                    Launch Interactive Module →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 glass-panel rounded-[2rem] border border-white/5 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-green-300/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="relative z-10 text-center">
          <BookOpen className="w-12 h-12 text-green-300 mx-auto mb-6 opacity-80" />
          <h2 className="text-2xl font-black text-white mb-4">Ready to test your knowledge?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto font-light">
            Theory is only half the battle. Enter the simulation worlds to put these concepts into practice.
          </p>
          <Link href="/worlds" className="inline-block px-10 py-4 bg-green-300/10 border border-green-300/30 rounded-2xl text-green-300 font-black uppercase tracking-widest text-sm hover:bg-green-300/20 transition-all">
            Enter Simulation Worlds
          </Link>
        </div>
      </div>
    </div>
  );
}
