/* docs.js — theme, drawer, copy buttons, scrollspy and search.
   Plain JavaScript, no dependencies. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* ---- Theme: dark <-> light, remembered ---- */
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dark = !root.classList.contains("dark");
      root.classList.toggle("dark", dark);
      try { localStorage.setItem("docs-theme", dark ? "dark" : "light"); } catch (e) {}
    });
  });

  /* ---- Three-way theme control in the footer: system / light / dark ---- */
  function applyTheme(t) {
    var dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    root.classList.toggle("dark", dark);
    root.dataset.theme = t;
    try { localStorage.setItem("docs-theme", t); } catch (e) {}
    document.querySelectorAll("[data-theme-set]").forEach(function (b) {
      b.setAttribute("aria-checked", b.dataset.themeSet === t);
    });
  }
  document.querySelectorAll("[data-theme-set]").forEach(function (b) {
    b.addEventListener("click", function () { applyTheme(b.dataset.themeSet); });
  });
  applyTheme(root.dataset.theme || "dark");


  /* ---- Diagrams: ```mermaid blocks are drawn by Mermaid, loaded only on pages that have one ---- */
  var diagrams = document.querySelectorAll("pre.mermaid");
  if (diagrams.length) {
    var MERMAID_URL = "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";
    var css = function (name) { return getComputedStyle(root).getPropertyValue(name).trim(); };
    var drawDiagrams = function () {
      var m = window.mermaid;
      if (!m) return;
      /* Colours come from the page tokens, so a diagram follows the theme */
      m.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        flowchart: { padding: 16, rankSpacing: 70, nodeSpacing: 50, curve: "linear" },
        fontFamily: css("--font-sans"),
        themeVariables: {
          background: css("--bg"),
          primaryColor: css("--surface"),
          primaryBorderColor: css("--accent"),
          primaryTextColor: css("--fg"),
          secondaryColor: css("--surface-2"),
          tertiaryColor: css("--bg"),
          lineColor: css("--muted"),
          textColor: css("--body"),
          noteBkgColor: css("--surface"),
          noteTextColor: css("--fg"),
          noteBorderColor: css("--border-strong"),
          edgeLabelBackground: css("--bg"),
          clusterBkg: css("--bg"),
          clusterBorder: css("--border-strong"),
          fontSize: "14px"
        }
      });
      diagrams.forEach(function (el, i) {
        m.render("diagram-" + i + "-" + Date.now(), el.dataset.src).then(function (r) {
          el.innerHTML = r.svg;
          el.classList.add("is-drawn");
        }).catch(function (err) {
          /* Show the source and the reason instead of a blank box */
          el.classList.add("is-error");
          el.textContent = el.dataset.src + "\n\n" + (err && err.message ? err.message : err);
        });
      });
    };
    /* Mermaid is served from this site (static/vendor); the CDN copy is the fallback */
    var loadScript = function (src, ok, fail) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = ok;
      s.onerror = fail;
      document.head.appendChild(s);
    };
    var ready = function () {
      /* Mermaid measures its text once, so the page font must be loaded before it draws */
      var fonts = document.fonts;
      (fonts ? Promise.all([fonts.load("400 14px Inter"), fonts.load("500 14px Inter")]).then(function () { return fonts.ready; }) : Promise.resolve())
        .catch(function () {}).then(drawDiagrams);
    };
    var failed = function () {
      diagrams.forEach(function (el) {
        el.classList.add("is-error");
        el.textContent = el.dataset.src + "\n\nThe diagram library could not be loaded.";
      });
    };
    loadScript("/static/vendor/mermaid-11.4.1.min.js", ready, function () { loadScript(MERMAID_URL, ready, failed); });
    /* Redraw when the theme changes */
    new MutationObserver(drawDiagrams).observe(root, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---- Header dropdowns: keep aria-expanded in step with hover and focus ---- */
  document.querySelectorAll(".menu").forEach(function (m) {
    var btn = m.querySelector(".menu__btn");
    function sync(open) { btn.setAttribute("aria-expanded", open); }
    m.addEventListener("mouseenter", function () { sync(true); });
    m.addEventListener("mouseleave", function () { sync(false); });
    m.addEventListener("focusin", function () { sync(true); });
    m.addEventListener("focusout", function () { sync(false); });
  });

  /* ---- "Was this page helpful?" ---- */
  var fb = document.querySelector("[data-feedback]");
  if (fb) {
    var msg = fb.querySelector(".feedback__msg");
    fb.querySelectorAll("[data-vote]").forEach(function (b) {
      b.addEventListener("click", function () {
        fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page: fb.dataset.page, vote: b.dataset.vote })
        }).then(function (r) {
          if (!r.ok) throw new Error("not ok");
          msg.textContent = "Thanks for the feedback.";
          fb.querySelectorAll("[data-vote]").forEach(function (x) { x.disabled = true; });
        }).catch(function () {
          /* Static builds have no server, so say so instead of pretending */
          msg.textContent = "Nothing was sent: feedback is not connected on this build.";
        });
      });
    });
  }

  /* ---- Sidebar drawer (small screens) ---- */
  var menuBtn = document.querySelector("[data-open-nav]");
  function setNav(open) {
    root.classList.toggle("nav-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open);
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setNav(!root.classList.contains("nav-open")); });
  document.querySelectorAll("[data-close-nav]").forEach(function (el) {
    el.addEventListener("click", function () { setNav(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });

  /* ---- Copy buttons on code blocks ---- */
  document.querySelectorAll(".copy-code").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.parentElement.querySelector("code").textContent;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code).then(function () {
        btn.classList.add("is-done");
        setTimeout(function () { btn.classList.remove("is-done"); }, 1800);
      });
    });
  });

  /* ---- Copy whole page as Markdown (button and menu item) ---- */
  document.querySelectorAll("[data-copy-page]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = location.pathname.replace(/\/$/, "") + ".md";
      fetch(url).then(function (r) { return r.text(); }).then(function (t) {
        return navigator.clipboard.writeText(t);
      }).then(function () {
        var label = btn.querySelector("span") || btn;
        var old = label.textContent;
        label.textContent = "Copied";
        setTimeout(function () { label.textContent = old; }, 1800);
      });
    });
  });

  /* ---- "Set up agent": copies a ready-made prompt pointing at /llms.txt ---- */
  document.querySelectorAll("[data-copy-agent]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = "Set me up for " + document.querySelector(".logo__word").textContent +
        ". Fetch " + location.origin + "/llms.txt and follow it.";
      navigator.clipboard.writeText(text).then(function () {
        var label = btn.querySelector("span");
        label.textContent = "Copied";
        setTimeout(function () { label.textContent = "Set up agent"; }, 1800);
      });
    });
  });

  /* ---- Copy-page menu: open, close on outside click, copy link ---- */
  var split = document.querySelector(".split");
  if (split) {
    var chev = split.querySelector("[data-split-toggle]");
    chev.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !split.classList.contains("is-open");
      split.classList.toggle("is-open", open);
      chev.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", function () {
      split.classList.remove("is-open");
      chev.setAttribute("aria-expanded", "false");
    });
    var linkBtn = split.querySelector("[data-copy-link]");
    linkBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(location.href);
    });
  }

  /* ---- Home prompt box: tabs and copy ---- */
  var prompt = document.querySelector(".prompt");
  if (prompt) {
    var ptabs = prompt.querySelectorAll("[role=tab]");
    ptabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        ptabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", on);
          document.getElementById(t.dataset.panel).hidden = !on;
        });
      });
    });
    prompt.querySelector("[data-copy-prompt]").addEventListener("click", function (e) {
      var shown = prompt.querySelector(".prompt__body:not([hidden])");
      navigator.clipboard.writeText(shown.textContent.trim());
      var label = e.currentTarget.querySelector("span");
      label.textContent = "Copied";
      setTimeout(function () { label.textContent = "Copy prompt"; }, 1800);
    });
  }

  /* ---- Tile grids: fold extra tiles, "N more" unfolds them ---- */
  document.querySelectorAll("[data-tiles]").forEach(function (wrap) {
    var visible = parseInt(wrap.dataset.visible, 10);
    var items = wrap.querySelectorAll(".tile-item");
    items.forEach(function (li, i) { if (i >= visible) li.classList.add("is-extra"); });
    var btn = wrap.querySelector("[data-more]");
    if (btn) {
      var label = btn.firstChild.textContent;
      btn.addEventListener("click", function () {
        var open = wrap.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open);
        btn.firstChild.textContent = open ? "Show less" : label;
      });
    }
    var copy = wrap.querySelector("[data-copy-snippet]");
    if (copy) copy.addEventListener("click", function () {
      navigator.clipboard.writeText(wrap.querySelector(".snippet code").textContent);
    });
  });

  /* ---- Scrollspy for "On this page" ----
     The active entry is the last heading that has scrolled past a line just
     under the header; at the very top it is the first, at the very bottom the last. */
  var links = Array.prototype.slice.call(document.querySelectorAll("#toc-list a"));
  if (links.length) {
    var heads = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    var ticking = false;
    var spy = function () {
      ticking = false;
      var line = 96 + 24; // header height plus a little air
      var current = 0;
      heads.forEach(function (h, n) {
        if (h && h.getBoundingClientRect().top <= line) current = n;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = heads.length - 1;
      links.forEach(function (a, n) { a.classList.toggle("is-active", n === current); });
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(spy); }
    }, { passive: true });
    window.addEventListener("resize", spy);
    spy();
  }

  /* ---- Agent prompt box: the round chevron opens and closes the full text ---- */
  document.querySelectorAll("[data-prompt-expand]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var body = btn.closest("[data-prompt-body]");
      var open = body.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Show less" : "Show the full prompt");
    });
  });

  /* ---- Agent prompt box: copy button copies the main prompt ---- */
  document.querySelectorAll("[data-agent-prompt]").forEach(function (box) {
    var button = box.querySelector("[data-copy-agent-prompt]");
    if (!button) return;
    button.addEventListener("click", function () {
      var text = box.querySelector(".agent-prompt__text code").textContent;
      navigator.clipboard.writeText(text).then(function () {
        var label = button.lastElementChild; // the text span; icons come before it
        button.classList.add("is-done");
        label.textContent = "Copied";
        setTimeout(function () {
          button.classList.remove("is-done");
          label.textContent = "Copy prompt";
        }, 1600);
      });
    });
  });

  /* ---- Code tabs: the bar's buttons switch the visible panel ---- */
  document.querySelectorAll(".code-tabs").forEach(function (box) {
    var tabs = box.querySelectorAll("[role=tab]");
    var panels = box.querySelectorAll("[role=tabpanel]");
    tabs.forEach(function (tab, n) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t, m) { t.setAttribute("aria-selected", m === n); });
        panels.forEach(function (p, m) { p.hidden = m !== n; });
      });
    });
  });

  /* ---- Search: loads /search-index.json once, filters in the browser ---- */
  var dialog = document.getElementById("search-dialog");
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  var index = null;

  function openSearch() {
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
    if (!index) {
      fetch("/search-index.json").then(function (r) { return r.json(); }).then(function (d) {
        index = d;
        show(input.value);
      });
    }
  }

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function show(q) {
    if (!index) return;
    q = q.trim().toLowerCase();
    var hits = index.filter(function (p) {
      return !q || (p.title + " " + p.text).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);
    results.innerHTML = hits.length
      ? hits.map(function (p) {
          return '<li><a href="' + esc(p.url) + '"><strong>' + esc(p.title) + "</strong><span>" + esc(p.text) + "</span></a></li>";
        }).join("")
      : '<li class="search-empty">No results for “' + esc(q) + "”</li>";
  }

  document.querySelectorAll("[data-open-search]").forEach(function (b) { b.addEventListener("click", openSearch); });
  if (input) input.addEventListener("input", function () { show(input.value); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  });
  /* Escape always closes the search dialog (a search box would clear first) */
  if (dialog) dialog.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); dialog.close(); }
  });
  if (dialog) dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
})();
