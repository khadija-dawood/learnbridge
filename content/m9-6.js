addUnit("m9-6", {
  title: "Algebraic Manipulation",
  course: "Grade 9 Mathematics, Unit 6",
  sections: [
    {h: "Algebraic fractions", html: `
      <p>An algebraic fraction has a polynomial numerator and denominator. The denominator cannot equal zero. State restrictions before simplifying, because cancellation does not make an excluded value valid.</p>
      <div class="box"><b>Worked example</b><p>(x²−9)/(x−3)=(x−3)(x+3)/(x−3)=x+3, provided x≠3.</p></div>`},
    {h: "Simplifying rational expressions", html: `
      <p>Factor numerator and denominator completely, identify common factors and cancel factors—not individual terms. Never cancel across addition or subtraction signs.</p>
      <div class="box"><b>Worked example</b><p>(x²+5x+6)/(x²+3x+2)=[(x+2)(x+3)]/[(x+1)(x+2)]=(x+3)/(x+1), with x≠−2,−1.</p></div>`},
    {h: "Multiplication and division", html: `
      <p>Multiply algebraic fractions by multiplying numerators and denominators, then factor and simplify. To divide, multiply by the reciprocal of the divisor; the divisor itself must not be zero.</p>
      <div class="box"><b>Worked example</b><p>(2x/3)×(9/4x)=18x/(12x)=3/2, for x≠0.</p></div>`},
    {h: "Addition and subtraction", html: `
      <p>Find a common denominator, rewrite each fraction, combine numerators and simplify. Unlike numerical fractions, denominators cannot simply be added.</p>
      <div class="box"><b>Worked example</b><p>1/x + 1/(x+1) = (x+1+x)/(x(x+1))=(2x+1)/(x(x+1)), x≠0,−1.</p></div>`},
    {h: "Algebraic identities in manipulation", html: `
      <p>Use identities to factor expressions before simplifying. The difference of squares and perfect-square identities often reveal factors that are not obvious in expanded form.</p>
      <div class="box"><b>Worked example</b><p>(x²−4)/(x²+4x+4)=(x−2)(x+2)/(x+2)²=(x−2)/(x+2), x≠−2.</p></div>`},
    {h: "Restrictions and verification", html: `
      <p>Record all values that make any original denominator zero, even if a factor later cancels. Verify by substituting an allowed value into both the original and simplified expressions.</p>
      <div class="box"><b>Worked example</b><p>For (x²−1)/(x−1), x≠1 and the simplified form is x+1 only on that restricted domain.</p></div>`},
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
    {q: "Which value is forbidden in 1/(x−4)?", o: ["0", "1", "4", "−4"], a: 2, e: "The denominator cannot equal zero."},
    {q: "Simplify (x²−9)/(x−3), x≠3.", o: ["x−3", "x+3", "x²+3", "x−9"], a: 1, e: "Factor numerator as (x−3)(x+3), then cancel the common factor."},
    {q: "To divide by an algebraic fraction, you:", o: ["Add its reciprocal", "Multiply by its reciprocal", "Subtract its numerator", "Square both fractions"], a: 1, e: "Division is multiplication by the reciprocal."},
    {q: "1/x + 1/(x+1) has denominator:", o: ["2x+1", "x²+x", "x+1", "x"], a: 1, e: "The common denominator is x(x+1)."},
    {q: "Which cancellation is valid?", o: ["(x+2)/x = 2", "(x+3)/3 = x", "x(x+2)/x = x+2, x≠0", "(x+2)/(x+3)=2/3"], a: 2, e: "Cancel a common factor, not a term across addition."},
    {q: "The denominator of an algebraic fraction:", o: ["May be zero", "Must not be zero", "Must be negative", "Must be a variable"], a: 1, e: "Division by zero is undefined."},
    {q: "Simplify (x²−1)/(x−1), x≠1.", o: ["x−1", "x+1", "x²+1", "1"], a: 1, e: "Factor x²−1=(x−1)(x+1)."},
    {q: "When adding algebraic fractions, first find:", o: ["A common denominator", "A common numerator", "The product of numerators only", "The square root"], a: 0, e: "Fractions must be expressed over a common denominator."}
  ]
});
