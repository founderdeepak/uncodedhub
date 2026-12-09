/* ==========================================================================
   UNCODED HUB — UNIVERSAL BEFORE/AFTER SLIDER & AUTO-MOVER ENGINE
   Matches the Sri Ayyanar Sirpakalai auto-sweep + zero-conflict drag UX.
   ========================================================================== */
(function () {
  if (window.__UNCODED_AUTO_SLIDER_INIT__) return;
  window.__UNCODED_AUTO_SLIDER_INIT__ = true;

  const CONTAINER_SELECTORS = [
    '#beforeAfterSlider',
    '#sliderBox',
    '#comparisonSlider',
    '#comparisonBox',
    '#sliderContainer',
    '#eduSlider',
    '#execSlider',
    '#gymSlider',
    '#renovationSlider',
    '#colorGradeSlider',
    '#dentalDiffBox',
    '#interiorDiffBox',
    '#estateDiffBox',
    '#transformation-slider',
    '#diligence-slider',
    '.comparison-slider-wrap',
    '.compare-container',
    '.comparison-container',
    '.before-after-container'
  ];

  function findSliderContainer() {
    for (const sel of CONTAINER_SELECTORS) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function applySliderPercent(container, pct) {
    const clamped = Math.max(2, Math.min(98, pct));
    const rounded = Math.round(clamped * 10) / 10;

    // 1. CSS custom properties (architects, jewellery, renovation, wedding, automotive, dental, interior, real-estate)
    container.style.setProperty('--slider-pos', rounded + '%');
    container.style.setProperty('--clip-pos', rounded + '%');

    // 2. Range input (architects, jewellery, automotive, renovation, wedding)
    const range = container.querySelector('input[type="range"]') || document.getElementById('sliderRange');
    if (range) {
      range.value = Math.round(rounded);
    }

    // 3. Explicit overlay / clip layers across all template families
    const clipImg = container.querySelector('#sliderBeforeImg');
    const beforeBox = container.querySelector('#beforeImageBox, #beforeImage, #eduBeforeWrap, #execBeforeWrap, #gymBeforeWrap, .slider-before-wrap');
    const afterClipImg = container.querySelector('#afterImage');

    if (clipImg) {
      clipImg.style.clipPath = `polygon(0 0, ${rounded}% 0, ${rounded}% 100%, 0 100%)`;
      clipImg.style.webkitClipPath = `polygon(0 0, ${rounded}% 0, ${rounded}% 100%, 0 100%)`;
    }
    if (beforeBox) {
      beforeBox.style.width = rounded + '%';
    }
    // In astrology.html & law-firm.html, #afterImage is the clipped top layer (no #beforeImage exists)
    if (afterClipImg && !beforeBox) {
      afterClipImg.style.clipPath = `polygon(${rounded}% 0%, 100% 0%, 100% 100%, ${rounded}% 100%)`;
      afterClipImg.style.webkitClipPath = `polygon(${rounded}% 0%, 100% 0%, 100% 100%, ${rounded}% 100%)`;
    }

    // 4. Divider line & handle knob
    const handle = container.querySelector('#sliderHandle, #eduHandle, #execHandle, #gymHandle, .slider-handle, .slider-handle-button, .slider-curtain-handle');
    if (handle) handle.style.left = rounded + '%';

    const divider = container.querySelector('#dividerLine, #sliderLine, .slider-divider-line');
    if (divider) divider.style.left = rounded + '%';
  }

  function initAutoSlider() {
    const container = findSliderContainer();
    if (!container) return;

    container.style.touchAction = 'pan-y';
    container.style.cursor = 'ew-resize';

    let isDragging = false;
    let isAutoPaused = false;
    let manualPaused = false;
    let resumeTimer = null;
    let phase = 0;

    function pauseBriefly() {
      isAutoPaused = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        if (!manualPaused && !isDragging) isAutoPaused = false;
      }, 2500);
    }

    function setFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      applySliderPercent(container, pct);
    }

    container.addEventListener('mousedown', (e) => {
      if (e.target.closest('button.uh-auto-toggle-btn')) return;
      isDragging = true;
      pauseBriefly();
      setFromClientX(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setFromClientX(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        pauseBriefly();
      }
    });

    container.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        isDragging = true;
        pauseBriefly();
        setFromClientX(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches || !e.touches[0]) return;
      setFromClientX(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (isDragging) {
        isDragging = false;
        pauseBriefly();
      }
    });

    const range = container.querySelector('input[type="range"]') || document.getElementById('sliderRange');
    if (range) {
      range.addEventListener('input', (e) => {
        pauseBriefly();
        applySliderPercent(container, parseFloat(e.target.value));
      });
    }

    container.addEventListener('mouseenter', () => { isAutoPaused = true; });
    container.addEventListener('mouseleave', () => { if (!manualPaused && !isDragging) isAutoPaused = false; });

    const parentTarget = container.parentElement || container;
    if (!document.getElementById('uhAutoSweepBtn') && parentTarget) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;justify-content:center;margin-top:12px;';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'uhAutoSweepBtn';
      btn.className = 'uh-auto-toggle-btn';
      btn.innerHTML = '<span>&#9208; Pause Auto Sweep</span>';
      btn.style.cssText = 'padding:7px 16px;border-radius:9999px;border:1px solid rgba(128,128,128,0.35);background:rgba(255,255,255,0.92);color:#111827;font-size:12px;font-weight:600;cursor:pointer;letter-spacing:0.04em;box-shadow:0 2px 8px rgba(0,0,0,0.08);';
      btn.addEventListener('click', () => {
        manualPaused = !manualPaused;
        isAutoPaused = manualPaused;
        btn.innerHTML = manualPaused ? '<span>&#9654; Watch Auto Sweep</span>' : '<span>&#9208; Pause Auto Sweep</span>';
      });
      wrap.appendChild(btn);
      container.insertAdjacentElement('afterend', wrap);
    }

    setInterval(() => {
      if (isAutoPaused || manualPaused || isDragging) return;
      phase += 0.035;
      const pct = 50 + 30 * Math.sin(phase);
      applySliderPercent(container, pct);
    }, 30);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAutoSlider);
  } else {
    initAutoSlider();
  }
})();
