addUnit("m9-9", {
  title: "Introduction to Coordinate Geometry",
  course: "Grade 9 Mathematics, Unit 9",
  sections: [
    {h: "Cartesian plane", html: `
      <p>Two perpendicular number lines form the Cartesian plane. Their intersection is the origin (0,0). The x-coordinate is written first and the y-coordinate second.</p>
      <div class="box"><b>Worked example</b><p>The point (−2,3) is 2 units left and 3 units above the origin.</p></div>`},
    {h: "Quadrants and signs", html: `
      <p>The axes divide the plane into four quadrants. Quadrant I has (+,+), II has (−,+), III has (−,−), and IV has (+,−). Points on an axis are not in a quadrant.</p>
      <div class="box"><b>Worked example</b><p>Point (4,−1) lies in Quadrant IV.</p></div>`},
    {h: "Distance between points", html: `
      <p>For points (x₁,y₁) and (x₂,y₂), distance d=√[(x₂−x₁)²+(y₂−y₁)²]. This follows from Pythagoras&#x27; theorem applied to horizontal and vertical changes.</p>
      <div class="box"><b>Worked example</b><p>Distance between (1,2) and (4,6) is √(3²+4²)=5 units.</p></div>`},
    {h: "Midpoint formula", html: `
      <p>The midpoint of a segment averages the x-coordinates and averages the y-coordinates: M=((x₁+x₂)/2,(y₁+y₂)/2). It lies halfway between the endpoints.</p>
      <div class="box"><b>Worked example</b><p>Midpoint of (−2,4) and (6,2) is (2,3).</p></div>`},
    {h: "Section and slope", html: `
      <p>A point dividing a segment internally in ratio m:n can be found by weighted averages: ((m x₂+n x₁)/(m+n), (m y₂+n y₁)/(m+n)) when AP:PB=m:n. The slope formula describes the line&#x27;s inclination.</p>
      <div class="box"><b>Worked example</b><p>The midpoint is the special case m=n=1.</p></div>`},
    {h: "Geometric applications", html: `
      <p>Coordinate geometry turns geometric facts into calculations. To test whether a triangle is isosceles, compare side lengths; to test a right angle, use slopes or the converse of Pythagoras where appropriate.</p>
      <div class="box"><b>Worked example</b><p>For vertices (0,0), (3,0), (0,4), side lengths are 3,4,5, so the triangle is right-angled.</p></div>`},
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
    {q: "The origin is:", o: ["(1,1)", "(0,0)", "(0,1)", "(1,0)"], a: 1, e: "The axes meet at (0,0)."},
    {q: "Point (−2,3) lies in:", o: ["I", "II", "III", "IV"], a: 1, e: "Negative x and positive y indicate Quadrant II."},
    {q: "Distance between (0,0) and (3,4) is:", o: ["4", "5", "6", "7"], a: 1, e: "√(3²+4²)=5."},
    {q: "Midpoint of (2,4) and (6,8) is:", o: ["(4,6)", "(8,12)", "(2,2)", "(3,4)"], a: 0, e: "Average each coordinate."},
    {q: "Point (4,−1) lies in:", o: ["I", "II", "III", "IV"], a: 3, e: "Positive x and negative y indicate Quadrant IV."},
    {q: "The distance formula comes from:", o: ["Area theorem", "Pythagoras' theorem", "Ratio theorem", "Angle sum"], a: 1, e: "Horizontal and vertical differences form a right triangle."},
    {q: "Midpoint x-coordinate is:", o: ["Product of x values", "Sum of x values divided by 2", "Difference of y values", "Always zero"], a: 1, e: "Average the endpoint x-coordinates."},
    {q: "A point on an axis belongs to:", o: ["Two quadrants", "One quadrant", "No quadrant", "Quadrant I"], a: 2, e: "Axes are boundaries, not parts of a quadrant."}
  ]
});
