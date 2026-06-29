// Calculator state machine. Mirrors the behaviour of a typical pocket
// calculator: enter a number, pick an operator, enter another number, equals.

function createCalculator(opts) {
  var displayEl = opts.displayEl;
  var previewEl = opts.previewEl;
  var keysRoot = opts.keysRoot;
  var history = opts.history;

  var display = "0";
  var previous = null;
  var operator = null;
  var justEvaluated = false;

  function render() {
    displayEl.textContent = display;
    if (previous === null || operator === null) {
      previewEl.innerHTML = "&nbsp;";
    } else {
      previewEl.textContent =
        formatNumber(previous) + " " + OPERATOR_LABEL[operator];
    }

    // Highlight the active operator key.
    var opKeys = keysRoot.querySelectorAll("[data-operator]");
    for (var i = 0; i < opKeys.length; i++) {
      var k = opKeys[i];
      if (k.getAttribute("data-operator") === operator && justEvaluated) {
        k.classList.add("is-active");
      } else {
        k.classList.remove("is-active");
      }
    }
  }

  function inputDigit(d) {
    if (justEvaluated) {
      display = d;
    } else if (display === "0") {
      display = d;
    } else {
      // Cap raw digit length so the display doesn't overflow.
      var bare = display.replace(/[-.]/g, "");
      if (bare.length < 14) {
        display = display + d;
      }
    }
    justEvaluated = false;
    render();
  }

  function inputDot() {
    if (justEvaluated) {
      display = "0.";
    } else if (display.indexOf(".") === -1) {
      display = display + ".";
    }
    justEvaluated = false;
    render();
  }

  function clearAll() {
    display = "0";
    previous = null;
    operator = null;
    justEvaluated = false;
    render();
  }

  function backspace() {
    if (justEvaluated) {
      clearAll();
      return;
    }
    if (
      display.length <= 1 ||
      (display.length === 2 && display.charAt(0) === "-")
    ) {
      display = "0";
    } else {
      display = display.slice(0, -1);
    }
    render();
  }

  function toggleSign() {
    if (display === "0") return;
    if (display.charAt(0) === "-") {
      display = display.slice(1);
    } else {
      display = "-" + display;
    }
    render();
  }

  function percent() {
    display = formatNumber(parseFloat(display) / 100);
    render();
  }

  function chooseOperator(next) {
    var current = parseFloat(display);
    if (previous !== null && operator && !justEvaluated) {
      var result = compute(previous, current, operator);
      display = formatNumber(result);
      previous = isFinite(result) ? result : null;
    } else {
      previous = current;
    }
    operator = next;
    justEvaluated = true;
    render();
  }

  function evaluate() {
    if (operator === null || previous === null) return;
    var current = parseFloat(display);
    var result = compute(previous, current, operator);
    var expression =
      formatNumber(previous) +
      " " +
      OPERATOR_LABEL[operator] +
      " " +
      formatNumber(current) +
      " = " +
      formatNumber(result);
    history.add(expression);
    display = formatNumber(result);
    previous = null;
    operator = null;
    justEvaluated = true;
    render();
  }

  // Wire up clicks via event delegation on the keypad.
  keysRoot.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof HTMLElement)) return;
    var btn = target.closest("button");
    if (!btn) return;

    var digit = btn.getAttribute("data-digit");
    if (digit !== null) {
      inputDigit(digit);
      return;
    }

    var op = btn.getAttribute("data-operator");
    if (op !== null) {
      chooseOperator(op);
      return;
    }

    var action = btn.getAttribute("data-action");
    switch (action) {
      case "clear":
        clearAll();
        break;
      case "back":
        backspace();
        break;
      case "sign":
        toggleSign();
        break;
      case "percent":
        percent();
        break;
      case "dot":
        inputDot();
        break;
      case "equals":
        evaluate();
        break;
    }
  });

  render();

  return {
    inputDigit: inputDigit,
    inputDot: inputDot,
    clearAll: clearAll,
    backspace: backspace,
    percent: percent,
    chooseOperator: chooseOperator,
    evaluate: evaluate
  };
}
