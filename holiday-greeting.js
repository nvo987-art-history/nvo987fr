(function () {
  function initHolidayModal() {
    if (document.getElementById("fr-holiday-modal-backdrop")) return;
    if (!document.body) return;

    var style = document.createElement("style");
    style.id = "fr-holiday-modal-style";
    style.textContent =
      "@keyframes nvoBackdropIn{from{opacity:0}to{opacity:1}}" +
      "@keyframes nvoModalIn{from{opacity:0;transform:translate3d(0,16px,0) scale(0.98)}to{opacity:1;transform:translate3d(0,0,0) scale(1)}}" +
      "#fr-holiday-modal-backdrop{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,0.65);animation:nvoBackdropIn 0.35s ease-out both;box-sizing:border-box}" +
      "#fr-holiday-modal{position:relative;width:100%;max-width:440px;padding:36px 28px 30px;background:linear-gradient(135deg,rgba(255,255,255,0.88) 0%,rgba(240,244,248,0.82) 100%);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);color:#1e293b;border:1px solid rgba(255,255,255,0.8);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,0.45),inset 0 1px 0 rgba(255,255,255,1);text-align:center;font-family:Georgia,'Times New Roman',serif;box-sizing:border-box;animation:nvoModalIn 0.55s cubic-bezier(0.22,1,0.36,1) both;will-change:transform,opacity}" +
      "#fr-holiday-modal .nvo-hm-close{position:absolute;top:16px;right:16px;z-index:2;width:28px;height:28px;border:none;border-radius:999px;background:rgba(30,41,59,0.06);color:#64748b;font-family:system-ui,-apple-system,sans-serif;font-size:16px;line-height:1;cursor:pointer;transition:background 0.2s ease,color 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-close:hover,#fr-holiday-modal .nvo-hm-close:focus{background:#be123c;color:#ffffff;outline:none}" +
      "#fr-holiday-modal .nvo-hm-title{position:relative;margin:0 auto 14px;font-size:24px;font-weight:600;font-style:italic;letter-spacing:0.02em;line-height:1.3;color:#1e3a8a}" +
      "#fr-holiday-modal .nvo-hm-pair{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto 16px;font-size:26px;line-height:1}" +
      "#fr-holiday-modal .nvo-hm-ornament{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto 24px}" +
      "#fr-holiday-modal .nvo-hm-tri{display:inline-flex;width:48px;height:4px;border-radius:999px;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,0.1)}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(1){flex:1;background:#1d4ed8}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(2){flex:1;background:#ffffff}" +
      "#fr-holiday-modal .nvo-hm-tri span:nth-child(3){flex:1;background:#be123c}" +
      "#fr-holiday-modal .nvo-hm-btn{position:relative;z-index:2;display:inline-block;padding:10px 28px;border:1px solid rgba(29,78,216,0.35);border-radius:999px;background:#1e3a8a;color:#ffffff;font-family:system-ui,-apple-system,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;transition:background 0.2s ease,transform 0.2s ease}" +
      "#fr-holiday-modal .nvo-hm-btn:hover,#fr-holiday-modal .nvo-hm-btn:focus{background:#be123c;border-color:#be123c;transform:translateY(-1px);outline:none}" +
      "@media (prefers-reduced-motion:reduce){#fr-holiday-modal-backdrop,#fr-holiday-modal,.nvo-hm-btn{animation:none;transition:none;opacity:1;transform:none}}";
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

    var pair = document.createElement("div");
    pair.className = "nvo-hm-pair";
    pair.innerHTML =
      '<span role="img" aria-label="Cloche">🔔</span>' +
      '<span role="img" aria-label="Gui">🌿</span>';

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
    modal.appendChild(title);
    modal.appendChild(pair);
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
