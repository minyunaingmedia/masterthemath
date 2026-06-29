// Entry point. Wires the modules together once the DOM is ready.

(function () {
  function start() {
    var displayEl = document.getElementById("display");
    var previewEl = document.getElementById("preview");
    var keysRoot = document.querySelector(".keys");
    var historyList = document.getElementById("history-list");
    var historyEmpty = document.getElementById("history-empty");
    var clearHistoryBtn = document.getElementById("clear-history");

    var history = createHistory(historyList, historyEmpty, clearHistoryBtn);
    var calc = createCalculator({
      displayEl: displayEl,
      previewEl: previewEl,
      keysRoot: keysRoot,
      history: history
    });

    bindKeyboard(calc);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
