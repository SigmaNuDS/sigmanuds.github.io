/* Progressive enhancement for short chapter photo stories. Native scrolling,
   readable copy and complete photographs remain the baseline experience. */
(function () {
    "use strict";
    var stories = Array.from(document.querySelectorAll("[data-story]"));
    if (!stories.length) return;
    var calm = matchMedia("(prefers-reduced-motion: reduce)");
    var wide = matchMedia("(min-width: 901px) and (min-height: 680px) and (orientation: landscape)");
    var visible = new Set();
    var observer;
    var frame = 0;
    var resizeFrame = 0;

    function clamp(value) { return Math.min(1, Math.max(0, value)); }
    function disable() {
        if (observer) observer.disconnect();
        visible.clear();
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        stories.forEach(function (story) {
            story.classList.remove("story-motion");
            story.querySelectorAll("[data-story-panel]").forEach(function (panel) {
                panel.style.removeProperty("--panel");
            });
        });
    }
    function update() {
        frame = 0;
        if (document.hidden) return;
        visible.forEach(function (story) {
            var top = parseFloat(getComputedStyle(story).getPropertyValue("--story-top")) || 88;
            var distance = Math.max(1, innerHeight - top);
            story.querySelectorAll("[data-story-panel]").forEach(function (panel) {
                var t = clamp((innerHeight - panel.getBoundingClientRect().top) / distance);
                // The image finishes opening as its panel reaches the header.
                panel.style.setProperty("--panel", (t * t * (3 - 2 * t)).toFixed(4));
            });
        });
    }
    function queue() {
        if (!frame && !document.hidden && visible.size) frame = requestAnimationFrame(update);
    }
    function fit(story) {
        var top = parseFloat(getComputedStyle(story).getPropertyValue("--story-top")) || 88;
        var available = innerHeight - top;
        story.querySelectorAll("[data-story-panel]").forEach(function (panel, index) {
            panel.style.setProperty("--stack-index", String(index + 1));
            panel.classList.remove("story-panel-flat");
            // If larger text or unusually long copy exceeds the viewport,
            // keep that panel in normal flow rather than pinning its bottom.
            panel.classList.toggle("story-panel-flat", panel.offsetHeight > available + 2);
        });
    }
    function setup() {
        disable();
        if (calm.matches || !wide.matches || !("IntersectionObserver" in window)) return;
        try {
            observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) visible.add(entry.target);
                    else visible.delete(entry.target);
                });
                queue();
            }, { rootMargin: "120px 0px", threshold: 0 });
            stories.forEach(function (story) {
                story.classList.add("story-motion");
                fit(story);
                observer.observe(story);
            });
        } catch (error) { disable(); }
    }
    function resized() {
        if (resizeFrame) cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(function () { resizeFrame = 0; setup(); });
    }
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", resized, { passive: true });
    addEventListener("pageshow", setup);
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
        } else queue();
    });
    calm.addEventListener("change", setup);
    wide.addEventListener("change", setup);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(setup);
    setup();
})();
