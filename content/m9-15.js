addUnit("m9-15", {
  title: "Pythagoras' Theorem",
  course: "Grade 9 Mathematics, Unit 15",
  sections: [
    {h: "The theorem", html: `
      <p>In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: c²=a²+b². The hypotenuse is opposite the 90° angle and is the longest side.</p>
      <div class="box"><b>Worked example</b><p>For legs 3 cm and 4 cm, c²=9+16=25, so c=5 cm.</p></div>`},
    {h: "Finding a missing leg", html: `
      <p>Rearrange the theorem: a²=c²−b². Subtract the square of the known leg from the square of the hypotenuse, then take the positive square root for a length.</p>
      <div class="box"><b>Worked example</b><p>If c=13 and b=5, a=√(169−25)=√144=12.</p></div>`},
    {h: "Converse of the theorem", html: `
      <p>If the square of the longest side equals the sum of the squares of the other two sides, the triangle is right-angled. Compare squares; do not assume the largest labelled side is the hypotenuse without checking.</p>
      <div class="box"><b>Worked example</b><p>Sides 6,8,10: 6²+8²=36+64=100=10², so the triangle is right-angled.</p></div>`},
    {h: "Pythagorean triples", html: `
      <p>Integer triples such as 3-4-5, 5-12-13 and 8-15-17 satisfy the theorem. Multiples of a triple also work. These are useful for checking calculations.</p>
      <div class="box"><b>Worked example</b><p>6-8-10 is twice 3-4-5.</p></div>`},
    {h: "Applications", html: `
      <p>Use right triangles to find diagonal distances, ladder heights and shortest paths. Draw the right angle, identify the hypotenuse and keep units consistent.</p>
      <div class="box"><b>Worked example</b><p>A 10 m ladder reaches 8 m up a wall. Its foot is √(10²−8²)=6 m from the wall.</p></div>`},
    {h: "Common errors", html: `
      <p>Do not add side lengths instead of their squares. Do not use the theorem on a non-right triangle. Give the requested unit and round only when needed.</p>
      <div class="box"><b>Worked example</b><p>For legs 5 and 12, c=√(25+144)=13, not 17.</p></div>`},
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
    {q: "Pythagoras applies to:", o: ["Every triangle", "Right-angled triangles", "Only equilateral triangles", "Any quadrilateral"], a: 1, e: "The theorem requires a right angle."},
    {q: "Legs 3 and 4 give hypotenuse:", o: ["5", "6", "7", "8"], a: 0, e: "√(9+16)=5."},
    {q: "Hypotenuse 13 and one leg 5 give other leg:", o: ["8", "10", "12", "14"], a: 2, e: "√(169−25)=12."},
    {q: "The hypotenuse is:", o: ["Opposite the right angle", "Shortest side", "Adjacent to every angle", "Any chosen side"], a: 0, e: "It is opposite 90° and is longest."},
    {q: "Which is a Pythagorean triple?", o: ["2,3,4", "3,4,5", "4,5,6", "5,6,7"], a: 1, e: "9+16=25."},
    {q: "If 6²+8²=10², the triangle is:", o: ["Acute", "Right-angled", "Obtuse", "Equilateral"], a: 1, e: "The converse of Pythagoras applies."},
    {q: "A 10 m ladder reaches 8 m high. Its foot is:", o: ["4 m", "5 m", "6 m", "8 m"], a: 2, e: "√(100−64)=6."},
    {q: "For legs a,b and hypotenuse c:", o: ["a+b=c", "a²+b²=c²", "a²−b²=c²", "ab=c²"], a: 1, e: "This is the Pythagorean relationship."}
  ]
});
