addUnit("m9-12", {
  title: "Line Bisectors and Angle Bisectors",
  course: "Grade 9 Mathematics, Unit 12",
  sections: [
    {h: "Perpendicular bisector", html: `
      <p>A perpendicular bisector of a segment passes through its midpoint at 90°. Every point on it is equidistant from the segment&#x27;s endpoints, and the converse is also true.</p>
      <div class="box"><b>Worked example</b><p>If P lies on the perpendicular bisector of AB, then PA=PB.</p></div>`},
    {h: "Constructing a perpendicular bisector", html: `
      <p>Set a compass radius greater than half the segment. Draw arcs from each endpoint above and below the segment. Join the arc intersections; the line bisects the segment at right angles.</p>
      <div class="box"><b>Worked example</b><p>The two arc intersections are each equally distant from A and B.</p></div>`},
    {h: "Angle bisector", html: `
      <p>An angle bisector divides an angle into two equal angles. Every point on an angle bisector is equidistant from the two arms of the angle, where distance is measured perpendicularly.</p>
      <div class="box"><b>Worked example</b><p>If ∠ABC=60° and BD bisects it, then ∠ABD=∠DBC=30°.</p></div>`},
    {h: "Constructing an angle bisector", html: `
      <p>From the vertex, draw an arc cutting both arms. From those two cut points, draw equal-radius arcs that intersect inside the angle. Join the vertex to the intersection.</p>
      <div class="box"><b>Worked example</b><p>The construction creates two triangles with matching side information, ensuring equal angles.</p></div>`},
    {h: "Locus", html: `
      <p>A locus is the set of all points satisfying a specified condition. Points equidistant from two fixed points lie on their perpendicular bisector; points equidistant from two intersecting lines lie on the angle bisectors.</p>
      <div class="box"><b>Worked example</b><p>The locus of points 4 cm from a fixed point is a circle of radius 4 cm.</p></div>`},
    {h: "Applications and proof", html: `
      <p>Use the equidistance properties to locate points, construct centres and justify equal lengths or angles. Distinguish distance from a point to a line from distance measured along the line.</p>
      <div class="box"><b>Worked example</b><p>A point on the angle bisector is equally far from both arms, not necessarily equally far from the two endpoints.</p></div>`},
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
    {q: "A perpendicular bisector meets a segment at:", o: ["30°", "45°", "90°", "180°"], a: 2, e: "Perpendicular means a right angle."},
    {q: "A point on the perpendicular bisector of AB is:", o: ["Equidistant from A and B", "Always midpoint", "On AB", "Closer to A"], a: 0, e: "Every point on the perpendicular bisector has equal distances to endpoints."},
    {q: "An angle bisector divides an angle into:", o: ["Two unequal angles", "Two equal angles", "Three angles", "Right angles always"], a: 1, e: "It splits the angle into equal measures."},
    {q: "The locus of points 5 cm from fixed point P is:", o: ["A line", "A circle radius 5 cm", "A triangle", "A ray"], a: 1, e: "All points at fixed distance form a circle."},
    {q: "Distance from a point to a line is measured:", o: ["Along the line", "Perpendicularly", "At any angle", "Only horizontally"], a: 1, e: "The shortest distance is perpendicular."},
    {q: "To construct a perpendicular bisector, compass radius must be:", o: ["Less than half segment", "Exactly zero", "Greater than half segment", "Unrelated"], a: 2, e: "This ensures arcs from both endpoints intersect."},
    {q: "The locus equidistant from two intersecting lines is:", o: ["Their angle bisectors", "A circle", "A parallel line only", "Their intersection only"], a: 0, e: "Points equally distant from the arms lie on angle bisectors."},
    {q: "An angle of 80° bisected gives:", o: ["20° each", "30° each", "40° each", "80° each"], a: 2, e: "80° divided by 2 is 40°."}
  ]
});
