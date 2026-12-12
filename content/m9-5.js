addUnit("m9-5", {
  title: "Factorization",
  course: "Grade 9 Mathematics, Unit 5",
  sections: [
    {h: "Meaning and common factor", html: `
      <p>Factorization rewrites an expression as a product. First look for the greatest common factor (GCF) shared by every term, including numerical and variable factors.</p>
      <div class="box"><b>Worked example</b><p>6x²+9x=3x(2x+3).</p></div>`},
    {h: "Grouping", html: `
      <p>When four terms are present, group pairs, factor each pair and look for a common bracket. The bracket must match exactly; reorder terms if helpful.</p>
      <div class="box"><b>Worked example</b><p>ax+ay+bx+by=a(x+y)+b(x+y)=(a+b)(x+y).</p></div>`},
    {h: "Difference of two squares", html: `
      <p>Use a²−b²=(a−b)(a+b). This identity applies to a difference, not a sum of two squares in ordinary real factorization.</p>
      <div class="box"><b>Worked example</b><p>x²−49=(x−7)(x+7).</p></div>`},
    {h: "Perfect-square trinomials", html: `
      <p>Recognize a²+2ab+b²=(a+b)² and a²−2ab+b²=(a−b)². The first and last terms must be squares and the middle term must be twice their square-root product, with the correct sign.</p>
      <div class="box"><b>Worked example</b><p>x²+10x+25=(x+5)².</p></div>`},
    {h: "Quadratic trinomials", html: `
      <p>For x²+bx+c, find two numbers whose product is c and sum is b. For ax²+bx+c, split the middle term using factors of ac, then group. Always expand the result to check.</p>
      <div class="box"><b>Worked example</b><p>x²+7x+12=(x+3)(x+4), since 3×4=12 and 3+4=7.</p></div>`},
    {h: "Factorization by substitution and checking", html: `
      <p>For expressions in repeated powers, substitute a temporary variable such as u=x², factor in u, then substitute back. A factorization is correct only if multiplication reproduces the original expression.</p>
      <div class="box"><b>Worked example</b><p>x⁴−5x²+4: let u=x². Then u²−5u+4=(u−1)(u−4)=(x²−1)(x²−4).</p></div>`},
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
    {q: "Factor 6x+9.", o: ["3(2x+3)", "6(x+9)", "9(6x+1)", "3(2x+9)"], a: 0, e: "The greatest common factor is 3."},
    {q: "x²−16 factors as:", o: ["(x−4)²", "(x−8)(x+2)", "(x−4)(x+4)", "(x+4)²"], a: 2, e: "Difference of squares."},
    {q: "Factor x²+7x+12.", o: ["(x+2)(x+6)", "(x+3)(x+4)", "(x−3)(x−4)", "(x+1)(x+12)"], a: 1, e: "3×4=12 and 3+4=7."},
    {q: "Factor x²−10x+25.", o: ["(x+5)²", "(x−5)²", "(x−25)(x−1)", "(x−10)(x+? )"], a: 1, e: "This is a perfect-square trinomial."},
    {q: "Which method is useful for four terms?", o: ["Grouping", "Taking square roots only", "Long division only", "Transposition"], a: 0, e: "Grouping can create a common bracket."},
    {q: "Factor 3x²+6x.", o: ["3(x²+2)", "3x(x+2)", "x(3x+6x)", "6x(x+3)"], a: 1, e: "The common factor is 3x."},
    {q: "A correct factorization can be checked by:", o: ["Adding factors", "Expanding the product", "Changing all signs", "Dividing by zero"], a: 1, e: "Expansion should reproduce the original expression."},
    {q: "For x⁴−5x²+4, a useful substitution is:", o: ["u=x", "u=2x", "u=x²", "u=x⁴"], a: 2, e: "Treat x² as a single variable."}
  ]
});
