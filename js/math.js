// Small math helpers used by the calculator.
// Kept in its own file so the core logic is easy to read on its own.

var OPERATOR_LABEL = {
  "+": "+",
  "-": "\u2212",
  "*": "\u00D7",
  "/": "\u00F7"
};

function compute(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? NaN : a / b;
    default:
      return NaN;
  }
}

function formatNumber(value) {
  if (!isFinite(value)) {
    return "Can't divide by zero";
  }
  var abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-6 || abs >= 1e15)) {
    return value.toExponential(6);
  }
  var rounded = Math.round(value * 1e10) / 1e10;
  return String(rounded);
}
