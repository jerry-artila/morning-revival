(function () {
  var SCALES = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
  var DEFAULT_IDX = 1;
  var root = document.documentElement;

  var menuBtn = document.getElementById("md-menu-btn");
  var drawer = document.getElementById("md-drawer");
  var backdrop = document.getElementById("md-drawer-backdrop");
  var closeBtn = document.getElementById("md-drawer-close");
  var topLink = document.getElementById("md-top-link");

  var decBtn = document.getElementById("md-font-dec");
  var resetBtn = document.getElementById("md-font-reset");
  var incBtn = document.getElementById("md-font-inc");
  var themeBtn = document.getElementById("md-theme-toggle");

  function readStorage(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStorage(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  // 1. 漢堡目錄開關與焦點控制
  function setDrawerOpen(open) {
    drawer.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    backdrop.setAttribute("aria-hidden", open ? "false" : "true");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuBtn.addEventListener("click", function () {
    setDrawerOpen(!drawer.classList.contains("is-open"));
  });
  closeBtn.addEventListener("click", function () { setDrawerOpen(false); });
  backdrop.addEventListener("click", function () { setDrawerOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".md-toc-link"));
  tocLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  });

  if (topLink) {
    topLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 捲動閱讀位置提示（Scroll Spy）
  if ("IntersectionObserver" in window && tocLinks.length > 0) {
    var linkById = {};
    var headings = [];
    tocLinks.forEach(function (link) {
      var id = link.getAttribute("data-target-id");
      var el = document.getElementById(id);
      if (el) {
        linkById[id] = link;
        headings.push(el);
      }
    });
    if (headings.length > 0) {
      var activeId = null;
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
            tocLinks.forEach(function (l) { l.classList.remove("is-active"); });
            if (linkById[activeId]) {
              linkById[activeId].classList.add("is-active");
            }
          }
        });
      }, { rootMargin: "-64px 0px -70% 0px", threshold: 0 });
      headings.forEach(function (h) { observer.observe(h); });
    }
  }

  // 2. 全域等比例字體縮放（85% ~ 175%）
  var currentIdx = DEFAULT_IDX;
  var savedScale = parseFloat(readStorage("md2html:fontScale"));
  if (!isNaN(savedScale)) {
    var foundIdx = SCALES.indexOf(savedScale);
    if (foundIdx !== -1) currentIdx = foundIdx;
  }

  function applyScale(idx, persist) {
    currentIdx = Math.max(0, Math.min(SCALES.length - 1, idx));
    var scale = SCALES[currentIdx];
    root.style.setProperty("--font-scale", String(scale));
    resetBtn.textContent = Math.round(scale * 100) + "%";
    decBtn.disabled = currentIdx === 0;
    incBtn.disabled = currentIdx === SCALES.length - 1;
    if (persist) {
      writeStorage("md2html:fontScale", String(scale));
    }
  }

  decBtn.addEventListener("click", function () { applyScale(currentIdx - 1, true); });
  incBtn.addEventListener("click", function () { applyScale(currentIdx + 1, true); });
  resetBtn.addEventListener("click", function () { applyScale(DEFAULT_IDX, true); });
  applyScale(currentIdx, false);

  // 3. 明／暗主題切換
  function applyTheme(theme, persist) {
    var next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", next === "dark" ? "切換為亮色模式" : "切換為暗色模式");
    themeBtn.setAttribute("title", next === "dark" ? "切換為亮色模式" : "切換為暗色模式");
    if (persist) {
      writeStorage("md2html:theme", next);
    }
  }

  themeBtn.addEventListener("click", function () {
    var now = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(now === "dark" ? "light" : "dark", true);
  });
  applyTheme(root.getAttribute("data-theme") || "light", false);
})();
