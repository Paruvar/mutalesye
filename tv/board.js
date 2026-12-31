/* Shared board coordinates: a printed tile always occupies one square unit.
   Faces retain their square crop. Picking, the 3D camera and keyboard focus
   all use the same centred grid; pawns sit on centres and loot in the corner. */
(() => {
  "use strict";
  const gold = "#ffdc83";
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const names = ["А", "Б", "В", "Г", "Д", "Е", "Ж", "З", "И", "К", "Л", "М", "Н", "О", "П", "Р", "С", "Т", "У", "Ф", "Х", "Ц", "Ч", "Ш"];

  function counters(count) {
    if (count <= 1) return [[0, 0]];
    if (count === 2) return [[-.18, 0], [.18, 0]];
    return [[-.18, -.14], [.18, -.14], [0, .17]];
  }

  function rounded(context, x, y, w, h, radius) {
    context.beginPath();
    if (context.roundRect) context.roundRect(x, y, w, h, radius);
    else context.rect(x, y, w, h);
  }

  // The transparent Three.js layer keeps the illustrated print faces usable
  // directly from disk, including browsers that prohibit local WebGL textures.
  class Miniatures {
    constructor(canvas) {
      const T = window.THREE;
      this.T = T;
      this.renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
      this.renderer.setClearColor(0x000000, 0);
      this.scene = new T.Scene();
      this.camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      this.camera.position.z = 30;
      this.scene.add(new T.HemisphereLight(0xfff2ca, 0x585342, 2.6));
      const sun = new T.DirectionalLight(0xffedd0, 3.3);
      sun.position.set(-3, 6, 7);
      this.scene.add(sun);
      this.tokens = new T.Group();
      this.scene.add(this.tokens);
      this.geometries = {
        base: new T.CylinderGeometry(.22, .24, .064, 20),
        foot: new T.CylinderGeometry(.18, .21, .04, 20),
        coat: new T.CylinderGeometry(.077, .145, .23, 14),
        head: new T.SphereGeometry(.11, 14, 10),
        hat: new T.ConeGeometry(.144, .145, 12),
        helmet: new T.SphereGeometry(.129, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        ear: new T.ConeGeometry(.044, .085, 6),
        ring: new T.RingGeometry(.263, .295, 32),
        gem: new T.OctahedronGeometry(.14, 0)
      };
      this.materials = new Map();
    }
    mat(color, glow = false) {
      const id = String(color) + (glow ? "+" : "");
      if (!this.materials.has(id)) {
        this.materials.set(id, glow ? new this.T.MeshBasicMaterial({ color, side: this.T.DoubleSide }) :
          new this.T.MeshStandardMaterial({ color, roughness: .56, metalness: .13 }));
      }
      return this.materials.get(id);
    }
    addMesh(group, shape, color, x, y, z, glow = false) {
      const mesh = new this.T.Mesh(this.geometries[shape], this.mat(color, glow));
      mesh.position.set(x, y, z);
      group.add(mesh);
      return mesh;
    }
    populate(model, spriteReady) {
      this.tokens.clear();
      model.cells.forEach((cell, index) => {
        if (!cell) return;
        const x = index % model.cols + .5, y = -Math.floor(index / model.cols) - .5;
        const pieces = cell.pieces || [];
        const selection = pieces.find(p => p.selected);
        const lead = selection || pieces[0];
        const visible = lead && !spriteReady(lead) ? [lead] : [];
        const offsets = counters(visible.length);
        visible.forEach((piece, n) => {
          const [dx, dy] = offsets[n];
          const figure = new this.T.Group();
          const color = piece.color || "#d99054";
          const size = visible.length === 1 ? 1.22 : .76;
          figure.position.set(x + dx, y + dy - size * .08, .2 + (1 - dy) * .04);
          figure.rotation.x = .82;
          figure.scale.setScalar(size);
          this.addMesh(figure, "base", "#26241c", 0, .01, 0);
          this.addMesh(figure, "foot", color, 0, .055, 0);
          this.addMesh(figure, "coat", color, 0, .19, 0);
          this.addMesh(figure, "head", color, 0, .365, 0);
          const label = String(piece.role || piece.type || piece.label || "").toLowerCase();
          if (/луч|archer/.test(label)) this.addMesh(figure, "hat", color, 0, .47, 0);
          else if (/инж|engineer/.test(label)) this.addMesh(figure, "helmet", "#dec894", 0, .398, 0);
          else if (/свин|pig/.test(label)) {
            this.addMesh(figure, "ear", color, -.066, .47, 0);
            this.addMesh(figure, "ear", color, .066, .47, 0);
          }
          this.tokens.add(figure);
          if (piece.selected) {
            const ring = this.addMesh(this.tokens, "ring", gold, x + dx, y + dy, .02, true);
            ring.scale.set(size, size * .86, 1);
          }
        });
        if (cell.revealed && cell.crystal) {
          const gem = this.addMesh(this.tokens, "gem", "#37d8ff", x + .305, y + .275, .37);
          gem.rotation.set(.25, .55, .1);
          gem.scale.set(.77, 1.08, .8);
        }
      });
    }
    paint(grid) {
      if (grid.w !== this.width || grid.h !== this.height || grid.dpr !== this.dpr) {
        this.renderer.setPixelRatio(grid.dpr);
        this.renderer.setSize(grid.w, grid.h, false);
        this.width = grid.w; this.height = grid.h; this.dpr = grid.dpr;
      }
      const { camera } = this;
      camera.left = -grid.left / grid.unit;
      camera.right = (grid.w - grid.left) / grid.unit;
      camera.top = grid.top / grid.unit;
      camera.bottom = (grid.top - grid.h) / grid.unit;
      camera.updateProjectionMatrix();
      this.renderer.render(this.scene, camera);
    }
    dispose() {
      for (const geom of Object.values(this.geometries)) geom.dispose();
      for (const mat of this.materials.values()) mat.dispose();
      this.renderer.dispose();
    }
  }

  class ForestBoard {
    constructor(container, options = {}) {
      this.container = container;
      this.options = options;
      this.wrap = document.createElement("div");
      this.wrap.className = "forest-board";
      this.wrap.tabIndex = 0;
      this.wrap.setAttribute("role", "group");
      this.wrap.setAttribute("aria-label", window.MutalesyeI18n?.t("boardAria") || "Карта леса. Перетащите карту или используйте стрелки. Enter выбирает клетку.");
      Object.assign(this.wrap.style, { position:"relative", width:"100%", height:"100%", overflow:"hidden", isolation:"isolate", touchAction:"none", userSelect:"none" });
      this.paintCanvas = document.createElement("canvas");
      this.pieceCanvas = document.createElement("canvas");
      this.figureCanvas = document.createElement("canvas");
      for (const canvas of [this.paintCanvas, this.pieceCanvas, this.figureCanvas]) {
        Object.assign(canvas.style, { position:"absolute", inset:"0", width:"100%", height:"100%", pointerEvents:"none" });
        canvas.setAttribute("aria-hidden", "true");
        this.wrap.append(canvas);
      }
      this.status = document.createElement("span");
      this.status.setAttribute("aria-live", "polite");
      Object.assign(this.status.style, { position:"absolute", width:"1px", height:"1px", overflow:"hidden", clipPath:"inset(50%)" });
      this.wrap.append(this.status);
      container.append(this.wrap);
      this.context = this.paintCanvas.getContext("2d");
      this.figures = this.figureCanvas.getContext("2d");
      this.images = new Map();
      this.clearings = new Map();
      this.flips = new Map();
      this.pointers = new Map();
      this.zoom = 1; this.cx = 0; this.cy = 0; this.mode = "hero";
      this.hover = -1; this.focus = -1; this.frame = 0;
      this.compactMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.chrome = new AbortController();
      this.enableWebGL();
      this.wireControls();
      this.observer = new ResizeObserver(() => {
        if (this.mode === "hero") this.focusHero(false);
        else if (this.mode === "overview") this.resetView(false);
        else this.schedule();
      });
      this.observer.observe(container);
      const onViewportChange = () => {
        if (this.dead) return;
        if (this.mode === "hero") this.focusHero(false);
        else if (this.mode === "overview") this.resetView(false);
        else this.schedule();
      };
      window.addEventListener("orientationchange", onViewportChange, { signal: this.chrome.signal });
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", onViewportChange, { signal: this.chrome.signal });
      }
      document.addEventListener("visibilitychange", () => {
        if (this.dead) return;
        if (document.hidden) {
          this.pauseLoop();
        } else if (this.model && this.wrap.clientWidth > 0) {
          this.schedule();
        }
      }, { signal: this.chrome.signal });
    }
    pauseLoop() {
      if (this.windTimer) { clearTimeout(this.windTimer); this.windTimer = 0; }
      if (this.frame) { cancelAnimationFrame(this.frame); this.frame = 0; }
    }
    enableWebGL() {
      if (!window.THREE) return;
      try {
        this.gl = new Miniatures(this.pieceCanvas);
        this.wrap.dataset.renderer = "three";
      } catch (_) {
        this.wrap.dataset.renderer = "canvas";
      }
    }
    render(model) {
      if (!model || !model.cells || !model.cols || !model.rows) return;
      const previous = this.model;
      this.model = model;
      this.reachable = new Set(model.reachable || []);
      const changedBoard = !previous || previous.cols !== model.cols || previous.rows !== model.rows || previous.seed !== model.seed;
      const pending=this.pendingStep;
      this.pendingStep=null;
      if(changedBoard || previous.focusKey!==model.focusKey || this.step?.to!==model.selectedIndex)this.step=null;
      if(pending && !changedBoard && !this.compactMotion && previous.focusKey===model.focusKey &&
          previous.selectedIndex===pending.from && model.selectedIndex===pending.to) {
        const lead=model.cells[pending.to]?.pieces?.find(p=>p.selected);
        if(lead && this.image(lead.sprite))this.step={...pending,start:performance.now()};
      }
      if (changedBoard) {
        this.cx = model.cols / 2; this.cy = model.rows / 2; this.zoom = 1;
        this.focus = Number.isInteger(model.selectedIndex) ? model.selectedIndex : model.cells.findIndex(Boolean);
        this.hover = -1; this.flips.clear();this.entryFx=null;
        this.traceMap();
        this.focusHero(false);
      } else if (!this.compactMotion) {
        const newlyOpen = model.cells.map((c, i) => c && c.revealed && previous.cells[i] && !previous.cells[i].revealed ? i : -1).filter(i => i >= 0);
        if (newlyOpen.length < 6) newlyOpen.forEach(i => this.flips.set(i, performance.now()));
      }
      if (previous && model.selectedIndex !== previous.selectedIndex && model.cells[model.selectedIndex]) {
        this.focus = model.selectedIndex;
      }
      if (!changedBoard && this.mode === "hero" && previous &&
          (model.selectedIndex !== previous.selectedIndex || model.focusKey !== previous.focusKey)) this.focusHero();
      if (model.selectedIndex < 0 && this.mode === "hero") this.resetView();
      this.rebuildPieces = true;
      this.schedule();
    }
    image(url) {
      if (!url) return null;
      if (!this.images.has(url)) {
        const image = new Image();
        image.onload = () => { this.rebuildPieces = true; this.schedule(); };
        this.images.set(url, image);
        image.src = url;
      }
      const image = this.images.get(url);
      return image.complete && image.naturalWidth ? image : null;
    }
    arrival(index,kind) {
      this.entryFx={index,kind,start:performance.now()};
      this.schedule();
    }
    magicBurst(index, role, targetIndex = -1) {
      if (!this.magicFx) this.magicFx = [];
      this.magicFx.push({ index, role: role || 'engineer', targetIndex, start: performance.now() });
      this.schedule();
    }
    drawMagicFx(grid, time) {
      if (!this.magicFx || !this.magicFx.length) return;
      const duration = this.compactMotion ? 600 : 1250;
      const palette = {
        pig: '#ffd86b',
        archer: '#56f0b0',
        engineer: '#6bd8ff',
        raven: '#b2e8ff',
        woodsman: '#a7f07c',
        hermit: '#ffe9a6'
      };
      const ctx = this.figures, s = grid.unit, cols = this.model.cols;
      const alive = [];
      for (const fx of this.magicFx) {
        const t = clamp((time - fx.start) / duration, 0, 1);
        if (t >= 1) continue;
        alive.push(fx);
        const col = palette[fx.role] || '#ffe49c';
        const ox = grid.left + (fx.index % cols + .5) * s;
        const oy = grid.top + (Math.floor(fx.index / cols) + .55) * s;
        const alpha = Math.min(1, t * 7) * Math.pow(1 - t, .68);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = Math.min(18, s * .18);

        // Expanding magical rune rings
        const r1 = s * (.18 + t * .58);
        ctx.lineWidth = Math.max(2, s * .036 * (1 - t * .5));
        ctx.beginPath();
        ctx.ellipse(ox, oy + s * .14, r1, r1 * .48, 0, 0, Math.PI * 2);
        ctx.stroke();

        const r2 = s * (.10 + t * .42);
        ctx.lineWidth = Math.max(1.4, s * .022);
        ctx.setLineDash([s * .07, s * .05]);
        ctx.beginPath();
        ctx.ellipse(ox, oy + s * .14, r2, r2 * .48, t * 3.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Spiraling magical stardust particles
        for (let j = 0; j < 14; j++) {
          const ang = (j / 14) * Math.PI * 2 + t * 2.2;
          const dist = s * (.14 + t * .62 * (0.7 + 0.3 * Math.sin(j * 3.1)));
          const px = ox + Math.cos(ang) * dist;
          const py = oy + Math.sin(ang) * dist * .58 - t * s * .34;
          const pr = Math.max(1.8, s * .042 * (1 - t * .65));
          ctx.beginPath();
          ctx.moveTo(px, py - pr * 1.4);
          ctx.lineTo(px + pr * .7, py);
          ctx.lineTo(px, py + pr * 1.4);
          ctx.lineTo(px - pr * .7, py);
          ctx.closePath();
          ctx.fill();
        }

        // Luminous arc to target cell (Archer shot / Engineer scout / Raven flight)
        if (fx.targetIndex >= 0 && fx.targetIndex !== fx.index && this.model.cells[fx.targetIndex]) {
          const tx = grid.left + (fx.targetIndex % cols + .5) * s;
          const ty = grid.top + (Math.floor(fx.targetIndex / cols) + .55) * s;
          const mx = (ox + tx) / 2;
          const my = (oy + ty) / 2 - s * .46;
          ctx.lineWidth = Math.max(2.2, s * .038 * (1 - t * .45));
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.quadraticCurveTo(mx, my, tx, ty);
          ctx.stroke();

          // Real flying carved wooden arrow with golden fletching for Archer
          if (fx.role === 'archer' && t < 0.78) {
            const at = clamp(t / 0.72, 0, 1);
            const omt = 1 - at;
            const ax = omt * omt * ox + 2 * omt * at * mx + at * at * tx;
            const ay = omt * omt * oy + 2 * omt * at * my + at * at * ty;
            const dx = 2 * omt * (mx - ox) + 2 * at * (tx - mx);
            const dy = 2 * omt * (my - oy) + 2 * at * (ty - my);
            const ang = Math.atan2(dy, dx);
            const alen = Math.max(18, s * 0.44);
            ctx.save();
            ctx.translate(ax, ay);
            ctx.rotate(ang);
            ctx.globalAlpha = 1;
            ctx.shadowColor = '#ffe48a';
            ctx.shadowBlur = 10;
            // Shaft
            ctx.strokeStyle = '#6f4722';
            ctx.lineWidth = Math.max(2.5, s * 0.042);
            ctx.beginPath(); ctx.moveTo(-alen * 0.55, 0); ctx.lineTo(alen * 0.42, 0); ctx.stroke();
            // Bright arrowhead
            ctx.fillStyle = '#fff5cc';
            ctx.beginPath();
            ctx.moveTo(alen * 0.58, 0); ctx.lineTo(alen * 0.28, -alen * 0.16); ctx.lineTo(alen * 0.28, alen * 0.16);
            ctx.closePath(); ctx.fill();
            // Golden fletching feathers
            ctx.fillStyle = '#ffd15c';
            ctx.beginPath();
            ctx.moveTo(-alen * 0.58, 0); ctx.lineTo(-alen * 0.34, -alen * 0.17); ctx.lineTo(-alen * 0.24, 0);
            ctx.lineTo(-alen * 0.34, alen * 0.17); ctx.closePath(); ctx.fill();
            ctx.restore();
          }
          // Impact pulse on target
          ctx.beginPath();
          ctx.arc(tx, ty, s * (.12 + t * .36), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      this.magicFx = alive;
      if (this.magicFx.length) this.schedule();
    }
    flyCrystal(fromIndex, toIndex, isHeart = false) {
      if (this.compactMotion || fromIndex < 0 || toIndex < 0) return;
      if (!this.crystalFlights) this.crystalFlights = [];
      this.crystalFlights.push({ from: fromIndex, to: toIndex, isHeart: !!isHeart, start: performance.now() });
      this.schedule();
    }
    setReducedMotion(flag) {
      this.compactMotion = !!flag || window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      this.schedule();
    }
    highlightHint(gridIndex) {
      if (gridIndex == null || gridIndex < 0) { this.hintBeacon = null; return; }
      this.hintBeacon = { index: gridIndex, start: performance.now(), until: performance.now() + 4800 };
      this.schedule();
    }
    popText(gridIndex, text, color = '#ffe596') {
      if (gridIndex == null || gridIndex < 0 || !text) return;
      if (!this.floatPopups) this.floatPopups = [];
      this.floatPopups.push({ index: gridIndex, text: String(text), color, start: performance.now() });
      this.schedule();
    }
    drawStepTrail(grid, time) {
      if (!this.stepTrail || !this.stepTrail.length) return;
      const ctx = this.context, cols = this.model.cols, s = grid.unit;
      const alive = [];
      ctx.save();
      for (const tr of this.stepTrail) {
        const age = time - tr.start;
        if (age > 9000) continue;
        alive.push(tr);
        const a = Math.max(0, 1 - age / 9000) * 0.45;
        const cx = grid.left + (tr.index % cols + 0.5) * s;
        const cy = grid.top + (Math.floor(tr.index / cols) + 0.58) * s;
        ctx.globalAlpha = a;
        ctx.fillStyle = '#e7f8c2';
        ctx.beginPath(); ctx.arc(cx - s * 0.08, cy, Math.max(2, s * 0.036), 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + s * 0.08, cy - s * 0.06, Math.max(2, s * 0.032), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      this.stepTrail = alive;
    }
    drawHintBeacon(grid, time) {
      const hb = this.hintBeacon;
      if (!hb) return;
      if (time >= hb.until) { this.hintBeacon = null; return; }
      const cols = this.model.cols, s = grid.unit, ctx = this.figures;
      const cx = grid.left + (hb.index % cols + 0.5) * s;
      const cy = grid.top + (Math.floor(hb.index / cols) + 0.5) * s;
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.008);
      const fade = Math.min(1, (hb.until - time) / 600);
      ctx.save();
      ctx.globalAlpha = (0.55 + pulse * 0.45) * fade;
      ctx.strokeStyle = '#ffe588';
      ctx.shadowColor = '#ffcf5c';
      ctx.shadowBlur = 16;
      ctx.lineWidth = Math.max(2.6, s * 0.042);
      ctx.beginPath();
      ctx.arc(cx, cy, s * (0.36 + pulse * 0.10), 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = Math.max(14, Math.round(s * 0.24)) + 'px system-ui';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('💡', cx, cy - s * (0.36 + pulse * 0.08));
      ctx.restore();
      this.schedule();
    }
    drawFloatingPopups(grid, time) {
      if (!this.floatPopups || !this.floatPopups.length) return;
      const ctx = this.figures, cols = this.model.cols, s = grid.unit;
      const alive = [];
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const fp of this.floatPopups) {
        const t = clamp((time - fp.start) / 1150, 0, 1);
        if (t >= 1) continue;
        alive.push(fp);
        const cx = grid.left + (fp.index % cols + 0.5) * s;
        const cy = grid.top + (Math.floor(fp.index / cols) + 0.25) * s - t * s * 0.62;
        ctx.globalAlpha = Math.sin(Math.min(1, t * 4) * Math.PI * 0.5) * (1 - Math.pow(t, 2));
        ctx.font = '800 ' + Math.max(13, Math.round(s * 0.23)) + 'px system-ui, sans-serif';
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(8, 22, 18, 0.9)';
        ctx.strokeText(fp.text, cx, cy);
        ctx.fillStyle = fp.color;
        ctx.fillText(fp.text, cx, cy);
      }
      ctx.restore();
      this.floatPopups = alive;
      if (this.floatPopups.length) this.schedule();
    }
    drawCrystalFlights(grid, time) {
      if (!this.crystalFlights || !this.crystalFlights.length) return;
      const ctx = this.figures, cols = this.model.cols, s = grid.unit;
      const alive = [];
      for (const fl of this.crystalFlights) {
        const t = clamp((time - fl.start) / 620, 0, 1);
        if (t >= 1) continue;
        alive.push(fl);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const fx = grid.left + (fl.from % cols + 0.5) * s;
        const fy = grid.top + (Math.floor(fl.from / cols) + 0.45) * s;
        const tx = grid.left + (fl.to % cols + 0.5) * s;
        const ty = grid.top + (Math.floor(fl.to / cols) + 0.45) * s;
        const mx = (fx + tx) * 0.5;
        const my = Math.min(fy, ty) - s * 0.72;
        const omt = 1 - e;
        const x = omt * omt * fx + 2 * omt * e * mx + e * e * tx;
        const y = omt * omt * fy + 2 * omt * e * my + e * e * ty;
        ctx.save();
        // Sparkle trail
        for (let k = 1; k <= 4; k++) {
          const kt = Math.max(0, e - k * 0.065);
          const ko = 1 - kt;
          const kx = ko * ko * fx + 2 * ko * kt * mx + kt * kt * tx;
          const ky = ko * ko * fy + 2 * ko * kt * my + kt * kt * ty;
          ctx.globalAlpha = (1 - k * 0.22) * (1 - t * 0.35);
          ctx.fillStyle = fl.isHeart ? '#ffe285' : '#8ef4ff';
          ctx.beginPath(); ctx.arc(kx, ky, Math.max(2, s * (0.065 - k * 0.011)), 0, Math.PI * 2); ctx.fill();
        }
        // Faceted glowing crystal
        ctx.translate(x, y);
        ctx.rotate((t - 0.5) * 0.7);
        const r = Math.max(7, s * (0.17 + Math.sin(t * Math.PI) * 0.06));
        ctx.globalAlpha = 1;
        ctx.shadowColor = fl.isHeart ? '#ffd468' : '#74e8ff';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.25); ctx.lineTo(r * 0.78, -r * 0.2); ctx.lineTo(0, r * 1.1); ctx.lineTo(-r * 0.78, -r * 0.2); ctx.closePath();
        ctx.fillStyle = fl.isHeart ? '#ffda6b' : '#6be6f8'; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
      }
      this.crystalFlights = alive;
      if (this.crystalFlights.length) this.schedule();
    }
    spawnLandingDust(gridIndex) {
      if (this.compactMotion || gridIndex < 0) return;
      if (!this.dustFx) this.dustFx = [];
      this.dustFx.push({ index: gridIndex, start: performance.now(), winter: this.getSeason() === 'winter' });
      this.schedule();
    }
    drawLandingDust(grid, time) {
      if (!this.dustFx || !this.dustFx.length) return;
      const ctx = this.figures, cols = this.model.cols, s = grid.unit;
      const alive = [];
      for (const d of this.dustFx) {
        const t = clamp((time - d.start) / 420, 0, 1);
        if (t >= 1) continue;
        alive.push(d);
        const cx = grid.left + (d.index % cols + 0.5) * s;
        const cy = grid.top + (Math.floor(d.index / cols) + 0.80) * s;
        ctx.save();
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + 0.35;
          const dist = s * (0.10 + t * 0.26);
          const px = cx + Math.cos(ang) * dist;
          const py = cy + Math.sin(ang) * dist * 0.42 - Math.sin(t * Math.PI) * s * 0.08;
          const r = Math.max(1.8, s * (0.048 - t * 0.028));
          ctx.globalAlpha = (1 - t) * 0.65;
          ctx.fillStyle = d.winter ? '#e4f6ff' : (k % 2 ? '#d6c696' : '#a7c87e');
          ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      this.dustFx = alive;
      if (this.dustFx.length) this.schedule();
    }
    getSeason() {
      const s = this.season || localStorage.getItem("mutalesye.season") || "winter";
      return s === "summer" ? "summer" : "winter";
    }
    setSeason(season) {
      this.season = season === "summer" ? "summer" : "winter";
      try { localStorage.setItem("mutalesye.season", this.season); } catch {}
      try { document.body.classList.toggle("season-winter", this.season === "winter"); } catch {}
      this.schedule();
      try { window.dispatchEvent(new CustomEvent("mutalesye:seasonchange", { detail: this.season })); } catch {}
      return this.season;
    }
    toggleSeason() {
      return this.setSeason(this.getSeason() === "winter" ? "summer" : "winter");
    }
    getWeatherMode() {
      const m = this.weatherMode || localStorage.getItem("mutalesye.weather") || "auto";
      return ["auto", "rain", "stars", "clear"].includes(m) ? m : "auto";
    }
    setWeatherMode(mode) {
      this.weatherMode = ["auto", "rain", "stars", "clear"].includes(mode) ? mode : "auto";
      try { localStorage.setItem("mutalesye.weather", this.weatherMode); } catch {}
      this.schedule();
      return this.weatherMode;
    }
    cycleWeatherMode() {
      const order = ["auto", "rain", "stars", "clear"];
      const cur = this.getWeatherMode();
      return this.setWeatherMode(order[(order.indexOf(cur) + 1) % order.length]);
    }
    trapShake() {
      if (this.compactMotion) return;
      this.shakeUntil = performance.now() + 220;
      this.schedule();
    }
    ensureWinterTerrain(terrain) {
      if (this.winterTerrainCanvas) return this.winterTerrainCanvas;
      const c = document.createElement("canvas");
      const sz = 1024;
      c.width = c.height = sz;
      const p = c.getContext("2d");
      p.imageSmoothingEnabled = true;
      p.imageSmoothingQuality = "high";
      p.filter = "saturate(0.48) hue-rotate(95deg) brightness(0.94) contrast(1.14)";
      p.drawImage(terrain, 0, 0, sz, sz);
      p.filter = "none";
      // Frosty snowlight glazing across treetops
      p.globalCompositeOperation = "screen";
      p.fillStyle = "rgba(176, 222, 248, 0.16)";
      p.fillRect(0, 0, sz, sz);
      p.globalCompositeOperation = "source-over";
      // Soft painterly snowdrifts tucked on top of conifer clusters
      for (let i = 0; i < 64; i++) {
        const sx = ((i * 0.6180339) % 1) * sz;
        const sy = ((i * 0.381966 + 0.17) % 1) * sz;
        const sr = 20 + (i % 5) * 12;
        const g = p.createRadialGradient(sx, sy, 2, sx, sy, sr);
        g.addColorStop(0, "rgba(232, 246, 255, 0.24)");
        g.addColorStop(0.55, "rgba(196, 228, 248, 0.08)");
        g.addColorStop(1, "rgba(196, 228, 248, 0)");
        p.fillStyle = g;
        p.beginPath(); p.ellipse(sx, sy, sr * 1.15, sr * 0.70, (i % 3) * 0.5, 0, Math.PI * 2); p.fill();
      }
      this.winterTerrainCanvas = c;
      return c;
    }
    ensureCanopySprites() {
      const winter = this.getSeason() === "winter";
      const cacheKey = winter ? "canopySpritesWinter" : "canopySprites";
      if (winter) {
        const realWinter = this.image("assets/terrain/canopy-winter.webp");
        if (realWinter && !this._winterSpritesFromReal) {
          this.canopySpritesWinter = null;
          this._winterSpritesFromReal = true;
        }
      }
      if (this[cacheKey]) return this[cacheKey];
      const baseTerrain = this.image(this.model?.terrain || "assets/terrain/canopy.webp");
      const winterImg = winter ? this.image("assets/terrain/canopy-winter.webp") : null;
      if (!baseTerrain && !winterImg) return null;
      const terrain = winter ? (winterImg || this.ensureWinterTerrain(baseTerrain)) : baseTerrain;
      const sprites = [];
      const size = 160;
      const tw = terrain.naturalWidth || terrain.width;
      const th = terrain.naturalHeight || terrain.height;
      // Cut 6 varied organic painterly treetop crowns directly from the painted canopy texture
      for (let v = 0; v < 6; v++) {
        const c = document.createElement("canvas");
        c.width = c.height = size;
        const p = c.getContext("2d");
        p.imageSmoothingEnabled = true;
        p.imageSmoothingQuality = "high";
        const sx = ((v * 0.27 + 0.08) % 0.65) * tw;
        const sy = ((v * 0.37 + 0.11) % 0.65) * th;
        const crop = Math.min(tw, th) * 0.26;

        // Organic scalloped / star-pine silhouette mask (never a simple circle)
        p.save();
        p.beginPath();
        const lobes = v % 2 === 0 ? 7 : 9;
        for (let a = 0; a <= 64; a++) {
          const ang = (a / 64) * Math.PI * 2;
          const wobble = 0.72 + 0.16 * Math.sin(ang * lobes + v * 1.7) + 0.09 * Math.cos(ang * (lobes - 2) - v);
          const r = size * 0.46 * wobble;
          const px = size / 2 + Math.cos(ang) * r;
          const py = size / 2 + Math.sin(ang) * r;
          if (a === 0) p.moveTo(px, py);
          else p.lineTo(px, py);
        }
        p.closePath();
        p.clip();
        p.drawImage(terrain, sx, sy, crop, crop, 0, 0, size, size);

        // Soft sunlit/snow-capped rim on upper-left and subtle shaded edge on lower-right for 3D crown volume
        const grad = p.createRadialGradient(size * 0.36, size * 0.30, size * 0.06, size * 0.5, size * 0.5, size * 0.48);
        if (winter) {
          grad.addColorStop(0, "rgba(234, 248, 255, 0.24)");
          grad.addColorStop(0.45, "rgba(180, 220, 244, 0.06)");
          grad.addColorStop(1, "rgba(10, 28, 48, 0.44)");
        } else {
          grad.addColorStop(0, "rgba(214, 246, 174, 0.24)");
          grad.addColorStop(0.55, "rgba(0, 0, 0, 0)");
          grad.addColorStop(1, "rgba(8, 26, 18, 0.38)");
        }
        p.fillStyle = grad;
        p.fillRect(0, 0, size, size);
        p.restore();

        // Feather outer edges softly so layers blend naturally into the forest
        p.globalCompositeOperation = "destination-in";
        const fade = p.createRadialGradient(size * 0.5, size * 0.5, size * 0.18, size * 0.5, size * 0.5, size * 0.48);
        fade.addColorStop(0, "rgba(0,0,0,1)");
        fade.addColorStop(0.72, "rgba(0,0,0,0.88)");
        fade.addColorStop(1, "rgba(0,0,0,0)");
        p.fillStyle = fade;
        p.fillRect(0, 0, size, size);

        sprites.push(c);
      }
      this[cacheKey] = sprites;
      return sprites;
    }
    drawWindCanopy(cell, index, x, y, s, time) {
      if (cell.revealed || cell.campColor) return;
      const sprites = this.ensureCanopySprites();
      if (!sprites) return;
      const ctx = this.context;
      const cols = this.model.cols;
      const col = index % cols, row = Math.floor(index / cols);
      const t = (time || 0) * 0.00125;
      const hash = ((index * 2654435761) >>> 0);
      const s1 = (hash % 1000) / 1000;
      const s2 = ((hash >> 10) % 1000) / 1000;

      // Traveling organic wind wave across the forest canopy
      const wave1 = Math.sin(t + col * 0.52 + row * 0.38);
      const wave2 = Math.sin(t * 1.65 - col * 0.28 + row * 0.72 + s1 * 6.28);
      const gust = wave1 * 0.72 + wave2 * 0.28;

      // Layer 1: Soft moving ground shadow under swaying boughs
      const shX = x + s * (0.52 + gust * 0.025);
      const shY = y + s * (0.55 + Math.cos(t * 0.9 + row) * 0.015);
      ctx.save();
      ctx.fillStyle = "rgba(8, 22, 16, 0.20)";
      ctx.beginPath();
      ctx.ellipse(shX, shY, s * 0.42, s * 0.36, s1 * Math.PI, 0, Math.PI * 2);
      ctx.fill();

      // Layer 2: Mid-canopy painterly boughs (slower sway & gentle twist)
      const midSprite = sprites[hash % sprites.length];
      const midSize = s * (1.16 + s1 * 0.14);
      const midX = x + s * (0.44 + (s1 - 0.5) * 0.22) + gust * s * 0.032;
      const midY = y + s * (0.48 + (s2 - 0.5) * 0.20) + wave2 * s * 0.016;
      ctx.save();
      ctx.translate(midX, midY);
      ctx.rotate((s1 - 0.5) * 2.4 + gust * 0.055);
      ctx.globalAlpha = 0.78;
      ctx.drawImage(midSprite, -midSize / 2, -midSize / 2, midSize, midSize);
      ctx.restore();

      // Layer 3: Upper sunlit treetop crown (stronger parallax wind sway, gentle diorama parallax & independent twist)
      const topSprite = sprites[(hash + 3) % sprites.length];
      const topSize = s * (0.86 + s2 * 0.16);
      const pxShift = clamp((col - (this.cx || cols * 0.5)) * s * 0.012, -s * 0.07, s * 0.07);
      const pyShift = clamp((row - (this.cy || 6)) * s * 0.012, -s * 0.07, s * 0.07);
      const topX = x + s * (0.56 + (s2 - 0.5) * 0.24) + gust * s * 0.062 + pxShift;
      const topY = y + s * (0.44 + (s1 - 0.5) * 0.22) + wave1 * s * 0.024 + pyShift;
      ctx.save();
      ctx.translate(topX, topY);
      ctx.rotate((s2 - 0.5) * 3.1 + gust * 0.095);
      ctx.globalAlpha = 0.86;
      ctx.drawImage(topSprite, -topSize / 2, -topSize / 2, topSize, topSize);
      ctx.restore();

      // Occasional tiny drifting sunlit leaf / pollen glint caught in the breeze
      if (gust > 0.62 && s1 > 0.48) {
        const lx = x + s * (0.3 + s2 * 0.45) + gust * s * 0.12;
        const ly = y + s * (0.28 + s1 * 0.45) - (gust - 0.62) * s * 0.18;
        ctx.fillStyle = "rgba(232, 248, 196, " + ((gust - 0.62) * 0.75).toFixed(3) + ")";
        ctx.beginPath();
        ctx.ellipse(lx, ly, Math.max(1.5, s * 0.028), Math.max(0.8, s * 0.012), gust * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    getAtmosphereMode() {
      const m = this.atmosMode || localStorage.getItem("mutalesye.atmosphere") || "auto";
      return (m === "day" || m === "sunset" || m === "night") ? m : "auto";
    }
    setAtmosphereMode(mode) {
      this.atmosMode = (mode === "day" || mode === "sunset" || mode === "night") ? mode : "auto";
      try { localStorage.setItem("mutalesye.atmosphere", this.atmosMode); } catch {}
      this.schedule();
      return this.atmosMode;
    }
    cycleAtmosphereMode() {
      const order = ["auto", "day", "sunset", "night"];
      const cur = this.getAtmosphereMode();
      return this.setAtmosphereMode(order[(order.indexOf(cur) + 1) % order.length]);
    }
    getAtmosphereState(time) {
      const now = time || 0;
      const mode = this.getAtmosphereMode();
      const cycle = mode === "day" ? 0.24 : mode === "sunset" ? 0.495 : mode === "night" ? 0.72 : (now * 0.0000091) % 1;
      const smooth = (a, b, x) => {
        const t = clamp((x - a) / (b - a), 0, 1);
        return t * t * (3 - 2 * t);
      };
      const isNight = cycle >= 0.52;
      const sunsetMix = Math.sin(clamp((cycle - 0.40) / 0.19, 0, 1) * Math.PI);
      const dawnMix = Math.sin(clamp((cycle - 0.89) / 0.11, 0, 1) * Math.PI);
      const nightStrength = smooth(0.47, 0.60, cycle) * (1 - smooth(0.87, 0.99, cycle));
      const warmMix = Math.max(sunsetMix, dawnMix);
      const dayStrength = clamp(1 - nightStrength - warmMix * 0.45, 0, 1);
      const phase = isNight ? (cycle - 0.52) / 0.48 : cycle / 0.52;
      return { now, mode, cycle, isNight, sunsetMix, dawnMix, nightStrength, warmMix, dayStrength, phase };
    }
    ensureMistSprites() {
      if (this.mistSprites) return this.mistSprites;
      const makeMist = (innerRgba, midRgba) => {
        const c = document.createElement("canvas");
        c.width = 512; c.height = 300;
        const p = c.getContext("2d");
        const blobs = [
          [256, 150, 220, 118, 0.92],
          [135, 168, 138, 86, 0.74],
          [380, 162, 148, 88, 0.78],
          [205, 112, 132, 74, 0.62],
          [318, 118, 128, 72, 0.60],
          [92, 142, 92, 60, 0.46],
          [424, 146, 90, 58, 0.46]
        ];
        for (const [bx, by, rx, ry, a] of blobs) {
          p.save();
          p.translate(bx, by);
          p.scale(1, ry / rx);
          const g = p.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
          g.addColorStop(0, innerRgba.replace("A", (a * 0.72).toFixed(3)));
          g.addColorStop(0.52, midRgba.replace("A", (a * 0.34).toFixed(3)));
          g.addColorStop(1, midRgba.replace("A", "0"));
          p.fillStyle = g;
          p.beginPath();
          p.arc(0, 0, rx, 0, Math.PI * 2);
          p.fill();
          p.restore();
        }
        return c;
      };
      this.mistSprites = {
        day: makeMist("rgba(232, 248, 236, A)", "rgba(186, 226, 206, A)"),
        warm: makeMist("rgba(255, 220, 172, A)", "rgba(255, 178, 124, A)"),
        night: makeMist("rgba(154, 212, 232, A)", "rgba(86, 152, 188, A)")
      };
      return this.mistSprites;
    }
    ensureLightSprites() {
      if (this.lightSprites) return this.lightSprites;
      const makeRadial = (size, stops) => {
        const c = document.createElement("canvas");
        c.width = c.height = size;
        const p = c.getContext("2d");
        const r = size / 2;
        const g = p.createRadialGradient(r, r, r * 0.04, r, r, r);
        for (const [pos, col] of stops) g.addColorStop(pos, col);
        p.fillStyle = g;
        p.fillRect(0, 0, size, size);
        return c;
      };
      this.lightSprites = {
        camp: makeRadial(128, [
          [0, "rgba(255, 242, 196, 0.96)"],
          [0.24, "rgba(255, 194, 96, 0.68)"],
          [0.58, "rgba(246, 134, 52, 0.24)"],
          [1, "rgba(246, 134, 52, 0)"]
        ]),
        hero: makeRadial(128, [
          [0, "rgba(255, 248, 214, 0.78)"],
          [0.35, "rgba(255, 220, 140, 0.36)"],
          [0.72, "rgba(210, 235, 175, 0.10)"],
          [1, "rgba(210, 235, 175, 0)"]
        ]),
        crystal: makeRadial(112, [
          [0, "rgba(220, 255, 255, 0.92)"],
          [0.30, "rgba(118, 228, 255, 0.52)"],
          [0.64, "rgba(148, 122, 255, 0.20)"],
          [1, "rgba(148, 122, 255, 0)"]
        ]),
        pollen: makeRadial(32, [
          [0, "rgba(255, 252, 224, 1)"],
          [0.38, "rgba(255, 232, 152, 0.62)"],
          [1, "rgba(255, 214, 118, 0)"]
        ]),
        dapple: makeRadial(192, [
          [0, "rgba(255, 246, 206, 0.34)"],
          [0.45, "rgba(255, 228, 154, 0.14)"],
          [1, "rgba(255, 214, 128, 0)"]
        ])
      };
      return this.lightSprites;
    }
    ensureRaySprites() {
      if (this.raySprites) return this.raySprites;
      const makeRay = (rgbTop, rgbMid) => {
        const w = 256, h = 512;
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const p = c.getContext("2d");
        // Paint 3 organically offset soft-bell filaments so every beam has realistic canopy-gap feathering
        const strands = [
          { cx: 0.50, hw: 0.44, a: 0.65 },
          { cx: 0.38, hw: 0.24, a: 0.42 },
          { cx: 0.64, hw: 0.22, a: 0.38 }
        ];
        for (const st of strands) {
          const x0 = (st.cx - st.hw) * w;
          const x1 = (st.cx + st.hw) * w;
          const hg = p.createLinearGradient(x0, 0, x1, 0);
          hg.addColorStop(0, "rgba(" + rgbTop + ", 0)");
          hg.addColorStop(0.24, "rgba(" + rgbMid + ", " + (st.a * 0.28).toFixed(3) + ")");
          hg.addColorStop(0.50, "rgba(" + rgbTop + ", " + st.a.toFixed(3) + ")");
          hg.addColorStop(0.76, "rgba(" + rgbMid + ", " + (st.a * 0.28).toFixed(3) + ")");
          hg.addColorStop(1, "rgba(" + rgbTop + ", 0)");
          p.fillStyle = hg;
          p.fillRect(x0, 0, x1 - x0, h);
        }
        // Smooth vertical fade-in at top and long atmospheric dissolve downward (ZERO sharp edges!)
        p.globalCompositeOperation = "destination-in";
        const vg = p.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0, "rgba(0,0,0,0.08)");
        vg.addColorStop(0.14, "rgba(0,0,0,0.88)");
        vg.addColorStop(0.38, "rgba(0,0,0,0.72)");
        vg.addColorStop(0.72, "rgba(0,0,0,0.22)");
        vg.addColorStop(1, "rgba(0,0,0,0)");
        p.fillStyle = vg;
        p.fillRect(0, 0, w, h);
        return c;
      };
      this.raySprites = {
        day: makeRay("255, 248, 214", "255, 228, 158"),
        warm: makeRay("255, 224, 168", "255, 178, 114"),
        night: makeRay("196, 232, 255", "126, 186, 244")
      };
      return this.raySprites;
    }
    drawMist(grid, atmos) {
      const ctx = this.figures;
      const w = grid.w, h = grid.h;
      const sprites = this.ensureMistSprites();
      const sprite = atmos.nightStrength > 0.35 ? sprites.night : (atmos.warmMix > 0.22 ? sprites.warm : sprites.day);
      const baseAlpha = 0.08 + atmos.warmMix * 0.11 + atmos.nightStrength * 0.16;
      const t = atmos.now * 0.000014;
      const layers = [
        { x: 0.08, y: 0.16, sx: 1.05, sy: 0.55, sp: 0.72, a: 0.85 },
        { x: 0.54, y: 0.78, sx: 1.22, sy: 0.62, sp: -0.56, a: 1.00 },
        { x: 0.82, y: 0.32, sx: 0.98, sy: 0.54, sp: 0.48, a: 0.78 },
        { x: 0.22, y: 0.88, sx: 1.30, sy: 0.66, sp: 0.62, a: 0.95 },
        { x: 0.68, y: 0.08, sx: 1.15, sy: 0.52, sp: -0.44, a: 0.72 },
        { x: 0.36, y: 0.52, sx: 0.88, sy: 0.46, sp: 0.36, a: 0.48 }
      ];
      const span = Math.max(w, h) * 0.52;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        const drift = (l.x + t * l.sp) % 1.44;
        const px = ((drift < 0 ? drift + 1.44 : drift) - 0.22) * w;
        const py = l.y * h + Math.sin(atmos.now * 0.00035 + i * 1.6) * h * 0.028;
        const dw = span * l.sx;
        const dh = span * l.sy;
        ctx.globalAlpha = clamp(baseAlpha * l.a, 0.02, 0.34);
        ctx.drawImage(sprite, px - dw * 0.5, py - dh * 0.5, dw, dh);
      }
      // Soft atmospheric horizon mist along upper and lower forest edges
      const edgeMist = ctx.createLinearGradient(0, 0, 0, h);
      const mistRgb = atmos.nightStrength > 0.35 ? "112, 178, 212" : (atmos.warmMix > 0.22 ? "255, 198, 146" : "212, 240, 224");
      const edgeA = (0.06 + atmos.nightStrength * 0.14 + atmos.warmMix * 0.08).toFixed(3);
      edgeMist.addColorStop(0, "rgba(" + mistRgb + ", " + edgeA + ")");
      edgeMist.addColorStop(0.28, "rgba(" + mistRgb + ", 0)");
      edgeMist.addColorStop(0.74, "rgba(" + mistRgb + ", 0)");
      edgeMist.addColorStop(1, "rgba(" + mistRgb + ", " + edgeA + ")");
      ctx.globalAlpha = 1;
      ctx.fillStyle = edgeMist;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    drawGroundLights(grid, time, visible = []) {
      const atmos = this.getAtmosphereState(time);
      const localGlowMix = clamp(atmos.nightStrength * 1.05 + atmos.warmMix * 0.48, 0, 1);
      if (localGlowMix <= 0.04 || !visible || !visible.length) return;
      const ctx = this.context;
      const lights = this.ensureLightSprites();
      const s = grid.unit;
      const now = atmos.now;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let idx = 0; idx < visible.length; idx++) {
        const item = visible[idx];
        const cell = item.cell;
        const cx = item.x + s * 0.5;
        const cy = item.y + s * 0.62;
        const hasSelected = Boolean(cell.pieces && cell.pieces.some(p => p.selected));
        if (cell.campColor) {
          const flicker = 0.88 + 0.12 * Math.sin(now * 0.0072 + item.i * 1.9) * Math.cos(now * 0.0041 + item.i);
          const r = s * (1.42 + 0.08 * flicker);
          ctx.globalAlpha = localGlowMix * 0.68 * flicker;
          ctx.drawImage(lights.camp, cx - r, cy - r * 0.92, r * 2, r * 2);
        } else if (hasSelected) {
          const r = s * 1.38;
          ctx.globalAlpha = localGlowMix * 0.56;
          ctx.drawImage(lights.hero, cx - r, cy - r * 0.92, r * 2, r * 2);
        }
        if (cell.revealed && cell.crystal) {
          const pulse = 0.82 + 0.18 * Math.sin(now * 0.0046 + item.i * 2.3);
          const r = s * 0.95;
          ctx.globalAlpha = localGlowMix * 0.64 * pulse;
          ctx.drawImage(lights.crystal, item.x + s * 0.72 - r, item.y + s * 0.28 - r, r * 2, r * 2);
        }
      }
      ctx.restore();
    }
    drawSunlight(grid, time, visible = []) {
      const ctx = this.figures;
      const w = grid.w, h = grid.h;
      const atmos = this.getAtmosphereState(time);
      window.__mutalesyeAtmos = atmos;
      window.__mutalesyeSeason = this.getSeason();
      const { now, isNight, sunsetMix, dawnMix, nightStrength, warmMix, dayStrength, phase } = atmos;

      ctx.save();

      // 1. Rich Moonlit Night & Golden Sunset/Dawn atmospheric color grading
      if (nightStrength > 0.01) {
        // Deep velvet indigo-emerald night wash (crisp center, mystical deep midnight edges)
        const nightGrad = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.16, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62);
        nightGrad.addColorStop(0, "rgba(10, 26, 56, " + (nightStrength * 0.36).toFixed(3) + ")");
        nightGrad.addColorStop(0.55, "rgba(8, 20, 48, " + (nightStrength * 0.52).toFixed(3) + ")");
        nightGrad.addColorStop(1, "rgba(4, 11, 30, " + (nightStrength * 0.70).toFixed(3) + ")");
        ctx.fillStyle = nightGrad;
        ctx.fillRect(0, 0, w, h);
      }
      if (warmMix > 0.01) {
        const fromRight = dawnMix > sunsetMix;
        const wg = ctx.createLinearGradient(fromRight ? w : 0, 0, fromRight ? 0 : w, h);
        wg.addColorStop(0, "rgba(255, 142, 68, " + (warmMix * 0.27).toFixed(3) + ")");
        wg.addColorStop(0.45, "rgba(255, 196, 112, " + (warmMix * 0.13).toFixed(3) + ")");
        wg.addColorStop(0.82, "rgba(98, 52, 114, " + (warmMix * 0.14).toFixed(3) + ")");
        wg.addColorStop(1, "rgba(26, 22, 62, " + (warmMix * 0.18).toFixed(3) + ")");
        ctx.fillStyle = wg;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Multi-layer drifting woodland mist / haze
      this.drawMist(grid, atmos);

      // 3. Subtle upper atmospheric bloom above camps & crystals (main ground light sits UNDER heroes so figurines stay crisp!)
      const localGlowMix = clamp(nightStrength * 1.05 + warmMix * 0.45, 0, 1);
      if (localGlowMix > 0.04 && visible && visible.length) {
        const lights = this.ensureLightSprites();
        const s = grid.unit;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let idx = 0; idx < visible.length; idx++) {
          const item = visible[idx];
          const cell = item.cell;
          const cx = item.x + s * 0.5;
          const cy = item.y + s * 0.64;
          if (cell.campColor) {
            const flicker = 0.88 + 0.12 * Math.sin(now * 0.0072 + item.i * 1.9) * Math.cos(now * 0.0041 + item.i);
            const r = s * (1.28 + 0.06 * flicker);
            ctx.globalAlpha = localGlowMix * 0.26 * flicker;
            ctx.drawImage(lights.camp, cx - r, cy - r * 0.85, r * 2, r * 2);
            // Tiny warm campfire embers drifting lazily upward at dusk & night
            for (let em = 0; em < 3; em++) {
              const ep = ((now * 0.00038 + item.i * 0.31 + em * 0.33) % 1);
              const ex = cx + Math.sin(ep * 6.2 + em * 2.1 + item.i) * s * 0.14;
              const ey = cy - ep * s * 0.62;
              const ea = Math.sin(ep * Math.PI) * localGlowMix * 0.88;
              ctx.globalAlpha = ea;
              ctx.fillStyle = em === 0 ? "#fff2b2" : "#ffae48";
              ctx.beginPath(); ctx.arc(ex, ey, Math.max(1.3, s * 0.024 * (1 - ep * 0.5)), 0, Math.PI * 2); ctx.fill();
            }
          } else if (cell.pieces && cell.pieces.some(p => p.selected)) {
            const r = s * 1.15;
            ctx.globalAlpha = localGlowMix * 0.18;
            ctx.drawImage(lights.hero, cx - r, cy - r * 0.85, r * 2, r * 2);
          }
          if (cell.revealed && cell.crystal) {
            const pulse = 0.82 + 0.18 * Math.sin(now * 0.0046 + item.i * 2.3);
            const r = s * 0.85;
            ctx.globalAlpha = localGlowMix * 0.36 * pulse;
            ctx.drawImage(lights.crystal, item.x + s * 0.72 - r, item.y + s * 0.28 - r, r * 2, r * 2);
          }
        }
        ctx.restore();
      }
      // Subtle diamond facet glint breathing across visible revealed crystals (all times of day)
      if (visible && visible.length) {
        const s = grid.unit;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let idx = 0; idx < visible.length; idx++) {
          const item = visible[idx];
          if (!item.cell.revealed || !item.cell.crystal) continue;
          const glintWave = Math.max(0, Math.sin(now * 0.0019 + item.i * 1.7));
          const glint = Math.pow(glintWave, 6);
          if (glint < 0.08) continue;
          const gx = item.x + s * 0.79, gy = item.y + s * 0.20;
          const gr = Math.max(3.5, s * 0.13) * (0.6 + glint * 0.65);
          ctx.globalAlpha = glint * 0.82;
          ctx.fillStyle = "#e8ffff";
          ctx.beginPath();
          ctx.moveTo(gx, gy - gr); ctx.lineTo(gx + gr * 0.24, gy - gr * 0.24);
          ctx.lineTo(gx + gr, gy); ctx.lineTo(gx + gr * 0.24, gy + gr * 0.24);
          ctx.lineTo(gx, gy + gr); ctx.lineTo(gx - gr * 0.24, gy + gr * 0.24);
          ctx.lineTo(gx - gr, gy); ctx.lineTo(gx - gr * 0.24, gy - gr * 0.24);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      // 4. Celestial light source (Sun by day, Moon by night) gliding RIGHT -> LEFT above top edge
      const bodyX = w * (1.28 - phase * 1.56);
      const arc = Math.sin(phase * Math.PI);
      const bodyY = -h * 0.44;
      const radius = Math.max(w, h) * 1.24;

      ctx.globalCompositeOperation = "screen";
      const glow = ctx.createRadialGradient(bodyX, bodyY, radius * 0.10, bodyX, bodyY, radius);
      if (!isNight) {
        const sunAlpha = (0.26 - sunsetMix * 0.02) * Math.max(0.32, arc);
        glow.addColorStop(0, "rgba(255, 246, 202, " + sunAlpha.toFixed(3) + ")");
        glow.addColorStop(0.42, "rgba(255, 222, 142, " + (sunAlpha * 0.56).toFixed(3) + ")");
        glow.addColorStop(0.78, "rgba(255, 196, 114, " + (sunAlpha * 0.18).toFixed(3) + ")");
        glow.addColorStop(1, "rgba(255, 196, 114, 0)");
      } else {
        const moonAlpha = 0.23 * Math.max(0.32, arc);
        glow.addColorStop(0, "rgba(216, 240, 255, " + moonAlpha.toFixed(3) + ")");
        glow.addColorStop(0.42, "rgba(146, 204, 255, " + (moonAlpha * 0.52).toFixed(3) + ")");
        glow.addColorStop(0.78, "rgba(96, 154, 232, " + (moonAlpha * 0.18).toFixed(3) + ")");
        glow.addColorStop(1, "rgba(96, 154, 232, 0)");
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // 5. Soft feathered volumetric canopy God-Rays (cached bell-curve sprites — ZERO hard geometric edges!)
      const raySprites = this.ensureRaySprites();
      const raySprite = isNight ? raySprites.night : (warmMix > 0.25 ? raySprites.warm : raySprites.day);
      const rayBase = (isNight ? 0.068 : (0.115 + warmMix * 0.045)) * Math.max(0.28, arc);
      const rays = [
        { ox: 0.18, wMul: 0.24, lenMul: 0.88, angOff: -0.05, aMul: 0.72, spd: 0.62 },
        { ox: 0.44, wMul: 0.34, lenMul: 1.02, angOff: 0.00,  aMul: 1.00, spd: 0.48 },
        { ox: 0.70, wMul: 0.26, lenMul: 0.92, angOff: 0.04,  aMul: 0.82, spd: 0.56 },
        { ox: 0.88, wMul: 0.20, lenMul: 0.78, angOff: 0.07,  aMul: 0.58, spd: 0.70 }
      ];
      const baseTilt = (phase - 0.5) * 0.46;
      for (let i = 0; i < rays.length; i++) {
        const ry = rays[i];
        const breathe = 0.74 + 0.26 * Math.sin(now * 0.00055 * ry.spd + i * 2.1);
        const startX = w * ry.ox + (0.5 - phase) * w * 0.28;
        const startY = -h * 0.06;
        const rw = Math.max(w, h) * ry.wMul;
        const rh = Math.max(w, h) * ry.lenMul;
        ctx.save();
        ctx.translate(startX, startY);
        ctx.rotate(baseTilt + ry.angOff);
        ctx.globalAlpha = clamp(rayBase * ry.aMul * breathe, 0, 0.22);
        ctx.drawImage(raySprite, -rw * 0.5, 0, rw, rh);
        ctx.restore();
      }

      // Soft warm dappled sunlight pools filtering through canopy gaps during Day & Golden Hour
      if (!isNight && arc > 0.2) {
        const dapple = this.ensureLightSprites().dapple;
        const dpMix = (1 - nightStrength) * Math.max(0.3, arc) * (0.34 + warmMix * 0.16);
        const spots = [
          [0.26, 0.34, 0.26, 0.18],
          [0.62, 0.28, 0.30, 0.20],
          [0.48, 0.64, 0.28, 0.19],
          [0.78, 0.58, 0.24, 0.16]
        ];
        for (let sp = 0; sp < spots.length; sp++) {
          const [sx, sy, rx, ry] = spots[sp];
          const px = sx * w + (0.5 - phase) * w * 0.16 + Math.sin(now * 0.00035 + sp * 1.9) * 18;
          const py = sy * h + Math.cos(now * 0.0003 + sp * 1.4) * 12;
          const dw = Math.max(w, h) * rx;
          const dh = Math.max(w, h) * ry;
          ctx.globalAlpha = dpMix * (0.72 + 0.28 * Math.sin(now * 0.0006 + sp * 2.3));
          ctx.drawImage(dapple, px - dw * 0.5, py - dh * 0.5, dw, dh);
        }
        ctx.globalAlpha = 1;
      }

      // 6a. Seasonal particles: gentle falling snowflakes in Winter OR sunlit pollen & drifting leaves in Summer
      const isWinter = this.getSeason() === "winter";
      if (isWinter) {
        const st = now * 0.00018;
        const flakeCount = w < 640 ? 28 : 44;
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        for (let f = 0; f < flakeCount; f++) {
          const near = f % 3 === 0;
          const sx = ((f * 0.6180339 + st * (near ? 0.52 : 0.28) + Math.sin(now * 0.0009 + f * 1.9) * 0.03) % 1.12) - 0.06;
          const sy = ((f * 0.381966 + st * (near ? 1.15 : 0.68)) % 1.12) - 0.06;
          const r = near ? (2.6 + (f % 3) * 0.8) : (1.5 + (f % 2) * 0.7);
          ctx.globalAlpha = (near ? 0.78 : 0.48) * (0.75 + 0.25 * Math.sin(now * 0.002 + f));
          ctx.fillStyle = near ? "#ffffff" : "#d6f0ff";
          ctx.beginPath();
          ctx.arc(sx * w, sy * h, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (dayStrength > 0.12) {
        const pollen = this.ensureLightSprites().pollen;
        const pt = now * 0.00028;
        for (let m = 0; m < 18; m++) {
          const sx = ((m * 0.6180339 + pt * (0.22 + (m % 3) * 0.08)) % 1.1) - 0.05;
          const sy = ((m * 0.381966 + 0.13 + pt * 0.09) % 1.08) - 0.04;
          const mx = sx * w + Math.sin(now * 0.0009 + m * 2.1) * 18;
          const my = sy * h + Math.cos(now * 0.0008 + m * 1.7) * 14;
          const glint = 0.35 + 0.65 * Math.max(0, Math.sin(now * 0.0018 + m * 2.7));
          const r = 4.5 + (m % 3) * 2.6;
          ctx.globalAlpha = dayStrength * glint * 0.56;
          ctx.drawImage(pollen, mx - r, my - r, r * 2, r * 2);
        }
        // Delicate drifting woodland leaves caught on the breeze (6 leaves)
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        for (let lv = 0; lv < 6; lv++) {
          const lt = now * 0.00014;
          const lx = (((lv * 0.37 + lt * (0.65 + (lv % 3) * 0.18)) % 1.16) - 0.08) * w;
          const ly = (((lv * 0.53 + lt * (0.42 + (lv % 2) * 0.16)) % 1.16) - 0.08) * h + Math.sin(now * 0.0016 + lv * 2.1) * 16;
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(now * 0.0014 * (lv % 2 ? 1 : -1) + lv * 1.7);
          ctx.globalAlpha = dayStrength * 0.52;
          ctx.fillStyle = lv % 2 === 0 ? "#d9b95b" : "#9dc76d";
          ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 2.3, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      // 6b. Lush Bioluminescent Fireflies (34 fireflies + luminous trails + night stars) during Dusk, Night & Dawn
      const fireflyMix = clamp(nightStrength * 1.15 + warmMix * 0.58, 0, 1);
      if (fireflyMix > 0.05) {
        const fireflies = this.ensureFireflySprites();
        const ft = now * 0.00052;
        const count = w < 640 ? 22 : 34;
        for (let f = 0; f < count; f++) {
          const seedA = (f * 0.6180339887) % 1;
          const seedB = (f * 0.3819660113 + 0.13) % 1;
          const isNear = f % 4 === 0;
          const spdX = 0.65 + (f % 5) * 0.18;
          const spdY = 0.55 + (f % 4) * 0.20;
          const ampX = isNear ? 54 : 34;
          const ampY = isNear ? 38 : 24;
          const bx = w * (0.06 + seedA * 0.88);
          const by = h * (0.08 + seedB * 0.82);
          const fx = bx + Math.sin(ft * spdX + f * 2.31) * ampX + Math.cos(ft * 0.37 + f) * 16;
          const fy = by + Math.cos(ft * spdY + f * 1.79) * ampY + Math.sin(ft * 0.43 + f * 1.3) * 12;

          // Organic bioluminescent pulse (lingers brightly, fades cleanly)
          const wave = 0.5 + 0.5 * Math.sin(now * (0.0016 + (f % 4) * 0.00035) + f * 2.4);
          const blink = Math.pow(wave, 2.2);
          const fa = fireflyMix * (0.12 + blink * 0.88);
          if (fa < 0.05) continue;

          const sprite = fireflies[f % 3];
          const fr = (isNear ? 10.5 : (6.5 + (f % 3) * 1.9)) * (0.76 + blink * 0.42);

          // Soft glowing trail behind bright fireflies
          if (blink > 0.35) {
            for (let tr = 1; tr <= 2; tr++) {
              const pft = ft - tr * 0.09;
              const tfx = bx + Math.sin(pft * spdX + f * 2.31) * ampX + Math.cos(pft * 0.37 + f) * 16;
              const tfy = by + Math.cos(pft * spdY + f * 1.79) * ampY + Math.sin(pft * 0.43 + f * 1.3) * 12;
              const tfr = fr * (0.64 - tr * 0.16);
              ctx.globalAlpha = fa * (0.36 - tr * 0.12);
              ctx.drawImage(sprite, tfx - tfr, tfy - tfr, tfr * 2, tfr * 2);
            }
          }

          ctx.globalAlpha = clamp(fa, 0, 1);
          ctx.drawImage(sprite, fx - fr, fy - fr, fr * 2, fr * 2);
        }
        ctx.globalAlpha = 1;
      }

      // 6c. Living Forest Weather (Soft Rain + Droplet Ripples / Winter Blizzard / Shooting Starfall)
      const wMode = this.getWeatherMode();
      let rainMix = 0, starMix = 0;
      if (wMode === "rain") {
        rainMix = 1;
      } else if (wMode === "stars") {
        starMix = 1;
      } else if (wMode === "auto") {
        // Gentle organic weather wave: occasional light woodland drizzle or night starfall
        const wave = Math.sin(now * 0.000045 + 0.6);
        if (wave > 0.58) rainMix = clamp((wave - 0.58) / 0.34, 0, 0.72);
        if (nightStrength > 0.25 && wave < -0.25) starMix = clamp(((-wave - 0.25) / 0.55) * nightStrength, 0, 0.9);
      }
      window.__mutalesyeWeather = { mode: wMode, rainIntensity: isWinter ? 0 : rainMix, starfallIntensity: starMix };

      if (rainMix > 0.04) {
        ctx.save();
        if (isWinter) {
          // Cozy diagonal blizzard snow gusts in Winter + Rain mode
          ctx.globalCompositeOperation = "screen";
          const bCnt = w < 640 ? 28 : 48;
          const bt = now * 0.00055;
          for (let i = 0; i < bCnt; i++) {
            const sx = (((i * 0.618 + bt * (0.95 + (i % 3) * 0.22)) % 1.2) - 0.1) * w;
            const sy = (((i * 0.381 + bt * (1.25 + (i % 4) * 0.18)) % 1.2) - 0.1) * h;
            const r = 1.8 + (i % 3) * 1.1;
            ctx.globalAlpha = rainMix * (0.48 + (i % 3) * 0.14);
            ctx.fillStyle = "#e6f6ff";
            ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          // Cool misty rain wash along outer canopy rim
          ctx.globalCompositeOperation = "source-over";
          const wash = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.22, w * 0.5, h * 0.5, Math.max(w, h) * 0.76);
          wash.addColorStop(0, "rgba(18, 42, 48, 0)");
          wash.addColorStop(1, "rgba(14, 34, 42, " + (rainMix * 0.22).toFixed(3) + ")");
          ctx.fillStyle = wash;
          ctx.fillRect(0, 0, w, h);

          // 2-layer diagonal silver-aqua rain streaks
          ctx.globalCompositeOperation = "screen";
          ctx.lineCap = "round";
          const drops = w < 640 ? 44 : 78;
          const rt = now * 0.00145;
          for (let i = 0; i < drops; i++) {
            const near = i % 3 === 0;
            const spd = near ? 1.38 : 0.92;
            const prog = (rt * spd + i * 0.371) % 1.18;
            const baseX = ((i * 0.6180339 + Math.floor(rt * spd + i * 0.371) * 0.17) % 1.22) - 0.06;
            const rx = baseX * w - prog * w * 0.13;
            const ry = (prog - 0.08) * h;
            const len = near ? (26 + (i % 4) * 6) : (14 + (i % 3) * 4);
            ctx.strokeStyle = near ? "rgba(214, 246, 255, " + (rainMix * 0.54).toFixed(3) + ")" : "rgba(176, 228, 242, " + (rainMix * 0.30).toFixed(3) + ")";
            ctx.lineWidth = near ? 1.65 : 1.05;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - len * 0.26, ry + len);
            ctx.stroke();
          }

          // Delicate expanding raindrop ripples across the forest floor
          const ripCount = w < 640 ? 8 : 14;
          for (let r = 0; r < ripCount; r++) {
            const cycle = (now * 0.00085 + r * 0.273) % 1;
            const seed = Math.floor(now * 0.00085 + r * 0.273);
            const px = (((r * 0.413 + seed * 0.291) % 0.86) + 0.07) * w;
            const py = (((r * 0.637 + seed * 0.183) % 0.78) + 0.11) * h;
            const rad = 2.5 + cycle * 15;
            const alpha = Math.sin(cycle * Math.PI) * rainMix * 0.34;
            if (alpha < 0.02) continue;
            ctx.strokeStyle = "rgba(198, 242, 252, " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.ellipse(px, py, rad, rad * 0.62, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      if (starMix > 0.04) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        // Soft twinkling high stars framing the outer canopy
        const twCnt = w < 640 ? 12 : 20;
        for (let i = 0; i < twCnt; i++) {
          const sx = ((i * 0.6180339) % 0.94 + 0.03) * w;
          const sy = ((i * 0.317 + 0.04) % 0.52 + 0.03) * h;
          const tw = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(now * (0.0022 + (i % 4) * 0.0005) + i * 3.1), 2);
          const sr = 1.4 + (i % 3) * 0.7;
          ctx.globalAlpha = starMix * tw * 0.75;
          ctx.fillStyle = i % 3 === 0 ? "#fff6cc" : "#d8f4ff";
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        }
        // 4 graceful shooting stars gliding across the sky with golden-emerald luminous tails
        for (let m = 0; m < 4; m++) {
          const period = 3200 + m * 1150;
          const local = (now + m * 1100) % period;
          const dur = 1350;
          if (local > dur) continue;
          const t = local / dur;
          const ease = 1 - Math.pow(1 - t, 2);
          const seed = Math.floor((now + m * 1900) / period);
          const startX = (0.38 + ((seed * 0.37 + m * 0.23) % 0.58)) * w;
          const startY = (0.04 + ((seed * 0.29 + m * 0.17) % 0.28)) * h;
          const dx = -Math.min(w, h) * (0.36 + (m % 2) * 0.14);
          const dy = Math.min(w, h) * (0.20 + (m % 2) * 0.08);
          const hx = startX + dx * ease;
          const hy = startY + dy * ease;
          const tailFrac = Math.min(0.28, ease);
          const tx = startX + dx * Math.max(0, ease - tailFrac);
          const ty = startY + dy * Math.max(0, ease - tailFrac);
          const fade = Math.sin(t * Math.PI) * starMix;

          const grad = ctx.createLinearGradient(hx, hy, tx, ty);
          grad.addColorStop(0, "rgba(255, 252, 224, " + (fade * 0.96).toFixed(3) + ")");
          grad.addColorStop(0.35, "rgba(255, 224, 134, " + (fade * 0.62).toFixed(3) + ")");
          grad.addColorStop(0.75, "rgba(128, 240, 210, " + (fade * 0.22).toFixed(3) + ")");
          grad.addColorStop(1, "rgba(128, 240, 210, 0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();

          // Bright star head flare
          ctx.globalAlpha = fade;
          ctx.fillStyle = "#fffdf0";
          ctx.beginPath(); ctx.arc(hx, hy, 2.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // 6d. Off-Screen Delivery Camp Compass (guides hero carrying crystal/herb back home!)
      if (this.model && grid) {
        const campIdx = this.model.cells.findIndex(c => c && c.deliveryCamp);
        if (campIdx >= 0) {
          const cc = campIdx % this.model.cols, cr = Math.floor(campIdx / this.model.cols);
          const tx = grid.left + (cc + 0.5) * grid.unit;
          const ty = grid.top + (cr + 0.5) * grid.unit;
          const padX = 56, padY = 82;
          if (tx < padX || tx > w - padX || ty < padY || ty > h - padY) {
            const ang = Math.atan2(ty - h * 0.5, tx - w * 0.5);
            const rx = Math.max(40, w * 0.5 - padX), ry = Math.max(40, h * 0.5 - padY);
            const scale = Math.min(Math.abs(rx / (Math.cos(ang) || 1e-4)), Math.abs(ry / (Math.sin(ang) || 1e-4)));
            const bx = clamp(w * 0.5 + Math.cos(ang) * scale, padX, w - padX);
            const by = clamp(h * 0.5 + Math.sin(ang) * scale, padY, h - padY);
            const pulse = 0.84 + 0.16 * Math.sin(now * 0.005);
            ctx.save();
            ctx.translate(bx, by);
            ctx.globalAlpha = pulse;
            ctx.fillStyle = "rgba(16, 40, 34, 0.90)";
            ctx.strokeStyle = "#ffe394";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.save();
            ctx.rotate(ang);
            ctx.fillStyle = "#ffe394";
            ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(16, -6); ctx.lineTo(16, 6); ctx.closePath(); ctx.fill();
            ctx.restore();
            ctx.font = "15px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText("🏕️", 0, 1);
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }
    ensureFireflySprites() {
      if (this.fireflySprites) return this.fireflySprites;
      const palettes = [
        ["255, 252, 226", "255, 222, 108", "255, 174, 48"],  // Warm golden-amber firefly
        ["236, 255, 246", "134, 255, 206", "48, 214, 168"],  // Forest emerald-mint firefly
        ["234, 252, 255", "146, 232, 255", "78, 178, 255"]   // Mystic moon-cyan firefly
      ];
      this.fireflySprites = palettes.map(([core, mid, outer]) => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const p = c.getContext("2d");
        const g = p.createRadialGradient(32, 32, 1, 32, 32, 32);
        g.addColorStop(0, "rgba(" + core + ", 1)");
        g.addColorStop(0.12, "rgba(" + core + ", 0.95)");
        g.addColorStop(0.32, "rgba(" + mid + ", 0.46)");
        g.addColorStop(0.68, "rgba(" + outer + ", 0.12)");
        g.addColorStop(1, "rgba(" + outer + ", 0)");
        p.fillStyle = g;
        p.fillRect(0, 0, 64, 64);
        return c;
      });
      return this.fireflySprites;
    }
    ensureCloudSprite() {
      if (this.cloudSprite) return this.cloudSprite;
      const cw = 360, ch = 220;
      const c = document.createElement("canvas");
      c.width = cw; c.height = ch;
      const p = c.getContext("2d");
      const puffs = [
        [0, 0, 1.0, 0.56],
        [-0.65, 0.12, 0.74, 0.44],
        [0.68, 0.09, 0.80, 0.46],
        [-0.28, -0.22, 0.66, 0.42],
        [0.26, -0.24, 0.70, 0.44]
      ];
      const r = 100;
      p.translate(cw / 2, ch / 2);
      for (const [ox, oy, rx, ry] of puffs) {
        const cx = ox * r * 0.68, cy = oy * r * 0.68;
        const rad = r * rx * 0.72;
        const cg = p.createRadialGradient(cx - rad * 0.18, cy - rad * 0.2, rad * 0.08, cx, cy, rad);
        cg.addColorStop(0, "rgba(255, 254, 244, 1)");
        cg.addColorStop(0.55, "rgba(232, 246, 244, 0.55)");
        cg.addColorStop(1, "rgba(232, 246, 244, 0)");
        p.fillStyle = cg;
        p.beginPath();
        p.ellipse(cx, cy, rad, rad * (ry / rx + 0.28), 0, 0, Math.PI * 2);
        p.fill();
      }
      const sh = document.createElement("canvas");
      sh.width = cw; sh.height = ch;
      const sp = sh.getContext("2d");
      const sg = sp.createRadialGradient(cw / 2, ch / 2, 16, cw / 2, ch / 2, 150);
      sg.addColorStop(0, "rgba(8, 24, 22, 0.62)");
      sg.addColorStop(1, "rgba(8, 24, 22, 0)");
      sp.fillStyle = sg;
      sp.beginPath();
      sp.ellipse(cw / 2, ch / 2, 155, 86, 0, 0, Math.PI * 2);
      sp.fill();
      this.cloudSprite = { puff: c, shadow: sh };
      return this.cloudSprite;
    }
    drawClouds(grid, time) {
      const ctx = this.figures;
      const w = grid.w, h = grid.h;
      const t = (time || 0) * 0.000018;
      const sprites = this.ensureCloudSprite();
      const clouds = [
        { x: 0.12, y: 0.16, scale: 1.15, speed: 1.00, alpha: 0.17 },
        { x: 0.56, y: 0.28, scale: 1.45, speed: 0.78, alpha: 0.15 },
        { x: 0.88, y: 0.64, scale: 1.25, speed: 0.92, alpha: 0.16 },
        { x: 0.30, y: 0.76, scale: 1.55, speed: 0.68, alpha: 0.14 },
        { x: 0.74, y: 0.12, scale: 0.95, speed: 1.18, alpha: 0.18 },
        { x: 0.05, y: 0.48, scale: 1.32, speed: 0.85, alpha: 0.15 }
      ];
      const span = Math.max(w, h) * 0.16;
      const atmos = this.getAtmosphereState(time);
      const sunPhase = atmos.phase;
      const cloudVis = 1 - atmos.nightStrength * 0.58;
      ctx.save();
      for (let i = 0; i < clouds.length; i++) {
        const cl = clouds[i];
        const px = (((cl.x + t * cl.speed) % 1.38) - 0.19) * w;
        const py = (((cl.y + t * cl.speed * 0.22) % 1.24) - 0.12) * h;
        const r = span * cl.scale;
        const dw = r * 3.6, dh = r * 2.2;
        const shOffX = (sunPhase - 0.5) * r * 0.85;
        ctx.globalAlpha = cl.alpha * cloudVis;
        ctx.drawImage(sprites.shadow, px + shOffX - dw / 2, py + r * 0.42 - dh / 2, dw, dh);
        ctx.drawImage(sprites.puff, px - dw / 2, py - dh / 2, dw, dh);
      }
      ctx.restore();
    }
    drawArrival(grid,time) {
      const fx=this.entryFx;
      if(!fx)return;
      const duration=this.compactMotion?500:950;
      const t=clamp((time-fx.start)/duration,0,1);
      if(t>=1){this.entryFx=null;return;}
      const i=fx.index,s=grid.unit,ctx=this.figures;
      const colors={trail:'#eedba8',leaf:'#bde382',gem:'#86faff',camp:'#ffcf77',passage:'#ccaafa',snare:'#f2a184',scout:'#ffe496'};
      const originX=grid.left+(i%this.model.cols+.5)*s,originY=grid.top+(Math.floor(i/this.model.cols)+.62)*s;
      const phase=this.compactMotion ? .6 : t;
      ctx.save();ctx.translate(originX,originY);ctx.scale(s,s);ctx.strokeStyle=ctx.fillStyle=colors[fx.kind]||colors.trail;
      ctx.globalAlpha=.82;
      // Quick, continuous bloom, with a longer decay once the party token lands.
      if(!this.compactMotion)ctx.globalAlpha=Math.min(1,t*9+.12)*Math.pow(1-t,.72);
      ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=Math.min(10,s*.075);ctx.lineWidth=.021;
      if(fx.kind==='passage'||fx.kind==='camp'){
        for(let n=0;n<2;n++){
          const r=.14+phase*.40+n*.08;ctx.beginPath();ctx.ellipse(0,-n*.1,r,r*.46,0,phase*2+n,phase*2+n+Math.PI*1.66);ctx.stroke();
        }
      }
      const count=fx.kind==='trail'?5:8;
      for(let j=0;j<count;j++){
        const angle=j*2*Math.PI/count+i*.71, spread=.17+phase*.47;
        const dx=Math.cos(angle)*spread,dy=Math.sin(angle)*spread*.6-(fx.kind==='gem'||fx.kind==='leaf'?phase*.2:0);
        ctx.save();ctx.translate(dx,dy);ctx.rotate(angle+(fx.kind==='leaf'?phase:0));ctx.beginPath();
        if(fx.kind==='gem'){ctx.moveTo(0,-.075);ctx.lineTo(.033,0);ctx.lineTo(0,.06);ctx.lineTo(-.032,0);ctx.closePath();ctx.fill();}
        else if(fx.kind==='leaf'||fx.kind==='trail'){ctx.ellipse(0,0,.05,.018,0,0,Math.PI*2);ctx.fill();}
        else if(fx.kind==='snare'){ctx.moveTo(-.08,-.015);ctx.lineTo(0,.035);ctx.lineTo(.075,-.035);ctx.stroke();}
        else {ctx.moveTo(-.052,0);ctx.lineTo(.052,0);ctx.moveTo(0,-.036);ctx.lineTo(0,.036);ctx.stroke();}
        ctx.restore();
      }
      ctx.restore();
      if(!this.compactMotion)this.schedule();
      else if(!fx.timer)fx.timer=setTimeout(()=>this.schedule(),duration);
    }
    queueStep(from,to,isFlight=false) {
      this.pendingStep=null;
      this.hintBeacon=null;
      if(!this.stepTrail) this.stepTrail=[];
      if(from>=0) {
        this.stepTrail.push({ index: from, start: performance.now() });
        if(this.stepTrail.length > 4) this.stepTrail.shift();
      }
      if(this.compactMotion || !this.model?.cells[from] || !this.model.cells[to] || from===to)return;
      const cols=this.model.cols, dx=from%cols-to%cols,dy=Math.floor(from/cols)-Math.floor(to/cols);
      const dist = Math.max(Math.abs(dx),Math.abs(dy));
      if(dist===1 || (isFlight && dist===2))this.pendingStep={from,to,dx,dy,isFlight:!!isFlight};
    }
    traceMap() {
      const {cols, rows, cells} = this.model;
      const area = new Path2D(), boundary = new Path2D();
      for (let y = 0; y < rows; y++) {
        let start = -1;
        for (let x = 0; x <= cols; x++) {
          if (x === cols || !cells[y*cols+x]) {
            if (start >= 0) { area.rect(start, y, x - start, 1); start = -1; }
            continue;
          }
          if (start < 0) start = x;
          if (!x || !cells[y*cols+x-1]) { boundary.moveTo(x,y); boundary.lineTo(x,y+1); }
          if (x+1===cols || !cells[y*cols+x+1]) { boundary.moveTo(x+1,y); boundary.lineTo(x+1,y+1); }
          if (!y || !cells[(y-1)*cols+x]) { boundary.moveTo(x,y); boundary.lineTo(x+1,y); }
          if (y+1===rows || !cells[(y+1)*cols+x]) { boundary.moveTo(x,y+1); boundary.lineTo(x+1,y+1); }
        }
      }
      const pad=3, density=24, mask=document.createElement("canvas");
      mask.width=(cols+2*pad)*density;mask.height=(rows+2*pad)*density;
      const m=mask.getContext("2d");
      m.fillStyle="#081713";m.fillRect(0,0,mask.width,mask.height);
      m.globalCompositeOperation="destination-out";
      m.filter="blur("+Math.round(density*.62)+"px)";
      m.setTransform(density,0,0,density,pad*density,pad*density);m.fill(area);
      const far=new Path2D();
      far.rect(-500,-500,cols+1000,rows+1000);far.rect(-pad,-pad,cols+2*pad,rows+2*pad);
      this.fringe={pad,mask,far}; this.boundary=boundary;
    }
    aperture() {
      const w = this.wrap.clientWidth, h = this.wrap.clientHeight;
      if (!w || !h || !this.model) return null;
      const inset = this.options.getInsets?.() || {};
      const l = clamp(Number(inset.left)||0,0,w*.45), r = clamp(Number(inset.right)||0,0,w*.45);
      const t = clamp(Number(inset.top)||0,0,h*.40), b = clamp(Number(inset.bottom)||0,0,h*.40);
      const width = w-l-r, height = h-t-b;
      const margin = clamp(Math.min(width,height)*.025,5,22);
      const fit = Math.max(1, Math.min((width-2*margin)/this.model.cols,(height-2*margin)/this.model.rows));
      return {w,h,l,r,t,b,width,height,fit,sx:l+width/2,sy:t+height/2};
    }
    maxZoom(a) { return Math.max(2.1, 235/a.fit); }
    boundCamera(cx,cy,zoom,a) {
      const unit = a.fit * zoom;
      const axis = (center, count, length) => {
        // Leave a strip of the surrounding forest past the last camp, so an
        // edge hero still has breathing space when the rest of the map fills the screen.
        const half=length/(2*unit);
        const overscan=this.mode==="hero" ? clamp(half*.56-.5,1.25,3.4) : Math.min(1.25,count*.085);
        const lo=half-overscan, hi=count-half+overscan;
        return lo<hi ? clamp(center,lo,hi) : count/2;
      };
      return {cx:axis(cx,this.model.cols,a.width),cy:axis(cy,this.model.rows,a.height),zoom};
    }
    layout() {
      const a = this.aperture();
      if (!a) return null;
      const current=this.boundCamera(this.cx,this.cy,this.zoom,a);
      this.cx=current.cx; this.cy=current.cy;
      const unit=a.fit*this.zoom;
      let sxOff = 0, syOff = 0;
      if (this.shakeUntil && !this.compactMotion) {
        const rem = this.shakeUntil - performance.now();
        if (rem > 0) {
          const amp = (rem / 220) * 3.5;
          sxOff = Math.sin(rem * 0.45) * amp;
          syOff = Math.cos(rem * 0.62) * amp * 0.7;
        } else {
          this.shakeUntil = 0;
        }
      }
      return {...a,unit,left:a.sx-unit*this.cx+sxOff,top:a.sy-unit*this.cy+syOff,dpr:Math.min(window.devicePixelRatio||1,2)};
    }
    setView(cx,cy,zoom,mode,animate) {
      const a=this.aperture();
      if (!a) return;
      this.mode=mode;
      const goal=this.boundCamera(cx,cy,clamp(zoom,1,this.maxZoom(a)),a);
      this.motion=null;
      if (animate && !this.compactMotion &&
          (Math.abs(this.cx-goal.cx)+Math.abs(this.cy-goal.cy)+Math.abs(this.zoom-goal.zoom)>.01)) {
        this.motion={from:{cx:this.cx,cy:this.cy,zoom:this.zoom},to:goal,start:performance.now()};
      } else Object.assign(this,goal);
      this.schedule();
    }
    advanceCamera(time) {
      if (!this.motion) return;
      const {from,to,start}=this.motion;
      const t=clamp((time-start)/340,0,1), k=t*t*(3-2*t);
      this.cx=from.cx+(to.cx-from.cx)*k; this.cy=from.cy+(to.cy-from.cy)*k;
      this.zoom=from.zoom*Math.pow(to.zoom/from.zoom,k);
      if(t===1) this.motion=null; else this.schedule();
    }
    playScale(a) {
      const short = Math.min(a.width,a.height);
      const ideal = clamp(short / (short<540 ? 5.6 : 7), 48, 156);
      return Math.max(1,Math.min(ideal, a.width/3.6, a.height/3.6)/a.fit);
    }
    focusHero(animate=true) {
      const a=this.aperture();
      if(!a) return;
      const {selectedIndex:i,cells,cols}=this.model;
      if(!cells[i]) {this.resetView(animate);return;}
      const x=i%cols+.5, y=Math.floor(i/cols)+.5;
      // Frame the selected miniature and its nearby legal footprint; the far end
      // of an exceptional portal move can still be reached from the overview.
      let minX=x,maxX=x,minY=y,maxY=y;
      for(const j of this.reachable){
        const nx=j%cols+.5, ny=Math.floor(j/cols)+.5;
        if(Math.max(Math.abs(nx-x),Math.abs(ny-y))>2)continue;
        minX=Math.min(minX,nx);maxX=Math.max(maxX,nx);minY=Math.min(minY,ny);maxY=Math.max(maxY,ny);
      }
      const zoom=Math.min(this.playScale(a),a.width/(maxX-minX+1.9)/a.fit,a.height/(maxY-minY+1.9)/a.fit);
      this.setView((minX+maxX)/2,(minY+maxY)/2,zoom,"hero",animate);
    }
    panToCell(index,animate=true) {
      if (!this.model?.cells[index]) return;
      const a=this.aperture();
      if (!a)return;
      this.setView(index%this.model.cols+.5,Math.floor(index/this.model.cols)+.5,
        this.mode==="overview" ? this.playScale(a) : this.zoom,"free",animate);
    }
    viewInfo(g=this.layout()) {
      if (!g) return null;
      const {cols,rows}=this.model;
      return {left:clamp((g.l-g.left)/g.unit,0,cols),top:clamp((g.t-g.top)/g.unit,0,rows),
        right:clamp((g.w-g.r-g.left)/g.unit,0,cols),bottom:clamp((g.h-g.b-g.top)/g.unit,0,rows),
        cols,rows,mode:this.mode,zoom:this.zoom,unit:g.unit};
    }
    tellView(g) {
      if (!this.options.onViewChange) return;
      const v=this.viewInfo(g);
      const key=[v.mode,v.cols,v.rows,v.left.toFixed(3),v.top.toFixed(3),v.right.toFixed(3),v.bottom.toFixed(3),v.zoom.toFixed(3),v.unit.toFixed(1)].join("|");
      if(key!==this.lastViewKey){this.lastViewKey=key;this.options.onViewChange(v);}
    }
    schedule() {
      if (!this.dead && !this.frame) this.frame = requestAnimationFrame(time => { this.frame = 0; this.paint(time); });
    }
    paint(time) {
      this.advanceCamera(time);
      const grid=this.layout();
      if (!grid) return;
      this.grid=grid;
      const {w,h,unit,left,top,dpr}=grid;
      const sizeCanvas=(canvas,ctx)=>{
        const pw=Math.round(w*dpr), ph=Math.round(h*dpr);
        if(canvas.width!==pw || canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
        ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.clearRect(0,0,w,h);
      };
      sizeCanvas(this.paintCanvas,this.context);
      sizeCanvas(this.figureCanvas,this.figures);
      this.drawTerrain(grid);
      const {cols,cells}=this.model, visible=[];
      for (let i=0;i<cells.length;i++) {
        if (!cells[i]) continue;
        const x=left+(i%cols)*unit, y=top+Math.floor(i/cols)*unit;
        if(x+unit*1.3<0 || y+unit*1.3<0 || x-unit*.3>w || y-unit*.3>h)continue;
        visible.push({i,x,y,cell:cells[i]});
      }
      for(const {i,x,y,cell} of visible) {
        if(!cell.revealed && !cell.campColor) this.drawWindCanopy(cell,i,x,y,unit,time);
        else this.drawClearing(cell,i,x,y,unit,time);
      }
      for(const {i,x,y,cell} of visible) this.drawTarget(cell,i,x,y,unit);
      this.drawStepTrail(grid,time);
      this.drawGroundLights(grid,time,visible);
      if (this.gl) {
        if(this.rebuildPieces) this.gl.populate(this.model,p=>!!this.image(p.sprite));
        this.gl.paint(grid);
      }
      this.rebuildPieces=false;
      const dur = this.step?.isFlight ? 360 : 280;
      const k=this.step?clamp((time-this.step.start)/dur,0,1):1;
      const phase=k*k*(3-2*k);
      if(this.step){
        const moving=visible.findIndex(item=>item.i===this.step.to);
        if(moving>=0)visible.push(visible.splice(moving,1)[0]);
      }
      for(const {i,cell,x,y} of visible) {
        const hopAmp = this.step?.isFlight ? 0.34 : 0.16;
        const hop = Math.sin(Math.PI * k) * unit * hopAmp;
        const squash = k < 0.18 ? (1 - k * 0.45) : (k > 0.84 ? (1 - (1 - k) * 0.55) : (1 + Math.sin(Math.PI * k) * 0.08));
        const tilt = Math.sin(Math.PI * k) * (-Math.sign(this.step?.dx || 0)) * 0.095;
        const step=this.step?.to===i ? {x:unit*this.step.dx*(1-phase), y:unit*this.step.dy*(1-phase), hop, squash, tilt, isFlight: !!this.step.isFlight} : null;
        this.drawFigures(cell,x,y,unit,step,time);
      }
      for(const {cell,x,y} of visible)if(cell.campColor)this.drawFlag(cell.campColor,x,y,unit,cell.deliveryCamp,time,!!cell.isLeaderCamp);
      if(this.step){
        if(k<1)this.schedule();
        else { this.spawnLandingDust(this.step.to); this.step=null; }
      }
      this.drawLandingDust(grid,time);
      this.drawArrival(grid,time);
      this.drawMagicFx(grid,time);
      this.drawCrystalFlights(grid,time);
      this.drawHintBeacon(grid,time);
      this.drawFloatingPopups(grid,time);
      this.drawClouds(grid,time);
      this.drawSunlight(grid,time,visible);
      this.tellView(grid);
      if(this.flips.size){
        for(const [i,start] of this.flips) if(time-start>=420)this.flips.delete(i);
        if(this.flips.size)this.schedule();
      }
      // Keep gentle wind & hero aura animation alive with adaptive TV/large-map throttling
      if(!this.compactMotion && !this.dead && !this.windTimer && !document.hidden){
        const activeAnim = !!(this.motion || this.step || this.flips.size || this.entryFx || (this.magicFx && this.magicFx.length) || (this.crystalFlights && this.crystalFlights.length) || (this.dustFx && this.dustFx.length));
        const interval = activeAnim ? 16 : (visible.length > 90 ? 58 : 40);
        this.windTimer=setTimeout(()=>{this.windTimer=0;if(!this.dead && !document.hidden && this.wrap.clientWidth > 0)this.schedule();}, interval);
      }
    }
    drawTerrain(g) {
      const ctx=this.context, {cols,rows}=this.model;
      const winter = this.getSeason() === "winter";
      const realWinter = winter ? this.image("assets/terrain/canopy-winter.webp") : null;
      const baseTerrain = this.image(this.model.terrain || "assets/terrain/canopy.webp");
      const terrain = winter ? (realWinter || (baseTerrain ? this.ensureWinterTerrain(baseTerrain) : null)) : baseTerrain;
      ctx.fillStyle=winter ? "#1d3242" : "#314530";ctx.fillRect(0,0,g.w,g.h);
      ctx.save();
      ctx.translate(g.left,g.top);ctx.scale(g.unit,g.unit);
      if(terrain) {
        // Continuous map UVs. The paint is never restarted on cell edges.
        // Reflect the same woodland past the board edge, keeping its scale
        // and colour stable even on a very wide television.
        const edge=Math.max(cols,rows)+1.8, ox=(cols-edge)/2, oy=(rows-edge)/2;
        const x0=Math.floor((-g.left/g.unit-ox)/edge), y0=Math.floor((-g.top/g.unit-oy)/edge);
        const x1=Math.floor(((g.w-g.left)/g.unit-ox)/edge), y1=Math.floor(((g.h-g.top)/g.unit-oy)/edge);
        for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){
          const flipX=Math.abs(tx%2), flipY=Math.abs(ty%2);
          ctx.save();
          ctx.translate(ox+(tx+flipX)*edge,oy+(ty+flipY)*edge);
          ctx.scale(flipX?-1:1,flipY?-1:1);
          ctx.drawImage(terrain,0,0,edge+.001,edge+.001);
          ctx.restore();
        }
      }
      ctx.fillStyle="rgba(8,27,19,.16)";ctx.fillRect(-500,-500,1000,1000);
      const {mask,far,pad}=this.fringe;
      ctx.save();ctx.globalAlpha=.49;ctx.fillStyle="#081713";ctx.fill(far,"evenodd");
      ctx.drawImage(mask,-pad,-pad,cols+2*pad,rows+2*pad);ctx.restore();
      if(this.mode==="overview"){
        ctx.strokeStyle="rgba(218,205,145,.36)";ctx.lineWidth=1/g.unit;
        ctx.setLineDash([.15,.14]);ctx.stroke(this.boundary);
      }
      ctx.restore();
      if (!this.vignetteCache || this.vignetteCache.w !== g.w || this.vignetteCache.h !== g.h) {
        const shade = ctx.createRadialGradient(g.w*.48,g.h*.46,Math.min(g.w,g.h)*.27,g.w*.48,g.h*.48,Math.hypot(g.w,g.h)*.57);
        shade.addColorStop(0,"rgba(10,24,17,0)");shade.addColorStop(1,"rgba(7,18,13,.33)");
        this.vignetteCache = { w: g.w, h: g.h, grad: shade };
      }
      ctx.fillStyle=this.vignetteCache.grad;ctx.fillRect(0,0,g.w,g.h);
    }
    clearing(url) {
      if(!url)return null;
      if(this.clearings.has(url))return this.clearings.get(url);
      const image=this.image(url);
      if(!image)return null;
      const patch=document.createElement("canvas"), s=512;
      patch.width=patch.height=s;
      const p=patch.getContext("2d");
      p.imageSmoothingEnabled=true;
      p.imageSmoothingQuality="high";
      p.drawImage(image,0,0,s,s);
      // Soft recessed woodland contact shade around clearing perimeter so tiles sit naturally in the moss
      const rim=p.createRadialGradient(s*.5,s*.52,s*.24,s*.5,s*.5,s*.51);
      rim.addColorStop(0,"rgba(8,22,15,0)");
      rim.addColorStop(0.70,"rgba(8,22,15,0.12)");
      rim.addColorStop(1,"rgba(6,18,12,0.46)");
      p.fillStyle=rim;p.fillRect(0,0,s,s);
      p.globalCompositeOperation="destination-in";
      const mask=p.createRadialGradient(s*.5,s*.53,s*.25,s*.5,s*.5,s*.52);
      mask.addColorStop(0,"#000");mask.addColorStop(.55,"rgba(0,0,0,.90)");mask.addColorStop(1,"transparent");
      p.fillStyle=mask;p.fillRect(0,0,s,s);
      this.clearings.set(url,patch);
      return patch;
    }
    drawClearing(cell,index,x,y,s,time) {
      if(!cell.revealed && !cell.campColor)return;
      const patch=this.clearing(cell.art);
      if(!patch)return;
      const ctx=this.context, start=this.flips.get(index);
      const width=s*(cell.campColor?1.53:1.34);
      const cx=x+s*.5, cy=y+s*.5;
      ctx.save();
      if(start!==undefined && !this.compactMotion){
        const t=clamp((time-start)/420,0,1);
        const ease=1-Math.pow(1-t,3);
        // 3D horizontal card-flip reveal + subtle golden flash
        const scaleX = Math.max(0.06, Math.sin(ease * Math.PI * 0.5));
        ctx.translate(cx, cy);
        ctx.scale(scaleX, 0.94 + ease * 0.06);
        ctx.globalAlpha = clamp(t * 2.1, 0, 1);
        ctx.drawImage(patch, -width/2, -width/2, width, width);
        ctx.restore();
        // Parting mist wisps dispersing outward as the clearing opens
        if (t < 0.95) {
          const mistA = Math.sin(t * Math.PI) * 0.42;
          ctx.save();
          ctx.globalCompositeOperation = "screen";
          for (let m = 0; m < 6; m++) {
            const ang = (m / 6) * Math.PI * 2 + index * 0.4;
            const dist = s * (0.16 + ease * 0.58);
            const mx = cx + Math.cos(ang) * dist;
            const my = cy + Math.sin(ang) * dist;
            const mr = s * (0.28 + ease * 0.14);
            const mg = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
            mg.addColorStop(0, "rgba(232, 248, 240, " + mistA.toFixed(3) + ")");
            mg.addColorStop(1, "rgba(232, 248, 240, 0)");
            ctx.fillStyle = mg;
            ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
        return;
      }
      ctx.drawImage(patch,cx-width/2,cy-width/2,width,width);
      // Winter frost rim only if summer tile art is still showing in Winter mode
      if (this.getSeason() === "winter" && !cell.campColor && !String(cell.art || "").includes("tiles-winter")) {
        const fg = ctx.createRadialGradient(cx, cy, s * 0.28, cx, cy, s * 0.68);
        fg.addColorStop(0, "rgba(215, 242, 255, 0)");
        fg.addColorStop(0.75, "rgba(196, 232, 252, 0.22)");
        fg.addColorStop(1, "rgba(220, 244, 255, 0)");
        ctx.fillStyle = fg;
        ctx.fillRect(cx - width/2, cy - width/2, width, width);
      }
      ctx.restore();
    }
    drawTarget(cell,index,x,y,s) {
      const ctx=this.context, reachable=this.reachable.has(index);
      const hot=this.hover===index || (this.keyboard && this.focus===index);
      const activeHoverIdx = this.hover >= 0 ? this.hover : (this.keyboard ? this.focus : -1);
      const hoverPortalKind = activeHoverIdx >= 0 ? this.model.cells[activeHoverIdx]?.portalKind : null;
      const isLinkedPortal = !!(hoverPortalKind && cell.portalKind && cell.portalKind === hoverPortalKind);
      const now = performance.now();

      // Hermit Sanctuary Protective Dome (emerald-gold runic shield)
      if (cell.hermitProtected) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.003);
        const cx = x + s * 0.5, cy = y + s * 0.52;
        ctx.save();
        const dg = ctx.createRadialGradient(cx, cy, s * 0.16, cx, cy, s * 0.54);
        dg.addColorStop(0, "rgba(124, 244, 200, 0.03)");
        dg.addColorStop(0.72, "rgba(124, 244, 200, " + (0.14 + pulse * 0.08).toFixed(3) + ")");
        dg.addColorStop(1, "rgba(255, 230, 152, 0)");
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.arc(cx, cy, s * 0.54, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(154, 248, 214, " + (0.52 + pulse * 0.25).toFixed(3) + ")";
        ctx.lineWidth = Math.max(1.5, s * 0.024);
        ctx.setLineDash([s * 0.09, s * 0.06]);
        ctx.beginPath(); ctx.arc(cx, cy, s * 0.45, now * 0.0006, now * 0.0006 + Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Ambient swirling motes over revealed Portals & Caves (subtle always-on magic cue!)
      if (cell.revealed && cell.portalKind && !this.compactMotion) {
        const cx = x + s * 0.5, cy = y + s * 0.52;
        const pCol = cell.portalKind === 'portal' ? '#d4a6ff' : '#82ecff';
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let sp = 0; sp < 3; sp++) {
          const ang = now * 0.0018 + sp * (Math.PI * 2 / 3) + index * 0.5;
          const r = s * (0.24 + 0.05 * Math.sin(now * 0.003 + sp));
          const px = cx + Math.cos(ang) * r;
          const py = cy + Math.sin(ang) * r * 0.74;
          ctx.globalAlpha = 0.42 + 0.28 * Math.sin(now * 0.004 + sp * 2);
          ctx.fillStyle = pCol;
          ctx.beginPath(); ctx.arc(px, py, Math.max(1.6, s * 0.026), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Paired Portal / Cave Link Glow when hovering one of them
      if (isLinkedPortal) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.006);
        const cx = x + s * 0.5, cy = y + s * 0.52;
        ctx.save();
        ctx.strokeStyle = cell.portalKind === 'portal' ? "#d0a4ff" : "#80e8ff";
        ctx.lineWidth = Math.max(2.2, s * 0.034);
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 12;
        ctx.globalAlpha = 0.62 + pulse * 0.34;
        ctx.beginPath(); ctx.arc(cx, cy, s * (0.39 + pulse * 0.04), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      if (cell.campColor && cell.deliveryCamp) {
        const cx=x+s*.5,cy=y+s*.69;
        ctx.save();
        ctx.translate(cx,cy);ctx.scale(s,s*.68);
        const glow=ctx.createRadialGradient(0,0,.27,0,0,.77);
        glow.addColorStop(0,"rgba(255,197,82,0)");glow.addColorStop(.64,"rgba(255,210,108,.59)");glow.addColorStop(1,"rgba(255,184,66,0)");
        ctx.fillStyle=glow;ctx.fillRect(-.78,-.78,1.56,1.56);
        ctx.strokeStyle="#ffe0a0";ctx.lineWidth=Math.max(.019,1.15/s);ctx.beginPath();ctx.arc(0,0,.555,0,2*Math.PI);ctx.stroke();
        ctx.restore();
      }
      if(!reachable && !hot)return;
      const gap=s*.075, len=s*.17, right=x+s-gap, bottom=y+s-gap;
      const left=x+gap, top=y+gap, color=hot?"#fff9dd":gold;
      ctx.save();
      rounded(ctx,left,top,s-gap*2,s-gap*2,s*.1);
      ctx.fillStyle=reachable?"rgba(224,189,89,.15)":"rgba(252,239,193,.10)";ctx.fill();
      if(this.keyboard && this.focus===index){
        ctx.strokeStyle="rgba(20,16,10,.92)";ctx.lineWidth=Math.max(6,s*.095);ctx.stroke();
        ctx.strokeStyle="#fff3c4";ctx.lineWidth=Math.max(3.2,s*.048);ctx.stroke();
      }
      ctx.beginPath();
      for(const [cx,cy,dx,dy] of [[left,top,1,1],[right,top,-1,1],[right,bottom,-1,-1],[left,bottom,1,-1]]){
        ctx.moveTo(cx+dx*len,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx,cy+dy*len);
      }
      ctx.lineJoin="round";ctx.lineCap="round";ctx.strokeStyle="rgba(37,37,17,.85)";ctx.lineWidth=Math.max(3.3,s*.063);ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=Math.max(1.6,s*.026);ctx.stroke();
      const pulseDot = 0.78 + 0.22 * Math.sin(now * 0.0042 + index);
      if(reachable && !cell.pieces?.length){
        const cx=x+s*.5,cy=y+s*.69,r=Math.max(2.2,s*.058)*pulseDot;
        ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r);ctx.lineTo(cx-r,cy);ctx.closePath();
        ctx.fillStyle=hot?"#fff7d6":gold;ctx.fill();ctx.strokeStyle="#4d3f1d";ctx.lineWidth=1;ctx.stroke();
      }
      ctx.restore();
    }
    drawFlag(color,x,y,s,deliveryCamp,time=0,isLeaderCamp=false) {
      const ctx=this.figures,flagUnit=Math.max(34,s);
      const wave = Math.sin((time || 0) * 0.0042 + x * 0.02) * 0.024;
      ctx.save();ctx.translate(x+s*.07,y+s*.17);ctx.scale(flagUnit,flagUnit);
      if (isLeaderCamp && !deliveryCamp) {
        ctx.save();ctx.translate(.08,-.23 + wave * 0.4);
        ctx.fillStyle="#ffe27a";ctx.strokeStyle="#4d3712";ctx.lineWidth=.02;
        ctx.beginPath();ctx.moveTo(-.09,.05);ctx.lineTo(-.10,-.05);ctx.lineTo(-.04,0);ctx.lineTo(0,-.07);ctx.lineTo(.04,0);ctx.lineTo(.10,-.05);ctx.lineTo(.09,.05);ctx.closePath();
        ctx.fill();ctx.stroke();ctx.restore();
      }
      if (deliveryCamp) {
        ctx.save();ctx.translate(0,-.23 + wave * 0.6);
        ctx.beginPath();ctx.moveTo(0,-.12);ctx.lineTo(.035,-.036);ctx.lineTo(.108,0);ctx.lineTo(.035,.033);
        ctx.lineTo(0,.12);ctx.lineTo(-.034,.034);ctx.lineTo(-.108,0);ctx.lineTo(-.034,-.034);ctx.closePath();
        ctx.fillStyle="#ffdd86";ctx.strokeStyle="#584219";ctx.lineWidth=.022;ctx.fill();ctx.stroke();ctx.restore();
      }
      ctx.beginPath();ctx.moveTo(0,-.19);ctx.lineTo(0,.34);ctx.strokeStyle="#271f16";ctx.lineWidth=.055;ctx.stroke();
      ctx.strokeStyle="#ddd1a2";ctx.lineWidth=.019;ctx.stroke();
      ctx.beginPath();ctx.moveTo(.006,-.16);ctx.quadraticCurveTo(.12,-.22 + wave,.31,-.13 - wave);
      ctx.lineTo(.235,-.022 + wave * 0.5);ctx.lineTo(.31,.075 - wave);ctx.quadraticCurveTo(.165,.015 + wave,.006,.071);ctx.closePath();
      ctx.fillStyle=color;ctx.fill();ctx.strokeStyle="#332e21";ctx.lineWidth=.022;ctx.stroke();ctx.restore();
    }
    drawCargo(cargo,x,y,s) {
      const ctx=this.figures, heart=cargo===3;
      if(cargo==='herb'){
        const r=Math.max(8,Math.min(24,s*.17));
        ctx.save();ctx.fillStyle="#2c4324";ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
        ctx.lineWidth=1.7;ctx.strokeStyle="#c9db87";ctx.stroke();
        const bag=this.image("assets/herb-bag.svg");if(bag)ctx.drawImage(bag,x-r,y-r,2*r,2*r);
        ctx.restore();return;
      }
      const radius=Math.max(5.5,Math.min(20,s*.141));
      ctx.save();ctx.translate(x,y);ctx.scale(radius,radius);
      ctx.beginPath();ctx.arc(0,0,1,0,2*Math.PI);
      ctx.fillStyle=heart?"#473419":"#17323a";ctx.fill();ctx.strokeStyle=heart?"#e5b95c":"#7ed7d9";ctx.lineWidth=.12;ctx.stroke();
      ctx.beginPath();ctx.moveTo(-.59,-.29);ctx.lineTo(-.26,-.69);ctx.lineTo(.30,-.69);ctx.lineTo(.60,-.28);ctx.lineTo(0,.72);ctx.closePath();
      ctx.fillStyle=heart?"#ffd46b":"#65dce8";ctx.fill();
      ctx.beginPath();ctx.moveTo(-.59,-.29);ctx.lineTo(-.19,-.22);ctx.lineTo(0,.72);ctx.closePath();
      ctx.fillStyle=heart?"#dca246":"#2894ba";ctx.fill();
      ctx.beginPath();ctx.moveTo(-.19,-.22);ctx.lineTo(.30,-.69);ctx.lineTo(.60,-.28);ctx.closePath();
      ctx.fillStyle=heart?"#fff3b2":"#d0fffe";ctx.fill();
      if(cargo===2){
        ctx.font="bold 1.03px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";
        ctx.strokeStyle="#152b2c";ctx.lineWidth=.23;ctx.strokeText("2",.74,.55);ctx.fillStyle="#effff5";ctx.fillText("2",.74,.55);
      }
      ctx.restore();
    }
    drawFigures(cell,x,y,s,step,time=0) {
      const ctx=this.figures, pieces=cell.pieces||[];
      ctx.save();
      const lead=pieces.find(p=>p.selected)||pieces[0];
      if(lead){
        const factor=lead.selected?1.13:1.03, edge=s*factor;
        const cx=x+s*.5+(step?.x||0),anchorY=y+s*.82+(step?.y||0);
        // Magical pulsing aura around hero when their special ability is ready or active
        if(lead.skillReady){
          const pulse = 0.5 + 0.5 * Math.sin(time * 0.0045);
          const auraColor = lead.skillColor || '#ffe49c';
          ctx.save();
          ctx.strokeStyle = auraColor;
          ctx.fillStyle = auraColor;
          ctx.shadowColor = auraColor;
          ctx.shadowBlur = Math.min(14, s * 0.14);
          ctx.globalAlpha = 0.35 + pulse * 0.35;
          ctx.lineWidth = Math.max(2, s * 0.028);
          ctx.beginPath();
          ctx.ellipse(cx, anchorY - s * 0.02, s * (0.31 + pulse * 0.05), s * (0.12 + pulse * 0.02), 0, 0, Math.PI * 2);
          ctx.stroke();
          // Orbiting magical sparkles
          for(let sp = 0; sp < 3; sp++){
            const ang = time * 0.0028 + sp * (Math.PI * 2 / 3);
            const sx = cx + Math.cos(ang) * s * 0.34;
            const sy = anchorY - s * 0.34 + Math.sin(ang * 1.4) * s * 0.12;
            const sr = Math.max(1.8, s * 0.032);
            ctx.beginPath();
            ctx.moveTo(sx, sy - sr * 1.4); ctx.lineTo(sx + sr * 0.7, sy);
            ctx.lineTo(sx, sy + sr * 1.4); ctx.lineTo(sx - sr * 0.7, sy);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
        // Skin cosmetic aura (golden crown sparks, frost diamonds, leaves, amethyst shards)
        if(lead.skinAura && !lead.skillReady){
          const spulse = 0.5 + 0.5 * Math.sin(time * 0.0036);
          const sc = lead.skinAura.color || '#ffe49c';
          ctx.save();
          ctx.strokeStyle = sc;
          ctx.fillStyle = sc;
          ctx.globalAlpha = 0.24 + spulse * 0.24;
          ctx.lineWidth = Math.max(1.5, s * 0.022);
          ctx.beginPath();
          ctx.ellipse(cx, anchorY - s * 0.02, s * (0.29 + spulse * 0.03), s * (0.105 + spulse * 0.015), 0, 0, Math.PI * 2);
          ctx.stroke();
          for(let sp = 0; sp < 2; sp++){
            const ang = time * 0.0022 + sp * Math.PI;
            const sx = cx + Math.cos(ang) * s * 0.31;
            const sy = anchorY - s * 0.42 + Math.sin(ang * 1.3) * s * 0.14;
            const sr = Math.max(1.6, s * 0.026);
            ctx.beginPath();
            ctx.moveTo(sx, sy - sr * 1.4); ctx.lineTo(sx + sr * 0.75, sy);
            ctx.lineTo(sx, sy + sr * 1.4); ctx.lineTo(sx - sr * 0.75, sy);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
        const character=this.image(lead.sprite);
        if(character || !this.gl){
          const hop = step?.hop || 0;
          const hopRatio = clamp(hop / Math.max(1, s * 0.35), 0, 1);
          const shScale = 1 - hopRatio * 0.32;
          // Directional sun/moon cast shadow + tight ambient occlusion under the carved stand
          const sunOffX = ((window.__mutalesyeAtmos?.phase ?? 0.35) - 0.5) * s * 0.14;
          ctx.beginPath();ctx.ellipse(cx+sunOffX,anchorY+s*.022,s*.33*shScale,s*.115*shScale,0,0,2*Math.PI);
          ctx.fillStyle="rgba(8,14,10,"+(0.34 - hopRatio * 0.16).toFixed(2)+")";ctx.fill();
          ctx.beginPath();ctx.ellipse(cx+s*.01,anchorY+s*.008,s*.27*shScale,s*.092*shScale,0,0,2*Math.PI);
          ctx.fillStyle="rgba(14,20,12,"+(0.56 - hopRatio * 0.24).toFixed(2)+")";ctx.fill();
          // Colored wooden pedestal base with subtle brushed bevel highlight
          ctx.beginPath();ctx.ellipse(cx,anchorY-s*.014-hop*0.35,s*.251,s*.086,0,0,2*Math.PI);
          ctx.fillStyle=lead.color||"#af9856";ctx.fill();
          ctx.strokeStyle=lead.selected?"#fff0b8":"rgba(34,32,20,.92)";ctx.lineWidth=Math.max(1.5,s*.029);ctx.stroke();
          ctx.beginPath();ctx.ellipse(cx,anchorY-s*.024-hop*0.35,s*.19,s*.048,0,Math.PI*1.12,Math.PI*1.88);
          ctx.strokeStyle="rgba(255,248,220,0.42)";ctx.lineWidth=Math.max(1,s*.014);ctx.stroke();
          if(character){
            const breathe = (lead.selected && !step && !this.compactMotion) ? (1 + Math.sin(time * 0.0034) * 0.014) : 1;
            const sy = (step?.squash || 1) * breathe;
            const sx = (step?.squash ? (2 - step.squash) : 1) / Math.sqrt(breathe);
            ctx.save();
            ctx.translate(cx, anchorY - hop);
            if(step?.tilt) ctx.rotate(step.tilt);
            ctx.scale(sx, sy);
            if(lead.skinFilter) ctx.filter=lead.skinFilter;
            ctx.drawImage(character,-edge*.5,-edge*.91,edge,edge);
            ctx.restore();
          }
          else {
            ctx.beginPath();ctx.arc(cx,anchorY-s*.23-hop,s*.22,0,Math.PI*2);ctx.fillStyle=lead.color||gold;ctx.fill();
            ctx.strokeStyle="#2c3324";ctx.lineWidth=Math.max(1,s*.03);ctx.stroke();
          }
        }
        if(pieces.length>1){
          const tx=x+s*.78,ty=y+s*.78;
          ctx.beginPath();ctx.arc(tx,ty,Math.max(5,s*.115),0,Math.PI*2);ctx.fillStyle="#243024";ctx.fill();ctx.strokeStyle=lead.color||gold;ctx.lineWidth=Math.max(1,s*.018);ctx.stroke();
          ctx.font="bold "+Math.max(8,s*.145)+"px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#fff4d8";ctx.fillText(String(pieces.length),tx,ty);
        }
        if(lead.cargo)this.drawCargo(lead.cargo,cx-s*.34,anchorY-s*.17-(step?.hop||0),s);
      }
      if(cell.revealed && cell.herbs){
        const cx=x+s*.23,cy=y+s*.25;
        this.drawCargo('herb',cx,cy,s*.88);
        if(cell.herbs>1){ctx.font="bold "+Math.max(9,s*.15)+"px system-ui";ctx.fillStyle="#fff1ca";ctx.strokeStyle="#163424";ctx.lineWidth=3;ctx.strokeText(cell.herbs,cx+s*.10,cy+s*.13);ctx.fillText(cell.herbs,cx+s*.10,cy+s*.13);}
      }
      if(cell.revealed && cell.crystal){
        const cx=x+s*.79,cy=y+s*.22, r=s*.12;
        if(!this.gl){
          ctx.beginPath();ctx.moveTo(cx,cy-r*1.2);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r*1.2);ctx.lineTo(cx-r,cy);ctx.closePath();
          ctx.fillStyle="#57d8ed";ctx.fill();ctx.strokeStyle="#244f51";ctx.lineWidth=Math.max(1,s*.02);ctx.stroke();
        }
        if(cell.crystal>1){
          ctx.font="bold "+Math.max(9,s*.175)+"px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";
          ctx.strokeStyle="#163030";ctx.lineWidth=Math.max(2,s*.044);ctx.strokeText(String(cell.crystal),cx,cy+s*.13);
          ctx.fillStyle="#e2ffff";ctx.fillText(String(cell.crystal),cx,cy+s*.13);
        }
      }
      ctx.restore();
    }
    pointerPosition(event) {
      const rect = this.wrap.getBoundingClientRect();
      return { x:event.clientX-rect.left, y:event.clientY-rect.top };
    }
    pick(point) {
      const grid = this.layout();
      if (!grid) return -1;
      const col = Math.floor((point.x-grid.left)/grid.unit), row = Math.floor((point.y-grid.top)/grid.unit);
      if (col<0 || row<0 || col>=this.model.cols || row>=this.model.rows) return -1;
      const index = row*this.model.cols+col;
      return this.model.cells[index] ? index : -1;
    }
    hoverAt(index) {
      if (this.hover===index)return;
      this.hover=index;
      this.wrap.style.cursor=this.drag?.moved ? "grabbing" :
        index>=0 && (this.reachable?.has(index) || this.model.cells[index]?.revealed) ? "pointer" : "grab";
      this.options.onHover?.(index);this.schedule();
    }
    focusCell(index,takeFocus=true) {
      if(!this.model?.cells[index])return;
      this.focus=index;this.keyboard=true;
      if(takeFocus && document.activeElement!==this.wrap)this.wrap.focus({preventScroll:true});
      const cell=this.model.cells[index], col=index%this.model.cols, row=Math.floor(index/this.model.cols);
      const openLbl = window.MutalesyeI18n?.t("openTile") || "Открытая клетка";
      const closedLbl = window.MutalesyeI18n?.t("closedTile") || "Закрытая клетка";
      const moveLbl = window.MutalesyeI18n?.t("boardCanMove") || "Можно пойти.";
      this.status.textContent=(names[col]||col+1)+(row+1)+". "+(cell.revealed||cell.campColor?cell.title||openLbl:closedLbl)+(this.reachable.has(index)?". "+moveLbl:".");
      const g=this.layout();
      if(g){
        const x=g.left+(col+.5)*g.unit,y=g.top+(row+.5)*g.unit;
        const gx=Math.min(g.width/2,g.unit*.69),gy=Math.min(g.height/2,g.unit*.75);
        const dx=x-clamp(x,g.l+gx,g.w-g.r-gx),dy=y-clamp(y,g.t+gy,g.h-g.b-gy);
        if(Math.abs(dx)+Math.abs(dy)>.1)this.setView(this.cx+dx/g.unit,this.cy+dy/g.unit,this.zoom,"free",false);
      }
      this.schedule();
    }
    zoomBy(factor,point) {
      if(!Number.isFinite(factor) || factor<=0)return;
      const g=this.layout();
      if(!g)return;
      this.motion=null;
      const origin=point || {x:g.sx,y:g.sy};
      const next=clamp(this.zoom*factor,1,this.maxZoom(g));
      const wx=(origin.x-g.left)/g.unit,wy=(origin.y-g.top)/g.unit;
      this.setView(wx-(origin.x-g.sx)/(g.fit*next),wy-(origin.y-g.sy)/(g.fit*next),next,"free",false);
    }
    resetView(animate=true) {
      if(this.model)this.setView(this.model.cols/2,this.model.rows/2,1,"overview",animate);
    }
    panPixels(dx,dy) {
      const g=this.layout();
      if(g)this.setView(this.cx-dx/g.unit,this.cy-dy/g.unit,this.zoom,"free",false);
    }
    wireControls() {
      const wrap=this.wrap,opt={signal:this.chrome.signal};
      wrap.style.cursor="grab";
      wrap.addEventListener("focus",()=>{
        if(!this.drag && this.model && this.focus>=0)this.focusCell(this.focus,false);
      },opt);
      wrap.addEventListener("blur",()=>{this.keyboard=false;this.schedule();},opt);
      const pair=()=>{
        const [a,b]=this.pointers.values();
        return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
      };
      wrap.addEventListener("pointerdown",event=>{
        if((event.button!==0 && event.button!==1) || this.pointers.size>=2 || !this.model)return;
        event.preventDefault();
        this.motion=null;this.keyboard=false;
        const p=this.pointerPosition(event);
        this.pointers.set(event.pointerId,p);
        if(this.pointers.size===1)this.drag={start:p,last:p,moved:event.button===1};
        else {this.drag.moved=true;this.pinch=pair();}
        wrap.setPointerCapture(event.pointerId);wrap.focus({preventScroll:true});
      },opt);
      wrap.addEventListener("pointermove",event=>{
        const p=this.pointerPosition(event);
        if(!this.pointers.has(event.pointerId) || !this.drag){
          if(event.pointerType!=="touch" && !this.drag)this.hoverAt(this.pick(p));return;
        }
        this.pointers.set(event.pointerId,p);
        if(this.pointers.size===2){
          const both=pair();
          if(this.pinch && this.pinch.d>1 && both.d>1){
            this.zoomBy(both.d/this.pinch.d,this.pinch);
            this.panPixels(both.x-this.pinch.x,both.y-this.pinch.y);
          }
          this.pinch=both; this.drag.moved=true;
        } else {
          const dist=Math.hypot(p.x-this.drag.start.x,p.y-this.drag.start.y);
          if(!this.drag.moved && dist>(event.pointerType==="touch"?8:5))this.drag.moved=true;
          if(this.drag.moved) this.panPixels(p.x-this.drag.last.x,p.y-this.drag.last.y);
        }
        if(this.drag.moved){this.hoverAt(-1);wrap.style.cursor="grabbing";}
        this.drag.last=p;
      },opt);
      const end=event=>{
        if(!this.pointers.has(event.pointerId))return;
        const p=this.pointerPosition(event),index=this.pick(p);
        const distance=Math.hypot(p.x-this.drag.start.x,p.y-this.drag.start.y);
        const activate=event.type==="pointerup" && this.pointers.size===1 && !this.drag.moved && distance<=(event.pointerType==="touch"?8:5) && index>=0;
        this.pointers.delete(event.pointerId);this.pinch=null;
        if(!this.pointers.size){this.drag=null;wrap.style.cursor="grab";}
        else if(this.drag){this.drag.last=this.pointers.values().next().value;this.drag.moved=true;}
        if(activate){this.focus=index;this.options.onCell?.(index);}
      };
      wrap.addEventListener("pointerup",end,opt);wrap.addEventListener("pointercancel",end,opt);
      wrap.addEventListener("lostpointercapture",end,opt);
      wrap.addEventListener("pointerleave",()=>this.hoverAt(-1),opt);
      wrap.addEventListener("wheel",event=>{
        if(!this.model)return;
        event.preventDefault();
        const mult=event.deltaMode===1?16:event.deltaMode===2?this.wrap.clientHeight:1;
        if(!event.ctrlKey && (event.shiftKey || Math.abs(event.deltaX)>Math.abs(event.deltaY)*.65)){
          this.panPixels(-(event.deltaX || event.deltaY)*mult,event.shiftKey ? 0 : -event.deltaY*mult);
        } else if(event.deltaY) {
          const exponent=clamp(-event.deltaY*mult*(event.ctrlKey?.012:.0027),-.65,.65);
          this.zoomBy(Math.exp(exponent),this.pointerPosition(event));
        }
      },{...opt,passive:false});
      wrap.addEventListener("keydown",event=>{
        if(!this.model)return;
        if(event.key==="+" || event.key==="=" || event.key==="-"){
          event.preventDefault();this.zoomBy(event.key==="-"?1/1.25:1.25);return;
        }
        if(event.key==="0"){event.preventDefault();this.resetView();return;}
        if(event.key==="Home"){event.preventDefault();this.focusHero();return;}
        let index=this.focus;
        if(!this.model.cells[index])index=this.model.cells[this.model.selectedIndex]?this.model.selectedIndex:this.model.cells.findIndex(Boolean);
        if(index<0)return;
        if(event.key==="Enter" || event.key===" "){event.preventDefault();if(!event.repeat)this.options.onCell?.(index);return;}
        const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[event.key];
        if(!delta)return;
        event.preventDefault();this.hoverAt(-1);
        let col=index%this.model.cols,row=Math.floor(index/this.model.cols);
        do{
          col+=delta[0];row+=delta[1];
          if(col<0||row<0||col>=this.model.cols||row>=this.model.rows)return;
          index=row*this.model.cols+col;
        }while(!this.model.cells[index]);
        this.focusCell(index);
      },opt);
      this.pieceCanvas.addEventListener("webglcontextlost",event=>{
        event.preventDefault();this.gl=null;this.wrap.dataset.renderer="canvas";this.pieceCanvas.style.visibility="hidden";this.schedule();
      },opt);
    }
    destroy() {
      this.dead=true;this.pauseLoop();this.chrome.abort();this.observer.disconnect();
      if(this.gl)this.gl.dispose();
      this.images.clear();this.wrap.remove();
    }
  }
  window.ForestBoard=ForestBoard;
})();
