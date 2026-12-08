/* Progressive enhancement only: the site is fully readable without this file. */
(function () {
  "use strict";
  var doc = document.documentElement;

  // Review mode: ?review shows the TODO / REVIEW notes left for the site owner.
  if (/[?&]review\b/.test(location.search)) doc.classList.add("review");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  // Navigation: border once scrolled, mobile menu toggle.
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = nav.querySelector(".nav__toggle");
    var close = function () { nav.classList.remove("is-open"); if (toggle) toggle.setAttribute("aria-expanded", "false"); };
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        if (open) { var first = nav.querySelector(".nav__link"); if (first) first.focus(); }
      });
      nav.querySelectorAll(".nav__link").forEach(function (a) { a.addEventListener("click", close); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); toggle.focus(); }
      });
    }
  }

  // Mark the link for the section in view (main nav on the home page, TOC on case studies).
  function trackSections(links) {
    if (!hasIO || !links.length) return;
    var map = new Map();
    links.forEach(function (a) {
      var id = a.getAttribute("href").split("#")[1];
      var el = id && document.getElementById(id);
      if (el) map.set(el, a);
    });
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.isIntersecting ? visible.add(en.target) : visible.delete(en.target); });
      var top = null;
      visible.forEach(function (el) { if (!top || el.getBoundingClientRect().top < top.getBoundingClientRect().top) top = el; });
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      if (top) map.get(top).setAttribute("aria-current", "true");
    }, { rootMargin: "-30% 0px -55% 0px" });
    map.forEach(function (_a, el) { io.observe(el); });
  }
  trackSections(Array.prototype.slice.call(document.querySelectorAll('.nav__link[href*="#"]')));
  trackSections(Array.prototype.slice.call(document.querySelectorAll(".toc a")));

  // Gentle one-time reveal of section blocks.
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !hasIO) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); rio.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { rio.observe(el); });
  }

  // Set last: if anything above throws, the "js" class never lands and every
  // block stays visible, because the hide-until-revealed styles need it.
  doc.classList.add("js");
})();
