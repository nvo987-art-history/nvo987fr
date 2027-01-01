(function () {
  const VIDEO_SRC = '/video/nvo.mp4';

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
        padding: 20px;
        background: rgba(10, 9, 8, 0.78);
        backdrop-filter: blur(4px);
        transition: opacity 0.35s ease;
        overflow-y: auto;
      }
      #introOverlay.is-hidden {
        opacity: 0;
        pointer-events: none;
      }
      #introOverlay .intro-box {
        position: relative;
        width: min(82vw, 420px);
        max-height: 60dvh;
        display: flex;
        flex-direction: column;
        padding-bottom: 12px;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid rgba(212, 175, 55, 0.55);
        background: #000;
        box-shadow: 0 18px 48px rgba(0, 0, 0, 0.65);
      }
      #introOverlay .intro-bar {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 10px;
        background: #141311;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      #introOverlay .intro-title {
        font-size: 12px;
        color: #f3efe6;
        opacity: 0.9;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #introOverlay .intro-controls {
        flex: 0 0 auto;
        display: flex;
        gap: 6px;
      }
      #introOverlay .intro-btn {
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid rgba(229, 193, 88, 0.7);
        background: rgba(0, 0, 0, 0.78);
        color: #f3efe6;
        font-size: 11px;
        cursor: pointer;
        white-space: nowrap;
      }
      #introOverlay .intro-video {
        flex: 1 1 auto;
        min-height: 0;
        width: calc(100% - 16px);
        height: 100%;
        margin: 8px auto 0;
        object-fit: contain;
        border-radius: 8px;
        display: block;
        background: #000;
      }
      #introOverlay .intro-status {
        flex: 0 0 auto;
        padding: 6px 10px;
        font-size: 11px;
        color: #f3efe6;
        background: #1b1916;
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'introOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Vidéo à la une');
    overlay.innerHTML = `
      <div class="intro-box">
        <div class="intro-bar">
          <span class="intro-title">NVO987 — Vidéo à la une</span>
          <div class="intro-controls">
            <button type="button" id="introSoundBtn" class="intro-btn" hidden>Avec le son</button>
            <button type="button" id="introCloseBtn" class="intro-btn" aria-label="Fermer la vidéo">Fermer ×</button>
          </div>
        </div>
        <video id="introVideo" class="intro-video" controls playsinline preload="metadata">
          <source src="${VIDEO_SRC}" type="video/mp4">
        </video>
        <div id="introStatus" class="intro-status" hidden></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const video = overlay.querySelector('#introVideo');
    const closeBtn = overlay.querySelector('#introCloseBtn');
    const soundBtn = overlay.querySelector('#introSoundBtn');
    const statusEl = overlay.querySelector('#introStatus');

    let closed = false;

    function showStatus(msg) {
      statusEl.textContent = msg;
      statusEl.hidden = false;
    }

    function closeIntro() {
      if (closed) return;
      closed = true;
      overlay.classList.add('is-hidden');
      video.pause();
      video.currentTime = 0;
      setTimeout(() => {
        video.removeAttribute('src');
        video.load();
        overlay.remove();
      }, 380);
    }

    video.addEventListener('playing', () => {
      statusEl.hidden = true;
      if (!video.muted) soundBtn.hidden = true;
    });

    video.addEventListener('error', () => {
      showStatus('Impossible de charger la vidéo.');
    });

    video.muted = false;
    video.play().catch(() => {
      video.muted = true;
      soundBtn.hidden = false;
      video.play().catch(() => {
        showStatus('Cliquez sur « Avec le son » ou utilisez le lecteur.');
      });
    });

    soundBtn.addEventListener('click', async () => {
      video.muted = false;
      try {
        await video.play();
        soundBtn.hidden = true;
        statusEl.hidden = true;
      } catch (_) {
        showStatus('Cliquez sur lecture dans le lecteur pour activer le son.');
      }
    });

    closeBtn.addEventListener('click', closeIntro);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeIntro();
    });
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
