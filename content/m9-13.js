addUnit("m9-13", {
  title: "Sides and Angles of a Triangle",
  course: "Grade 9 Mathematics, Unit 13",
  sections: [
    {h: "Angle sum and exterior angle", html: `
      <p>The interior angles of every triangle sum to 180°. An exterior angle equals the sum of the two opposite interior angles. These facts help find missing angles.</p>
      <div class="box"><b>Worked example</b><p>If two remote interior angles are 50° and 65°, the exterior angle is 115° and the third interior angle is 65°.</p></div>`},
    {h: "Triangle types", html: `
      <p>Triangles may be classified by sides: scalene, isosceles or equilateral; or by angles: acute, right or obtuse. An equilateral triangle has three 60° angles; an isosceles triangle has equal base angles opposite equal sides.</p>
      <div class="box"><b>Worked example</b><p>A triangle with angles 40°, 40°, 100° is isosceles and obtuse.</p></div>`},
    {h: "Side-angle relationship", html: `
      <p>The greater side lies opposite the greater angle, and equal sides lie opposite equal angles. In any triangle, the sum of any two side lengths must be greater than the third side.</p>
      <div class="box"><b>Worked example</b><p>Sides 5, 5 and 8 form a triangle; sides 2, 3 and 6 do not because 2+3 is not greater than 6.</p></div>`},
    {h: "Inequalities in a triangle", html: `
      <p>The difference between two side lengths is less than the third side, and the third side is less than their sum. The shortest side is opposite the smallest angle.</p>
      <div class="box"><b>Worked example</b><p>If two sides are 5 cm and 8 cm, the third side x must satisfy 3&lt;x&lt;13.</p></div>`},
    {h: "Isosceles and equilateral results", html: `
      <p>In an isosceles triangle, the angles opposite equal sides are equal. Conversely, equal angles have equal opposite sides. In an equilateral triangle all sides and all angles are equal.</p>
      <div class="box"><b>Worked example</b><p>If AB=AC and ∠B=42°, then ∠C=42° and ∠A=96°.</p></div>`},
    {h: "Problem solving", html: `
      <p>Mark equal sides and angles, use the 180° sum, exterior-angle theorem and triangle inequality. Do not assume a diagram is drawn to scale; rely on stated information.</p>
      <div class="box"><b>Worked example</b><p>If ∠A=2x, ∠B=3x and ∠C=4x, then 9x=180°, x=20°.</p></div>`},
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
    {q: "The interior angles of a triangle sum to:", o: ["90°", "180°", "270°", "360°"], a: 1, e: "The angle sum is 180°."},
    {q: "An exterior angle equals:", o: ["Sum of two remote interior angles", "All three interior angles", "One adjacent angle only", "180° always"], a: 0, e: "The exterior-angle theorem states this sum."},
    {q: "If two angles are 50° and 60°, third angle is:", o: ["60°", "70°", "80°", "90°"], a: 1, e: "180−50−60=70°."},
    {q: "Equal sides in an isosceles triangle face:", o: ["Unequal base angles", "Equal opposite angles", "Right angles", "180° angles"], a: 1, e: "Angles opposite equal sides are equal."},
    {q: "Which side set cannot form a triangle?", o: ["3,4,5", "5,5,8", "2,3,6", "6,7,8"], a: 2, e: "2+3 is not greater than 6."},
    {q: "If two sides are 5 and 8, third side x satisfies:", o: ["x<3", "3<x<13", "x>13", "x=13 only"], a: 1, e: "The third side is greater than the difference and less than the sum."},
    {q: "An equilateral triangle has each angle:", o: ["45°", "60°", "90°", "120°"], a: 1, e: "Three equal angles total 180°."},
    {q: "A triangle with angles 90°, 40°, 50° is:", o: ["Acute", "Right", "Obtuse", "Equilateral"], a: 1, e: "It contains a right angle."}
  ]
});
