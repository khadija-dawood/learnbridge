addUnit("m9-17", {
  title: "Practical Geometry: Triangles",
  course: "Grade 9 Mathematics, Unit 17",
  sections: [
    {h: "Construction tools and accuracy", html: `
      <p>Use a sharp pencil, ruler, compass and protractor. Draw light construction arcs first, keep the compass width fixed when required, and label vertices clearly. A construction is justified by the conditions it satisfies, not merely by appearance.</p>
      <div class="box"><b>Worked example</b><p>For a triangle with three given sides, arcs from the endpoints locate the third vertex.</p></div>`},
    {h: "Constructing SSS triangles", html: `
      <p>Given three side lengths, draw one side as the base. With compass radii equal to the other two sides, draw arcs from the base endpoints. Their intersection gives the third vertex. A triangle exists only if the triangle inequalities hold.</p>
      <div class="box"><b>Worked example</b><p>Construct sides 5 cm, 6 cm and 7 cm: draw 7 cm base; arcs of 5 cm and 6 cm meet at the third vertex.</p></div>`},
    {h: "Constructing SAS triangles", html: `
      <p>Draw one given side, construct the included angle at its endpoint, mark the second given side along the ray, then join the remaining endpoints. The included angle is the angle between the two given sides.</p>
      <div class="box"><b>Worked example</b><p>Given AB=6 cm, AC=4 cm and ∠A=60°, draw AB, construct 60° at A, mark AC=4 cm and join BC.</p></div>`},
    {h: "Constructing ASA or AAS triangles", html: `
      <p>Draw the given side, construct the two specified angles at the correct endpoints, and extend their rays until they meet. The intersection determines the third vertex. Check that the angle sum is below 180° for a valid triangle.</p>
      <div class="box"><b>Worked example</b><p>Given AB=6 cm, ∠A=50° and ∠B=60°, construct both rays; they meet at C.</p></div>`},
    {h: "Constructing a right triangle", html: `
      <p>For a right triangle with a given hypotenuse and one leg, draw the hypotenuse, construct a perpendicular at the appropriate endpoint and use an arc of the given leg to locate the third vertex.</p>
      <div class="box"><b>Worked example</b><p>Draw AB=10 cm, erect a perpendicular at A and mark AC=6 cm; join C to B.</p></div>`},
    {h: "Checking and presenting constructions", html: `
      <p>Keep construction arcs visible unless instructed otherwise. Measure only to check, not to replace exact construction. State the data, construction steps and reason that the required conditions are satisfied.</p>
      <div class="box"><b>Worked example</b><p>For SSS, the constructed triangle has the three specified side lengths by the compass radii and base construction.</p></div>`},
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
    {q: "Which tool draws a circle arc?", o: ["Ruler", "Compass", "Set square only", "Protractor only"], a: 1, e: "A compass maintains a fixed radius."},
    {q: "For SSS construction, the third vertex is found by:", o: ["Measuring a random point", "Intersection of two arcs", "Drawing a parallel line only", "Using a protractor only"], a: 1, e: "Arcs are drawn with radii equal to the two remaining sides."},
    {q: "A triangle can be constructed with sides 3,4,5 because:", o: ["3+4>5", "3+4<5", "3=4=5", "One side is zero"], a: 0, e: "The sum of any two sides must exceed the third."},
    {q: "SAS requires:", o: ["Three sides", "Two sides and included angle", "Two angles and no side", "Three angles"], a: 1, e: "The angle lies between the two given sides."},
    {q: "In ASA construction, the two given angles must:", o: ["Sum to less than 180°", "Sum to 180° exactly", "Both be right angles", "Be equal"], a: 0, e: "The third angle must be positive."},
    {q: "A perpendicular at a point makes an angle of:", o: ["45°", "60°", "90°", "180°"], a: 2, e: "Perpendicular lines meet at 90°."},
    {q: "Construction arcs should generally be:", o: ["Erased immediately", "Kept visible as evidence", "Coloured in", "Drawn freehand"], a: 1, e: "Arcs show the geometric construction method."},
    {q: "A construction is validated by:", o: ["Appearance only", "Satisfying the given geometric conditions", "Colour choices", "Page size"], a: 1, e: "The constructed lengths and angles must meet the stated data."}
  ]
});
