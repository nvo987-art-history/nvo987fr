(function () {
  function initHolidayModal() {
    if (document.getElementById("fr-holiday-modal-backdrop")) return;
    if (!document.body) return;

    var style = document.createElement("style");
    style.id = "fr-holiday-modal-style";
    style.textContent =
      "@keyframes nvoBackdropIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes nvoModalIn{from{opacity:0;transform:translate3d(0,20px,0) scale(0.96)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}" +
      "#fr-holiday-modal-backdrop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,8,14,0.82);animation:nvoBackdropIn 0.35s ease-out both;box-sizing:border-box}" +
      "#fr-holiday-modal{position:relative;width:100%;max-width:410px;padding:32px 26px 28px;background:radial-gradient(circle at 12% 8%,rgba(29,78,216,0.16),transparent 45%),radial-gradient(circle at 88% 12%,rgba(190,18,60,0.14),transparent 45%),radial-gradient(circle at 50% 100%,rgba(217,119,6,0.18),transparent 55%),linear-gradient(160deg,rgba(255,255,255,0.92) 0%,rgba(241,245,249,0.84) 100%);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#0f172a;border:1px solid rgba(255,255,255,0.9);border-radius:22px;box-shadow:0 28px 70px rgba(0,0,0,0.68),0 0 0 1px rgba(180,130,40,0.25),inset 0 1px 0 rgba(255,255,255,0.98);text-align:center;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;overflow:hidden;animation:nvoModalIn 0.55s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-modal::before{content:'';position:absolute;inset:7px;border:1px solid rgba(180,130,40,0.28);border-radius:16px;pointer-events:none}" +
      "#fr-holiday-modal .nvo-hm-kicker{position:relative;margin:0 0 8px;font-family:system-ui,-apple-system,sans-serif;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#9a6b16}" +
      "#fr-holiday-modal .nvo-hm-close{position:absolute;top:14px;right:14px;z-index:2;width:30px;height:30px;border:1px solid rgba(15,23,42,0.16);border-radius:999px;background:rgba(255,255,255,0.72);color:#334155;font-family:system-ui,-apple-system,sans-serif;font-size:17px;line-height:1;cursor:pointer;transition:color 0.2s ease,border-color 0.2s ease,background-color 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-close:hover,#fr-holiday-modal .nvo-hm-close:focus{color:#ffffff;border-color:#be123c;background:#be123c;outline:none}" +
      "#fr-holiday-modal .nvo-hm-title{position:relative;margin:0 auto 18px;max-width:300px;font-size:24px;font-weight:600;font-style:italic;letter-spacing:0.015em;line-height:1.3;background:linear-gradient(120deg,#172554 0%,#1d4ed8 55%,#9f1239 100%);-webkit-background-clip:text;background-clip:text;color:transparent}" +
      "#fr-holiday-modal .nvo-hm-ornament{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto 22px}" +
      "#fr-holiday-modal .nvo-hm-ornament::before,#fr-holiday-modal .nvo-hm-ornament::after{content:'';width:38px;height:1px;background:linear-gradient(90deg,transparent,rgba(180,130,40,0.65))}" +
      "#fr-holiday-modal .nvo-hm-ornament::after{background:linear-gradient(90deg,rgba(180,130,40,0.65),transparent)}" +
      "#fr-holiday-modal .nvo-hm-tri{display:inline-flex;width:42px;height:4px;border-radius:999px;overflow:hidden;box-shadow:0 1px 3px rgba(15,23,42,0.15)}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(1){flex:1;background:#1d4ed8}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(2){flex:1;background:#ffffff}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(3){flex:1;background:#be123c}" +
      "#fr-holiday-modal .nvo-hm-btn{position:relative;z-index:2;display:inline-block;padding:10px 26px;border:1px solid rgba(255,255,255,0.35);border-radius:999px;background:linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 100%);color:#ffffff;font-family:system-ui,-apple-system,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;box-shadow:0 8px 20px rgba(29,78,216,0.28);cursor:pointer;transition:transform 0.2s ease,background 0.2s ease,box-shadow 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-btn:hover,#fr-holiday-modal .nvo-hm-btn:focus{background:linear-gradient(135deg,#9f1239 0%,#be123c 100%);box-shadow:0 8px 22px rgba(190,18,60,0.32);transform:translateY(-1px);outline:none}" +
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

    var kicker = document.createElement("p");
    kicker.className = "nvo-hm-kicker";
    kicker.textContent = "Vœux · Nouvelle Année";

    var title = document.createElement("h2");
    title.id = "fr-holiday-modal-title";
    title.className = "nvo-hm-title";
    title.textContent = "Joyeuses fêtes et bonne année !";

    var ornament = document.createElement("div");
    ornament.className = "nvo-hm-ornament";
    ornament.setAttribute("aria-hidden", "true");
    ornament.innerHTML =
      '<span class="nvo-hm-tri"><span></span><span></span><span></span></span>';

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
    modal.appendChild(kicker);
    modal.appendChild(title);
    modal.appendChild(ornament);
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
