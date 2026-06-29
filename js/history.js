// Manages the calculation history list rendered on the right.

function createHistory(listEl, emptyEl, clearBtn) {
  var entries = [];
  var MAX = 8;

  function render() {
    listEl.innerHTML = "";
    if (entries.length === 0) {
      emptyEl.hidden = false;
      clearBtn.hidden = true;
      return;
    }
    emptyEl.hidden = true;
    clearBtn.hidden = false;

    for (var i = 0; i < entries.length; i++) {
      var li = document.createElement("li");
      li.textContent = entries[i];
      listEl.appendChild(li);
    }
  }

  clearBtn.addEventListener("click", function () {
    entries = [];
    render();
  });

  return {
    add: function (entry) {
      entries.unshift(entry);
      if (entries.length > MAX) {
        entries.length = MAX;
      }
      render();
    }
  };
}
