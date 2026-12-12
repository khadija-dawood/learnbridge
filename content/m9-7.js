addUnit("m9-7", {
  title: "Linear Equations and Inequalities",
  course: "Grade 9 Mathematics, Unit 7",
  sections: [
    {h: "Linear equations in one variable", html: `
      <p>A linear equation in one variable can be written ax+b=c with a≠0. The solution is the value that makes both sides equal. Apply the same operation to both sides to preserve equality.</p>
      <div class="box"><b>Worked example</b><p>3x+5=20 → 3x=15 → x=5.</p></div>`},
    {h: "Equations with brackets and fractions", html: `
      <p>Expand brackets, clear denominators using a common multiple, collect variable terms on one side and constants on the other. Check the result in the original equation.</p>
      <div class="box"><b>Worked example</b><p>2(x−3)+4=10 → 2x−2=10 → x=6.</p></div>`},
    {h: "Forming equations from statements", html: `
      <p>Translate words into symbols carefully. Choose a variable, express the unknown quantities in terms of it, form an equation from the relationship and solve. State what the answer means.</p>
      <div class="box"><b>Worked example</b><p>A number increased by 7 is 19: let it be x; x+7=19; x=12.</p></div>`},
    {h: "Linear inequalities", html: `
      <p>The symbols &lt;, &gt;, ≤ and ≥ compare values. Solve like an equation, except that multiplying or dividing both sides by a negative number reverses the inequality sign.</p>
      <div class="box"><b>Worked example</b><p>−2x&lt;6. Divide by −2 and reverse the sign: x&gt;−3.</p></div>`},
    {h: "Interval and number-line solutions", html: `
      <p>Use an open circle for a strict inequality and a filled circle for an inclusive endpoint. Shade in the direction of values that satisfy the inequality. Test a value from the shaded region.</p>
      <div class="box"><b>Worked example</b><p>x≤4 includes 4 and all numbers to its left; interval notation is (−∞,4].</p></div>`},
    {h: "Compound inequalities and applications", html: `
      <p>A compound inequality joins conditions, often with AND or OR. Solve each condition and interpret the overlap or union correctly. Translate limits and ranges into inequalities.</p>
      <div class="box"><b>Worked example</b><p>1&lt;2x+1≤7 → subtract 1: 0&lt;2x≤6 → divide by 2: 0&lt;x≤3.</p></div>`},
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
    {q: "Solve 3x+5=20.", o: ["3", "5", "10", "15"], a: 1, e: "Subtract 5, then divide by 3."},
    {q: "Solve 2(x−3)=10.", o: ["2", "5", "8", "11"], a: 2, e: "Divide by 2: x−3=5, so x=8."},
    {q: "When multiplying an inequality by a negative number, you:", o: ["Keep the sign", "Reverse the inequality sign", "Change it to equality", "Remove the variable"], a: 1, e: "Multiplication or division by a negative reverses the order."},
    {q: "Solve −2x<6.", o: ["x<−3", "x>−3", "x<3", "x>3"], a: 1, e: "Divide by −2 and reverse < to >."},
    {q: "The solution of x+4≤9 is:", o: ["x≥5", "x≤5", "x<13", "x>13"], a: 1, e: "Subtract 4 from both sides."},
    {q: "Which value satisfies x>2?", o: ["1", "2", "2.5", "−3"], a: 2, e: "2.5 is greater than 2."},
    {q: "Solve 4x=28.", o: ["6", "7", "8", "24"], a: 1, e: "Divide both sides by 4."},
    {q: "The interval [1,4) includes:", o: ["1 but not 4", "4 but not 1", "Neither endpoint", "Both endpoints"], a: 0, e: "Square bracket includes 1; parenthesis excludes 4."}
  ]
});
