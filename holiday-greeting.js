(function () {
  function initHolidayModal() {
    if (document.getElementById("fr-holiday-modal-backdrop")) return;
    if (!document.body) return;

    var style = document.createElement("style");
    style.id = "fr-holiday-modal-style";
    style.textContent =
      "@keyframes nvoBackdropIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes nvoModalIn{from{opacity:0;transform:translate3d(0,18px,0) scale(0.98)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}" +
      "#fr-holiday-modal-backdrop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(9,9,11,0.72);animation:nvoBackdropIn 0.35s ease-out both;box-sizing:border-box}" +
      "#fr-holiday-modal{position:relative;width:100%;max-width:400px;padding:34px 26px 28px;background:linear-gradient(155deg,rgba(255,255,255,0.9) 0%,rgba(241,245,249,0.84) 100%);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#1e293b;border:1px solid rgba(255,255,255,0.85);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,0.55),inset 0 1px 0 rgba(255,255,255,0.95);text-align:center;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;animation:nvoModalIn 0.55s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-modal .nvo-hm-close{position:absolute;top:12px;right:12px;width:30px;height:30px;border:1px solid rgba(30,41,59,0.18);border-radius:999px;background:rgba(255,255,255,0.65);color:#334155;font-family:system-ui,-apple-system,sans-serif;font-size:17px;line-height:1;cursor:pointer;transition:color 0.2s ease,border-color 0.2s ease,background-color 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-close:hover,#fr-holiday-modal .nvo-hm-close:focus{color:#0f172a;border-color:#1d4ed8;background:rgba(255,255,255,0.95);outline:none}" +
      "#fr-holiday-modal .nvo-hm-title{margin:8px auto 18px;font-size:23px;font-weight:600;font-style:italic;letter-spacing:0.015em;line-height:1.35;color:#1e3a8a}" +
      "#fr-holiday-modal .nvo-hm-divider{display:flex;width:96px;height:3px;margin:0 auto 20px;border-radius:999px;overflow:hidden}" +
      "#fr-holiday-modal .nvo-hm-divider span:nth-child(1){flex:1;background:#1d4ed8}" +
      "#fr-holiday-modal .nvo-hm-divider span:nth-child(2){flex:1;background:#ffffff}" +
      "#fr-holiday-modal .nvo-hm-divider span:nth-child(3){flex:1;background:#be123c}" +
      "#fr-holiday-modal .nvo-hm-btn{display:inline-block;padding:9px 24px;border:1px solid rgba(29,78,216,0.35);border-radius:999px;background:#1e3a8a;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;font-size:13px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;cursor:pointer;transition:background-color 0.2s ease,border-color 0.2s ease,color 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-btn:hover,#fr-holiday-modal .nvo-hm-btn:focus{background:#be123c;border-color:#be123c;color:#ffffff;outline:none}" +
      "@media (prefers-reduced-motion:reduce){#fr-holiday-modal-backdrop,#fr-holiday-modal,.nvo-hm-close,.nvo-hm-btn{animation:none;transition:none;opacity:1;transform:none}}";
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

    var title = document.createElement("h2");
    title.id = "fr-holiday-modal-title";
    title.className = "nvo-hm-title";
    title.textContent = "Joyeuses fêtes et bonne année !";

    var divider = document.createElement("div");
    divider.className = "nvo-hm-divider";
    divider.setAttribute("aria-hidden", "true");
    divider.innerHTML = "<span></span><span></span><span></span>";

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
    modal.appendChild(title);
    modal.appendChild(divider);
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
