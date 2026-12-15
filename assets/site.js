(function () {
  var root = document.documentElement;
  var KEY = "ms-theme";
  var lang = (root.lang || "ru").slice(0, 2);
  var labels = lang === "en"
    ? { light: "Light theme", dark: "Dark theme", system: "System theme" }
    : { light: "Светлая тема", dark: "Тёмная тема", system: "Системная тема" };

  function resolved(choice) {
    if (choice === "dark") return "dark";
    if (choice === "light") return "light";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function apply(choice) {
    var theme = resolved(choice);
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.dataset.mode = choice;
      var label = labels[choice] || labels.system;
      btn.title = label;
      btn.setAttribute("aria-label", label);
    });
  }

  var choice = "system";
  try { choice = localStorage.getItem(KEY) || "system"; } catch (e) {}
  apply(choice);

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = choice === "light" ? "dark" : (choice === "dark" ? "system" : "light");
      choice = next;
      try { localStorage.setItem(KEY, choice); } catch (e) {}
      apply(choice);
    });
  });

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function () {
      var current = "system";
      try { current = localStorage.getItem(KEY) || "system"; } catch (e) {}
      if (current === "system") apply("system");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // Floating back-to-top button
  function setupScrollTop() {
    if (document.querySelector(".scroll-top")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scroll-top";
    var label = lang === "en" ? "Back to top" : "Наверх";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"></path><path d="M5 12l7-7 7 7"></path></svg>';
    document.body.appendChild(btn);
    btn.addEventListener("click", function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    var ticking = false;
    function update() {
      btn.classList.toggle("is-visible", (window.scrollY || window.pageYOffset || 0) > 480);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(update);
      else setTimeout(update, 100);
    }, { passive: true });
    update();
    window.addEventListener("load", function () {
      update();
      setTimeout(update, 350);
    });
    window.addEventListener("hashchange", function () { setTimeout(update, 100); });
    window.addEventListener("pageshow", update);
    window.addEventListener("resize", update);
    setInterval(update, 400);
  }
  setupScrollTop();

  document.querySelectorAll("[data-gallery-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.closest("[data-gallery]");
      if (!group) return;
      var target = btn.getAttribute("data-gallery-tab");
      group.querySelectorAll("[data-gallery-tab]").forEach(function (b) {
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      group.querySelectorAll("[data-gallery-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-gallery-panel") !== target;
      });
    });
  });
})();
