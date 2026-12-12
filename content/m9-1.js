addUnit("m9-1", {
  title: "Matrices",
  course: "Grade 9 Mathematics, Unit 1",
  sections: [
    {h: "What is a matrix?", html: `
      <p>A matrix is a rectangular arrangement of numbers or symbols in rows and columns, written inside brackets. Each entry is called an element. Matrices are useful for organizing information and solving systems of equations.</p>
      <div class="box"><b>Worked example</b><p>A matrix with 2 rows and 3 columns has order 2 × 3. The first number always counts rows; the second counts columns.</p></div>`},
    {h: "Types and order of matrices", html: `
      <p>A row matrix has one row; a column matrix has one column. A rectangular matrix has unequal numbers of rows and columns. A square matrix has the same number of rows and columns. A zero matrix contains only zeros. A diagonal matrix is square and has zeros off its main diagonal; an identity matrix has ones on the main diagonal and zeros elsewhere.</p>
      <div class="box"><b>Worked example</b><p>For A = [[2, 0], [0, 5]], A is a 2 × 2 diagonal matrix. I₂ = [[1,0],[0,1]] is the identity matrix of order 2.</p></div>`},
    {h: "Equality and addition", html: `
      <p>Two matrices are equal only when they have the same order and every pair of corresponding elements is equal. Addition and subtraction are defined only for matrices of the same order. Add or subtract corresponding entries.</p>
      <div class="box"><b>Worked example</b><p>If A = [[1,2],[3,4]] and B = [[5,1],[0,2]], then A+B = [[6,3],[3,6]].</p></div>`},
    {h: "Scalar multiplication", html: `
      <p>To multiply a matrix by a scalar, multiply every element by that number. A negative scalar changes the sign of each non-zero entry.</p>
      <div class="box"><b>Worked example</b><p>For 3A where A = [[1,-2],[0,4]], the result is [[3,-6],[0,12]].</p></div>`},
    {h: "Matrix multiplication", html: `
      <p>A product AB is defined when the number of columns of A equals the number of rows of B. If A is m × n and B is n × p, AB has order m × p. Multiply each row of A by each column of B and add the products. In general AB is not equal to BA.</p>
      <div class="box"><b>Worked example</b><p>A = [[1,2],[3,4]], B = [[2,0],[1,5]]. AB = [[4,10],[10,20]].</p></div>`},
    {h: "Transpose and applications", html: `
      <p>The transpose Aᵀ is formed by turning rows into columns. Matrices can represent marks, costs, schedules and transformations. Always check dimensions before an operation.</p>
      <div class="box"><b>Worked example</b><p>If A = [[1,2,3],[4,5,6]], then Aᵀ = [[1,4],[2,5],[3,6]].</p></div>`},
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
    {q: "What is the order of a matrix with 3 rows and 2 columns?", o: ["2 × 3", "3 × 2", "3 + 2", "2 × 2"], a: 1, e: "Order is rows × columns, so the order is 3 × 2."},
    {q: "Which matrix has one column?", o: ["Row matrix", "Square matrix", "Column matrix", "Identity matrix"], a: 2, e: "A column matrix contains exactly one column."},
    {q: "When are two matrices equal?", o: ["Same number of elements only", "Same order and corresponding equal entries", "Same determinant only", "Same first row"], a: 1, e: "Both order and every corresponding entry must match."},
    {q: "For A=[[1,2],[3,4]], what is 2A?", o: ["[[1,4],[6,8]]", "[[2,4],[6,8]]", "[[2,2],[3,8]]", "[[3,4],[5,6]]"], a: 1, e: "Multiply every entry by 2."},
    {q: "If A is 2×3 and B is 3×4, what is the order of AB?", o: ["2×4", "3×3", "4×2", "2×3"], a: 0, e: "The inner dimensions match; the product has the outer dimensions 2×4."},
    {q: "Is matrix multiplication always commutative?", o: ["Yes, AB=BA always", "Only for row matrices", "No, AB and BA may differ or one may be undefined", "Only for zero matrices"], a: 2, e: "Matrix multiplication is generally not commutative."},
    {q: "What does transpose do?", o: ["Changes every sign", "Swaps rows and columns", "Doubles entries", "Adds diagonal entries"], a: 1, e: "The transpose converts rows into columns."},
    {q: "What is the identity matrix of order 2?", o: ["[[0,0],[0,0]]", "[[1,1],[1,1]]", "[[1,0],[0,1]]", "[[0,1],[1,0]]"], a: 2, e: "The identity matrix has ones on the main diagonal and zeros elsewhere."}
  ]
});
