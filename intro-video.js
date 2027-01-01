(function () {
  const VIDEO_SRC = '/video/nvo.mp4';
  const MAX_MS = 10000;

  function initIntro() {
    if (document.getElementById('introOverlay')) return;

    const style = document.createElement('style');
    style.textContent = `
      #introOverlay {
        position: fixed;
        inset: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(10, 9, 8, 0.92);
        backdrop-filter: blur(4px);
        transition: opacity 0.35s ease;
      }
      #introOverlay.is-hidden {
        opacity: 0;
        pointer-events: none;
      }
      #introOverlay .intro-box {
        position: relative;
        width: min(92vw, 480px); /* állítható szélesség */
        height: min(72vh, 520px); /* állítható magasság — ne legyen szalag */
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid rgba(212, 175, 55, 0.45);
        background: #000;
      }
      #introOverlay .intro-video {
        width: 100%;
        height: 100%;
        object-fit: contain; /* megőrzi a videó eredeti arányát, nem torzít */
        display: block;
      }
      #introOverlay .intro-controls {
        position: absolute;
        top: 10px;
        right: 10px;
        z-index: 2;
        display: flex;
        gap: 8px;
      }
      #introOverlay .intro-btn {
        padding: 6px 11px;
        border-radius: 999px;
        border: 1px solid rgba(229, 193, 88, 0.7);
        background: rgba(0, 0, 0, 0.78);
        color: #f3efe6;
        font-size: 12px;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'introOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Bevezető videó');
    overlay.innerHTML = `
      <div class="intro-box">
        <div class="intro-controls">
          <button type="button" id="introSoundBtn" class="intro-btn" hidden>🔊 Hang</button>
          <button type="button" id="introCloseBtn" class="intro-btn" aria-label="Videó bezárása">Fermer ×</button>
        </div>
        <video id="introVideo" class="intro-video" playsinline preload="auto">
          <source src="${VIDEO_SRC}" type="video/mp4">
        </video>
      </div>
    `;
    document.body.appendChild(overlay);

    const video = overlay.querySelector('#introVideo');
    const closeBtn = overlay.querySelector('#introCloseBtn');
    const soundBtn = overlay.querySelector('#introSoundBtn');

    let closed = false;
    let fallbackTimer = null;

    function armFallback(ms) {
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(closeIntro, ms);
    }

    function closeIntro() {
      if (closed) return;
      closed = true;
      clearTimeout(fallbackTimer);
      overlay.classList.add('is-hidden');
      video.pause();
      setTimeout(() => overlay.remove(), 380);
    }

    video.muted = false;
    video.play().then(() => {
      soundBtn.hidden = true;
      armFallback(MAX_MS);
    }).catch(() => {
      video.muted = true;
      soundBtn.hidden = false;
      video.play().catch(() => {});
      armFallback(MAX_MS);
    });

    soundBtn.addEventListener('click', async () => {
      video.muted = false;
      try {
        await video.play();
        soundBtn.hidden = true;
      } catch (_) {}
    });

    closeBtn.addEventListener('click', closeIntro);
    video.addEventListener('ended', closeIntro);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeIntro();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIntro);
  } else {
    initIntro();
  }
})();
