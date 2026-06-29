// Keyboard shortcuts so students can type naturally instead of clicking.

function bindKeyboard(calc) {
  window.addEventListener("keydown", function (e) {
    var key = e.key;

    if (key >= "0" && key <= "9") {
      calc.inputDigit(key);
    } else if (key === ".") {
      calc.inputDot();
    } else if (key === "+" || key === "-" || key === "*" || key === "/") {
      e.preventDefault();
      calc.chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
      e.preventDefault();
      calc.evaluate();
    } else if (key === "Backspace") {
      calc.backspace();
    } else if (key === "Escape") {
      calc.clearAll();
    } else if (key === "%") {
      calc.percent();
    }
  });
}
