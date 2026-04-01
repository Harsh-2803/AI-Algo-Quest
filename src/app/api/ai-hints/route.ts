import { NextRequest, NextResponse } from 'next/server';

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function POST(req: NextRequest) {
  try {
    const { algorithm, level, current_progress } = await req.json();

    if (!GROQ_API_KEY) {
      // High-speed static fallback for demo
      const fallbacks: Record<string, string[]> = {
        'Breadth Finder': [
          '⚡ BFS expands like a flood. Check all neighbors at depth 1 before depth 2!',
          "⚡ Don't forget that a Queue is your engine here. FIFO: First In, First Out.",
          '⚡ Distance from start to any node in unweighted BFS is always minimized.'
        ],
        'Deep Diver': [
          '⚡ DFS is a explorer—plunge deep! Use a Stack to track your descent.',
          '⚡ If you hit a dead end, backtrack to the last node with unvisited neighbors.',
          '⚡ Cycles can be tricky. Keep a "visited" set to avoid infinite loops!'
        ],
        'Smart Navigator': [
          '⚡ A* is about balance. g(n) + h(n) = f(n). Prioritize low f-values.',
          '⚡ Your heuristic should be "admissible"—it must never over-estimate the cost.',
          '⚡ If h(n) = 0, A* behaves exactly like Dijkstra. Heuristics are the key!'
        ]
      };

      const world_hints = fallbacks[algorithm] || [
        "⚡ Logic is your best friend in this algorithm world. Try small steps!",
        "⚡ Efficiency often comes from pruning the search space. Think ahead.",
        "⚡ Every great solution started as a failed attempt. Keep debugging!"
      ];
      
      const hint = world_hints[Math.floor(Math.random() * world_hints.length)];

      return NextResponse.json({ hint });
    }

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          {
            role: 'system',
            content: 'You are a lightning-fast AI Mentor for an algorithm game. Provide a one-sentence, HIGHLY actionable "Lightning Hint" (prefix with ⚡) for a student. Keep it technical yet encouraging. Max 20 words.'
          },
          {
            role: 'user',
            content: `The student is in the world: ${algorithm}, level: ${level}. Current progress: ${current_progress}`
          }
        ],
        temperature: 0.5,
        max_tokens: 60,
      }),
    });

    if (!response.ok) {
        return NextResponse.json({ hint: "⚡ Think about the core data structure: it's often the engine behind the algorithm's efficiency!" });
    }

    const result = await response.json();
    const hint = result.choices?.[0]?.message?.content || "⚡ Keep pushing through; the logic will eventually click!";

    return NextResponse.json({ hint });
  } catch (error) {
    console.error('AI Hints error:', error);
    return NextResponse.json({ hint: "⚡ Neural link slightly unstable. Try focusing on the node neighbors!" });
  }
}
