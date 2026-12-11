addUnit("c10-1", {
  title: "Programming Techniques",
  course: "Grade 10 Computer, Unit 1",
  sections: [
    {h: "Understanding the problem", html: `
      <p>Before writing any program, you must understand the problem. A <span class="key">problem</span> is a situation where you know what you start with and what you want to end up with, but not yet how to get there.</p>
      <p>Break it down with <span class="key">problem analysis</span>. Ask three questions: what is the input, what is the output, and what steps turn one into the other?</p>
      <div class="box"><p><b>Example: area of a rectangle</b></p>
      <p>Input: length and width. Output: area. Process: multiply length by width.</p></div>
      <p>Next, plan the solution. Often there is more than one way to solve a problem. These are <span class="key">candidate solutions</span>. Compare them and select the best one using simple criteria: it gives correct results, it takes fewer steps, it is easy to understand, and it uses little memory.</p>`},
    {h: "Algorithms", html: `
      <p>An <span class="key">algorithm</span> is a finite list of clear steps that solves a problem. You already use algorithms in daily life, like a recipe or the steps to make tea.</p>
      <p>A good algorithm has a start and an end, clear steps with no confusion, defined input and output, and every step must be possible to carry out.</p>
      <div class="box"><p><b>Algorithm: find the larger of two numbers</b></p>
      <pre><code>1. Start
2. Read numbers a and b
3. If a is greater than b, print a
   Otherwise, print b
4. Stop</code></pre></div>
      <p>Algorithms are compared by <span class="key">efficiency</span>. Two things are measured: how many steps it takes (time) and how much memory it needs (space). If two algorithms give the same answer, the one that uses fewer steps and less memory is better.</p>`},
    {h: "Flowcharts", html: `
      <p>A <span class="key">flowchart</span> shows an algorithm as a diagram. Shapes represent the kind of step and arrows show the order. Flowcharts make the logic easy to see and to check before you write any code.</p>
      <table>
        <tr><th>Shape</th><th>Meaning</th></tr>
        <tr><td>Oval</td><td>Start or end</td></tr>
        <tr><td>Rectangle</td><td>Process, such as a calculation</td></tr>
        <tr><td>Parallelogram</td><td>Input or output</td></tr>
        <tr><td>Diamond</td><td>Decision, with yes and no paths</td></tr>
        <tr><td>Arrow</td><td>Direction of flow</td></tr>
        <tr><td>Small circle</td><td>Connector, joining parts of a flowchart</td></tr>
      </table>
      <p>Rules for a clear flowchart: begin with one Start, finish with one End, flow from top to bottom and left to right, and keep each shape to one idea.</p>`},
    {h: "1.1 — Worked examples and practice", html: `
      <p><b>Problem:</b> Calculate the average of three marks. Input: three marks. Process: add them and divide by three. Output: average. Assume each mark is between 0 and 100.</p>
      <p><b>Planning:</b> Identify inputs, outputs, constraints and steps before coding. Candidate solutions are alternative approaches. For example, finding the largest of three numbers by sorting them or by comparing them directly. Direct comparison needs no full sorting.</p>
      <p><b>Practice:</b> Identify input, process and output for converting hours into minutes.</p>
      <details><summary>Check answer</summary>Input: hours; process: multiply by 60; output: minutes.</details>`},
    {h: "1.2 — Algorithms: worked examples", html: `
      <p>Algorithms guide implementation, testing and communication. Correctness comes first; time and memory requirements may involve trade-offs.</p>
      <div class="box"><b>Even or odd</b><pre>Start
Read n
If n mod 2 = 0, print Even
Otherwise print Odd
Stop</pre><p>For n = 7, the remainder is 1, so the output is Odd.</p></div>
      <div class="box"><b>Average of three numbers</b><pre>Start
Read a, b, c
avg = (a + b + c) / 3
Print avg
Stop</pre></div>
      <p><b>Practice:</b> Write an algorithm to calculate the perimeter of a rectangle.</p><details><summary>Model answer</summary>Start; read length and width; calculate 2 × (length + width); print perimeter; stop.</details>`},
    {h: "1.3 — Worked flowcharts", html: `
      <p>Use a terminator for start and stop, parallelograms for input/output, rectangles for calculations and diamonds for decisions. Label decision branches and connect steps with arrows.</p>
      <svg viewBox="0 0 320 320" width="100%" style="max-width:340px" role="img" aria-label="Flowchart for adding two numbers">
      <g fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="160" cy="25" rx="55" ry="18"/><path d="M160 43V65l-5-7m5 7 5-7"/><polygon points="90,70 245,70 230,110 75,110"/><path d="M160 110V135l-5-7m5 7 5-7"/><rect x="85" y="140" width="150" height="40"/><path d="M160 180V205l-5-7m5 7 5-7"/><polygon points="90,210 245,210 230,250 75,250"/><path d="M160 250V275l-5-7m5 7 5-7"/><ellipse cx="160" cy="298" rx="55" ry="18"/></g>
      <g fill="currentColor" text-anchor="middle" font-size="14"><text x="160" y="30">Start</text><text x="160" y="95">Read a, b</text><text x="160" y="165">sum = a + b</text><text x="160" y="235">Print sum</text><text x="160" y="303">Stop</text></g></svg>
      <p><b>Decision example:</b> Read n → decision: n mod 2 = 0? → Yes: print Even; No: print Odd → both branches join at Stop.</p>
      <p><b>Practice:</b> Draw a flowchart to find the larger of two numbers.</p><details><summary>Model answer</summary>Start → read a and b → diamond: a &gt; b? → Yes: print a; No: print b → Stop. Equal inputs correctly produce their common value.</details>`},
    {h: "Chapter revision and written practice", html: `
      <p><b>Short questions</b></p><ol><li>Define problem analysis.</li><li>What are candidate solutions?</li><li>Distinguish time efficiency and space efficiency.</li><li>Why are flowcharts useful?</li></ol>
      <details><summary>Model answers</summary><ol><li>Identifying inputs, required outputs, constraints and processing steps.</li><li>Alternative ways to solve the same problem.</li><li>Time concerns work or execution time; space concerns memory.</li><li>They make the sequence and decisions visible and help detect logical mistakes.</li></ol></details>
      <p><b>Long questions</b></p><ol><li>Explain the steps of problem solving with an example.</li><li>Describe the characteristics of a good algorithm and write one to find the largest of three numbers.</li><li>Explain six flowchart symbols and draw a flowchart to calculate a rectangle's area.</li></ol>
      <details><summary>Answer guide</summary><p>1. Define the problem, analyze inputs and outputs, plan alternatives, compare and select, then test the solution. Use the average example above.</p><p>2. Clear, finite, executable steps with defined inputs and outputs. Read a, b, c; set max = a; if b &gt; max set max = b; if c &gt; max set max = c; print max; stop.</p><p>3. Use the symbol table above. Start → input length and width → calculate area = length × width → output area → stop.</p></details>`}
  ],
  count: 10,
  quiz: [
    {q: "What are the three questions of problem analysis?", o: ["Who, when, where", "Input, output, process", "Start, stop, repeat", "Hardware, software, data"], a: 1,
     e: "Analysis asks what goes in (input), what must come out (output) and what steps connect them (process)."},
    {q: "Which of these best describes an algorithm?", o: ["A programming language", "A finite list of clear steps that solves a problem", "A type of computer", "A drawing of a circuit"], a: 1,
     e: "An algorithm is a finite, clear sequence of steps. It is not tied to any one language."},
    {q: "Two algorithms give the same correct answer. Which one is better?", o: ["The longer one", "The one with fewer steps and less memory", "The one written first", "The one with more comments"], a: 1,
     e: "When results are equal, efficiency decides: fewer steps (time) and less memory (space)."},
    {q: "Which flowchart shape shows a decision?", o: ["Oval", "Rectangle", "Parallelogram", "Diamond"], a: 3,
     e: "A diamond asks a yes or no question and has two paths coming out of it."},
    {q: "Which shape is used for input or output?", o: ["Parallelogram", "Diamond", "Oval", "Arrow"], a: 0,
     e: "The parallelogram is for reading data in or showing results out."},
    {q: "Which shape marks the start and end of a flowchart?", o: ["Rectangle", "Oval", "Diamond", "Circle"], a: 1,
     e: "The oval, also called the terminator, marks where the flowchart begins and ends."},
    {q: "Different possible ways to solve the same problem are called:", o: ["Errors", "Candidate solutions", "Input", "Symbols"], a: 1,
     e: "Candidate solutions are the options you compare before selecting the best one."},
    {q: "A rectangle in a flowchart usually shows:", o: ["A decision", "Start of the program", "A process such as a calculation", "Input from the user"], a: 2,
     e: "Rectangles show processing steps, like adding two numbers."},
    {q: "Which is NOT a feature of a good algorithm?", o: ["It is finite", "Its steps are clear", "It never ends", "It has a defined output"], a: 2,
     e: "An algorithm must end after a finite number of steps. One that never ends is not a valid algorithm."},
    {q: "What do arrows show in a flowchart?", o: ["The type of data", "The direction of flow", "The size of the program", "The programmer’s name"], a: 1,
     e: "Arrows connect the shapes and show the order in which steps happen."},
    {q: "Which question belongs to problem analysis?", o: ["What output do we need?", "Which font looks best?", "Who bought the computer?", "How loud is the keyboard?"], a: 0,
     e: "Analysis is about inputs, outputs and the process between them."},
    {q: "What is the output of: read a and b, if a is greater than b print a, else print b?", o: ["The smaller number", "The larger number", "The sum", "Nothing"], a: 1,
     e: "It prints a when a is bigger, otherwise b, so it always prints the larger of the two."},
    {q: "Why draw a flowchart before writing code?", o: ["To make the program run faster", "To see and check the logic first", "Because computers need pictures", "To save memory"], a: 1,
     e: "A flowchart lets you spot mistakes in the logic before spending time on code."},
    {q: "How many exits does a decision diamond usually have?", o: ["One", "Two", "Three", "None"], a: 1,
     e: "A decision asks yes or no, so there is one path for each answer."},
    {q: "An algorithm that is unambiguous has steps that:", o: ["Are very long", "Each have only one clear meaning", "Use difficult words", "Can be skipped"], a: 1,
     e: "Unambiguous means no step can be understood in two different ways."},
    {q: "Which of these is an everyday example of an algorithm?", o: ["A photograph", "The steps of a recipe", "A television", "A pen"], a: 1,
     e: "A recipe is a clear list of steps with a start, an end and a result."},
    {q: "In problem analysis, the “process” is:", o: ["The data you type in", "The result on screen", "The steps that turn input into output", "The name of the program"], a: 2,
     e: "Input goes in, the process works on it, and output comes out."},
    {q: "Which is a good reason to select one candidate solution over another?", o: ["It has more steps", "It gives correct results in fewer steps", "It is harder to read", "It uses more memory"], a: 1,
     e: "Among correct solutions, prefer the faster, simpler one that uses less memory."},
    {q: "What is the small circle in a flowchart used for?", o: ["Start of the program", "Decisions", "Joining parts of a flowchart", "Output"], a: 2,
     e: "A connector links one part of a flowchart to another, for example across pages."},
    {q: "What should you do first when solving a problem with a computer?", o: ["Write the code", "Understand the problem", "Test the program", "Print the results"], a: 1,
     e: "You cannot plan a good solution until you understand what the problem asks."}
  ]
});
