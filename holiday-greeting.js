(function () {
  function initHolidayModal() {
    if (document.getElementById("fr-holiday-modal-backdrop")) return;
    if (!document.body) return;

    var style = document.createElement("style");
    style.id = "fr-holiday-modal-style";
    style.textContent =
      "@keyframes nvoBackdropIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes nvoModalIn{from{opacity:0;transform:translate3d(0,24px,0) scale(0.95)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}" +
      "#fr-holiday-modal-backdrop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle at 50% 45%,rgba(15,23,42,0.74) 0%,rgba(4,6,11,0.9) 100%);animation:nvoBackdropIn 0.35s ease-out both;box-sizing:border-box}" +
      "#fr-holiday-modal{position:relative;width:100%;max-width:420px;padding:38px 28px 32px;background:radial-gradient(circle at 15% 15%,rgba(37,99,235,0.18),transparent 48%),radial-gradient(circle at 88% 18%,rgba(225,29,72,0.15),transparent 46%),radial-gradient(circle at 50% 95%,rgba(217,119,6,0.16),transparent 58%),linear-gradient(145deg,rgba(255,255,255,0.94) 0%,rgba(241,245,249,0.82) 100%);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);color:#0f172a;border:1px solid rgba(255,255,255,0.88);border-radius:28px;box-shadow:0 32px 80px rgba(0,0,0,0.75),0 10px 28px rgba(15,23,42,0.35),inset 0 1px 1px rgba(255,255,255,1);text-align:center;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;overflow:hidden;animation:nvoModalIn 0.55s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-modal::before{content:'';position:absolute;inset:0;border-radius:28px;padding:1px;background:linear-gradient(135deg,rgba(37,99,235,0.45),rgba(255,255,255,0.9),rgba(217,119,6,0.45),rgba(225,29,72,0.4));-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}" +
      "#fr-holiday-modal .nvo-hm-close{position:absolute;top:16px;right:16px;z-index:2;width:28px;height:28px;border:1px solid rgba(15,23,42,0.12);border-radius:999px;background:rgba(255,255,255,0.65);color:#475569;font-family:system-ui,-apple-system,sans-serif;font-size:16px;line-height:1;cursor:pointer;transition:color 0.2s ease,border-color 0.2s ease,background-color 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-close:hover,#fr-holiday-modal .nvo-hm-close:focus{color:#0f172a;border-color:rgba(15,23,42,0.35);background:rgba(255,255,255,0.95);outline:none}" +
      "#fr-holiday-modal .nvo-hm-kicker{position:relative;margin:0 24px 10px;font-family:system-ui,-apple-system,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:#64748b}" +
      "#fr-holiday-modal .nvo-hm-title{position:relative;margin:0 auto 24px;max-width:310px;font-size:25px;font-weight:500;font-style:italic;letter-spacing:0.01em;line-height:1.28;background:linear-gradient(125deg,#0f172a 0%,#1e40af 52%,#9f1239 100%);-webkit-background-clip:text;background-clip:text;color:transparent}" +
      "#fr-holiday-modal .nvo-hm-ornament{position:relative;display:flex;align-items:center;justify-content:center;margin:0 auto 26px}" +
      "#fr-holiday-modal .nvo-hm-tri{display:inline-flex;width:64px;height:3px;border-radius:999px;overflow:hidden;opacity:0.9}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(1){flex:1.1;background:#1d4ed8}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(2){flex:0.8;background:#f59e0b}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(3){flex:1.1;background:#be123c}" +
      "#fr-holiday-modal .nvo-hm-btn{position:relative;z-index:2;display:inline-block;padding:10px 28px;border:1px solid rgba(255,255,255,0.45);border-radius:999px;background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;box-shadow:0 10px 24px rgba(15,23,42,0.24);cursor:pointer;transition:transform 0.2s ease,background 0.2s ease,box-shadow 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-btn:hover,#fr-holiday-modal .nvo-hm-btn:focus{background:linear-gradient(135deg,#881337 0%,#be123c 100%);box-shadow:0 10px 24px rgba(190,18,60,0.28);transform:translateY(-1px);outline:none}" +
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
