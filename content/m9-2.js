addUnit("m9-2", {
  title: "Real and Complex Numbers",
  course: "Grade 9 Mathematics, Unit 2 (the real numbers part is ready; complex numbers will be added)",
  sections: [
    {h: "The number families", html: `
      <p>Numbers come in families, and each family sits inside a bigger one.</p>
      <div class="sets" role="img" aria-label="Natural numbers sit inside whole numbers, inside integers, inside rational numbers. Rational and irrational numbers together make the real numbers.">
        <div><b>Real numbers (R)</b>
          <div class="row">
            <div><b>Rational numbers (Q)</b>
              <div><b>Integers (Z): …, −2, −1, 0, 1, 2, …</b>
                <div><b>Whole numbers (W): 0, 1, 2, …</b>
                  <div class="nat"><b>Natural numbers (N): 1, 2, 3, …</b></div>
                </div>
              </div>
            </div>
            <div class="irr"><b>Irrational numbers: √2, √3, π, …</b></div>
          </div>
        </div>
      </div>
      <p>Every natural number is a whole number, every whole number is an integer, and every integer is rational. Rational and irrational numbers together make up the <span class="key">real numbers</span>.</p>`},
    {h: "What “rational” means", html: `
      <p>A number is <span class="key">rational</span> if it can be written as a fraction p/q, where p and q are integers and q is not zero.</p>
      <div class="box"><p>5 = 5/1 &nbsp;|&nbsp; −3 = −3/1 &nbsp;|&nbsp; 0.75 = 3/4 &nbsp;|&nbsp; 0.333… = 1/3 &nbsp;|&nbsp; √25 = 5 = 5/1</p></div>
      <p>Careful with square roots. √25 and √16 are rational because they come out as whole numbers. √2 and √3 are irrational because no fraction equals them exactly.</p>`},
    {h: "Decimals tell you the family", html: `
      <table>
        <tr><th>The decimal</th><th>Example</th><th>Family</th></tr>
        <tr><td>Ends (terminating)</td><td>0.5, 2.75, 0.125</td><td>Rational</td></tr>
        <tr><td>Never ends, but a pattern repeats (recurring)</td><td>0.333…, 0.142857142857…</td><td>Rational</td></tr>
        <tr><td>Never ends and never repeats</td><td>√2 = 1.41421356…, π = 3.14159265…</td><td>Irrational</td></tr>
      </table>
      <p>Remember: <span class="key">rational decimals end or repeat. Irrational decimals do neither.</span></p>
      <div class="box"><p><b>A common mistake</b></p><p>22/7 is often used for π, but 22/7 is only a close fraction, so it is rational. π itself is irrational.</p></div>`},
    {h: "The real number line", html: `
      <p>Every real number matches exactly one point on the number line, and every point on the line is a real number. Between any two real numbers there is always another one, so there are infinitely many.</p>`}
  ],
  count: 8,
  quiz: [
    {q: "Which of these numbers is irrational?", o: ["√16", "0.5", "√3", "3/4"], a: 2,
     e: "√16 = 4, and 0.5 and 3/4 are fractions. √3 = 1.7320508… never ends and never repeats, so it is irrational."},
    {q: "Write 0.75 as a fraction p/q in simplest form.", o: ["7/5", "3/4", "4/3", "1/75"], a: 1,
     e: "0.75 = 75/100. Divide the top and bottom by 25 and you get 3/4."},
    {q: "What is the smallest whole number?", o: ["1", "−1", "0", "There is no smallest one"], a: 2,
     e: "Whole numbers start at 0. Natural numbers start at 1."},
    {q: "What is true about the decimal form of an irrational number?", o: ["It ends after some digits", "It repeats a pattern forever", "It neither ends nor repeats", "It ends or repeats"], a: 2,
     e: "Irrational decimals go on forever with no repeating pattern. Rational decimals end or repeat."},
    {q: "1/3 = 0.333… is which kind of number?", o: ["Irrational", "Rational, with a recurring decimal", "An integer", "A whole number"], a: 1,
     e: "1/3 is a fraction of two integers, so it is rational. The repeating 3s make the decimal recurring."},
    {q: "Which set contains −5?", o: ["Natural numbers", "Whole numbers", "Integers", "Irrational numbers"], a: 2,
     e: "Natural and whole numbers have no negatives. Integers include negatives, zero and positives."},
    {q: "Which of these is rational?", o: ["√5", "π", "√7", "√25"], a: 3,
     e: "√25 = 5 = 5/1, so it is rational. √5, √7 and π are all irrational."},
    {q: "How many real numbers lie between 1 and 2?", o: ["None", "Exactly one", "Exactly nine", "Infinitely many"], a: 3,
     e: "Between any two real numbers there is always another, for example 1.5, then 1.25, then 1.125, without end."},
    {q: "Which of these decimals or roots is a rational number?", o: ["√11", "0.125", "π", "√2"], a: 1,
     e: "0.125 = 125/1000 = 1/8, a fraction of integers, so it is rational."},
    {q: "What is the smallest set listed that contains −7?", o: ["Natural numbers", "Whole numbers", "Integers", "Irrational numbers"], a: 2,
     e: "Negative numbers start at the integers. Natural and whole numbers do not include them."},
    {q: "Write 0.4 as a fraction in simplest form.", o: ["4/10", "2/5", "4/1", "1/4"], a: 1,
     e: "0.4 = 4/10, and dividing the top and bottom by 2 gives 2/5."},
    {q: "What kind of number is π?", o: ["Rational", "Integer", "Irrational", "Natural"], a: 2,
     e: "π has a decimal that never ends and never repeats, so it is irrational."},
    {q: "Which of these is a natural number?", o: ["0", "−3", "8", "1/2"], a: 2,
     e: "Natural numbers are the counting numbers 1, 2, 3, … so 8 is natural."},
    {q: "Which statement is true?", o: ["Every rational number is an integer", "Every integer is a rational number", "Every irrational number is a whole number", "Every whole number is irrational"], a: 1,
     e: "Any integer n can be written as n/1, so every integer is rational. The reverse is not true: 1/2 is rational but not an integer."},
    {q: "0.272727… (the 27 repeats forever) is:", o: ["Irrational", "Rational, with a recurring decimal", "A whole number", "Not a real number"], a: 1,
     e: "A repeating pattern means it can be written as a fraction, so it is rational."},
    {q: "Which decimal is rational?", o: ["0.6", "1.41421356… (never repeats)", "3.14159265… (never repeats)", "0.1010010001… (one more zero each time)"], a: 0,
     e: "0.6 = 3/5. The others never end and never repeat, so they are irrational."}
  ]
});
