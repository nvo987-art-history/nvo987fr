(function () {
  const VIDEO_SRC = '/video/nvo.mp4';
  const MAX_FALLBACK_MS = 15000;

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
        width: min(92vw, 720px);
        height: min(72vh, 460px);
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
        object-fit: contain;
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
      #introOverlay .intro-status {
        position: absolute;
        bottom: 10px;
        left: 12px;
        z-index: 2;
        font-size: 12px;
        color: #f3efe6;
        background: rgba(0, 0, 0, 0.65);
        padding: 4px 8px;
        border-radius: 6px;
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'introOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Intro video');
    overlay.innerHTML = `
      <div class="intro-box">
        <div class="intro-controls">
          <button type="button" id="introSoundBtn" class="intro-btn" hidden>Sound on</button>
          <button type="button" id="introCloseBtn" class="intro-btn" aria-label="Close video">Close ×</button>
        </div>
        <video id="introVideo" class="intro-video" playsinline preload="auto">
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
    let endTimer = null;

    function showStatus(msg) {
      statusEl.textContent = msg;
      statusEl.hidden = false;
    }

    function closeIntro() {
      if (closed) return;
      closed = true;
      clearTimeout(endTimer);
      overlay.classList.add('is-hidden');
      video.pause();
      setTimeout(() => overlay.remove(), 380);
    }

    video.addEventListener('playing', () => {
      statusEl.hidden = true;
      const durationMs =
        Number.isFinite(video.duration) && video.duration > 0
          ? Math.round(video.duration * 1000) + 1500
          : MAX_FALLBACK_MS;
      clearTimeout(endTimer);
      endTimer = setTimeout(closeIntro, durationMs);
    });

    video.addEventListener('error', () => {
      clearTimeout(endTimer);
      showStatus('Video could not be loaded.');
    });

    video.muted = false;
    video.play()
      .then(() => {
        soundBtn.hidden = true;
      })
      .catch(() => {
        video.muted = true;
        soundBtn.hidden = false;
        video.play().catch(() => {
          showStatus('Click "Sound on" or "Close ×".');
        });
      });

    soundBtn.addEventListener('click', async () => {
      video.muted = false;
      try {
        await video.play();
        soundBtn.hidden = true;
        statusEl.hidden = true;
      } catch (_) {
        showStatus('Unable to enable sound automatically.');
      }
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
