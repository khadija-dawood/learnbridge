addUnit("m9-14", {
  title: "Ratio and Proportion",
  course: "Grade 9 Mathematics, Unit 14",
  sections: [
    {h: "Ratios", html: `
      <p>A ratio compares quantities by division. Write a:b or a/b and simplify by dividing both terms by their greatest common factor. Quantities must be expressed in compatible units.</p>
      <div class="box"><b>Worked example</b><p>12 boys to 18 girls is 12:18=2:3.</p></div>`},
    {h: "Equivalent ratios and proportion", html: `
      <p>Equivalent ratios have the same value. A proportion states that two ratios are equal: a/b=c/d, with non-zero denominators. Cross multiplication gives ad=bc.</p>
      <div class="box"><b>Worked example</b><p>3/5= x/20 gives 5x=60, so x=12.</p></div>`},
    {h: "Dividing a quantity in a ratio", html: `
      <p>To divide total T in ratio m:n, add the parts m+n. The shares are T·m/(m+n) and T·n/(m+n). For more parts, use the same method.</p>
      <div class="box"><b>Worked example</b><p>Divide Rs 600 in ratio 2:3: total parts 5; shares are Rs 240 and Rs 360.</p></div>`},
    {h: "Direct proportion", html: `
      <p>Two quantities are directly proportional if their ratio is constant: y=kx. If one doubles, the other doubles, provided the relationship remains proportional.</p>
      <div class="box"><b>Worked example</b><p>If 4 notebooks cost Rs 200, one costs Rs 50 and 7 cost Rs 350.</p></div>`},
    {h: "Inverse proportion", html: `
      <p>Two quantities are inversely proportional if their product is constant: xy=k. If one doubles, the other halves, under the same conditions.</p>
      <div class="box"><b>Worked example</b><p>If 4 workers take 6 days, 8 workers take 3 days, assuming equal work rates.</p></div>`},
    {h: "Applications and unitary method", html: `
      <p>Find the value of one unit, then multiply or divide to obtain the required amount. Check whether the situation is direct or inverse before calculating.</p>
      <div class="box"><b>Worked example</b><p>If 5 kg costs Rs 1,250, then 1 kg costs Rs 250 and 8 kg costs Rs 2,000.</p></div>`},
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
    {q: "Simplify ratio 12:18.", o: ["3:2", "2:3", "6:9", "12:6"], a: 1, e: "Divide both terms by 6."},
    {q: "If 3/5=x/20, x equals:", o: ["10", "12", "15", "18"], a: 1, e: "5x=60, so x=12."},
    {q: "Divide 600 in ratio 2:3. First share:", o: ["200", "240", "300", "360"], a: 1, e: "Total parts 5; 600×2/5=240."},
    {q: "Direct proportion has form:", o: ["xy=k", "y=kx", "x+y=k", "y=k/x²"], a: 1, e: "The ratio y/x remains constant."},
    {q: "Inverse proportion has constant:", o: ["Difference", "Sum", "Product", "Quotient y/x"], a: 2, e: "The product of corresponding values is constant."},
    {q: "If 5 kg costs Rs 1250, 1 kg costs:", o: ["Rs 125", "Rs 200", "Rs 250", "Rs 300"], a: 2, e: "1250÷5=250."},
    {q: "If 4 workers take 6 days, 8 equal-rate workers take:", o: ["2 days", "3 days", "6 days", "12 days"], a: 1, e: "Doubling workers halves time for fixed work."},
    {q: "Ratios should compare quantities in:", o: ["Any units", "Compatible units", "Only metres", "Only whole numbers"], a: 1, e: "Convert to common units before comparing."}
  ]
});
