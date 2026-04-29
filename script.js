const display = document.getElementById("display");

function clearDisplay() {
  display.value = "0";
}

function backspace() {
  display.value = display.value.length > 1
    ? display.value.slice(0, -1)
    : "0";
}

function appendValue(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

// Prevent double operators
function appendOperator(op) {
  const last = display.value.slice(-1);
  if ("+-*/".includes(last)) {
    display.value = display.value.slice(0, -1) + op;
  } else {
    display.value += op;
  }
}

// π handling
function appendPi() {
  const last = display.value.slice(-1);
  if (!"+-*/(".includes(last) && display.value !== "0") {
    display.value += "*";
  }
  display.value += Math.PI.toFixed(6);
}

// 🔐 Safe calculation
function calculate() {
  try {
    const expr = display.value;
    if (!/^[0-9+\-*/(). ]+$/.test(expr)) {
      display.value = "Error";
      return;
    }
    display.value = safeEvaluate(expr);
  } catch {
    display.value = "Error";
  }
}

// BODMAS parser
function safeEvaluate(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\+|\-|\*|\/|\(|\))/g);
  const values = [];
  const ops = [];
  const prec = { "+": 1, "-": 1, "*": 2, "/": 2 };

  function applyOp() {
    const b = values.pop();
    const a = values.pop();
    const op = ops.pop();
    if (op === "+") values.push(a + b);
    if (op === "-") values.push(a - b);
    if (op === "*") values.push(a * b);
    if (op === "/") values.push(b === 0 ? NaN : a / b);
  }

  for (let t of tokens) {
    if (!isNaN(t)) values.push(parseFloat(t));
    else if (t === "(") ops.push(t);
    else if (t === ")") {
      while (ops[ops.length - 1] !== "(") applyOp();
      ops.pop();
    } else {
      while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) applyOp();
      ops.push(t);
    }
  }

  while (ops.length) applyOp();
  return values[0];
}

/* 🧠 Scientific Functions */

// Trigonometry (degrees)
function calculateTrig(type) {
  const value = parseFloat(display.value);
  if (isNaN(value)) return;

  const rad = value * (Math.PI / 180);
  let result;

  if (type === "sin") result = Math.sin(rad);
  if (type === "cos") result = Math.cos(rad);
  if (type === "tan") result = Math.tan(rad);

  display.value = result.toFixed(6);
}

function calculateSqrt() {
  const v = parseFloat(display.value);
  display.value = v < 0 ? "Error" : Math.sqrt(v).toFixed(6);
}

function square() {
  const v = parseFloat(display.value);
  display.value = Math.pow(v, 2).toFixed(6);
}

function calculateLog() {
  const v = parseFloat(display.value);
  display.value = v <= 0 ? "Error" : Math.log10(v).toFixed(6);
}

// ⌨️ Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") appendValue(e.key);
  if ("+-*/".includes(e.key)) appendOperator(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") backspace();
  if (e.key === "Escape") clearDisplay();
});
