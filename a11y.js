(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("a11y-panel")) return;

    var zoomLevels = [100, 120, 140, 160];
    var zoomIndex = 0;
    var isSpeaking = false;

    var style = document.createElement("style");
    style.id = "a11y-v2-style";
    style.textContent =
      "body{padding-bottom:165px !important}" +
      "#a11y-panel{position:fixed;left:8px;right:8px;bottom:12px;z-index:99999;display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:flex-end;padding:10px;border-radius:12px;background:#111827 !important;box-shadow:0 4px 18px rgba(0,0,0,.5);font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;transition:transform .18s ease,opacity .18s ease}" +
      "#a11y-panel.a11y-dodge{transform:translateY(-145px);opacity:.92}" +
      "#a11y-panel .a11y-ctrl{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 13px;border:2px solid #000000;border-radius:8px;background:#ffffff !important;color:#000000 !important;font-size:13px;font-weight:700;line-height:1.2;text-decoration:none !important;cursor:pointer;white-space:nowrap;transition:padding .15s ease,font-size .15s ease}" +
      "#a11y-panel .a11y-ctrl:focus-visible{outline:3px solid #38bdf8;outline-offset:2px}" +
      "#a11y-panel .a11y-ctrl.a11y-grow{padding-top:16px;padding-bottom:14px;font-size:14px}" +
      "#a11y-panel .a11y-ctrl[aria-pressed=\"true\"]{background:#facc15 !important;color:#000000 !important}" +
      "html.a11y-contrast,html.a11y-contrast body,html.a11y-contrast main,html.a11y-contrast section,html.a11y-contrast article,html.a11y-contrast header,html.a11y-contrast footer,html.a11y-contrast div,html.a11y-contrast nav,html.a11y-contrast aside{background:#000000 !important;border-color:#fde047 !important}" +
      "html.a11y-contrast :not(#a11y-panel):not(#a11y-panel *){color:#fde047 !important}" +
      "html.a11y-contrast #a11y-panel,html.a11y-contrast #a11y-panel *{color:#000000 !important}" +
      "html.a11y-contrast #a11y-panel{background:#111827 !important}" +
      "html.a11y-contrast #a11y-panel .a11y-ctrl{background:#ffffff !important}" +
      "html.a11y-contrast #a11y-panel .a11y-ctrl[aria-pressed=\"true\"]{background:#facc15 !important}";
    document.head.appendChild(style);

    var panel = document.createElement("div");
    panel.id = "a11y-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Accessibilité");

    function createBtn(id, label, onPress) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.id = id;
      btn.className = "a11y-ctrl";
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = label;
      btn.addEventListener("click", function () {
        onPress(btn);
      });
      panel.appendChild(btn);
      return btn;
    }

    function getText() {
      var sel = window.getSelection ? window.getSelection().toString().trim() : "";
      if (sel) return sel;
      var rootEl = document.querySelector("main") || document.body;
      var clone = rootEl.cloneNode(true);
      clone.querySelectorAll("#a11y-panel,script,style,noscript").forEach(function (el) {
        el.remove();
      });
      return (clone.innerText || "").replace(/\s+/g, " ").trim();
    }

    function splitSentences(text) {
      var parts = text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g);
      return parts ? parts.map(function (s) { return s.trim(); }).filter(Boolean) : [text];
    }

    var speakBtn = createBtn("a11y-speak-btn", "Lire la page", function (btn) {
      if (!("speechSynthesis" in window)) return;

      if (isSpeaking || window.speechSynthesis.speaking) {
        isSpeaking = false;
        window.speechSynthesis.cancel();
        btn.classList.remove("a11y-grow");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "Lire la page";
        return;
      }

      var txt = getText();
      if (!txt) return;

      var chunks = splitSentences(txt);
      var idx = 0;
      isSpeaking = true;
      btn.classList.add("a11y-grow");
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Arrêter";

      function speakNext() {
        if (!isSpeaking || idx >= chunks.length) {
          isSpeaking = false;
          btn.classList.remove("a11y-grow");
          btn.setAttribute("aria-pressed", "false");
          btn.textContent = "Lire la page";
          return;
        }
        var utter = new SpeechSynthesisUtterance(chunks[idx++]);
        utter.lang = "fr-FR";
        utter.onend = speakNext;
        utter.onerror = speakNext;
        window.speechSynthesis.speak(utter);
      }

      speakNext();
    });

    createBtn("a11y-font-btn", "Texte +", function (btn) {
      zoomIndex = (zoomIndex + 1) % zoomLevels.length;
      var currentPct = zoomLevels[zoomIndex];
      document.documentElement.style.fontSize = currentPct === 100 ? "" : currentPct + "%";

      if (zoomIndex === 0) {
        btn.classList.remove("a11y-grow");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "Texte +";
      } else if (zoomIndex < zoomLevels.length - 1) {
        btn.classList.add("a11y-grow");
        btn.setAttribute("aria-pressed", "true");
        btn.textContent = "Texte +" + zoomIndex;
      } else {
        btn.classList.add("a11y-grow");
        btn.setAttribute("aria-pressed", "true");
        btn.textContent = "Texte +" + zoomIndex + " (Reset)";
      }
    });

    createBtn("a11y-contrast-btn", "Contraste +", function (btn) {
      var on = document.documentElement.classList.toggle("a11y-contrast");
      btn.classList.toggle("a11y-grow", on);
      btn.setAttribute("aria-pressed", String(on));
    });

    function syncDodge() {
      var sel = window.getSelection ? window.getSelection() : null;
      var hasSelection = !!(sel && !sel.isCollapsed && sel.toString().trim().length > 0);
      panel.classList.toggle("a11y-dodge", hasSelection);
    }

    document.addEventListener("selectionchange", syncDodge);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && (isSpeaking || window.speechSynthesis.speaking)) {
        speakBtn.click();
      }
    });

    document.body.appendChild(panel);
  });
})();
