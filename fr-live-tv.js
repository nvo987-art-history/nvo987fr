
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("fr-live-tv-bar")) return;

    var channels = [
      {
        name: "France 24",
        url: "https://www.youtube.com/@FRANCE24/live"
      },
      {
        name: "Euronews France",
        url: "https://www.youtube.com/@euronewsfr/live"
      },
      {
        name: "Sky News",
        url: "https://www.youtube.com/@SkyNews/live"
      },
      {
        name: "TF1 INFO",
        url: "https://www.tf1info.fr/direct"
      }
    ];

    var style = document.createElement("style");

    style.textContent =
      "#fr-live-tv-bar{" +
        "display:flex;flex-wrap:wrap;align-items:center;justify-content:center;" +
        "gap:8px;width:calc(100% - 16px);max-width:680px;" +
        "margin:12px auto;padding:12px 14px;" +
        "background:#18181b;color:#f4f4f5;" +
        "border:1px solid #3f3f46;border-radius:12px;" +
        "font-family:system-ui,-apple-system,sans-serif;" +
        "font-size:16px;line-height:1.4;box-sizing:border-box" +
      "}" +
      "#fr-live-tv-bar .fr-tv-title{" +
        "font-size:17px;font-weight:700;color:#facc15;margin-right:4px" +
      "}" +
      "#fr-live-tv-bar .fr-tv-btn{" +
        "display:inline-flex;align-items:center;justify-content:center;" +
        "min-height:40px;padding:8px 13px;" +
        "border:2px solid #000;border-radius:8px;" +
        "background:#fff!important;color:#000!important;" +
        "font-size:15px;font-weight:700;" +
        "text-decoration:none!important;white-space:nowrap" +
      "}" +
      "#fr-live-tv-bar .fr-tv-btn:hover," +
      "#fr-live-tv-bar .fr-tv-btn:focus{" +
        "background:#facc15!important;color:#000!important" +
      "}";

    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "fr-live-tv-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Télévisions françaises en direct");

    var title = document.createElement("span");
    title.className = "fr-tv-title";
    title.textContent = "Télévision en direct :";
    bar.appendChild(title);

    channels.forEach(function (channel) {
      var a = document.createElement("a");

      a.href = channel.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "fr-tv-btn";
      a.textContent = channel.name;

      bar.appendChild(a);
    });

    var radioBar = document.getElementById("fr-radio-bar");

    if (radioBar && radioBar.parentNode) {
      radioBar.parentNode.insertBefore(bar, radioBar.nextSibling);
    } else {
      document.body.appendChild(bar);
    }
  });
})();
