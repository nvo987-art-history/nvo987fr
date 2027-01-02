(function () {
  function initTvBar() {
    if (document.getElementById("fr-tv-bar")) return;

    var channels = [
      {
        name: "France 24",
        url: "https://www.youtube.com/@FRANCE24/live",
        type: "YT"
      },
      {
        name: "Euronews France",
        url: "https://www.youtube.com/@euronewsfr/live",
        type: "YT"
      },
      {
        name: "Sky News",
        url: "https://www.youtube.com/@SkyNews/live",
        type: "YT"
      },
      {
        name: "TF1 INFO",
        url: "https://www.tf1info.fr/direct/",
        type: "WEB"
      }
    ];

    if (!document.getElementById("fr-tv-bar-style")) {
      var style = document.createElement("style");
      style.id = "fr-tv-bar-style";
      style.textContent =
        "#fr-tv-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;width:calc(100% - 16px);max-width:680px;margin:12px auto;padding:12px 14px;background:#18181b;color:#f4f4f5;border:1px solid #3f3f46;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.4;box-sizing:border-box}" +
        "#fr-tv-bar .fr-tv-title{font-size:17px;font-weight:700;color:#facc15;margin-right:4px}" +
        "#fr-tv-bar .fr-tv-btn{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:8px 13px;border:2px solid #000000;border-radius:8px;background:#ffffff;color:#000000;font-size:15px;font-weight:700;text-decoration:none;white-space:nowrap;transition:background-color .15s ease}" +
        "#fr-tv-bar .fr-tv-btn:hover,#fr-tv-bar .fr-tv-btn:focus-visible{background:#facc15;color:#000000;outline:3px solid #facc15;outline-offset:2px}" +
        "#fr-tv-bar .fr-tv-badge{font-size:11px;font-weight:800;padding:2px 6px;border-radius:5px;background:#18181b;color:#facc15;letter-spacing:.03em}" +
        "@media (max-width:420px){#fr-tv-bar .fr-tv-btn{flex:1 1 calc(50% - 8px);justify-content:space-between;white-space:normal}}";
      document.head.appendChild(style);
    }

    var bar = document.createElement("div");
    bar.id = "fr-tv-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "TV en direct");

    var title = document.createElement("span");
    title.className = "fr-tv-title";
    title.textContent = "TV Direct :";
    bar.appendChild(title);

    channels.forEach(function (ch) {
      var a = document.createElement("a");
      a.href = ch.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "fr-tv-btn";
      a.setAttribute("aria-label", ch.name + " (" + ch.type + ", nouvel onglet)");

      var label = document.createElement("span");
      label.textContent = ch.name;

      var badge = document.createElement("span");
      badge.className = "fr-tv-badge";
      badge.textContent = ch.type;

      a.appendChild(label);
      a.appendChild(badge);
      bar.appendChild(a);
    });

    var anchor =
      document.getElementById("fr-radio-bar") ||
      document.getElementById("fr-meteo-bar") ||
      document.getElementById("a11y-panel");

    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(bar, anchor);
    } else if (document.body) {
      document.body.appendChild(bar);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTvBar);
  } else {
    initTvBar();
  }
})();
