var UNITS = {}, cur = "m9", unit = null, qs = [], i = 0, score = 0, done = false;
var COURSES = [
  {id: "m9", name: "Grade 9 Maths", units: ["Matrices", "Real and Complex Numbers", "Logarithm",
    "Algebraic Expressions and Algebraic Formulas", "Factorization", "Algebraic Manipulation",
    "Linear Equations and Inequalities", "Linear Graphs and Their Applications", "Introduction to Coordinate Geometry",
    "Congruent Triangles", "Parallelograms and Triangles", "Line Bisectors and Angle Bisectors",
    "Sides and Angles of a Triangle", "Ratio and Proportion", "Pythagoras' Theorem",
    "Theorems Related with Area", "Practical Geometry: Triangles"]},
  {id: "c10", name: "Grade 10 Computer", units: ["Programming Techniques", "Programming in C",
    "Input and Output Handling", "Control Structure", "Loop Structure", "Computer Logic and Gates",
    "World Wide Web and HTML"]}
];

function addUnit(id, u) { UNITS[id] = u; }
function shuffle(list) {
  var a = list.slice();
  for (var n = a.length - 1; n > 0; n--) {
    var j = Math.floor(Math.random() * (n + 1)), t = a[n]; a[n] = a[j]; a[j] = t;
  }
  return a;
}
function pickQuestions(u) {
  return shuffle(u.quiz).slice(0, u.pick || 10).map(function (q) {
    var order = shuffle(q.o.map(function (_, n) { return n; }));
    return {q: q.q, e: q.e, o: order.map(function (n) { return q.o[n]; }), a: order.indexOf(q.a)};
  });
}
function $(id) { return document.getElementById(id); }
function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
function show(v) {
  ["home", "lesson", "quiz"].forEach(function (s) { $(s).classList.toggle("hidden", s !== v); });
  window.scrollTo(0, 0);
}

function home() {
  var tabs = $("tabs"), list = $("units");
  tabs.innerHTML = ""; list.innerHTML = "";
  COURSES.forEach(function (c) {
    var b = el("button", "tab", c.name);
    b.setAttribute("aria-selected", c.id === cur);
    b.onclick = function () { cur = c.id; home(); };
    tabs.appendChild(b);
  });
  var course = COURSES.filter(function (c) { return c.id === cur; })[0];
  course.units.forEach(function (title, n) {
    var id = cur + "-" + (n + 1), ready = !!UNITS[id];
    var b = el("button", "chapter" + (ready ? "" : " soon"));
    var left = el("span");
    left.appendChild(el("small", "", "Unit " + (n + 1)));
    left.appendChild(el("strong", "", title));
    b.appendChild(left);
    b.appendChild(el("span", "pill", ready ? "Open" : "Coming soon"));
    if (ready) b.onclick = function () { openUnit(id); };
    list.appendChild(b);
  });
}

function openUnit(id) {
  unit = UNITS[id];
  var box = $("lesson");
  box.innerHTML = "";
  var back = el("button", "back", "Back to units");
  back.onclick = function () { show("home"); };
  box.appendChild(back);
  box.appendChild(el("h1", "", unit.title));
  box.appendChild(el("p", "tag", unit.course));
  unit.sections.forEach(function (s) {
    box.appendChild(el("h2", "", s.h));
    var d = el("div");
    d.innerHTML = s.html; // our own lesson text, never user input
    box.appendChild(d);
  });
  var go = el("button", "btn", "Start the quiz (" + Math.min(unit.pick || 10, unit.quiz.length) + " questions)");
  go.onclick = startQuiz;
  box.appendChild(el("h2", "", "Ready to test yourself?"));
  box.appendChild(go);
  show("lesson");
}

var quiz = [];
function mix(a) {
  a = a.slice();
  for (var k = a.length - 1; k > 0; k--) {
    var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t;
  }
  return a;
}
function prep(q) {
  var o = mix(q.o.map(function (t, k) { return {t: t, ok: k === q.a}; }));
  return {q: q.q, o: o.map(function (x) { return x.t; }), a: o.findIndex(function (x) { return x.ok; }), e: q.e};
}

function startQuiz() {
  quiz = mix(unit.quiz).map(prep);
  i = 0; score = 0;
  qs = pickQuestions(unit);
  $("qtitle").textContent = unit.title + " quiz";
  $("result").classList.add("hidden");
  $("qbox").classList.remove("hidden");
  show("quiz");
  ask();
}

function ask() {
  done = false;
  var q = quiz[i], box = $("qbox");
  $("qcount").textContent = "Question " + (i + 1) + " of " + quiz.length;
  $("bar").style.width = (i / quiz.length * 100) + "%";
  box.innerHTML = "";
  box.appendChild(el("h3", "", q.q));
  q.o.forEach(function (text, k) {
    var b = el("button", "opt", text);
    b.onclick = function () { pick(k); };
    box.appendChild(b);
  });
  var fb = el("div", "fb hidden"); fb.id = "fb"; fb.setAttribute("aria-live", "polite");
  var next = el("button", "btn hidden", i === quiz.length - 1 ? "See my score" : "Next question");
  next.id = "next";
  next.onclick = function () { if (i === quiz.length - 1) finish(); else { i++; ask(); } };
  box.appendChild(fb); box.appendChild(next);
}

function pick(k) {
  if (done) return;
  done = true;
  var q = quiz[i];
  document.querySelectorAll(".opt").forEach(function (o, n) {
    o.disabled = true;
    if (n === q.a) o.classList.add("right");
    else if (n === k) o.classList.add("wrong");
  });
  if (k === q.a) score++;
  $("fb").textContent = (k === q.a ? "Correct. " : "Not quite. ") + q.e;
  $("fb").classList.remove("hidden");
  $("next").classList.remove("hidden");
  $("next").focus();
}

function finish() {
  var n = quiz.length, r = $("result");
  $("bar").style.width = "100%";
  $("qbox").classList.add("hidden");
  r.innerHTML = ""; r.classList.remove("hidden");
  r.appendChild(el("h2", "", "You scored " + score + " out of " + n));
  r.appendChild(el("p", "", score === n ? "Perfect score. Well done." :
    score >= n * 0.7 ? "Strong work. Read the explanations for the ones you missed and try again." :
    "Good start. Go back through the lesson, then try the quiz again."));
  var again = el("button", "btn", "Try again"); again.onclick = startQuiz;
  var back = el("button", "back", "Back to the lesson"); back.onclick = function () { show("lesson"); };
  r.appendChild(again); r.appendChild(back);
}

function start() {
  $("logo").onclick = function () { show("home"); };
  $("backLesson").onclick = function () { show("lesson"); };
  home();
}
