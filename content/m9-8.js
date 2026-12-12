addUnit("m9-8", {
  title: "Linear Graphs and Their Applications",
  course: "Grade 9 Mathematics, Unit 8",
  sections: [
    {h: "Coordinates and plotting", html: `
      <p>An ordered pair (x,y) identifies a point: move x units horizontally, then y units vertically. The horizontal axis is x and the vertical axis is y. A graph displays the relationship between variables.</p>
      <div class="box"><b>Worked example</b><p>Plot (2,3) by moving 2 right and 3 up from the origin.</p></div>`},
    {h: "Linear relationships", html: `
      <p>A linear relationship has a constant rate of change and graphs as a straight line. The form y=mx+c uses slope m and y-intercept c.</p>
      <div class="box"><b>Worked example</b><p>For y=2x+1, the line crosses the y-axis at 1 and rises 2 units for each 1 unit right.</p></div>`},
    {h: "Slope or gradient", html: `
      <p>The slope between distinct points (x₁,y₁) and (x₂,y₂) is (y₂−y₁)/(x₂−x₁). Positive slope rises left to right; negative slope falls; zero slope is horizontal. A vertical line has undefined slope.</p>
      <div class="box"><b>Worked example</b><p>Between (1,2) and (3,6), m=(6−2)/(3−1)=2.</p></div>`},
    {h: "Drawing a straight-line graph", html: `
      <p>Choose at least two convenient x-values, calculate y, plot the resulting points and draw a straight line through them. A third point helps detect arithmetic or plotting errors.</p>
      <div class="box"><b>Worked example</b><p>For y=−x+4, points include (0,4), (2,2) and (4,0).</p></div>`},
    {h: "Intercepts and intersections", html: `
      <p>The x-intercept occurs where y=0; the y-intercept occurs where x=0. The intersection of two line graphs represents a solution common to both equations.</p>
      <div class="box"><b>Worked example</b><p>For y=2x+6, set y=0 to get x=−3; set x=0 to get y=6.</p></div>`},
    {h: "Applications and interpretation", html: `
      <p>Graphs can model distance against time, cost against quantity and other constant-rate situations. Check units and explain what slope and intercept mean in the context.</p>
      <div class="box"><b>Worked example</b><p>A taxi fare y=100+20x has a fixed charge of 100 and adds 20 per kilometre x.</p></div>`},
    {h: "Guided practice and chapter review", html: `
      <p>Attempt these questions in your notebook before opening the answer guide. Show each important step; a final answer without reasoning may hide an error.</p>
      <ol>
      <li>State the key definition or property from this chapter in your own words.</li>
      <li>Solve one routine problem using the main rule or formula.</li>
      <li>Create a second example with different values and solve it.</li>
      <li>Explain one common mistake and how to avoid it.</li>
      <li>Write a short real-life situation in which this chapter's mathematics could be used.</li>
      </ol>
      <details><summary>Study and answer guide</summary>
      <p>Use the worked examples in the lesson as models. Write the formula or property first, substitute values carefully, show intermediate steps, include units where relevant, and check whether the result is reasonable. For proof questions, state each fact and its reason rather than relying on the diagram's appearance.</p></details>
      <p><b>Exam practice:</b> Prepare one definition, one explanation, two worked problems and one reasoning question from every major section. Revisit any item you cannot explain without looking at the notes.</p>`}
  ],
  count: 8,
  quiz: [
    {q: "The slope of y=3x+2 is:", o: ["2", "3", "−3", "5"], a: 1, e: "In y=mx+c, slope is m."},
    {q: "The y-intercept of y=−2x+5 is:", o: ["−2", "2", "5", "−5"], a: 2, e: "Set x=0; y=5."},
    {q: "Slope through (1,2) and (3,6) is:", o: ["1", "2", "3", "4"], a: 1, e: "(6−2)/(3−1)=2."},
    {q: "Which graph represents a linear equation?", o: ["A straight line", "A circle", "A parabola only", "A zigzag"], a: 0, e: "A first-degree relationship graphs as a straight line."},
    {q: "For y=2x+1, when x=3, y=", o: ["5", "6", "7", "8"], a: 2, e: "2×3+1=7."},
    {q: "The x-intercept occurs where:", o: ["x=0", "y=0", "x=y", "slope=0"], a: 1, e: "Points on the x-axis have y-coordinate zero."},
    {q: "A horizontal line has slope:", o: ["Undefined", "1", "0", "−1"], a: 2, e: "There is no vertical change along a horizontal line."},
    {q: "A taxi fare y=100+20x has fixed charge:", o: ["20", "100", "120", "x"], a: 1, e: "The constant term is the fare at zero distance."}
  ]
});
