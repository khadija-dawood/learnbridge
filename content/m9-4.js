addUnit("m9-4", {
  title: "Algebraic Expressions and Algebraic Formulas",
  course: "Grade 9 Mathematics, Unit 4",
  sections: [
    {h: "Terms, coefficients and like terms", html: `
      <p>An algebraic expression combines variables, constants and operations. A term is separated by plus or minus signs. The coefficient is the numerical factor of a variable term. Like terms have exactly the same variable part with the same powers.</p>
      <div class="box"><b>Worked example</b><p>In 5x²−3x+7, the terms are 5x², −3x and 7; the coefficient of x is −3.</p></div>`},
    {h: "Polynomials and degree", html: `
      <p>A polynomial is a sum of terms with non-negative integer powers of variables. A monomial has one term, a binomial two and a trinomial three. The degree of a term is the sum of its variable exponents; the degree of a polynomial is the greatest term degree.</p>
      <div class="box"><b>Worked example</b><p>4x³−2x+9 is a cubic polynomial of degree 3.</p></div>`},
    {h: "Simplifying expressions", html: `
      <p>Use the distributive property to remove brackets, then collect like terms. Pay attention to signs: subtracting a bracket changes the sign of every term inside it.</p>
      <div class="box"><b>Worked example</b><p>3(2x−1)−(x+4)=6x−3−x−4=5x−7.</p></div>`},
    {h: "Important algebraic identities", html: `
      <p>Common identities include (a+b)²=a²+2ab+b²; (a−b)²=a²−2ab+b²; (a+b)(a−b)=a²−b². They are shortcuts for expansion and factorization.</p>
      <div class="box"><b>Worked example</b><p>(x+5)²=x²+10x+25; (y−3)(y+3)=y²−9.</p></div>`},
    {h: "Cubes and substitution", html: `
      <p>(a+b)³=a³+3a²b+3ab²+b³ and (a−b)³=a³−3a²b+3ab²−b³. Substitute values using brackets, especially for negative values, and follow order of operations.</p>
      <div class="box"><b>Worked example</b><p>(x+2)³=x³+6x²+12x+8. If x=−2, evaluate the original expression with parentheses.</p></div>`},
    {h: "Using formulas carefully", html: `
      <p>An identity is true for all permitted values of its variables. A formula may describe a particular relationship. Verify expansions by multiplying brackets or substituting simple values; do not confuse an identity with an equation that is true only for certain values.</p>
      <div class="box"><b>Worked example</b><p>x²−9=(x−3)(x+3) is an identity because both sides expand to x²−9.</p></div>`},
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
    {q: "Simplify 3(2x−1)−(x+4).", o: ["5x−7", "7x+1", "5x+1", "6x−5"], a: 0, e: "Expand: 6x−3−x−4=5x−7."},
    {q: "The degree of 4x³−2x+9 is:", o: ["1", "2", "3", "9"], a: 2, e: "The highest exponent is 3."},
    {q: "Expand (a+b)².", o: ["a²+b²", "a²−2ab+b²", "a²+2ab+b²", "a²+ab+b²"], a: 2, e: "The square identity includes the middle term 2ab."},
    {q: "Factor x²−25.", o: ["(x−5)²", "(x−5)(x+5)", "(x−25)(x+1)", "(x+5)²"], a: 1, e: "Use difference of squares."},
    {q: "In 7x−4, the coefficient of x is:", o: ["−4", "7", "x", "3"], a: 1, e: "The numerical multiplier of x is 7."},
    {q: "Expand (x−3)².", o: ["x²−9", "x²+6x+9", "x²−6x+9", "x²−3x+9"], a: 2, e: "Use a²−2ab+b²."},
    {q: "Which is a binomial?", o: ["x²", "x+1", "x²+x+1", "5"], a: 1, e: "A binomial has exactly two terms."},
    {q: "If x=2, evaluate 3x²−1.", o: ["5", "9", "11", "12"], a: 2, e: "3×4−1=11."}
  ]
});
