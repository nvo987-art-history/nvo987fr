(function () {
  function initHolidayGreeting() {
    if (document.getElementById("fr-holiday-banner")) return;
    if (!document.body) return;

    var svgArt =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">' +
          '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#facc15"/>' +
          '<stop offset="100%" stop-color="#22c55e"/></linearGradient></defs>' +
          '<circle cx="48" cy="48" r="44" fill="#27272a" stroke="url(#g)" stroke-width="4"/>' +
          '<polygon points="48,16 55,34 74,34 59,45 65,64 48,52 31,64 37,45 22,34 41,34" fill="#facc15"/>' +
          '<circle cx="24" cy="24" r="4" fill="#ef4444"/><circle cx="72" cy="24" r="4" fill="#38bdf8"/>' +
          '<circle cx="70" cy="70" r="4" fill="#22c55e"/><circle cx="26" cy="70" r="4" fill="#f472b6"/>' +
        "</svg>"
      );

    var style = document.createElement("style");
    style.id = "fr-holiday-style";
    style.textContent =
      "@keyframes nvoSlideIn{from{opacity:0;transform:translate3d(-24px,10px,0)}to{opacity:1;transform:translate3d(0,0,0)}}" +
      "#fr-holiday-banner{position:relative;display:flex;align-items:center;gap:14px;width:calc(100% - 16px);max-width:680px;margin:12px auto;padding:12px 16px;background:linear-gradient(120deg,#18181b 0%,#27272a 55%,#18181b 100%);color:#f4f4f5;border:2px solid transparent;border-radius:12px;background-clip:padding-box;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;overflow:hidden;animation:nvoSlideIn 0.75s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-banner::before{content:'';position:absolute;inset:0;border-radius:12px;padding:2px;background:linear-gradient(90deg,#ef4444,#facc15,#22c55e,#38bdf8,#f472b6);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}" +
      "#fr-holiday-banner .nvo-hol-img{width:64px;height:64px;flex-shrink:0;border-radius:50%;transform:translate3d(0,0,0)}" +
      "#fr-holiday-banner .nvo-hol-text{flex:1 1 auto;min-width:0}" +
      "#fr-holiday-banner .nvo-hol-title{margin:0 0 4px 0;font-size:17px;font-weight:800;background:linear-gradient(90deg,#fde047,#fb7185,#4ade80,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent}" +
      "#fr-holiday-banner .nvo-hol-sub{margin:0;font-size:14px;font-weight:600;color:#e4e4e7;line-height:1.35}" +
      "#fr-holiday-banner .nvo-hol-close{position:relative;z-index:1;flex-shrink:0;width:30px;height:30px;border:1px solid #52525b;border-radius:8px;background:#18181b;color:#f4f4f5;font-size:18px;font-weight:700;line-height:1;cursor:pointer}" +
      "#fr-holiday-banner .nvo-hol-close:hover,#fr-holiday-banner .nvo-hol-close:focus{background:#facc15;color:#000000;border-color:#facc15}" +
      "@media (prefers-reduced-motion:reduce){#fr-holiday-banner{animation:none;opacity:1;transform:none}}";
    document.head.appendChild(style);

    var banner = document.createElement("div");
    banner.id = "fr-holiday-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Ünnepi jókívánság");

    var img = document.createElement("img");
    img.className = "nvo-hol-img";
    img.src = svgArt;
    img.alt = "Ünnepi csillagos dísz";
    img.width = 64;
    img.height = 64;

    var textBox = document.createElement("div");
    textBox.className = "nvo-hol-text";

    var title = document.createElement("p");
    title.className = "nvo-hol-title";
    title.textContent = "Kellemes ünnepeket és boldog új évet kívánunk!";

    var sub = document.createElement("p");
    sub.className = "nvo-hol-sub";
    sub.textContent = "Joyeuses fêtes et bonne année ! — nvo987.fr";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "nvo-hol-close";
    closeBtn.setAttribute("aria-label", "Bezárás");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", function () {
      banner.remove();
    });

    textBox.appendChild(title);
    textBox.appendChild(sub);

    banner.appendChild(img);
    banner.appendChild(textBox);
    banner.appendChild(closeBtn);

    var anchor =
      document.getElementById("fr-culture-paris-bar") ||
      document.getElementById("fr-breaking-bar") ||
      document.getElementById("fr-services-bar") ||
      document.getElementById("fr-arts-bar") ||
      document.getElementById("fr-radio-bar") ||
      document.getElementById("fr-meteo-bar") ||
      document.getElementById("a11y-panel");

    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(banner, anchor.nextSibling);
    } else {
      document.body.appendChild(banner);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHolidayGreeting);
  } else {
    initHolidayGreeting();
  }
})();
