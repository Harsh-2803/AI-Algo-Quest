import { NextRequest, NextResponse } from 'next/server';

const HF_TOKEN = process.env.HUGGINGFACE_TOKEN || '';
const MODEL_ID = 'facebook/bart-large-cnn';
const API_URL = `https://api-inference.huggingface.co/models/${MODEL_ID}`;

export async function POST(req: NextRequest) {
  try {
    const { algorithm, description } = await req.json();

    if (!HF_TOKEN) {
      // High-quality static fallback for demo
      const fallbacks: Record<string, string> = {
        'BFS': 'BFS is a fundamental graph traversal algorithm that explores all neighbor nodes at the present depth before moving on to nodes at the next depth level. It is optimal for finding the shortest path in unweighted graphs.',
        'DFS': 'DFS explores as far as possible along each branch before backtracking. It is highly efficient for topological sorting, cycle detection, and solving puzzles like mazes where you need to explore full paths.',
        'A*': 'A* is an informed search algorithm that uses heuristics to improve pathfinding efficiency. It balances the cost already incurred (g) with an estimated cost to the goal (h), making it a standard in game AI.',
        'Sorting': 'Sorting algorithms like Bubble and Selection sort are foundations of data organization. While simpler algorithms have O(n²) complexity, they illustrate the core principles of comparison and swapping.',
        'Backtracking': 'Backtracking is a refined brute-force approach that builds solutions incrementally and abandons paths as soon as they are determined to be invalid, drastically reducing the search space.'
      };

      const insight = fallbacks[algorithm] || "Algorithms are the blueprints of efficient computation. Modern AI relies on these basic structures to solve complex real-world problems through logic and optimization.";
      
      return NextResponse.json({ insight });
    }

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `Summarize this algorithm concept for a student: ${description}`,
        parameters: {
          max_length: 100,
          min_length: 30,
          do_sample: false,
        }
      }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error('Hugging Face Inference Error:', errorData);
        // Fallback to static if API fails
        return NextResponse.json({ insight: "This algorithm represents a key pillar of computer science, enabling efficient data processing and intelligent decision-making in complex systems." });
    }

    const result = await response.json();
    const insight = result[0]?.summary_text || "Deep learning models suggest this algorithm is essential for optimizing complex search spaces and improving computational efficiency.";

    return NextResponse.json({ insight });
  } catch (error) {
    console.error('AI Insights error:', error);
    return NextResponse.json({ insight: "Insights are currently being re-calculated by our neural processors. Stay tuned!" });
  }
}
