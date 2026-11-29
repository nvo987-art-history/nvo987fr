(function () {
  function initHolidayModal() {
    if (document.getElementById("fr-holiday-modal-backdrop")) return;
    if (!document.body) return;

    var svgArt =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' +
          '<defs>' +
            '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#fde68a"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#fbbf24"/>' +
            "</linearGradient>" +
          "</defs>" +
          '<circle cx="60" cy="60" r="54" fill="#18181b" stroke="url(#gold)" stroke-width="2.5"/>' +
          '<circle cx="60" cy="60" r="47" fill="none" stroke="#f59e0b" stroke-opacity="0.25" stroke-width="1"/>' +
          '<polygon points="60,22 68,44 92,44 73,58 80,81 60,67 40,81 47,58 28,44 52,44" fill="url(#gold)"/>' +
          '<circle cx="60" cy="11" r="2.5" fill="#fde68a"/>' +
          '<circle cx="104" cy="46" r="2" fill="#fbbf24"/>' +
          '<circle cx="92" cy="94" r="2.5" fill="#fde68a"/>' +
          '<circle cx="28" cy="94" r="2" fill="#fbbf24"/>' +
          '<circle cx="16" cy="46" r="2.5" fill="#fde68a"/>' +
        "</svg>"
      );

    var style = document.createElement("style");
    style.id = "fr-holiday-modal-style";
    style.textContent =
      "@keyframes nvoBackdropIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes nvoModalIn{from{opacity:0;transform:translate3d(0,22px,0) scale(0.97)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}" +
      "#fr-holiday-modal-backdrop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,0.72);animation:nvoBackdropIn 0.35s ease-out both;box-sizing:border-box}" +
      "#fr-holiday-modal{position:relative;width:100%;max-width:420px;padding:28px 22px 24px;background:#141417;color:#f4f4f5;border:1px solid rgba(251,191,36,0.45);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,0.65);text-align:center;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;animation:nvoModalIn 0.55s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-modal .nvo-hm-close{position:absolute;top:12px;right:12px;width:32px;height:32px;border:1px solid #3f3f46;border-radius:8px;background:#1f1f24;color:#e4e4e7;font-size:18px;line-height:1;cursor:pointer}" +
      "#fr-holiday-modal .nvo-hm-close:hover,#fr-holiday-modal .nvo-hm-close:focus{background:#fbbf24;color:#111111;border-color:#fbbf24;outline:none}" +
      "#fr-holiday-modal .nvo-hm-img{width:84px;height:84px;margin:0 auto 16px;display:block;border-radius:50%}" +
      "#fr-holiday-modal .nvo-hm-title{margin:0 0 8px;font-size:22px;font-weight:700;letter-spacing:0.01em;color:#fde68a}" +
      "#fr-holiday-modal .nvo-hm-msg{margin:0 0 20px;font-size:15px;line-height:1.5;color:#d4d4d8}" +
      "#fr-holiday-modal .nvo-hm-btn{display:inline-block;padding:10px 22px;border:none;border-radius:10px;background:#fbbf24;color:#111111;font-size:14px;font-weight:700;cursor:pointer}" +
      "#fr-holiday-modal .nvo-hm-btn:hover,#fr-holiday-modal .nvo-hm-btn:focus{background:#fde68a;outline:none}" +
      "@media (prefers-reduced-motion:reduce){#fr-holiday-modal-backdrop,#fr-holiday-modal{animation:none;opacity:1;transform:none}}";
    document.head.appendChild(style);

    var backdrop = document.createElement("div");
    backdrop.id = "fr-holiday-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "fr-holiday-modal-title");

    var modal = document.createElement("div");
    modal.id = "fr-holiday-modal";

    var closeX = document.createElement("button");
    closeX.type = "button";
    closeX.className = "nvo-hm-close";
    closeX.setAttribute("aria-label", "Fermer");
    closeX.textContent = "×";

    var img = document.createElement("img");
    img.className = "nvo-hm-img";
    img.src = svgArt;
    img.alt = "Étoile festive dorée";
    img.width = 84;
    img.height = 84;

    var title = document.createElement("h2");
    title.id = "fr-holiday-modal-title";
    title.className = "nvo-hm-title";
    title.textContent = "Joyeuses fêtes et bonne année !";

    var msg = document.createElement("p");
    msg.className = "nvo-hm-msg";
    msg.textContent =
      "Nous vous souhaitons de belles fêtes et une très belle année.";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "nvo-hm-btn";
    closeBtn.textContent = "Fermer";

    function closeModal() {
      document.removeEventListener("keydown", onKeyDown);
      if (backdrop && backdrop.parentNode) {
        backdrop.parentNode.removeChild(backdrop);
      }
    }

    function onKeyDown(e) {
      if (e.key === "Escape") {
        closeModal();
      }
    }

    closeX.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) {
        closeModal();
      }
    });
    document.addEventListener("keydown", onKeyDown);

    modal.appendChild(closeX);
    modal.appendChild(img);
    modal.appendChild(title);
    modal.appendChild(msg);
    modal.appendChild(closeBtn);
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHolidayModal);
  } else {
    initHolidayModal();
  }
})();
