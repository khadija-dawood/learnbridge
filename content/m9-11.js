addUnit("m9-11", {
  title: "Parallelograms and Triangles",
  course: "Grade 9 Mathematics, Unit 11",
  sections: [
    {h: "Parallelogram properties", html: `
      <p>A parallelogram is a quadrilateral with both pairs of opposite sides parallel. Opposite sides are equal, opposite angles are equal, adjacent angles are supplementary, and diagonals bisect each other.</p>
      <div class="box"><b>Worked example</b><p>If one angle is 70°, its opposite angle is 70° and each adjacent angle is 110°.</p></div>`},
    {h: "Tests for a parallelogram", html: `
      <p>A quadrilateral is a parallelogram if both pairs of opposite sides are equal, one pair of opposite sides is both equal and parallel, or its diagonals bisect each other. Use the exact condition provided.</p>
      <div class="box"><b>Worked example</b><p>If diagonals AC and BD meet at O with AO=OC and BO=OD, the quadrilateral is a parallelogram.</p></div>`},
    {h: "Area and perimeter", html: `
      <p>Area of a parallelogram is base × perpendicular height. The height is the perpendicular distance between parallel sides, not necessarily the slanted side. Perimeter is twice the sum of two adjacent side lengths.</p>
      <div class="box"><b>Worked example</b><p>Base 8 cm and perpendicular height 5 cm give area 40 cm².</p></div>`},
    {h: "Triangle area and medians", html: `
      <p>Area of a triangle is ½ × base × perpendicular height. A median joins a vertex to the midpoint of the opposite side. The three medians meet at the centroid, which divides each median in a 2:1 ratio from the vertex.</p>
      <div class="box"><b>Worked example</b><p>A triangle with base 10 cm and height 6 cm has area 30 cm².</p></div>`},
    {h: "Triangles on the same base or between parallels", html: `
      <p>Triangles with the same base and equal perpendicular heights have equal areas. Triangles between the same parallels and on equal bases have equal areas. These results are useful in geometric proofs.</p>
      <div class="box"><b>Worked example</b><p>Two triangles on a common base and between the same parallel lines have equal areas.</p></div>`},
    {h: "Proof strategy", html: `
      <p>Use parallel-line angle facts, equal opposite sides, diagonal bisection and triangle congruence to establish required results. Draw a clear diagram, mark givens and justify each step.</p>
      <div class="box"><b>Worked example</b><p>If a diagonal divides a parallelogram into two triangles, opposite sides are equal and the diagonal is common, giving SSS congruence.</p></div>`},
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
    {q: "Opposite sides of a parallelogram are:", o: ["Unequal", "Equal and parallel", "Perpendicular", "Curved"], a: 1, e: "Both pairs of opposite sides are equal and parallel."},
    {q: "Adjacent angles in a parallelogram sum to:", o: ["90°", "120°", "180°", "360°"], a: 2, e: "Consecutive interior angles are supplementary."},
    {q: "Diagonals of a parallelogram:", o: ["Are always equal", "Bisect each other", "Are perpendicular always", "Never intersect"], a: 1, e: "Each diagonal cuts the other into two equal parts."},
    {q: "Area of a parallelogram is:", o: ["Base × height", "2(base+side)", "½ base × height", "Base + height"], a: 0, e: "Use perpendicular height."},
    {q: "Area of a triangle is:", o: ["Base × height", "½ × base × height", "2 × base × height", "Base + height"], a: 1, e: "A triangle is half of a matching parallelogram."},
    {q: "The centroid divides each median in ratio:", o: ["1:1", "2:1 from vertex", "3:1", "1:2 from vertex"], a: 1, e: "The centroid is two-thirds of the way from vertex to opposite side."},
    {q: "If one parallelogram angle is 70°, adjacent angle is:", o: ["70°", "90°", "110°", "290°"], a: 2, e: "Adjacent angles add to 180°."},
    {q: "Equal bases and equal heights give triangles with:", o: ["Equal areas", "Different areas always", "Equal perimeters", "Equal angles"], a: 0, e: "Area depends on half the base-height product."}
  ]
});
