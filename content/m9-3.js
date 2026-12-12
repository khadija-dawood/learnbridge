addUnit("m9-3", {
  title: "Logarithm",
  course: "Grade 9 Mathematics, Unit 3",
  sections: [
    {h: "Exponents and logarithms", html: `
      <p>A logarithm answers the question: to what power must a base be raised to produce a number? For a&gt;0, a≠1 and x&gt;0, logₐx=y means aʸ=x. The logarithm is the inverse operation of exponentiation.</p>
      <div class="box"><b>Worked example</b><p>log₂8=3 because 2³=8. log₁₀100=2 because 10²=100.</p></div>`},
    {h: "Common and natural logarithms", html: `
      <p>The common logarithm has base 10 and is often written log x. The natural logarithm has base e and is written ln x. A logarithm of a positive number is defined for positive arguments in the real-number system.</p>
      <div class="box"><b>Worked example</b><p>log 1000=3. ln(e²)=2.</p></div>`},
    {h: "Laws of logarithms", html: `
      <p>For positive M and N and a valid base a: logₐ(MN)=logₐM+logₐN; logₐ(M/N)=logₐM−logₐN; logₐ(Mᵏ)=k logₐM. These rules turn products into sums, quotients into differences and powers into multipliers.</p>
      <div class="box"><b>Worked example</b><p>log₂(8×4)=log₂8+log₂4=3+2=5.</p></div>`},
    {h: "Change of base and evaluation", html: `
      <p>The change-of-base rule is logₐx = log_bx / log_ba. It allows a logarithm to be evaluated using another base, commonly 10 or e. Check that the argument is positive and the base is positive but not 1.</p>
      <div class="box"><b>Worked example</b><p>log₂10 = log 10 / log 2 ≈ 3.322.</p></div>`},
    {h: "Solving logarithmic equations", html: `
      <p>Convert a logarithmic equation to exponential form when possible. Combine logs only when their bases match, and keep domain restrictions: every logarithm&#x27;s argument must be positive. Check proposed answers in the original equation.</p>
      <div class="box"><b>Worked example</b><p>log₃(x−1)=2 gives x−1=3²=9, so x=10; this satisfies x&gt;1.</p></div>`},
    {h: "Applications and common errors", html: `
      <p>Logarithms are useful for scales and for solving exponential equations. Do not write log(M+N)=log M+log N; that is not a logarithm law. The product rule applies to multiplication inside the argument, not addition.</p>
      <div class="box"><b>Worked example</b><p>If 5ˣ=125, then x=log₅125=3.</p></div>`},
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
    {q: "log₂8 equals:", o: ["2", "3", "4", "8"], a: 1, e: "2³=8, so log₂8=3."},
    {q: "The argument of a real logarithm must be:", o: ["Negative", "Zero", "Positive", "Any real number"], a: 2, e: "Real logarithms are defined for positive arguments."},
    {q: "logₐ(MN) equals:", o: ["logₐM − logₐN", "logₐM + logₐN", "logₐ(M+N)", "logₐM × logₐN"], a: 1, e: "The product rule changes multiplication into addition."},
    {q: "log₁₀1000 equals:", o: ["1", "2", "3", "10"], a: 2, e: "10³=1000."},
    {q: "If log₃(x−1)=2, x is:", o: ["7", "8", "9", "10"], a: 3, e: "x−1=3²=9, hence x=10."},
    {q: "Which is not a valid real logarithm base?", o: ["2", "10", "1", "e"], a: 2, e: "A logarithm base must be positive and not equal to 1."},
    {q: "logₐ(M/N) equals:", o: ["logₐM + logₐN", "logₐM − logₐN", "logₐN − logₐM", "logₐ(M−N)"], a: 1, e: "The quotient rule gives the difference of logarithms."},
    {q: "5ˣ=125 gives x=", o: ["2", "3", "4", "5"], a: 1, e: "125=5³."}
  ]
});
