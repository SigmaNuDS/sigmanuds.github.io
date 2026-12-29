/* Shared menu and progressive motion. The hero tells one continuous story:
   landscape -> invitation -> isolated knight -> real chapter life. */
(function () {
    "use strict";
    var root = document.documentElement;
    var calm = matchMedia("(prefers-reduced-motion: reduce)");
    var hero = document.getElementById("hero");
    var stage = hero && hero.querySelector(".stage");
    var page = document.getElementById("page");
    var loader = document.getElementById("loader");
    var heroMedia = document.getElementById("hero-media");
    var finishLoader = function () {};
    var loading = false;
    var frame = 0;
    var visibleScenes = new Set();
    var revealObserver;
    var sceneObserver;
    var revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    var scenes = Array.from(document.querySelectorAll("[data-scene]"));
    root.classList.add("js");

    function clamp(n) { return Math.min(1, Math.max(0, n)); }
    function progress(n, start, end) {
        var t = clamp((n - start) / (end - start));
        return t * t * (3 - 2 * t);
    }
    function writeHero(t) {
        var isolate = calm.matches ? 0 : progress(t, .50, .90);
        var headline = calm.matches ? 1 : progress(t, .10, .34);
        root.style.setProperty("--story", t.toFixed(4));
        root.style.setProperty("--headline", headline.toFixed(4));
        root.style.setProperty("--isolate", isolate.toFixed(4));
        // Fixed contrasting skins: interpolated foreground/background pairs
        // would converge to the same color halfway through the transition.
        var isolated = isolate > .65;
        root.classList.toggle("hero-isolated", isolated);
        root.style.setProperty("--p", isolated ? "0" : "1");
    }
    function fitPortraitHero() {
        if (!heroMedia || !stage || !matchMedia("(max-aspect-ratio: 1/1)").matches) return;
        var location = stage.querySelector(".hero-location");
        var title = stage.querySelector("h1");
        if (!location || !title) return;
        var bounds = stage.getBoundingClientRect();
        var start = location.getBoundingClientRect().bottom - bounds.top + 14;
        var end = title.getBoundingClientRect().top - bounds.top - 14;
        var room = Math.max(0, end - start);
        var style = getComputedStyle(stage);
        var width = stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        // Visible alpha bounds are x306..980 in a 1280x720 cutout.
        var height = Math.min(room, width * 720 / 674);
        heroMedia.style.setProperty("--portrait-art-top", (start + (room - height) / 2).toFixed(2) + "px");
        heroMedia.style.setProperty("--portrait-art-height", height.toFixed(2) + "px");
        var openerMedia = document.querySelector("#opener .hero-media");
        if (openerMedia) {
            openerMedia.style.setProperty("--portrait-art-top", heroMedia.style.getPropertyValue("--portrait-art-top"));
            openerMedia.style.setProperty("--portrait-art-height", heroMedia.style.getPropertyValue("--portrait-art-height"));
        }
    }
    function updateMotion() {
        frame = 0;
        if (document.hidden) return;
        root.classList.toggle("has-scrolled", scrollY > 60);
        root.classList.toggle("past-hero", !!hero && hero.getBoundingClientRect().bottom <= 88);
        if (hero && stage) {
            var room = Math.max(1, hero.offsetHeight - stage.offsetHeight);
            var t = loading || calm.matches ? 0 : clamp(-hero.getBoundingClientRect().top / room);
            writeHero(t);
        }
        if (!calm.matches) visibleScenes.forEach(function (scene) {
            var rect = scene.getBoundingClientRect();
            scene.style.setProperty("--scene", clamp((innerHeight - rect.top) / (innerHeight + rect.height)).toFixed(4));
        });
    }
    function queueMotion() {
        if (!frame && !document.hidden) frame = requestAnimationFrame(updateMotion);
    }

    /* The opener duplicates the whole media object, including its overlay.
       This makes its final frame identical to the first hero frame. */
    function startLoader() {
        var opener = document.getElementById("opener");
        var yearEl = document.getElementById("year");
        var track = document.getElementById("track");
        var skip = document.getElementById("skip");
        if (!loader || !page || !opener || !yearEl || !track || !heroMedia || calm.matches || location.hash) {
            root.classList.remove("loading", "opening");
            if (page) page.inert = false;
            return;
        }
        loading = true;
        writeHero(0);
        var clone = heroMedia.cloneNode(true);
        clone.removeAttribute("id");
        opener.replaceChildren(clone);
        var frames = Array.from(loader.querySelectorAll(".pile > .holder"));
        // Start with an actual photograph rather than an empty montage while
        // the year counter catches up to the earliest surviving composite.
        if (frames.length) frames[0].classList.add("on");
        var thisYear = new Date().getFullYear();
        var firstYear = 1916;
        var start = performance.now();
        var finished = false;
        var released = false;
        var scheduled = false;
        var tickFrame = 0;
        var holdTimer = 0;
        var releaseTimer = 0;
        var previousRestoration = history.scrollRestoration;
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        page.inert = true;
        scrollTo(0, 0);

        // Archive frames are decoration: never hold the page for all of them.
        // Only the preloaded hero and fonts participate in this short handoff.
        var waits = [document.fonts ? document.fonts.ready : Promise.resolve()];
        heroMedia.querySelectorAll("img").forEach(function (img) {
            waits.push(img.complete ? Promise.resolve() : new Promise(function (done) {
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
            }));
        });
        var loaded = 0;
        waits.forEach(function (wait) { Promise.resolve(wait).then(function () { loaded++; }, function () { loaded++; }); });

        function release() {
            if (released) return;
            released = true;
            loading = false;
            clearTimeout(window.loaderSafety);
            clearTimeout(holdTimer);
            clearTimeout(releaseTimer);
            cancelAnimationFrame(tickFrame);
            root.classList.remove("loading", "opening");
            page.inert = false;
            if ("scrollRestoration" in history) history.scrollRestoration = previousRestoration;
            document.removeEventListener("keydown", escapeLoader);
            if (skip && document.activeElement === skip) {
                var firstLink = page.querySelector(".mark");
                if (firstLink) firstLink.focus({ preventScroll: true });
            }
            queueMotion();
        }
        function finish(immediate) {
            if (released) return;
            if (immediate || calm.matches || document.hidden) { finished = true; release(); return; }
            if (finished) return;
            finished = true;
            cancelAnimationFrame(tickFrame);
            clearTimeout(holdTimer);
            clearTimeout(releaseTimer);
            opener.classList.add("on");
            opener.getBoundingClientRect();
            root.classList.add("opening");
            releaseTimer = setTimeout(release, 440);
        }
        function escapeLoader(event) { if (event.key === "Escape") finish(false); }
        function tick(now) {
            if (finished || released) return;
            var elapsed = Math.max(0, now - start);
            var real = elapsed > 1600 ? 1 : loaded / waits.length;
            var shown = Math.min(1, elapsed / 1100, .15 + .85 * real);
            var year = Math.floor(firstYear + (thisYear - firstYear) * shown);
            yearEl.textContent = year;
            track.style.transform = "scaleX(" + shown + ")";
            frames.forEach(function (photo) { if (Number(photo.dataset.year) <= year) photo.classList.add("on"); });
            if (shown >= 1 && !scheduled) {
                scheduled = true;
                opener.classList.add("on");
                loader.classList.add("final");
                holdTimer = setTimeout(function () { finish(false); }, 80);
            } else if (!scheduled) tickFrame = requestAnimationFrame(tick);
        }
        finishLoader = finish;
        if (skip) skip.addEventListener("click", function () { finish(false); });
        document.addEventListener("keydown", escapeLoader);
        // The inline first-paint safety timer remains a second independent exit.
        releaseTimer = setTimeout(function () { finish(true); }, 2700);
        tickFrame = requestAnimationFrame(tick);
    }

    function revealAll() {
        root.classList.remove("motion-ready");
        revealItems.forEach(function (item) { item.classList.add("in-view"); });
    }
    function setupReveals() {
        if (revealObserver) revealObserver.disconnect();
        if (calm.matches || !("IntersectionObserver" in window)) { revealAll(); return; }
        try {
            revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("in-view");
                    revealObserver.unobserve(entry.target);
                });
            }, { threshold: .06, rootMargin: "0px 0px -5% 0px" });
            revealItems.forEach(function (item) {
                // A parent carries its content as one entrance.
                if (item.parentElement.closest("[data-reveal]")) { item.classList.add("in-view"); return; }
                var rect = item.getBoundingClientRect();
                if (rect.top < innerHeight && rect.bottom > 0) item.classList.add("in-view");
                else if (!item.classList.contains("in-view")) revealObserver.observe(item);
            });
            root.classList.add("motion-ready");
        } catch (error) { revealAll(); }
    }
    function setupScenes() {
        if (sceneObserver) sceneObserver.disconnect();
        visibleScenes.clear();
        if (calm.matches || !("IntersectionObserver" in window)) {
            scenes.forEach(function (scene) { scene.style.setProperty("--scene", ".5"); });
            return;
        }
        sceneObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    visibleScenes.add(entry.target);
                } else visibleScenes.delete(entry.target);
            });
            queueMotion();
        }, { threshold: [0, .3] });
        scenes.forEach(function (scene) { sceneObserver.observe(scene); });
    }
    document.addEventListener("focusin", function (event) {
        var element = event.target;
        while (element && element !== document.body) {
            if (element.matches && element.matches("[data-reveal]")) {
                element.classList.add("in-view");
                if (revealObserver) revealObserver.unobserve(element);
            }
            element = element.parentElement;
        }
    });

    /* Menu links appear together. Focus stays in the header while expanded. */
    var button = document.getElementById("menu-button");
    var menu = document.getElementById("menu");
    var header = button && button.closest("header");
    var menuOpen = false;
    var inertStates = [];
    var wide = matchMedia("(min-width: 1081px)");
    function setMenu(open, restoreFocus) {
        if (!button || !menu || open === menuOpen) return;
        menuOpen = open;
        root.classList.toggle("menu-open", open);
        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? "Close" : "Menu";
        if (open) {
            inertStates = Array.from(document.querySelectorAll("main, footer")).map(function (element) {
                var state = { element: element, inert: element.inert };
                element.inert = true;
                return state;
            });
            var first = menu.querySelector("a");
            if (first) first.focus({ preventScroll: true });
        } else {
            inertStates.forEach(function (state) { state.element.inert = state.inert; });
            inertStates = [];
            if (restoreFocus) button.focus({ preventScroll: true });
        }
    }
    if (button && menu) {
        button.addEventListener("click", function () { setMenu(!menuOpen, menuOpen); });
        menu.addEventListener("click", function (event) {
            if (event.target === menu) setMenu(false, true);
            else if (event.target.closest("a")) setMenu(false, false);
        });
        document.addEventListener("keydown", function (event) {
            if (!menuOpen) return;
            if (event.key === "Escape") { event.preventDefault(); setMenu(false, true); return; }
            if (event.key !== "Tab") return;
            var controls = Array.from(header.querySelectorAll("a, button:not([disabled])")).filter(function (element) {
                return element.getClientRects().length && getComputedStyle(element).visibility !== "hidden";
            });
            var first = controls[0];
            var last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
        wide.addEventListener("change", function (event) { if (event.matches) setMenu(false, false); });
    }

    function motionPreference() {
        root.classList.toggle("scrolls", !!hero && !calm.matches);
        if (calm.matches) finishLoader(true);
        setupReveals();
        setupScenes();
        fitPortraitHero();
        queueMotion();
    }
    if (hero) {
        root.classList.toggle("scrolls", !calm.matches);
        writeHero(0);
        fitPortraitHero();
        if (document.fonts) document.fonts.ready.then(fitPortraitHero);
        if ("ResizeObserver" in window) {
            var heroLayoutObserver = new ResizeObserver(fitPortraitHero);
            heroLayoutObserver.observe(stage);
            heroLayoutObserver.observe(stage.querySelector("h1"));
            heroLayoutObserver.observe(stage.querySelector(".hero-foot"));
        }
    }
    if (root.classList.contains("loading")) startLoader();
    else if (page) page.inert = false;
    setupReveals();
    setupScenes();
    addEventListener("scroll", queueMotion, { passive: true });
    addEventListener("resize", function () { fitPortraitHero(); queueMotion(); }, { passive: true });
    calm.addEventListener("change", motionPreference);
    addEventListener("pageshow", function (event) {
        if (event.persisted) { finishLoader(true); setMenu(false, false); }
        queueMotion();
    });
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
            finishLoader(true);
            if (frame) cancelAnimationFrame(frame);
            frame = 0;
        } else queueMotion();
    });
    queueMotion();
})();
