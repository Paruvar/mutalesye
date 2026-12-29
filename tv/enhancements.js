/* Mutalesye v1.3 Enhancements:
 * 1. Full Web Gamepad API (Xbox / PlayStation / Switch / Steam Deck)
 * 2. Natural Touch Swipe-Down to Close Modals
 * 3. Offline PWA Service Worker Registration
 * 4. Built-in Offline QR Code SVG Generator (for Online Room Invite Links!)
 */
(() => {
  'use strict';

  /* =========================================================================
   * 1. SERVICE WORKER REGISTRATION (100% Offline PWA + Auto-Update Check)
   * ========================================================================= */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
        reg.update().catch(() => {});
      }).catch(() => {});
    });
  }

  /* =========================================================================
   * 1b. SMART TV 10-FOOT LARGE UI AUTO-DETECTION & MANUAL TOGGLE
   * ========================================================================= */
  const TV_UI_KEY = 'mutalesye.tvLargeUI';
  function isSmartTvUA() {
    const ua = navigator.userAgent || '';
    return /Tizen|Web0S|WebOS|SmartTV|SMART-TV|Android TV|BRAVIA|AFTB|AFTT|AFTS|AFTM|GoogleTV|HbbTV|NetCast|Viera|Xbox|PlayStation|CrKey/i.test(ua);
  }
  function getTvLargeUI() {
    const saved = localStorage.getItem(TV_UI_KEY);
    if (saved === '1') return true;
    if (saved === '0') return false;
    return isSmartTvUA() || document.documentElement.classList.contains('tv-mode');
  }
  function applyTvLargeUI(on) {
    document.documentElement.classList.toggle('tv-large-ui', !!on);
  }
  function setTvLargeUI(on) {
    try { localStorage.setItem(TV_UI_KEY, on ? '1' : '0'); } catch {}
    applyTvLargeUI(on);
    window.dispatchEvent(new Event('resize'));
    return !!on;
  }
  applyTvLargeUI(getTvLargeUI());
  window.MutalesyeTVScale = {
    isEnabled: () => document.documentElement.classList.contains('tv-large-ui'),
    setEnabled: setTvLargeUI,
    toggle: () => setTvLargeUI(!document.documentElement.classList.contains('tv-large-ui'))
  };

  /* =========================================================================
   * 2. TOUCH SWIPE-DOWN TO CLOSE MODALS (Natural mobile ergonomics)
   * ========================================================================= */
  let swipeState = null;
  function findSwipeTarget(target) {
    if (!target || !target.closest) return null;
    const shell = target.closest('.sk-shell, .ol-shell, .rg-shell, dialog[open] .dialog-body');
    if (!shell) return null;
    // Ignore drags on range sliders or text inputs
    if (target.closest('input, textarea, select, [role="slider"]')) return null;
    return shell;
  }
  function closeModalForShell(shell) {
    if (shell.closest('#skinsModal')) { document.getElementById('skinsModal').hidden = true; return; }
    if (shell.closest('#onlineModal')) { document.getElementById('onlineModal').hidden = true; return; }
    if (shell.closest('#rulesGuideModal')) { document.getElementById('rulesGuideModal').hidden = true; window.ForestAudio?.setDucking?.(false); return; }
    const dlg = shell.closest('dialog[open]');
    if (dlg) dlg.close();
  }
  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const shell = findSwipeTarget(e.target);
    if (!shell) return;
    const scroller = shell.querySelector('.sk-body, .ol-body, .rg-body') || shell;
    if (scroller.scrollTop > 4) return;
    swipeState = { shell, y0: e.touches[0].clientY, x0: e.touches[0].clientX, dy: 0 };
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!swipeState || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - swipeState.y0;
    const dx = Math.abs(e.touches[0].clientX - swipeState.x0);
    if (dy > 14 && dy > dx * 1.4) {
      swipeState.dy = dy;
      swipeState.shell.style.transform = `translateY(${Math.min(110, dy * 0.45)}px)`;
      swipeState.shell.style.transition = 'none';
    }
  }, { passive: true });
  document.addEventListener('touchend', () => {
    if (!swipeState) return;
    const { shell, dy } = swipeState;
    swipeState = null;
    shell.style.transition = 'transform 0.18s ease';
    shell.style.transform = '';
    if (dy > 82) {
      window.ForestAudio?.ui('back');
      closeModalForShell(shell);
    }
  }, { passive: true });

  /* =========================================================================
   * 3. FULL WEB GAMEPAD API (Xbox / PlayStation / Switch / Steam Deck)
   * ========================================================================= */
  let gpLoopActive = false;
  let lastMoveTime = 0;
  const prevButtons = new Map();

  function synthKey(key) {
    document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
  }

  function pollGamepads() {
    if (!gpLoopActive) return;
    const pads = navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(Boolean) : [];
    if (!pads.length) {
      gpLoopActive = false;
      return;
    }
    const now = performance.now();
    for (const pad of pads) {
      const prev = prevButtons.get(pad.index) || [];
      const pressed = idx => !!(pad.buttons[idx]?.pressed);
      const justPressed = idx => pressed(idx) && !prev[idx];

      // D-pad & Left Stick navigation (throttled smoothly)
      const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;
      const moveUp = pressed(12) || ay < -0.55;
      const moveDown = pressed(13) || ay > 0.55;
      const moveLeft = pressed(14) || ax < -0.55;
      const moveRight = pressed(15) || ax > 0.55;
      if ((moveUp || moveDown || moveLeft || moveRight) && now - lastMoveTime > 175) {
        lastMoveTime = now;
        if (moveUp) synthKey('ArrowUp');
        else if (moveDown) synthKey('ArrowDown');
        else if (moveLeft) synthKey('ArrowLeft');
        else if (moveRight) synthKey('ArrowRight');
      }

      // A / Cross (0) = Confirm / Enter
      if (justPressed(0)) synthKey('Enter');
      // B / Circle (1) = Back / Escape
      if (justPressed(1)) synthKey('Escape');
      // X / Square (2) = More Actions
      if (justPressed(2)) document.getElementById('moreActions')?.click();
      // Y / Triangle (3) = Toggle Overview / Follow Hero
      if (justPressed(3)) {
        const fit = document.getElementById('fit');
        if (fit?.getAttribute('aria-pressed') === 'true') document.getElementById('follow')?.click();
        else fit?.click();
      }
      // LB (4) / RB (5) = Previous / Next Hero
      if (justPressed(4) || justPressed(5)) {
        const btns = Array.from(document.querySelectorAll('#heroes button'));
        if (btns.length) {
          const cur = btns.findIndex(b => b.getAttribute('aria-pressed') === 'true');
          const next = (cur + (justPressed(5) ? 1 : -1) + btns.length) % btns.length;
          btns[next]?.click();
        }
      }
      // LT (6) / RT (7) = Zoom Out / Zoom In
      if (justPressed(6)) document.getElementById('smaller')?.click();
      if (justPressed(7)) document.getElementById('larger')?.click();
      // Start / Options (9) = Match Menu
      if (justPressed(9)) document.getElementById('mapMenu')?.click();

      prevButtons.set(pad.index, pad.buttons.map(b => !!b.pressed));
    }
    requestAnimationFrame(pollGamepads);
  }

  window.addEventListener('gamepadconnected', () => {
    if (!gpLoopActive) {
      gpLoopActive = true;
      requestAnimationFrame(pollGamepads);
    }
  });

  /* =========================================================================
   * 4. PURE-JS OFFLINE QR CODE SVG GENERATOR (Byte mode, ECC Level L, V1-V6)
   * Zero external requests — renders crisp QR SVG for Online Room invite URLs!
   * ========================================================================= */
  const QR = (() => {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;

    function rsGenPoly(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        for (let j = 0; j < p.length; j++) { next[j] ^= p[j]; next[j + 1] ^= gfMul(p[j], EXP[i]); }
        p = next;
      }
      return p;
    }
    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const rem = new Uint8Array(ecLen);
      for (const b of data) {
        const factor = b ^ rem[0];
        for (let i = 0; i < ecLen - 1; i++) rem[i] = rem[i + 1] ^ gfMul(gen[i + 1], factor);
        rem[ecLen - 1] = gfMul(gen[ecLen], factor);
      }
      return rem;
    }

    // Version table (Level L): [totalCodewords, ecPerBlock, blocks, alignPositions]
    const VERS = [
      null,
      [26, 7, 1, []],
      [44, 10, 1, [6, 18]],
      [70, 15, 1, [6, 22]],
      [100, 20, 1, [6, 26]],
      [134, 26, 1, [6, 30]],
      [172, 18, 2, [6, 34]]
    ];

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(text));
      let ver = 1;
      for (; ver < VERS.length; ver++) {
        const cap = VERS[ver][0] - VERS[ver][1] * VERS[ver][2];
        if (bytes.length + 2 <= cap) break;
      }
      if (ver >= VERS.length) return null;
      const [totalCw, ecPerBlock, numBlocks, align] = VERS[ver];
      const dataCap = totalCw - ecPerBlock * numBlocks;

      // Bit buffer: mode=0100 (byte), length (8 bits), data, terminator, pad bytes
      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
      pushBits(0b0100, 4);
      pushBits(bytes.length, 8);
      for (const b of bytes) pushBits(b, 8);
      for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      const cw = [];
      for (let i = 0; i < bits.length; i += 8) {
        let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
        cw.push(v);
      }
      let padIdx = 0;
      while (cw.length < dataCap) cw.push((padIdx++ & 1) ? 0x11 : 0xec);

      // Split blocks & interleave EC
      const bLen = Math.floor(dataCap / numBlocks);
      const dataBlocks = [], ecBlocks = [];
      for (let b = 0; b < numBlocks; b++) {
        const slice = cw.slice(b * bLen, (b + 1) * bLen);
        dataBlocks.push(slice);
        ecBlocks.push(rsEncode(slice, ecPerBlock));
      }
      const stream = [];
      for (let i = 0; i < bLen; i++) for (let b = 0; b < numBlocks; b++) stream.push(dataBlocks[b][i]);
      for (let i = 0; i < ecPerBlock; i++) for (let b = 0; b < numBlocks; b++) stream.push(ecBlocks[b][i]);

      const size = ver * 4 + 17;
      const mat = Array.from({ length: size }, () => new Int8Array(size)); // 0=empty, 1=white, 2=black
      const isFn = Array.from({ length: size }, () => new Uint8Array(size));
      const setFn = (r, c, dark) => { if (r >= 0 && r < size && c >= 0 && c < size) { mat[r][c] = dark ? 2 : 1; isFn[r][c] = 1; } };

      const drawFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
          const dark = (r >= 0 && r <= 6 && c >= 0 && c <= 6) && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
          setFn(r0 + r, c0 + c, dark);
        }
      };
      drawFinder(0, 0); drawFinder(0, size - 7); drawFinder(size - 7, 0);
      for (let i = 8; i < size - 8; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
      setFn(size - 8, 8, true);
      for (const r of align) for (const c of align) {
        if ((r < 9 && c < 9) || (r < 9 && c > size - 10) || (r > size - 10 && c < 9)) continue;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
          setFn(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
      // Reserve format info strips
      for (let i = 0; i < 9; i++) { if (!isFn[8][i]) isFn[8][i] = 1; if (!isFn[i][8]) isFn[i][8] = 1; }
      for (let i = size - 8; i < size; i++) { isFn[8][i] = 1; isFn[i][8] = 1; }

      // Place data bits with mask 0 ((r+c)%2 === 0)
      let bitPos = 0, dir = -1;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < size; step++) {
          const r = dir === -1 ? (size - 1 - step) : step;
          for (let d = 0; d < 2; d++) {
            const c = col - d;
            if (isFn[r][c]) continue;
            const byteIdx = bitPos >> 3;
            const bit = byteIdx < stream.length ? ((stream[byteIdx] >> (7 - (bitPos & 7))) & 1) : 0;
            bitPos++;
            const masked = bit ^ (((r + c) & 1) === 0 ? 1 : 0);
            mat[r][c] = masked ? 2 : 1;
          }
        }
        dir = -dir;
      }

      // Format bits for ECC L (01) + Mask 0 (000) -> precomputed BCH + mask = 0x77c4 (111011111000100)
      const fmt = 0x77c4;
      const fmtBit = i => (fmt >> i) & 1;
      const coordsA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
      const coordsB = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
      for (let i = 0; i < 15; i++) {
        const dark = fmtBit(14 - i) === 1;
        mat[coordsA[i][0]][coordsA[i][1]] = dark ? 2 : 1;
        mat[coordsB[i][0]][coordsB[i][1]] = dark ? 2 : 1;
      }
      return { size, mat };
    }

    function toSvg(text, px = 152) {
      const qr = encode(text);
      if (!qr) return '';
      const q = 2; // quiet zone modules
      const dim = qr.size + q * 2;
      let path = '';
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.mat[r][c] === 2) path += `M${c + q},${r + q}h1v1h-1z`;
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="${dim}" height="${dim}" rx="1.5" fill="#fffdf6"/><path d="${path}" fill="#142622"/></svg>`;
    }

    return { toSvg };
  })();

  window.MutalesyeQR = QR;
})();
