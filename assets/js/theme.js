(function () {
  "use strict";

  var root = document.documentElement;
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("theme");
  } catch (_) {
    // The site remains usable when browser storage is unavailable.
  }
  var theme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.setAttribute("data-theme", theme);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("themeToggle");

    function updateButton() {
      var isDark = root.getAttribute("data-theme") === "dark";
      var label = isDark ? "切换浅色模式" : "切换深色模式";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
      button.setAttribute("aria-pressed", String(isDark));
    }

    updateButton();
    button.hidden = false;
    button.addEventListener("click", function () {
      theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (_) {
        // Switching themes does not depend on saving the preference.
      }
      updateButton();
    });
  }, { once: true });
})();

