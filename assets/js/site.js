// Small enhancements. The page works fully without this file.
(function () {
  "use strict";

  var root = document.documentElement;
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // Theme toggle. The inline script in <head> applies a saved choice before paint.
  var toggle = document.querySelector(".theme-toggle");
  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }
  function syncToggle() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
  }
  if (toggle) {
    toggle.hidden = false;
    syncToggle();
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
      syncToggle();
    });
    darkQuery.addEventListener("change", syncToggle);
  }

  // Copy email. Clipboard needs a secure context (https or localhost).
  var copyButton = document.querySelector(".copy-email");
  var copyStatus = document.querySelector(".copy-status");
  if (copyButton && navigator.clipboard && window.isSecureContext) {
    copyButton.hidden = false;
    var resetTimer;
    copyButton.addEventListener("click", function () {
      navigator.clipboard.writeText(copyButton.dataset.copy).then(function () {
        copyButton.textContent = "Copied";
        copyStatus.textContent = "Email address copied";
      }, function () {
        copyStatus.textContent = "Copy failed. Select the address instead.";
      });
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        copyButton.textContent = "Copy email";
        copyStatus.textContent = "";
      }, 2000);
    });
  }

  if (!("IntersectionObserver" in window)) return;

  // Highlight the nav link for the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  var byId = {};
  links.forEach(function (link) { byId[link.getAttribute("href").slice(1)] = link; });
  var sections = Object.keys(byId).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (link) { link.removeAttribute("aria-current"); });
      byId[entry.target.id].setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(function (section) { navObserver.observe(section); });

  // Fade sections in once as they scroll into view. CSS skips the motion
  // when the visitor asks for reduced motion.
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll("main > section:not(.hero)").forEach(function (section) {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
})();
