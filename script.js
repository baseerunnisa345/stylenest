// StyleNest — script.js
// No build step, no tracking, no external calls. Only homepage search/filter
// and the mobile navigation toggle.
(function () {
  "use strict";

  // Mobile navigation toggle.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Homepage search + category filter. Cards carry data-title and data-category.
  var searchInput = document.getElementById("site-search");
  var filterButtons = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-category]");
  var activeFilter = "all";

  function applyFilter() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visible = 0;
    cards.forEach(function (card) {
      var title = (card.getAttribute("data-title") || "").toLowerCase();
      var category = card.getAttribute("data-category") || "";
      var matchFilter = activeFilter === "all" || category === activeFilter;
      var matchSearch = !q || title.indexOf(q) !== -1;
      var show = matchFilter && matchSearch;
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });
    var empty = document.getElementById("no-results");
    if (empty) empty.classList.toggle("hidden", visible !== 0);
    // Show how many featured articles match, so the count is always honest.
    var count = document.getElementById("featured-count");
    if (count) count.textContent = visible + (visible === 1 ? " idea list" : " idea lists");
  }

  if (searchInput) searchInput.addEventListener("input", applyFilter);
  // Show the true featured-article count on load, not only after a click.
  applyFilter();
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      applyFilter();
    });
  });
})();
