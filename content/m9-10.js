addUnit("m9-10", {
  title: "Congruent Triangles",
  course: "Grade 9 Mathematics, Unit 10",
  sections: [
    {h: "Congruence meaning", html: `
      <p>Two triangles are congruent when they have exactly the same shape and size. Corresponding sides and corresponding angles are equal. Matching vertices must be kept in the correct order.</p>
      <div class="box"><b>Worked example</b><p>If △ABC ≅ △PQR, then A↔P, B↔Q and C↔R.</p></div>`},
    {h: "SSS and SAS", html: `
      <p>SSS proves congruence when all three corresponding sides are equal. SAS proves congruence when two corresponding sides and the included angle are equal. The angle must lie between the two stated sides for SAS.</p>
      <div class="box"><b>Worked example</b><p>If AB=PQ, AC=PR and ∠A=∠P, then the triangles are congruent by SAS.</p></div>`},
    {h: "ASA and AAS", html: `
      <p>ASA uses two corresponding angles and the included side. AAS uses two corresponding angles and a non-included corresponding side. The third angles are equal because angles in a triangle sum to 180°.</p>
      <div class="box"><b>Worked example</b><p>If ∠A=∠P, ∠B=∠Q and AB=PQ, congruence follows by ASA.</p></div>`},
    {h: "RHS criterion", html: `
      <p>For right-angled triangles, RHS proves congruence when the hypotenuse and one corresponding side are equal and both triangles are right-angled. The right angle is essential.</p>
      <div class="box"><b>Worked example</b><p>Two right triangles with equal hypotenuse 10 cm and one corresponding leg 6 cm are congruent by RHS.</p></div>`},
    {h: "What does not prove congruence?", html: `
      <p>AAA proves similarity, not necessarily congruence, because triangles can have the same angles but different sizes. SSA is not a general congruence test because it can produce two different triangles.</p>
      <div class="box"><b>Worked example</b><p>Triangles with sides 3,4,5 and 6,8,10 have equal angles but different sizes.</p></div>`},
    {h: "Using congruence in proofs", html: `
      <p>Mark the given equal parts, identify the correct criterion, state the correspondence and then use CPCTC: corresponding parts of congruent triangles are congruent. Write reasons for each conclusion.</p>
      <div class="box"><b>Worked example</b><p>After proving △ABC≅△DEF, it follows that AB=DE and ∠C=∠F when those parts correspond.</p></div>`},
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
    {q: "Congruent triangles have:", o: ["Same angles only", "Same shape and same size", "Same area only", "Same perimeter only"], a: 1, e: "All corresponding sides and angles match."},
    {q: "SSS uses:", o: ["Three sides", "Two sides and included angle", "Two angles and a side", "Three angles"], a: 0, e: "SSS means three corresponding side pairs are equal."},
    {q: "SAS requires the angle to be:", o: ["Opposite both sides", "Included between the two sides", "A right angle always", "An exterior angle"], a: 1, e: "The angle must be between the given sides."},
    {q: "AAA proves:", o: ["Congruence always", "Similarity, not necessarily congruence", "Equal side lengths", "A right angle"], a: 1, e: "Same angles can occur at different scales."},
    {q: "RHS applies to:", o: ["Any triangles", "Right-angled triangles", "Equilateral triangles only", "Obtuse triangles"], a: 1, e: "RHS requires right triangles and equal hypotenuse and one side."},
    {q: "CPCTC means:", o: ["Corresponding parts of congruent triangles are congruent", "All angles are 90°", "Corresponding perimeters are constant", "Congruent parts create triangles"], a: 0, e: "It is used after congruence has been proved."},
    {q: "If two angles and included side match, use:", o: ["SSS", "SAS", "ASA", "RHS"], a: 2, e: "Two angles and included side is ASA."},
    {q: "SSA is:", o: ["Always sufficient", "Not a general congruence test", "Same as SSS", "Same as ASA"], a: 1, e: "SSA can produce more than one triangle."}
  ]
});
