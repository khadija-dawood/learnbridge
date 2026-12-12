addUnit("m9-2", {
  title: "Real and Complex Numbers",
  course: "Grade 9 Mathematics, Unit 2",
  sections: [
    {h: "Number systems", html: `
      <p>Natural numbers are 1,2,3,…; whole numbers include 0; integers include negative whole numbers; rational numbers can be written p/q with integers p,q and q≠0. Irrational numbers cannot be written as such a fraction. Rational and irrational numbers together form the real numbers.</p>
      <div class="box"><b>Worked example</b><p>−4 is an integer and rational because −4 = −4/1. √2 and π are irrational.</p></div>`},
    {h: "Rational and irrational decimals", html: `
      <p>A rational decimal either terminates or repeats a fixed block. An irrational decimal neither terminates nor repeats. A square root of a perfect square is rational; a square root of a non-square positive integer is irrational.</p>
      <div class="box"><b>Worked example</b><p>0.375 = 375/1000 = 3/8. The decimal 0.272727… = 27/99 = 3/11.</p></div>`},
    {h: "Real-number operations and intervals", html: `
      <p>Real numbers can be compared and placed on a number line. The distance between a and b is |a−b|. An interval (a,b) excludes endpoints; [a,b] includes them. Use number-line order when adding inequalities; multiplying or dividing by a negative reverses the inequality sign.</p>
      <div class="box"><b>Worked example</b><p>|−3−2| = 5. The interval [2,5) contains 2 but does not contain 5.</p></div>`},
    {h: "Imaginary and complex numbers", html: `
      <p>The imaginary unit i is defined by i² = −1, so √−a = i√a for a&gt;0. A complex number has the form a+bi, where a is the real part and b is the coefficient of the imaginary part. Real numbers are complex numbers with b=0.</p>
      <div class="box"><b>Worked example</b><p>√−25 = 5i. In 4−3i, the real part is 4 and the imaginary coefficient is −3.</p></div>`},
    {h: "Operations with complex numbers", html: `
      <p>Add and subtract by combining real parts and imaginary parts separately. Multiply using distributive law and replace i² with −1. The conjugate of a+bi is a−bi. The product of conjugates is a²+b².</p>
      <div class="box"><b>Worked example</b><p>(2+3i)+(4−i)=6+2i. (2+i)(3−i)=6−2i+3i−i²=7+i.</p></div>`},
    {h: "Powers of i and modulus", html: `
      <p>Powers of i repeat in a cycle of four: i, −1, −i, 1. The modulus of a+bi is √(a²+b²), its distance from the origin in the complex plane.</p>
      <div class="box"><b>Worked example</b><p>|3+4i|=√(9+16)=5. i²⁰=(i⁴)⁵=1.</p></div>`},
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
    {q: "Which number is irrational?", o: ["√49", "0.25", "√7", "−3"], a: 2, e: "√7 cannot be expressed as a ratio of integers."},
    {q: "Which decimal represents a rational number?", o: ["A terminating decimal", "A non-terminating, non-repeating decimal", "π", "√2"], a: 0, e: "Every terminating decimal can be written as a fraction."},
    {q: "What is i²?", o: ["1", "−1", "i", "−i"], a: 1, e: "The imaginary unit is defined by i²=−1."},
    {q: "What is √−36?", o: ["−6", "6", "6i", "−6i"], a: 2, e: "√−36=√36 × √−1=6i."},
    {q: "What is (2+3i)+(1−i)?", o: ["3+2i", "1+4i", "3+4i", "2+2i"], a: 0, e: "Add real parts and imaginary coefficients separately."},
    {q: "What is the conjugate of 5−2i?", o: ["−5+2i", "5+2i", "−5−2i", "2+5i"], a: 1, e: "Change the sign of the imaginary part."},
    {q: "What is |3+4i|?", o: ["7", "1", "5", "25"], a: 2, e: "The modulus is √(3²+4²)=5."},
    {q: "What is i⁴?", o: ["−1", "i", "−i", "1"], a: 3, e: "Powers of i repeat every four; i⁴=1."}
  ]
});
