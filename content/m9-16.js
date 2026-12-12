addUnit("m9-16", {
  title: "Theorems Related with Area",
  course: "Grade 9 Mathematics, Unit 16",
  sections: [
    {h: "Area principles", html: `
      <p>Area measures the surface inside a plane figure and is expressed in square units. Figures with equal bases and equal perpendicular heights have equal areas in the relevant triangle and parallelogram theorems.</p>
      <div class="box"><b>Worked example</b><p>A triangle with base 8 cm and height 5 cm has area 20 cm².</p></div>`},
    {h: "Triangles on the same base and between parallels", html: `
      <p>Triangles on the same base and between the same parallel lines have equal areas because they share the base and have equal perpendicular heights.</p>
      <div class="box"><b>Worked example</b><p>If two triangles share base AB and their third vertices lie on a line parallel to AB, their areas are equal.</p></div>`},
    {h: "Equal bases and equal heights", html: `
      <p>Triangles with equal bases and equal altitudes have equal areas. More generally, area is proportional to base when height is fixed and proportional to height when base is fixed.</p>
      <div class="box"><b>Worked example</b><p>If base remains 6 cm and height changes from 4 cm to 8 cm, area doubles from 12 cm² to 24 cm².</p></div>`},
    {h: "Area ratios", html: `
      <p>For triangles with the same altitude, the ratio of areas equals the ratio of their bases. For triangles with the same base, the ratio of areas equals the ratio of their heights.</p>
      <div class="box"><b>Worked example</b><p>Same height, bases 3 cm and 5 cm: area ratio 3:5.</p></div>`},
    {h: "Parallelograms and triangles between parallels", html: `
      <p>A parallelogram and a triangle on the same base and between the same parallels have areas in the ratio 2:1, because their heights are equal and their area formulas differ by a factor of two.</p>
      <div class="box"><b>Worked example</b><p>If the triangle area is 18 cm², the corresponding parallelogram area is 36 cm².</p></div>`},
    {h: "Proof and applications", html: `
      <p>For an area theorem, identify the base and perpendicular height, state why the heights are equal (often parallel lines), then compare area formulas. A slanted side is not the perpendicular height.</p>
      <div class="box"><b>Worked example</b><p>A triangle and parallelogram on the same base and between the same parallels: Atriangle=½bh; Aparallelogram=bh.</p></div>`},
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
    {q: "Area of a triangle is:", o: ["bh", "½bh", "2bh", "b+h"], a: 1, e: "A triangle is half of a parallelogram with same base and height."},
    {q: "Triangles on same base and between same parallels have:", o: ["Equal areas", "Equal sides always", "Equal angles always", "Equal perimeters"], a: 0, e: "They have equal base and perpendicular height."},
    {q: "For triangles with same height, area ratio equals:", o: ["Ratio of bases", "Ratio of angles", "Ratio of perimeters", "Square of bases"], a: 0, e: "Area is ½ × base × common height."},
    {q: "A parallelogram and triangle on same base and between same parallels have area ratio:", o: ["1:1", "2:1", "1:2", "3:1"], a: 1, e: "The parallelogram area is bh and triangle area is ½bh."},
    {q: "A triangle base 8 cm and height 5 cm has area:", o: ["13 cm²", "20 cm²", "40 cm²", "80 cm²"], a: 1, e: "½×8×5=20 cm²."},
    {q: "The height in an area formula is:", o: ["Slanted side", "Perpendicular distance to base", "Any side", "Half the base"], a: 1, e: "Height is measured at 90° to the base."},
    {q: "For a fixed base, doubling height:", o: ["Halves area", "Doubles area", "Leaves area same", "Triples perimeter"], a: 1, e: "Area is directly proportional to height."},
    {q: "Same base and equal altitude means:", o: ["Equal triangle areas", "Equal angles", "Congruent triangles", "Equal side lengths"], a: 0, e: "Equal base-height products give equal areas."}
  ]
});
