(() => {
  const TEXT = {
    title: "Joyeuses Fêtes & Bonne Année 2027",
    message:
      "Toute l’équipe d’NVO987 vous souhaite d’excellentes fêtes de fin d’année et une belle année 2027.",
    button: "Fermer"
  };

  function showPopup() {
    if (document.getElementById("nvo987-popup-overlay")) return;

    const style = document.createElement("style");
    style.textContent = `
      #nvo987-popup-overlay {
        position: fixed;
        inset: 0;
        z-index: 999999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.72);
        font-family: system-ui, -apple-system, sans-serif;
      }
      #nvo987-popup-window {
        position: relative;
        width: 100%;
        max-width: 400px;
        padding: 28px 22px 22px;
        border-radius: 14px;
        background: #141418;
        color: #f5f2e9;
        border: 1px solid rgba(212, 175, 55, 0.45);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
        text-align: center;
      }
      #nvo987-popup-x {
        position: absolute;
        top: 10px;
        right: 12px;
        border: none;
        background: transparent;
        color: #ccc;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
      }
      #nvo987-popup-x:hover {
        color: #fff;
      }
      #nvo987-popup-window h2 {
        margin: 0 0 12px;
        font-size: 22px;
        color: #f0cf6b;
      }
      #nvo987-popup-window p {
        margin: 0 0 20px;
        font-size: 15px;
        line-height: 1.5;
        color: #e2ddd0;
      }
      #nvo987-popup-btn {
        padding: 10px 22px;
        border: none;
        border-radius: 8px;
        background: #d4af37;
        color: #111;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      #nvo987-popup-btn:hover {
        background: #e5c158;
      }
    `;

    const overlay = document.createElement("div");
    overlay.id = "nvo987-popup-overlay";
    overlay.innerHTML = `
      <div id="nvo987-popup-window">
        <button type="button" id="nvo987-popup-x" aria-label="Fermer">&times;</button>
        <h2>${TEXT.title}</h2>
        <p>${TEXT.message}</p>
        <button type="button" id="nvo987-popup-btn">${TEXT.button}</button>
      </div>
    `;

    const close = () => {
      overlay.remove();
      style.remove();
    };

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    overlay.querySelector("#nvo987-popup-x").addEventListener("click", close);
    overlay.querySelector("#nvo987-popup-btn").addEventListener("click", close);

    document.head.appendChild(style);
    document.body.appendChild(overlay);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showPopup, { once: true });
  } else {
    showPopup();
  }
})();
