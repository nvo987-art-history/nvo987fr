(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("nvo-lang-bar")) return;

    var langs = [
      { code: "fr", label: "FR" },
      { code: "en", label: "ENG" }
    ];

    var storageKey = "nvo987_lang";
    var skipTags = {
      SCRIPT: true,
      STYLE: true,
      NOSCRIPT: true,
      CODE: true,
      PRE: true,
      TEXTAREA: true,
      INPUT: true
    };

    function getCurrentPageKey() {
      var path = window.location.pathname || "";
      var fileName = path.split("/").pop();
      if (!fileName) return "index.html";
      return fileName;
    }

    var style = document.createElement("style");
    style.textContent =
      "#nvo-lang-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;width:calc(100% - 16px);max-width:680px;margin:12px auto;padding:12px 14px;background:#18181b;color:#f4f4f5;border:1px solid #3f3f46;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.4;box-sizing:border-box}" +
      "#nvo-lang-bar .nvo-lang-title{font-size:17px;font-weight:700;color:#facc15;margin-right:4px}" +
      "#nvo-lang-bar .nvo-lang-btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 13px;border:2px solid #000000;border-radius:8px;background:#ffffff !important;color:#000000 !important;font-size:15px;font-weight:700;text-decoration:none !important;white-space:nowrap;cursor:pointer}" +
      "#nvo-lang-bar .nvo-lang-btn:hover,#nvo-lang-bar .nvo-lang-btn:focus{background:#facc15 !important;color:#000000 !important}" +
      "#nvo-lang-bar .nvo-lang-btn.is-active{background:#facc15 !important;color:#000000 !important;border-color:#000000}";
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "nvo-lang-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Language selector");

    var title = document.createElement("span");
    title.className = "nvo-lang-title";
    title.textContent = "Language :";
    bar.appendChild(title);

    var buttons = [];
    var originalTexts = new WeakMap();

    function collectTextNodes() {
      var nodes = [];
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (!node.parentElement) continue;
        if (bar.contains(node.parentElement)) continue;
        if (skipTags[node.parentElement.tagName]) continue;
        if (!node.nodeValue || !node.nodeValue.trim()) continue;
        if (!originalTexts.has(node)) {
          originalTexts.set(node, node.nodeValue);
        }
        nodes.push(node);
      }
      return nodes;
    }

    var textNodes = collectTextNodes();

    function switchPageTexts(lang) {
      var allDict = window.NVO_TRANSLATIONS_EN || {};
      var pageKey = getCurrentPageKey();
      var pageDict = allDict[pageKey] || allDict["index.html"] || {};

      textNodes.forEach(function (node) {
        var frOriginal = originalTexts.get(node);
        if (typeof frOriginal !== "string") return;

        if (lang === "en") {
          var key = frOriginal.trim();
          var translated = pageDict[key];
          if (translated) {
            var leading = frOriginal.slice(0, frOriginal.length - frOriginal.trimStart().length);
            var trailing = frOriginal.slice(frOriginal.trimEnd().length);
            node.nodeValue = leading + translated + trailing;
          }
        } else {
          node.nodeValue = frOriginal;
        }
      });
    }

    function applyLang(lang) {
      var selected = lang === "en" ? "en" : "fr";
      try {
        localStorage.setItem(storageKey, selected);
      } catch (e) {}
      document.documentElement.lang = selected;

      buttons.forEach(function (item) {
        if (item.code === selected) {
          item.btn.classList.add("is-active");
          item.btn.setAttribute("aria-pressed", "true");
        } else {
          item.btn.classList.remove("is-active");
          item.btn.setAttribute("aria-pressed", "false");
        }
      });

      switchPageTexts(selected);
    }

    langs.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nvo-lang-btn";
      btn.textContent = item.label;
      btn.addEventListener("click", function () {
        applyLang(item.code);
      });
      bar.appendChild(btn);
      buttons.push({ code: item.code, btn: btn });
    });

    var radioBar = document.getElementById("fr-radio-bar");
    var meteoBar = document.getElementById("fr-meteo-bar");
    var a11yPanel = document.getElementById("a11y-panel");

    if (radioBar && radioBar.parentNode) {
      radioBar.parentNode.insertBefore(bar, radioBar.nextSibling);
    } else if (meteoBar && meteoBar.parentNode) {
      meteoBar.parentNode.insertBefore(bar, meteoBar);
    } else if (a11yPanel && a11yPanel.parentNode) {
      a11yPanel.parentNode.insertBefore(bar, a11yPanel);
    } else {
      document.body.appendChild(bar);
    }

    var savedLang = "fr";
    try {
      savedLang = localStorage.getItem(storageKey) || "fr";
    } catch (e) {}
    applyLang(savedLang);
  });
})();
