import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function POST(req: NextRequest) {
  try {
    const { code } = await req.json();

    if (!code || code.trim().length < 10) {
      return NextResponse.json({ 
        analysis: null, 
        error: 'Please provide some code to analyze.' 
      });
    }

    if (!GEMINI_API_KEY) {
      // Offline fallback semantic analysis
      const textCode = code.toLowerCase();
      
      let algName = "Generic Script";
      let exp = "This code fragment structurally resembles standard imperative logic. It executes sequential operations but lacks distinct advanced algorithmic paradigms.";
      let time = "O(n) generally assumed";
      let space = "O(1) temporary variables";
      let use = "General scripting, data formatting, sequential processing.";
      let steps = ["Memory allocation", "Data iteration/processing", "Result return/output"];
      let improvements = ["Consider abstracting into modular functions", "Evaluate edge cases involving null payloads"];

      if (textCode.includes('for') && textCode.includes('swap') && textCode.includes('- 1')) {
        algName = "Bubble Sort (Detected Offline)";
        exp = "The code likely implements Bubble Sort by utilizing nested iteration. It sequentially assesses adjacent elements, continually swapping inversion pairs to propagate the localized maximum to the structural boundary.";
        time = "O(N²)";
        space = "O(1)";
        use = "Educational illustrations, minor ad-hoc list operations.";
        steps = ["Iterate array elements", "Compare adjacent pointers", "Swap values if structurally misaligned"];
        improvements = ["Implement a 'swapped' boolean flag to break execution early", "Replace with a structurally faster N_log_N algorithm like Mergesort for scale"];
      } else if (textCode.includes('dfs') || (textCode.includes('stack') && textCode.includes('pop'))) {
        algName = "Depth-First Traverse / Search";
        exp = "This resembles Depth First Search. It exploits a LIFO context—either explicitly via stack arrays or implicitly via system call stack recursion—to pierce down paths deeply before unwinding horizontally.";
        time = "O(V + E)";
        space = "O(h) where h equals maximum graph trajectory depth";
        use = "Topological sorting, maze traversal, strong component parsing.";
        steps = ["Push vertex to contextual stack", "Designate memory footprint as 'visited'", "Iteratively expand unvisited lateral edges"];
        improvements = ["Guard recursion to avoid StackOverflowError", "Check isolated graph clusters intentionally if disconnected"];
      } else if (textCode.includes('bfs') || (textCode.includes('queue') && textCode.includes('shift'))) {
        algName = "Breadth-First Traverse / Search";
        exp = "The code aligns tightly with Breadth First Search parameters. Iterating over a FIFO queue guarantees that proximity boundaries expand identically, assuring optimal short paths on unweighted network grids.";
        time = "O(V + E)";
        space = "O(w) where w represents maximum tier width";
        use = "Peer-to-peer data flooding, shortest non-weighted pathing, GPS node exploration.";
        steps = ["Initialize origin node locally", "Queue origin into FIFO structure", "Resolve layer boundaries iteratively"];
        improvements = ["Optimize array 'shift()' ops (which are O(N) natively in JS) via true linked lists", "Utilize bi-directional search for intense scales"];
      } else if (textCode.includes('if') && textCode.includes('return') && textCode.includes('(') && textCode.includes(')')) {
        algName = "Recursive Function";
        exp = "The script demonstrates functional recursion. Characterized by invoking a local scope copy of itself to process structurally smaller subproblems until colliding with an explicit base termination case.";
        time = "Varies massively explicitly defined by recurrence relations";
        space = "O(recursion depth) directly utilizing call stack frames";
        use = "Mathematical theorems (Fibonacci, Tower of Hanoi), Tree traversals, dynamic state parsing.";
        steps = ["Evaluate Base terminating condition", "Extract localized operation matrix", "Execute recursive call shifting bounds"];
        improvements = ["Memoize intermediate overlapping responses to mitigate O(2^N) explosions", "Attempt restructuring via bottom-up dynamic loops to flatten call stack constraints"];
      }
      
      return NextResponse.json({
        analysis: {
          algorithmName: algName,
          explanation: exp,
          timeComplexity: time,
          spaceComplexity: space,
          realWorldUse: use,
          keySteps: steps,
          improvements: improvements
        }
      });
    }

    const prompt = `Analyze this code and identify the algorithm. Respond with ONLY a JSON object (no markdown):
{
  "algorithmName": "name of algorithm",
  "explanation": "2-3 sentence explanation of how it works",
  "timeComplexity": "Big-O time",
  "spaceComplexity": "Big-O space",
  "realWorldUse": "2-3 real world applications",
  "keySteps": ["step 1", "step 2", "step 3"],
  "improvements": ["suggestion 1", "suggestion 2"]
}

Code to analyze:
\`\`\`
${code.slice(0, 3000)}
\`\`\``;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 800 }
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'AI analysis failed. Please try again.' });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    try {
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const analysis = JSON.parse(jsonMatch?.[0] || '{}');
      return NextResponse.json({ analysis });
    } catch {
      return NextResponse.json({ analysis: { explanation: text, algorithmName: 'Analysis Complete' } });
    }
  } catch (error) {
    console.error('AI Explainer error:', error);
    return NextResponse.json({ error: 'Analysis failed. Please try again.' });
  }
}
