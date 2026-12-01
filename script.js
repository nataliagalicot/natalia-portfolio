// One section visible at a time. Each section has its own address (#resume, #stories, ...).
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var menuLinks = Array.prototype.slice.call(document.querySelectorAll(".menu a"));
  var sidebar = document.querySelector(".sidebar");
  var button = document.querySelector(".menu-button");
  var main = document.getElementById("main");
  var firstLoad = true;

  function currentId() {
    var id = "";
    try { id = decodeURIComponent(location.hash.replace("#", "")); } catch (e) {}
    for (var i = 0; i < pages.length; i++) { if (pages[i].id === id) { return id; } }
    return "home";
  }

  function closeMenu() {
    sidebar.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    button.textContent = "Menu";
  }

  function show() {
    var id = currentId();
    var active = null;
    pages.forEach(function (p) {
      var on = p.id === id;
      p.hidden = !on;
      if (on) { active = p; }
    });
    menuLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) { a.setAttribute("aria-current", "page"); }
      else { a.removeAttribute("aria-current"); }
    });
    document.title = active.getAttribute("data-title");
    closeMenu();
    window.scrollTo(0, 0);
    if (!firstLoad) {                       // move focus to the new section's heading
      var h = active.querySelector("h1");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }
    firstLoad = false;
  }

  button.addEventListener("click", function () {
    var open = sidebar.classList.toggle("menu-open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close" : "Menu";
  });

  // "Skip to content" must not be treated as a section address
  document.querySelector(".skip-link").addEventListener("click", function (e) {
    e.preventDefault();
    main.focus();
  });

  window.addEventListener("hashchange", show);
  window.addEventListener("resize", function () { if (window.innerWidth > 860) { closeMenu(); } });
  show();

  // Copy buttons on the Contact page
  var status = document.getElementById("copy-status");
  Array.prototype.forEach.call(document.querySelectorAll(".copy-button"), function (btn) {
    var valueEl = btn.parentNode.querySelector(".c-value");
    var timer;
    function done() {
      btn.textContent = "Copied";
      if (status) { status.textContent = btn.getAttribute("aria-label") + ": copied."; }
      clearTimeout(timer);
      timer = setTimeout(function () { btn.textContent = "Copy"; }, 2000);
    }
    function selectText() {                 // fallback: select it so it can be copied by hand
      var r = document.createRange(); r.selectNodeContents(valueEl);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      if (status) { status.textContent = "Copying was blocked. The text is selected. Press Ctrl+C or Command+C to copy it."; }
    }
    btn.addEventListener("click", function () {
      var text = valueEl.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, selectText);
      } else { selectText(); }
    });
  });
})();
