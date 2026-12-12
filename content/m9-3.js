addUnit("m9-3", {
  title: "Logarithms",
  course: "Grade 9 Mathematics · Foundation to Entrance-Test Practice",
  topics: [
    {
      title: "1. Exponents: the idea behind logarithms",
      learn: `
        <p>Before logarithms, understand powers. In <strong>2³ = 8</strong>, 2 is the base, 3 is the exponent (or power), and 8 is the value. The exponent tells us how many times the base is used as a factor: 2³ = 2 × 2 × 2 = 8.</p>
        <div class="box"><b>Why this matters</b><p>A logarithm reverses this question. Instead of asking “What is 2³?”, we ask “2 raised to what power gives 8?” The answer is 3.</p></div>
        <h3>More examples</h3>
        <ul><li>3² = 9 because 3 × 3 = 9.</li><li>5³ = 125 because 5 × 5 × 5 = 125.</li><li>10⁰ = 1. Any non-zero number raised to power zero equals 1.</li><li>2⁻² = 1/2² = 1/4. A negative exponent means reciprocal.</li></ul>
        <h3>Exponent rules you should know</h3>
        <p>For the same non-zero base: aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; and a⁻ⁿ = 1/aⁿ. These rules will help when solving exponential and logarithmic questions.</p>
        <div class="box"><b>Worked example</b><p>Simplify 2³ × 2⁴. Keep the base 2 and add exponents: 2³⁺⁴ = 2⁷ = 128.</p></div>`,
      practice: [
        {q:"Evaluate 4³.",hint:"Multiply 4 by itself three times.",answer:"4³ = 4 × 4 × 4 = <strong>64</strong>."},
        {q:"Simplify 3² × 3⁴ as a single power.",hint:"When multiplying equal bases, add their exponents.",answer:"3² × 3⁴ = 3²⁺⁴ = <strong>3⁶</strong>."}
      ],
      quiz: [
        {q:"In 7⁴, what is the exponent?",o:["7","4","28","11"],a:1,e:"The exponent is 4; it tells us how many factors of 7 are multiplied."},
        {q:"What is 2⁵?",o:["10","16","32","64"],a:2,e:"2⁵ = 2 × 2 × 2 × 2 × 2 = 32."},
        {q:"Which expression equals 5⁻²?",o:["−25","−1/25","1/25","25"],a:2,e:"A negative exponent means reciprocal: 5⁻² = 1/5² = 1/25."}
      ]
    },
    {
      title: "2. What a logarithm means",
      learn: `
        <p>A <strong>logarithm tells us the exponent</strong>. The statement logₐ x = y means exactly the same thing as aʸ = x. Read it as “the logarithm of x to base a is y.”</p>
        <div class="box"><b>The two forms</b><p>Exponential form: <strong>aʸ = x</strong><br>Logarithmic form: <strong>logₐ x = y</strong></p></div>
        <p>For real logarithms, the base must satisfy a &gt; 0 and a ≠ 1, and the argument must satisfy x &gt; 0. The base cannot be 1 because 1 raised to any power is still 1, so it cannot produce every positive number.</p>
        <h3>Think of it as a missing-exponent question</h3>
        <p>log₂ 8 = ? asks: “2 to what power equals 8?” Since 2³ = 8, the answer is 3.</p>
        <div class="box"><b>Worked examples</b><ol><li>log₃ 27 = 3 because 3³ = 27.</li><li>log₅ 25 = 2 because 5² = 25.</li><li>log₁₀ 1 = 0 because 10⁰ = 1.</li><li>log₄ 1/4 = −1 because 4⁻¹ = 1/4.</li></ol></div>
        <p><strong>Important:</strong> logₐ x is an exponent, not a multiplication of “log”, a and x.</p>`,
      practice: [
        {q:"Evaluate log₂ 16.",hint:"Ask what power of 2 gives 16.",answer:"2⁴ = 16, so <strong>log₂ 16 = 4</strong>."},
        {q:"Evaluate log₇ 1.",hint:"Any valid base raised to which power gives 1?",answer:"7⁰ = 1, so <strong>log₇ 1 = 0</strong>."}
      ],
      quiz: [
        {q:"log₃ 81 equals:",o:["3","4","9","27"],a:1,e:"3⁴ = 81, so the logarithm is 4."},
        {q:"log₅ 1 equals:",o:["1","5","0","−1"],a:2,e:"5⁰ = 1, therefore log₅ 1 = 0."},
        {q:"Which is a valid real logarithm?",o:["log₂(−8)","log₁(8)","log₃(0)","log₄(16)"],a:3,e:"The base must be positive and not 1, and the argument must be positive. Only log₄(16) meets these conditions."}
      ]
    },
    {
      title: "3. Converting between exponential and logarithmic form",
      learn: `
        <p>Conversion is one of the most useful logarithm skills. Both forms express the same relationship; only the arrangement changes.</p>
        <div class="box"><b>Conversion pattern</b><p>aᵇ = c  ⇔  logₐ c = b</p><p>The base stays the base, the result becomes the logarithm's argument, and the exponent becomes the answer.</p></div>
        <h3>Worked example 1: exponential to logarithmic</h3><p>Convert 2⁵ = 32.</p><ol><li>Base is 2.</li><li>Result is 32, so it goes inside the logarithm.</li><li>Exponent is 5, so it goes after the equals sign.</li></ol><p><strong>Answer: log₂ 32 = 5.</strong></p>
        <h3>Worked example 2: logarithmic to exponential</h3><p>Convert log₃ 81 = 4. The base is 3, the exponent is 4 and the result is 81. Therefore <strong>3⁴ = 81</strong>.</p>
        <h3>Worked example 3: negative exponent</h3><p>log₂(1/8) = −3 because 2⁻³ = 1/8. A negative logarithm answer is possible when the argument lies between 0 and 1 for a base greater than 1.</p>
        <p>To check a conversion, rewrite it in the other form and verify the power.</p>`,
      practice: [
        {q:"Write 4³ = 64 in logarithmic form.",hint:"Keep 4 as the base; move 64 inside log and 3 after the equals sign.",answer:"<strong>log₄ 64 = 3</strong>."},
        {q:"Write log₅ 125 = 3 in exponential form.",hint:"The base is 5 and the exponent is 3.",answer:"<strong>5³ = 125</strong>."}
      ],
      quiz: [
        {q:"The logarithmic form of 3⁴ = 81 is:",o:["log₈₁ 3 = 4","log₃ 81 = 4","log₄ 3 = 81","log₃ 4 = 81"],a:1,e:"The base remains 3, the result 81 becomes the argument, and the exponent 4 is the value."},
        {q:"The exponential form of log₂ 32 = 5 is:",o:["2³² = 5","5² = 32","2⁵ = 32","32⁵ = 2"],a:2,e:"The base 2 raised to the logarithm value 5 gives the argument 32."},
        {q:"log₃(1/27) equals:",o:["3","−3","−9","1/3"],a:1,e:"3⁻³ = 1/27, so the logarithm is −3."}
      ]
    },
    {
      title: "4. Common logarithms and natural logarithms",
      learn: `
        <p>A logarithm's base is sometimes omitted because two bases are especially common.</p>
        <h3>Common logarithm</h3><p>The common logarithm has base 10. It is written <strong>log x</strong>, which means log₁₀ x. For example, log 100 = 2 because 10² = 100.</p>
        <ul><li>log 1 = 0, because 10⁰ = 1.</li><li>log 10 = 1, because 10¹ = 10.</li><li>log 1000 = 3, because 10³ = 1000.</li></ul>
        <h3>Natural logarithm</h3><p>The natural logarithm has base <strong>e</strong>, an irrational number approximately equal to 2.71828. It is written <strong>ln x</strong>. For example, ln(e³) = 3.</p>
        <div class="box"><b>Worked examples</b><p>log 0.01 = −2 because 10⁻² = 0.01.<br>ln(e⁵) = 5 because the natural logarithm asks for the exponent on e.</p></div>
        <p>On a calculator, use the <strong>log</strong> key for base 10 and the <strong>ln</strong> key for base e. Both require a positive argument.</p>
        <p>Natural logarithms are widely used in science, growth and decay models. They are included here as broader mathematical knowledge; check your own exam syllabus for which notation is required.</p>`,
      practice: [
        {q:"Evaluate log 10000.",hint:"10000 is a power of 10.",answer:"10⁴ = 10000, so <strong>log 10000 = 4</strong>."},
        {q:"Evaluate ln(e⁻²).",hint:"The natural logarithm returns the exponent on e.",answer:"<strong>ln(e⁻²) = −2</strong>."}
      ],
      quiz: [
        {q:"The expression log 1000 usually means:",o:["log₂ 1000","log₁₀ 1000","ln 1000","log₁₀₀₀ 10"],a:1,e:"When no base is written, log commonly denotes base 10."},
        {q:"ln(e⁴) equals:",o:["e","4","1/4","4e"],a:1,e:"The natural logarithm reverses exponentiation with base e, returning the exponent 4."},
        {q:"The approximate value of e is:",o:["1.414","2.718","3.142","10"],a:1,e:"The mathematical constant e is approximately 2.71828."}
      ]
    },
    {
      title: "5. The product, quotient and power laws",
      learn: `
        <p>Logarithm laws help us rewrite complicated expressions. They work for positive arguments and a valid common base. The laws do not mean that a logarithm distributes over addition.</p>
        <h3>Product law</h3><p><strong>logₐ(MN) = logₐ M + logₐ N</strong>. Multiplication inside one logarithm becomes addition between two logarithms.</p><div class="box"><b>Example</b><p>log₂(8 × 4) = log₂8 + log₂4 = 3 + 2 = <strong>5</strong>.</p></div>
        <h3>Quotient law</h3><p><strong>logₐ(M/N) = logₐ M − logₐ N</strong>. Division inside one logarithm becomes subtraction.</p><div class="box"><b>Example</b><p>log₂(32/4) = log₂32 − log₂4 = 5 − 2 = <strong>3</strong>.</p></div>
        <h3>Power law</h3><p><strong>logₐ(Mᵏ) = k logₐ M</strong>. The exponent on the argument can move to the front as a multiplier.</p><div class="box"><b>Example</b><p>log₃(9²) = 2 log₃9 = 2 × 2 = <strong>4</strong>.</p></div>
        <h3>A common trap</h3><p><strong>log(M + N) is not equal to log M + log N.</strong> There is no general addition law. For example, log₁₀(10 + 10) = log₁₀20, whereas log₁₀10 + log₁₀10 = 2. These are not equal.</p>`,
      practice: [
        {q:"Expand log₅(25x), assuming x &gt; 0.",hint:"Use the product law to split the product into a sum.",answer:"log₅(25x) = log₅2 5 + log₅x = <strong>2 + log₅x</strong>."},
        {q:"Evaluate log₂(64/8).",hint:"Use the quotient law or simplify the fraction first.",answer:"64/8 = 8 and log₂8 = 3. Alternatively, 6 − 3 = <strong>3</strong>."},
        {q:"Expand log₃(x⁴), where x &gt; 0.",hint:"Move the exponent to the front.",answer:"<strong>4 log₃x</strong>."}
      ],
      quiz: [
        {q:"logₐ(MN) is equal to:",o:["logₐM − logₐN","logₐM + logₐN","logₐM × logₐN","logₐ(M + N)"],a:1,e:"The product law converts multiplication of positive arguments into addition of logarithms."},
        {q:"log₂(32/4) equals:",o:["2","3","4","5"],a:1,e:"32/4 = 8 and log₂8 = 3."},
        {q:"Which expression is equal to log₄(x³), for x &gt; 0?",o:["3 + log₄x","log₄x + 3","3 log₄x","(log₄x)³"],a:2,e:"The power law brings the exponent 3 in front as a multiplier."},
        {q:"Which statement is generally false?",o:["logₐ(MN)=logₐM+logₐN","logₐ(M/N)=logₐM−logₐN","logₐ(Mᵏ)=klogₐM","logₐ(M+N)=logₐM+logₐN"],a:3,e:"There is no general logarithm law that splits addition inside the argument."}
      ]
    },
    {
      title: "6. Expanding and condensing logarithmic expressions",
      learn: `
        <p><strong>Expanding</strong> means changing one logarithm into several terms. <strong>Condensing</strong> means combining several logarithms into one. Both use the product, quotient and power laws in reverse directions.</p>
        <h3>Example: expand</h3><p>Expand logₐ(x²y/z), where x, y and z are positive.</p><ol><li>Split the division: logₐ(x²y) − logₐz.</li><li>Split the product: logₐ(x²) + logₐy − logₐz.</li><li>Apply the power law: <strong>2logₐx + logₐy − logₐz</strong>.</li></ol>
        <h3>Example: condense</h3><p>Condense 2log₃x + log₃y − log₃z.</p><ol><li>Move the coefficient to an exponent: log₃(x²) + log₃y − log₃z.</li><li>Combine the sum using the product law: log₃(x²y) − log₃z.</li><li>Combine the difference using the quotient law: <strong>log₃(x²y/z)</strong>.</li></ol>
        <div class="box"><b>Strategy</b><p>When expanding, powers come down, products split into sums and quotients split into differences. When condensing, reverse those steps. Keep the base the same throughout.</p></div>
        <p>Domain matters: expressions such as logₐx require x &gt; 0. Do not silently allow negative or zero logarithm arguments.</p>`,
      practice: [
        {q:"Expand log₂(8x), where x &gt; 0.",hint:"Split the product, then evaluate the constant logarithm.",answer:"log₂8 + log₂x = <strong>3 + log₂x</strong>."},
        {q:"Condense log₅x + log₅y.",hint:"A sum of logs with the same base comes from multiplying their arguments.",answer:"<strong>log₅(xy)</strong>, for x &gt; 0 and y &gt; 0."}
      ],
      quiz: [
        {q:"Expand log₃(x²y), where x,y are positive.",o:["2log₃x + log₃y","log₃x + 2log₃y","2log₃(x+y)","log₃x × log₃y"],a:0,e:"The product splits into a sum, and the exponent 2 becomes a coefficient."},
        {q:"Condense log₂m − log₂n, where m,n are positive.",o:["log₂(mn)","log₂(m+n)","log₂(m/n)","log₂(n/m)"],a:2,e:"A difference of logarithms with the same base is the logarithm of the quotient in the same order."},
        {q:"Which expression is the expansion of logₐ(x³/y)?",o:["3logₐx + logₐy","3logₐx − logₐy","logₐx − 3logₐy","logₐ(x−y)"],a:1,e:"The quotient gives subtraction, and the power 3 becomes a coefficient."}
      ]
    },
    {
      title: "7. Change of base and calculator evaluation",
      learn: `
        <p>Sometimes we need logₐx but our calculator only has log (base 10) and ln (base e). The <strong>change-of-base formula</strong> lets us evaluate it:</p>
        <div class="box"><p><strong>logₐx = log_b x ÷ log_b a</strong></p><p>Here b can be any valid base, commonly 10 or e.</p></div>
        <h3>Worked example: log₂10</h3><ol><li>Choose base 10: log₂10 = log 10 ÷ log 2.</li><li>Use calculator values: 1 ÷ 0.3010…</li><li>The result is approximately <strong>3.3219</strong>.</li></ol>
        <h3>Worked example: log₃7</h3><p>log₃7 = ln 7 ÷ ln 3 ≈ 1.9459 ÷ 1.0986 ≈ <strong>1.7712</strong>.</p>
        <p>The result is usually not a whole number. An approximate decimal is appropriate when the question asks for a calculator evaluation. Keep extra digits during working and round only the final answer to the requested accuracy.</p>
        <p>Always check that the argument is positive and the original base is positive and not 1.</p>`,
      practice: [
        {q:"Use change of base to write log₂7 using common logarithms. Do not calculate.",hint:"Put log of the argument in the numerator and log of the original base in the denominator.",answer:"<strong>log₂7 = log 7 / log 2</strong>."},
        {q:"Estimate log₁₀50 to two decimal places using a calculator.",hint:"Use the log key. Keep more digits until the final rounding.",answer:"log₁₀50 ≈ 1.69897, so to two decimal places it is <strong>1.70</strong>."}
      ],
      quiz: [
        {q:"Which is the correct change-of-base expression for log₃8?",o:["log 3 / log 8","log 8 / log 3","log 8 × log 3","log(8 − 3)"],a:1,e:"The logarithm of the argument is divided by the logarithm of the original base."},
        {q:"Using log₂10 ≈ 3.3219, log₂10 to two decimal places is:",o:["3.21","3.32","3.33","3.42"],a:1,e:"Rounding 3.3219 to two decimal places gives 3.32."},
        {q:"The change-of-base formula can use:",o:["Only base 10","Only base 2","Any valid positive base other than 1","A negative base"],a:2,e:"The new base can be any positive number other than 1, provided the logarithm is defined."}
      ]
    },
    {
      title: "8. Solving simple logarithmic equations",
      learn: `
        <p>A logarithmic equation contains an unknown inside a logarithm or in a logarithmic expression. The main strategy is to convert the logarithm to exponential form. <strong>Always check the domain</strong>: every logarithm argument must be positive.</p>
        <h3>Type 1: one logarithm equals a number</h3><div class="box"><b>Example</b><p>Solve log₃(x − 1) = 2.</p><ol><li>Convert to exponential form: x − 1 = 3².</li><li>Evaluate: x − 1 = 9.</li><li>Solve: x = 10.</li><li>Domain check: x − 1 &gt; 0, so x &gt; 1. The answer 10 is valid.</li></ol></div>
        <h3>Type 2: logarithms with the same base</h3><div class="box"><b>Example</b><p>Solve log₂x = 5. Convert: x = 2⁵ = <strong>32</strong>. The domain x &gt; 0 is satisfied.</p></div>
        <h3>Type 3: use a logarithm law first</h3><div class="box"><b>Example</b><p>Solve log₁₀x + log₁₀2 = 1, with x &gt; 0.</p><ol><li>Combine using the product law: log₁₀(2x) = 1.</li><li>Convert: 2x = 10¹ = 10.</li><li>Therefore x = 5, which is positive and valid.</li></ol></div>
        <p>Do not assume that two logarithms can be combined if their bases differ. Do not accept an answer that makes any original logarithm's argument zero or negative.</p>`,
      practice: [
        {q:"Solve log₂(x + 3) = 4.",hint:"Convert to exponential form, then isolate x. Check x + 3 is positive.",answer:"x + 3 = 2⁴ = 16, so <strong>x = 13</strong>. The argument is 16, which is positive."},
        {q:"Solve log₅x = 2.",hint:"Ask what number x must be so that its base-5 logarithm is 2.",answer:"x = 5² = <strong>25</strong>. This satisfies x &gt; 0."}
      ],
      quiz: [
        {q:"If log₂(x − 2) = 3, then x equals:",o:["6","8","10","12"],a:2,e:"x − 2 = 2³ = 8, so x = 10. Its logarithm argument is positive."},
        {q:"Solve log₃x = 4.",o:["12","27","64","81"],a:3,e:"Converting to exponential form gives x = 3⁴ = 81."},
        {q:"Why must a solution be checked in the original logarithmic equation?",o:["The base must become zero","Every logarithm argument must be positive","The answer must be an integer","Logarithms cannot contain variables"],a:1,e:"A real logarithm is defined only when its argument is strictly positive."}
      ]
    },
    {
      title: "9. Exponential equations and real-world uses",
      learn: `
        <p>Logarithms are especially useful when the unknown is an exponent. If simple inspection does not reveal the power, take a logarithm of both sides.</p>
        <h3>Worked example: exact power</h3><p>Solve 5ˣ = 125. Since 125 = 5³, x = <strong>3</strong>. A logarithm expresses the same result: x = log₅125 = 3.</p>
        <h3>Worked example: calculator solution</h3><p>Solve 2ˣ = 20.</p><ol><li>Take logarithms: log(2ˣ) = log 20.</li><li>Use the power law: x log 2 = log 20.</li><li>Divide: x = log 20 / log 2 ≈ <strong>4.3219</strong>.</li></ol>
        <h3>Where logarithms are used</h3><ul><li><strong>Sound:</strong> decibel levels use a logarithmic scale.</li><li><strong>Earthquakes:</strong> magnitude scales are logarithmic in their mathematical construction.</li><li><strong>Chemistry:</strong> pH is defined using a negative base-10 logarithm of hydrogen-ion activity (often approximated using concentration in introductory problems).</li><li><strong>Growth and decay:</strong> logarithms help find the time needed to reach a particular amount when a quantity changes exponentially.</li></ul>
        <div class="box"><b>Growth model example</b><p>If a quantity doubles every hour, after t hours it is multiplied by 2ᵗ. To find when it becomes 16 times as large, solve 2ᵗ = 16. Since 2⁴ = 16, it takes <strong>4 hours</strong>.</p></div>
        <p>Logarithmic scales compare ratios, not equal additive steps. A change of one unit on a base-10 logarithmic scale corresponds to a factor of 10 in the underlying quantity.</p>`,
      practice: [
        {q:"Solve 3ˣ = 81 by inspection.",hint:"Write 81 as a power of 3.",answer:"81 = 3⁴, so <strong>x = 4</strong>."},
        {q:"A bacteria population follows P = 100 × 2ᵗ. When will it reach 800?",hint:"Set 100 × 2ᵗ = 800, divide by 100, then identify the power of 2.",answer:"2ᵗ = 8 = 2³, so <strong>t = 3 time units</strong>."}
      ],
      quiz: [
        {q:"Solve 4ˣ = 64.",o:["2","3","4","6"],a:1,e:"64 = 4³, so x = 3."},
        {q:"If P = 50 × 2ᵗ, when is P = 400?",o:["2 time units","3 time units","4 time units","8 time units"],a:1,e:"50 × 2ᵗ = 400 gives 2ᵗ = 8 = 2³, so t = 3."},
        {q:"A one-unit increase on a base-10 logarithmic scale represents a factor of:",o:["2","5","10","100"],a:2,e:"A one-unit change in a base-10 logarithm corresponds to multiplying the original quantity by 10."}
      ]
    },
    {
      title: "10. Mixed problem-solving and exam readiness",
      learn: `
        <p>This final topic brings the main ideas together. In an unfamiliar question, first identify what is being asked: evaluate a logarithm, convert notation, apply a law, solve an equation or interpret an application.</p>
        <h3>A reliable problem-solving routine</h3><ol><li>Identify the base and argument.</li><li>Check the domain and restrictions.</li><li>Choose the correct definition or logarithm law.</li><li>Show each algebraic step clearly.</li><li>Check the result in the original question.</li><li>Round only when the question requests an approximation.</li></ol>
        <h3>Common errors to avoid</h3><ul><li>Writing log(M + N) = log M + log N. This is not a valid law.</li><li>Forgetting that the argument must be positive.</li><li>Mixing bases while combining logarithms.</li><li>Dropping a negative sign when using negative exponents.</li><li>Rounding too early in a calculator problem.</li><li>Solving an equation but failing to check the original domain.</li></ul>
        <div class="box"><b>Mixed worked example</b><p>Simplify log₂(16) + log₂(4) − log₂(8). Evaluate each term: 4 + 2 − 3 = <strong>3</strong>. Check: 2³ = 8.</p></div>
        <p>For board examinations, practise definitions, conversions, laws and routine equations. For admission-test preparation, also practise unfamiliar combinations, reasoning about domains and calculator-free estimation.</p>`,
      practice: [
        {q:"Evaluate log₂16 + log₂4 − log₂8.",hint:"Evaluate each logarithm by asking which power of 2 gives its argument.",answer:"4 + 2 − 3 = <strong>3</strong>."},
        {q:"Explain why log₂(−4) is not a real number.",hint:"Think about whether any real power of 2 can produce a negative result.",answer:"For every real number y, 2ʸ is positive. Therefore no real exponent satisfies 2ʸ = −4, and the real logarithm is undefined."}
      ],
      quiz: [
        {q:"Evaluate log₂16 + log₂4 − log₂8.",o:["1","2","3","4"],a:2,e:"The three terms are 4, 2 and 3, so 4 + 2 − 3 = 3."},
        {q:"Which condition is required for logₐx to be a real logarithm?",o:["a &gt; 0, a ≠ 1 and x &gt; 0","a &lt; 0 and x &gt; 0","a = 1 and x &gt; 0","a &gt; 0 and x may be zero"],a:0,e:"The real logarithm requires a positive base other than 1 and a strictly positive argument."},
        {q:"Which is a valid simplification of log₃(9x), x &gt; 0?",o:["2 + log₃x","2log₃x","log₃9 × log₃x","log₃(9 + x)"],a:0,e:"The product law gives log₃9 + log₃x, and log₃9 = 2."},
        {q:"If 10ˣ = 0.001, x equals:",o:["3","−3","−2","0.001"],a:1,e:"0.001 = 10⁻³, so x = −3."}
      ]
    }
  ]
});
