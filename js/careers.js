/* Instant, local filtering. Every organization remains available without JS. */
(function () {
    "use strict";
    var bar = document.getElementById("company-filter-bar");
    var list = document.getElementById("company-results");
    var count = document.getElementById("company-filter-count");
    var search = document.getElementById("company-search");
    var select = document.getElementById("company-category");
    var more = document.getElementById("company-more");
    var empty = document.getElementById("company-empty");
    if (!bar || !list || !count || !search || !select || !more || !empty) return;
    var buttons = Array.from(bar.querySelectorAll("[data-company-filter]"));
    var entries = Array.from(list.querySelectorAll("[data-company-categories]"));
    var moreButton = more.querySelector("button");
    var category = "All";
    var limit = 24;
    function normalized(value) {
        return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
    }
    function render() {
        var query = normalized(search.value);
        var matches = entries.filter(function (entry) {
            return (category === "All" || entry.dataset.companyCategories.split("|").includes(category)) &&
                normalized(entry.dataset.companyName).includes(query);
        });
        var shown = matches.slice(0, limit);
        entries.forEach(function (entry) {
            entry.hidden = !shown.includes(entry);
        });
        buttons.forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.companyFilter === category));
        });
        select.value = category;
        var total = matches.length;
        count.textContent = (shown.length < total ? shown.length + " of " : "") + total +
            (total === 1 ? " organization" : " organizations") + (category === "All" ? "" : " in " + category);
        empty.hidden = total !== 0;
        more.hidden = shown.length === total;
        moreButton.textContent = "Show " + Math.min(24, total - shown.length) + " more organizations";
        // Keep the focused control in place after the final expansion.
        if (more.hidden && document.activeElement === moreButton) {
            more.hidden = false;
            moreButton.textContent = "All " + total + " organizations shown";
            moreButton.setAttribute("aria-disabled", "true");
        } else {
            moreButton.removeAttribute("aria-disabled");
        }
    }
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            category = button.dataset.companyFilter;
            limit = 24;
            render();
        });
    });
    search.addEventListener("input", function () { limit = 24; render(); });
    select.addEventListener("change", function () {
        category = select.value;
        limit = 24;
        render();
    });
    moreButton.addEventListener("click", function () {
        if (moreButton.getAttribute("aria-disabled") === "true") return;
        limit += 24;
        render();
    });
    render();
    bar.hidden = false;
})();
