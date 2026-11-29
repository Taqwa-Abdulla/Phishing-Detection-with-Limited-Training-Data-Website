function initQaChatBubbles() {
  const qaWrapper = document.getElementById("qaChatBubbles");
  if (!qaWrapper) return;

  qaWrapper.addEventListener("click", (e) => {
    const btn = e.target.closest(".qa-bubble-btn");
    if (!btn) return;

    const item = btn.closest(".qa-chat-item");
    const reply = item?.querySelector(".qa-reply");
    if (!reply) return;

    const isOpen = !reply.classList.contains("hidden");
    reply.classList.toggle("hidden", isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initQaChatBubbles();
});
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("calcCycleBox");
  if (!box) return;

  const stepEl = box.querySelector(".calc-step");
  const resultEl = box.querySelector(".calc-result");
  if (!stepEl || !resultEl) return;

  const SHOW_CALC_MS = 4500;   // time showing the calculation
  const SHOW_RESULT_MS = 6500; // time staying on the final result
  const FADE_MS = 220;         // matches CSS transition duration

  let showingResult = false;

  setInterval(() => {
    box.classList.add("is-fading");

    setTimeout(() => {
      showingResult = !showingResult;
      stepEl.style.display = showingResult ? "none" : "";
      resultEl.style.display = showingResult ? "" : "none";
      box.classList.remove("is-fading");
    }, FADE_MS);
  }, showingResult ? SHOW_RESULT_MS : SHOW_CALC_MS);
});

//collabs
function bindCollapsibleBanner(btnId, bodyId, chevronId, eventPrefix = "") {
  const btn = document.getElementById(btnId);
  const body = document.getElementById(bodyId);
  const chevron = document.getElementById(chevronId);
  if (!btn || !body) return null;

  function setCollapsedState(collapsed) {
    body.classList.toggle("is-collapsed", collapsed);
    btn.setAttribute("aria-expanded", String(!collapsed));
    if (chevron) {
      chevron.classList.toggle("is-flipped", collapsed);
    }
    if (eventPrefix) {
      btn.dispatchEvent(
        new CustomEvent(`${eventPrefix}:toggle`, {
          detail: { collapsed, expanded: !collapsed }
        })
      );
    }
  }

  btn.addEventListener("click", () => {
    const nextCollapsed = !body.classList.contains("is-collapsed");
    setCollapsedState(nextCollapsed);
  });

  return {
    collapse: () => setCollapsedState(true),
    expand: () => setCollapsedState(false),
    toggle: () => setCollapsedState(!body.classList.contains("is-collapsed")),
    isCollapsed: () => body.classList.contains("is-collapsed")
  };
}
function bindCollapsibleBanner(btnId, bodyId, chevronId, eventPrefix = "") {
  const btn = document.getElementById(btnId);
  const body = document.getElementById(bodyId);
  const chevron = document.getElementById(chevronId);
  if (!btn || !body) return null;

  function setCollapsedState(collapsed) {
    body.classList.toggle("is-collapsed", collapsed);
    btn.setAttribute("aria-expanded", String(!collapsed));
    if (chevron) {
      chevron.classList.toggle("is-flipped", collapsed);
    }
    if (eventPrefix) {
      btn.dispatchEvent(
        new CustomEvent(`${eventPrefix}:toggle`, {
          detail: { collapsed, expanded: !collapsed }
        })
      );
    }
  }

  btn.addEventListener("click", () => {
    const nextCollapsed = !body.classList.contains("is-collapsed");
    setCollapsedState(nextCollapsed);
  });

  return {
    collapse: () => setCollapsedState(true),
    expand: () => setCollapsedState(false),
    toggle: () => setCollapsedState(!body.classList.contains("is-collapsed")),
    isCollapsed: () => body.classList.contains("is-collapsed")
  };
}

document.addEventListener("DOMContentLoaded", () => {
  window.capabilitiesSection = bindCollapsibleBanner(
    "aloneToggleBtn",
    "aloneBody",
    "aloneChevron",
    "alone"
  );
  
});
document.addEventListener("DOMContentLoaded", () => {
  window.capabilitiesSection = bindCollapsibleBanner(
    "hybridToggleBtn",
    "hybridBody",
    "hybridChevron",
    "hybrid"
  );});
  document.addEventListener("DOMContentLoaded", () => {
  window.capabilitiesSection = bindCollapsibleBanner(
    "prosConsToggleBtn",
    "prosConsBody",
    "prosConsChevron",
    "prosCons"
  );});
  document.addEventListener("DOMContentLoaded", () => {
  window.capabilitiesSection = bindCollapsibleBanner(
    "qaSectionToggleBtn",
    "qaSectionBody",
    "qaSectionChevron",
    "qaSection"
  );});
  //SVM
  (function () {
    const canvas = document.getElementById("svmCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Logical coordinate space (800 x 800) scaled crisply via devicePixelRatio
    const SIZE = 800;

    // Optimal bisector between Blue SV (336, 336) and Red SV (464, 464)
    const M = { x: 400, y: 400 };
    const INV_SQRT2 = Math.SQRT1_2;
    const U = { x: INV_SQRT2, y: -INV_SQRT2 };
    const N = { x: -INV_SQRT2, y: -INV_SQRT2 };

    const HALF_MARGIN = 64 * Math.SQRT2;
    const LINE_HALF_LEN = 330;

    const BLUE_POINTS = [
      { x: 336, y: 336, isSV: true, dx: 0, dy: 0 },
      { x: 185, y: 175, isSV: false, dx: -36, dy: 42 },
      { x: 245, y: 140, isSV: false, dx: 48, dy: -28 },
      { x: 315, y: 165, isSV: false, dx: -44, dy: -32 },
      { x: 155, y: 245, isSV: false, dx: 38, dy: 46 },
      { x: 225, y: 225, isSV: false, dx: -42, dy: -35 },
      { x: 290, y: 235, isSV: false, dx: 34, dy: -44 },
      { x: 180, y: 315, isSV: false, dx: -28, dy: -48 },
      { x: 255, y: 295, isSV: false, dx: -46, dy: 26 },
      { x: 365, y: 215, isSV: false, dx: -38, dy: -36 }
    ];

    const RED_POINTS = [
      { x: 464, y: 464, isSV: true, dx: 0, dy: 0 },
      { x: 545, y: 435, isSV: false, dx: 44, dy: -32 },
      { x: 615, y: 485, isSV: false, dx: -36, dy: 46 },
      { x: 515, y: 530, isSV: false, dx: 48, dy: 34 },
      { x: 580, y: 555, isSV: false, dx: -42, dy: -38 },
      { x: 645, y: 565, isSV: false, dx: -34, dy: 44 },
      { x: 445, y: 565, isSV: false, dx: 38, dy: 48 },
      { x: 525, y: 615, isSV: false, dx: 46, dy: -28 },
      { x: 605, y: 635, isSV: false, dx: -48, dy: -34 },
      { x: 485, y: 660, isSV: false, dx: 42, dy: -40 }
    ];

    const LOOP_DURATION = 8000;

    function clamp01(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeOutBack(t) {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }

    function computeMaxMarginForAngle(theta) {
      const nx = Math.sin(theta);
      const ny = -Math.cos(theta);
      let minBlue = Infinity;
      let minRed = Infinity;

      for (let i = 0; i < BLUE_POINTS.length; i++) {
        const d = (BLUE_POINTS[i].x - M.x) * nx + (BLUE_POINTS[i].y - M.y) * ny;
        if (d < minBlue) minBlue = d;
      }
      for (let i = 0; i < RED_POINTS.length; i++) {
        const d = -((RED_POINTS[i].x - M.x) * nx + (RED_POINTS[i].y - M.y) * ny);
        if (d < minRed) minRed = d;
      }
      return Math.max(8, Math.min(minBlue, minRed));
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return true;
    }

    function drawLineSegment(cx, cy, ux, uy, halfLen, color, width, dash, alpha) {
      if (alpha <= 0.002 || halfLen <= 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      ctx.moveTo(cx - ux * halfLen, cy - uy * halfLen);
      ctx.lineTo(cx + ux * halfLen, cy + uy * halfLen);
      ctx.stroke();
      ctx.restore();
    }

    function drawStreetBand(cx, cy, ux, uy, nx, ny, halfLen, halfWidth, fillStyle, alpha) {
      if (alpha <= 0.002 || halfWidth <= 0.1) return;
      const p1x = cx - ux * halfLen + nx * halfWidth;
      const p1y = cy - uy * halfLen + ny * halfWidth;
      const p2x = cx + ux * halfLen + nx * halfWidth;
      const p2y = cy + uy * halfLen + ny * halfWidth;
      const p3x = cx + ux * halfLen - nx * halfWidth;
      const p3y = cy + uy * halfLen - ny * halfWidth;
      const p4x = cx - ux * halfLen - nx * halfWidth;
      const p4y = cy - uy * halfLen - ny * halfWidth;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(p1x, p1y);
      ctx.lineTo(p2x, p2y);
      ctx.lineTo(p3x, p3y);
      ctx.lineTo(p4x, p4y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawAxes(alpha) {
      if (alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#64748b";
      ctx.fillStyle = "#64748b";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(76, 724);
      ctx.lineTo(76, 78);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(76, 58);
      ctx.lineTo(67, 82);
      ctx.lineTo(85, 82);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(76, 724);
      ctx.lineTo(722, 724);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(742, 724);
      ctx.lineTo(718, 715);
      ctx.lineTo(718, 733);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function render(elapsedMs) {
      // Skip rendering while hidden inside a collapsed banner or display:none container
      if (canvas.offsetParent === null) return;
      if (!resizeCanvas()) return;

      const scale = Math.min(canvas.width, canvas.height) / SIZE;
      const offsetX = (canvas.width - SIZE * scale) * 0.5;
      const offsetY = (canvas.height - SIZE * scale) * 0.5;

      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      const t = elapsedMs % LOOP_DURATION;
      const fadeOutT = clamp01((t - 6800) / 1050);
      const fadeOutEase = easeInOutCubic(fadeOutT);
      const overlayFade = 1 - fadeOutEase;

      drawAxes(0.75);

      const OPT_ANGLE = -Math.PI / 4;

      if (t < 2350) {
        const p1 = clamp01(t / 2200);
        const fadeIn = easeOutCubic(clamp01(t / 260));
        const handoffFade = 1 - easeInOutCubic(clamp01((t - 1950) / 400));
        const alpha = fadeIn * handoffFade;

        const decay = Math.pow(1 - p1, 1.85);
        const sweepAngle = OPT_ANGLE + Math.sin(p1 * Math.PI * 3.5) * 0.52 * decay;
        const ux = Math.cos(sweepAngle);
        const uy = Math.sin(sweepAngle);
        const nx = Math.sin(sweepAngle);
        const ny = -Math.cos(sweepAngle);
        const candMargin = computeMaxMarginForAngle(sweepAngle);

        const trailAngle = OPT_ANGLE - 0.36 * decay;
        drawLineSegment(
          M.x,
          M.y,
          Math.cos(trailAngle),
          Math.sin(trailAngle),
          LINE_HALF_LEN - 20,
          "#cbd5e1",
          1.6,
          [5, 6],
          alpha * 0.45 * decay
        );

        drawStreetBand(M.x, M.y, ux, uy, nx, ny, LINE_HALF_LEN - 10, candMargin, "#f1f5f9", alpha * 0.75);
        drawLineSegment(
          M.x + nx * candMargin,
          M.y + ny * candMargin,
          ux,
          uy,
          LINE_HALF_LEN - 10,
          "#94a3b8",
          1.8,
          [6, 6],
          alpha * 0.65
        );
        drawLineSegment(
          M.x - nx * candMargin,
          M.y - ny * candMargin,
          ux,
          uy,
          LINE_HALF_LEN - 10,
          "#94a3b8",
          1.8,
          [6, 6],
          alpha * 0.65
        );

        drawLineSegment(M.x, M.y, ux, uy, LINE_HALF_LEN, "#64748b", 2.4, [8, 6], alpha * 0.9);
      }

      if (t >= 2050) {
        const lockT = easeOutCubic(clamp01((t - 2050) / 450));
        const expandT = easeInOutCubic(clamp01((t - 2450) / 1150));
        const ringT = clamp01((t - 3450) / 550);
        const currentMargin = HALF_MARGIN * expandT;

        drawStreetBand(
          M.x,
          M.y,
          U.x,
          U.y,
          N.x,
          N.y,
          LINE_HALF_LEN,
          currentMargin,
          "#f1f5f9",
          0.95 * overlayFade * clamp01(expandT * 2.5)
        );

        const marginAlpha = 0.85 * overlayFade * clamp01((t - 2400) / 250);
        drawLineSegment(
          M.x + N.x * currentMargin,
          M.y + N.y * currentMargin,
          U.x,
          U.y,
          LINE_HALF_LEN,
          "#64748b",
          2.1,
          [8, 7],
          marginAlpha
        );
        drawLineSegment(
          M.x - N.x * currentMargin,
          M.y - N.y * currentMargin,
          U.x,
          U.y,
          LINE_HALF_LEN,
          "#64748b",
          2.1,
          [8, 7],
          marginAlpha
        );

        if (expandT > 0.02) {
          const tickAlpha = 0.72 * overlayFade * clamp01((expandT - 0.15) / 0.85);

          drawLineSegment(
            M.x + N.x * (currentMargin * 0.5),
            M.y + N.y * (currentMargin * 0.5),
            N.x,
            N.y,
            currentMargin * 0.5,
            "#3b7ddd",
            1.9,
            [4, 4],
            tickAlpha
          );

          drawLineSegment(
            M.x - N.x * (currentMargin * 0.5),
            M.y - N.y * (currentMargin * 0.5),
            N.x,
            N.y,
            currentMargin * 0.5,
            "#ef4444",
            1.9,
            [4, 4],
            tickAlpha
          );

          if (ringT > 0) {
            const sq = 9 * easeOutCubic(ringT);
            ctx.save();
            ctx.globalAlpha = 0.55 * overlayFade * ringT;
            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.moveTo(M.x + N.x * sq, M.y + N.y * sq);
            ctx.lineTo(M.x + (N.x + U.x) * sq, M.y + (N.y + U.y) * sq);
            ctx.lineTo(M.x + U.x * sq, M.y + U.y * sq);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(M.x - N.x * sq, M.y - N.y * sq);
            ctx.lineTo(M.x - (N.x + U.x) * sq, M.y - (N.y + U.y) * sq);
            ctx.lineTo(M.x - U.x * sq, M.y - U.y * sq);
            ctx.stroke();
            ctx.restore();
          }
        }

        drawLineSegment(
          M.x,
          M.y,
          U.x,
          U.y,
          LINE_HALF_LEN * (0.85 + 0.15 * lockT),
          "#1e293b",
          3.0,
          [],
          lockT * overlayFade
        );

        if (ringT > 0) {
          const ringScale = easeOutBack(ringT);
          const pulse = 1 + 0.06 * Math.sin(((t - 3450) / 1000) * Math.PI * 2);
          const svList = [
            { pt: BLUE_POINTS[0], color: "#3b7ddd" },
            { pt: RED_POINTS[0], color: "#ef4444" }
          ];

          for (let i = 0; i < svList.length; i++) {
            const { pt, color } = svList[i];
            ctx.save();

            ctx.globalAlpha = 0.92 * ringT * overlayFade;
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 19.5 * ringScale, 0, Math.PI * 2);
            ctx.stroke();

            ctx.globalAlpha = 0.42 * ringT * overlayFade;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 26.5 * ringScale * pulse, 0, Math.PI * 2);
            ctx.stroke();

            ctx.restore();
          }
        }
      }

      const driftOut = easeInOutCubic(clamp01((t - 4500) / 1150));
      const driftBack = easeInOutCubic(clamp01((t - 6200) / 1550));
      const driftFactor = clamp01(driftOut - driftBack);

      for (let i = 0; i < BLUE_POINTS.length; i++) {
        const p = BLUE_POINTS[i];
        const px = p.x + (p.isSV ? 0 : p.dx * driftFactor);
        const py = p.y + (p.isSV ? 0 : p.dy * driftFactor);

        ctx.save();
        ctx.fillStyle = "#3b7ddd";
        ctx.beginPath();
        ctx.arc(px, py, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = 0; i < RED_POINTS.length; i++) {
        const p = RED_POINTS[i];
        const px = p.x + (p.isSV ? 0 : p.dx * driftFactor);
        const py = p.y + (p.isSV ? 0 : p.dy * driftFactor);

        ctx.save();
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(px, py, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    let startTime = null;
    function loop(now) {
      if (startTime === null) startTime = now;
      render(now - startTime);
      requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(loop);
  })();
  //XGBoost
  (function () {
    const canvas = document.getElementById("xgbCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 800;

    const PLOT = {
      left: 76,
      right: 722,
      top: 84,
      bottom: 724
    };

    const X1 = 310;
    const X2 = 455;
    const X3 = 585;

    const Y1 = 490;
    const Y2 = 345;
    const Y3 = 215;

    const BLUE_POINTS = [
      { x: 145, y: 165, stage: 1 },
      { x: 215, y: 140, stage: 1 },
      { x: 285, y: 175, stage: 1 },
      { x: 135, y: 245, stage: 1 },
      { x: 195, y: 225, stage: 1 },
      { x: 265, y: 255, stage: 1 },
      { x: 155, y: 335, stage: 1 },
      { x: 225, y: 315, stage: 1 },
      { x: 278, y: 385, stage: 1 },
      { x: 145, y: 425, stage: 1 },
      { x: 220, y: 445, stage: 1 },

      { x: 365, y: 145, stage: 1 },
      { x: 435, y: 175, stage: 1 },
      { x: 515, y: 145, stage: 1 },
      { x: 552, y: 185, stage: 1 },

      { x: 355, y: 275, stage: 1 },
      { x: 418, y: 255, stage: 1 },
      { x: 350, y: 395, stage: 3 },
      { x: 415, y: 425, stage: 3 },
      { x: 395, y: 462, stage: 3 },

      { x: 155, y: 540, stage: 2 },
      { x: 225, y: 530, stage: 2 },
      { x: 272, y: 575, stage: 2 },
      { x: 175, y: 625, stage: 2 },
      { x: 255, y: 655, stage: 2 }
    ];

    const RED_POINTS = [
      { x: 365, y: 545, stage: 1 },
      { x: 445, y: 530, stage: 1 },
      { x: 525, y: 550, stage: 1 },
      { x: 615, y: 525, stage: 1 },
      { x: 355, y: 625, stage: 1 },
      { x: 430, y: 645, stage: 1 },
      { x: 510, y: 620, stage: 1 },
      { x: 595, y: 640, stage: 1 },
      { x: 665, y: 590, stage: 1 },

      { x: 495, y: 390, stage: 2 },
      { x: 565, y: 380, stage: 2 },
      { x: 645, y: 410, stage: 2 },
      { x: 490, y: 455, stage: 2 },
      { x: 575, y: 460, stage: 2 },
      { x: 655, y: 468, stage: 2 },

      { x: 615, y: 255, stage: 3 },
      { x: 668, y: 245, stage: 3 },
      { x: 612, y: 312, stage: 3 },
      { x: 672, y: 318, stage: 3 }
    ];

    const LOOP_DURATION = 8500;

    function clamp01(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeOutBack(t) {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return true;
    }

    function drawAxes(alpha) {
      if (alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#555555";
      ctx.fillStyle = "#555555";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.bottom);
      ctx.lineTo(PLOT.left, 78);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(PLOT.left, 58);
      ctx.lineTo(PLOT.left - 9, 82);
      ctx.lineTo(PLOT.left + 9, 82);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.bottom);
      ctx.lineTo(PLOT.right, PLOT.bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(PLOT.right + 20, PLOT.bottom);
      ctx.lineTo(PLOT.right - 4, PLOT.bottom - 9);
      ctx.lineTo(PLOT.right - 4, PLOT.bottom + 9);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawMiniTreeEnsemble(t1Active, t2Active, t3Active, ensemblePulse, globalFade) {
      if (globalFade <= 0.002) return;

      const trees = [
        { cx: 525, cy: 52, active: t1Active, phaseOffset: 0 },
        { cx: 615, cy: 52, active: t2Active, phaseOffset: 0.33 },
        { cx: 705, cy: 52, active: t3Active, phaseOffset: 0.66 }
      ];

      ctx.save();

      const connectors = [
        { x: 570, y: 66, progress: t2Active },
        { x: 660, y: 66, progress: t3Active }
      ];

      for (let i = 0; i < connectors.length; i++) {
        const c = connectors[i];
        const alpha = (0.16 + 0.64 * c.progress) * globalFade;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = c.progress > 0.1 ? "#444444" : "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(c.x - 6, c.y);
        ctx.lineTo(c.x + 6, c.y);
        ctx.moveTo(c.x, c.y - 6);
        ctx.lineTo(c.x, c.y + 6);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < trees.length; i++) {
        const tr = trees[i];
        const act = tr.active;

        const wave =
          ensemblePulse > 0
            ? Math.max(0, Math.sin((ensemblePulse * Math.PI * 2) - tr.phaseOffset * Math.PI)) *
              Math.sin(ensemblePulse * Math.PI)
            : 0;

        const treeScale = 1 + 0.08 * Math.sin(act * Math.PI) + 0.09 * wave;
        const baseAlpha = (0.24 + 0.76 * act) * globalFade;

        ctx.save();
        ctx.translate(tr.cx, tr.cy + 14);
        ctx.scale(treeScale, treeScale);
        ctx.globalAlpha = baseAlpha;

        const root = { x: 0, y: -14 };
        const leftChild = { x: -13, y: 2 };
        const rightChild = { x: 13, y: 2 };
        const leafL = { x: 5, y: 17 };
        const leafR = { x: 21, y: 17 };

        const edgeColor = act > 0.15 ? "#444444" : "#cbd5e1";
        ctx.strokeStyle = edgeColor;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(root.x, root.y);
        ctx.lineTo(leftChild.x, leftChild.y);
        ctx.moveTo(root.x, root.y);
        ctx.lineTo(rightChild.x, rightChild.y);
        ctx.moveTo(rightChild.x, rightChild.y);
        ctx.lineTo(leafL.x, leafL.y);
        ctx.moveTo(rightChild.x, rightChild.y);
        ctx.lineTo(leafR.x, leafR.y);
        ctx.stroke();

        if (act > 0.05 || wave > 0.05) {
          ctx.save();
          ctx.globalAlpha = (0.14 * act + 0.24 * wave) * globalFade;
          ctx.fillStyle = "#3b7ddd";
          ctx.beginPath();
          ctx.arc(0, 2, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.fillStyle = act > 0.15 ? "#444444" : "#cbd5e1";
        ctx.beginPath();
        ctx.arc(root.x, root.y, 3.6, 0, Math.PI * 2);
        ctx.arc(rightChild.x, rightChild.y, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = act > 0.15 ? "#3b7ddd" : "#cbd5e1";
        ctx.beginPath();
        ctx.arc(leftChild.x, leftChild.y, 3.6, 0, Math.PI * 2);
        ctx.arc(leafL.x, leafL.y, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = act > 0.15 ? "#ef4444" : "#cbd5e1";
        ctx.beginPath();
        ctx.arc(leafR.x, leafR.y, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();
    }

    function drawDecisionRegions(p1, p2, p3, alpha) {
      if (alpha <= 0.002 || p1 <= 0.001) return;

      const yLeft = Y1 + (PLOT.bottom - Y1) * p2;
      const yMid = Y1 + (Y2 - Y1) * p2;
      const yRight = yMid + (Y3 - Y2) * p3;

      const blueTint = "rgba(59, 125, 221, 0.075)";
      const redTint = "rgba(239, 68, 68, 0.075)";

      ctx.save();
      ctx.globalAlpha = alpha * p1;

      ctx.fillStyle = blueTint;
      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.top);
      ctx.lineTo(PLOT.right, PLOT.top);
      ctx.lineTo(PLOT.right, yRight);
      ctx.lineTo(X3, yRight);
      ctx.lineTo(X3, yMid);
      ctx.lineTo(X2, yMid);
      ctx.lineTo(X2, Y1);
      ctx.lineTo(X1, Y1);
      ctx.lineTo(X1, yLeft);
      ctx.lineTo(PLOT.left, yLeft);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = redTint;
      ctx.beginPath();
      ctx.moveTo(PLOT.left, yLeft);
      ctx.lineTo(X1, yLeft);
      ctx.lineTo(X1, Y1);
      ctx.lineTo(X2, Y1);
      ctx.lineTo(X2, yMid);
      ctx.lineTo(X3, yMid);
      ctx.lineTo(X3, yRight);
      ctx.lineTo(PLOT.right, yRight);
      ctx.lineTo(PLOT.right, PLOT.bottom);
      ctx.lineTo(PLOT.left, PLOT.bottom);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function traceStaircasePath(yLeft, yMid, yRight) {
      ctx.beginPath();
      ctx.moveTo(PLOT.left, yLeft);
      ctx.lineTo(X1, yLeft);
      ctx.lineTo(X1, Y1);
      ctx.lineTo(X2, Y1);
      ctx.lineTo(X2, yMid);
      ctx.lineTo(X3, yMid);
      ctx.lineTo(X3, yRight);
      ctx.lineTo(PLOT.right, yRight);
    }

    function drawDecisionBoundaries(p1, p2, p3, solidBlend, ensemblePulse, alpha) {
      if (alpha <= 0.002 || p1 <= 0.001) return;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const auxAlpha = alpha * (0.48 - 0.22 * solidBlend);
      if (auxAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = auxAlpha;
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);

        if (p2 > 0.01) {
          ctx.beginPath();
          ctx.moveTo(PLOT.left, Y1);
          ctx.lineTo(PLOT.left + (X1 - PLOT.left) * p2, Y1);
          ctx.moveTo(X2, Y1);
          ctx.lineTo(X2 + (PLOT.right - X2) * p2, Y1);
          ctx.stroke();
        }

        if (p2 > 0.01) {
          ctx.beginPath();
          ctx.moveTo(X1, Y1);
          ctx.lineTo(X1, Y1 - (Y1 - PLOT.top) * 0.25 * p2);
          ctx.moveTo(X2, Y2);
          ctx.lineTo(X2, Y2 - (Y2 - PLOT.top) * 0.25 * p2);
          ctx.stroke();
        }

        if (p3 > 0.01) {
          ctx.beginPath();
          ctx.moveTo(X3, Y3);
          ctx.lineTo(X3, Y3 - (Y3 - PLOT.top) * 0.35 * p3);
          ctx.stroke();
        }

        ctx.restore();
      }

      const yLeft = Y1 + (PLOT.bottom - Y1) * p2;
      const yMid = Y1 + (Y2 - Y1) * p2;
      const yRight = yMid + (Y3 - Y2) * p3;

      if (p1 < 1 && p2 <= 0.001) {
        const endX = PLOT.left + (PLOT.right - PLOT.left) * p1;
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = "#555555";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(PLOT.left, Y1);
        ctx.lineTo(endX, Y1);
        ctx.stroke();
        ctx.restore();
        ctx.restore();
        return;
      }

      const dashedAlpha = alpha * (1 - solidBlend) * 0.85;
      if (dashedAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = dashedAlpha;
        ctx.strokeStyle = "#555555";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([8, 6]);
        traceStaircasePath(yLeft, yMid, yRight);
        ctx.stroke();
        ctx.restore();
      }

      if (solidBlend > 0.01) {
        const pulseWidth = ensemblePulse > 0 ? 1.2 * Math.sin(ensemblePulse * Math.PI) : 0;

        if (pulseWidth > 0.05) {
          ctx.save();
          ctx.globalAlpha = alpha * 0.16 * Math.sin(ensemblePulse * Math.PI);
          ctx.strokeStyle = "#3b7ddd";
          ctx.lineWidth = 8;
          traceStaircasePath(yLeft, yMid, yRight);
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.globalAlpha = alpha * solidBlend;
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 3.0 + pulseWidth;
        ctx.setLineDash([]);
        traceStaircasePath(yLeft, yMid, yRight);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    function drawPointsAndResiduals(t, stage1On, stage2On, stage3On, fadeOutAlpha) {
      const pulse = 1 + 0.08 * Math.sin((t / 420) * Math.PI * 2);

      const s2Ring = clamp01(stage1On - stage2On * 1.15) * fadeOutAlpha;
      const s3Ring = clamp01(stage1On - stage3On * 1.15) * fadeOutAlpha;

      function renderGroup(points, fillColor, ringColor) {
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          let ringStrength = 0;
          if (p.stage === 2) ringStrength = s2Ring;
          else if (p.stage === 3) ringStrength = s3Ring;

          if (ringStrength > 0.01) {
            const rScale = easeOutBack(clamp01(ringStrength * 1.25));
            ctx.save();
            ctx.globalAlpha = 0.88 * ringStrength;
            ctx.strokeStyle = ringColor;
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 19.5 * rScale * pulse, 0, Math.PI * 2);
            ctx.stroke();

            ctx.globalAlpha = 0.34 * ringStrength;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 25.5 * rScale * pulse, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          ctx.save();
          ctx.fillStyle = fillColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 12.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      renderGroup(BLUE_POINTS, "#3b7ddd", "#3b7ddd");
      renderGroup(RED_POINTS, "#ef4444", "#ef4444");
    }

    function render(elapsedMs) {
      if (canvas.offsetParent === null) return;
      if (!resizeCanvas()) return;

      const viewScale = Math.min(canvas.width, canvas.height) / SIZE;
      const offsetX = (canvas.width - SIZE * viewScale) * 0.5;
      const offsetY = (canvas.height - SIZE * viewScale) * 0.5;

      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.translate(offsetX, offsetY);
      ctx.scale(viewScale, viewScale);

      const t = elapsedMs % LOOP_DURATION;

      const resetT = clamp01((t - 7300) / 1100);
      const globalFade = 1 - easeInOutCubic(resetT);

      const t1Tree = easeOutCubic(clamp01(t / 450));
      const p1 = easeInOutCubic(clamp01((t - 220) / 1150));

      const t2Tree = easeOutCubic(clamp01((t - 1800) / 480));
      const p2 = easeInOutCubic(clamp01((t - 2100) / 1200));

      const t3Tree = easeOutCubic(clamp01((t - 3800) / 480));
      const p3 = easeInOutCubic(clamp01((t - 4100) / 1150));
      const solidBlend = easeInOutCubic(clamp01((t - 4950) / 750));

      const ensemblePulse = clamp01((t - 5800) / 1450);

      drawDecisionRegions(p1, p2, p3, globalFade);
      drawAxes(0.88);
      drawDecisionBoundaries(p1, p2, p3, solidBlend, ensemblePulse, globalFade);
      drawPointsAndResiduals(t, p1, p2, p3, globalFade);
      drawMiniTreeEnsemble(t1Tree, t2Tree, t3Tree, ensemblePulse, globalFade);

      ctx.restore();
    }

    let startTime = null;
    function loop(now) {
      if (startTime === null) startTime = now;
      render(now - startTime);
      requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(loop);
  })();
  //proto N
  (function () {
    const canvas = document.getElementById("protoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 800;

    const PLOT = {
      left: 76,
      right: 722,
      top: 84,
      bottom: 724
    };

    const BLUE_SUPPORT = [
      { x: 185, y: 205 },
      { x: 315, y: 175 },
      { x: 220, y: 325 }
    ];

    const RED_SUPPORT = [
      { x: 565, y: 465 },
      { x: 465, y: 585 },
      { x: 625, y: 600 }
    ];

    function computeCentroid(pts) {
      let sx = 0;
      let sy = 0;
      for (let i = 0; i < pts.length; i++) {
        sx += pts[i].x;
        sy += pts[i].y;
      }
      return { x: sx / pts.length, y: sy / pts.length };
    }

    const BLUE_PROTO = computeCentroid(BLUE_SUPPORT);
    const RED_PROTO = computeCentroid(RED_SUPPORT);

    const MID = {
      x: (BLUE_PROTO.x + RED_PROTO.x) * 0.5,
      y: (BLUE_PROTO.y + RED_PROTO.y) * 0.5
    };
    const DX = RED_PROTO.x - BLUE_PROTO.x;
    const DY = RED_PROTO.y - BLUE_PROTO.y;
    const DIST_PROTOS = Math.hypot(DX, DY);
    const NX = DX / DIST_PROTOS;
    const NY = DY / DIST_PROTOS;
    const TX = NY;
    const TY = -NX;

    const EPISODES = [
      {
        queryStart: { x: 332, y: 382 },
        targetProto: BLUE_PROTO,
        otherProto: RED_PROTO,
        winColor: "#3b7ddd",
        winRgb: [59, 125, 221]
      },
      {
        queryStart: { x: 468, y: 412 },
        targetProto: RED_PROTO,
        otherProto: BLUE_PROTO,
        winColor: "#ef4444",
        winRgb: [239, 68, 68]
      }
    ];

    const LOOP_DURATION = 8500;

    function clamp01(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function easeOutBack(t) {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function mixColor(rgbA, rgbB, t) {
      const r = Math.round(lerp(rgbA[0], rgbB[0], t));
      const g = Math.round(lerp(rgbA[1], rgbB[1], t));
      const b = Math.round(lerp(rgbA[2], rgbB[2], t));
      return "rgb(" + r + "," + g + "," + b + ")";
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return true;
    }

    function drawAxes(alpha) {
      if (alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#555555";
      ctx.fillStyle = "#555555";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.bottom);
      ctx.lineTo(PLOT.left, 78);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(PLOT.left, 58);
      ctx.lineTo(PLOT.left - 9, 82);
      ctx.lineTo(PLOT.left + 9, 82);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.bottom);
      ctx.lineTo(PLOT.right, PLOT.bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(PLOT.right + 20, PLOT.bottom);
      ctx.lineTo(PLOT.right - 4, PLOT.bottom - 9);
      ctx.lineTo(PLOT.right - 4, PLOT.bottom + 9);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawVoronoiBisector(progress, alpha) {
      if (alpha <= 0.002 || progress <= 0.002) return;
      const halfLen = 295 * progress;

      ctx.save();
      ctx.globalAlpha = 0.42 * alpha * progress;
      ctx.strokeStyle = "#444444";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([7, 7]);
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(MID.x - TX * halfLen, MID.y - TY * halfLen);
      ctx.lineTo(MID.x + TX * halfLen, MID.y + TY * halfLen);
      ctx.stroke();

      const tick = 7 * progress;
      ctx.setLineDash([]);
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.28 * alpha * progress;
      ctx.beginPath();
      ctx.moveTo(MID.x - NX * tick, MID.y - NY * tick);
      ctx.lineTo(MID.x + NX * tick, MID.y + NY * tick);
      ctx.stroke();

      ctx.restore();
    }

    function drawCentroidConvergence(points, proto, progress, color, alpha) {
      if (alpha <= 0.002 || progress <= 0.002) return;

      ctx.save();
      ctx.globalAlpha = 0.62 * alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.lineCap = "round";

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const ex = lerp(p.x, proto.x, progress);
        const ey = lerp(p.y, proto.y, progress);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawPrototype(proto, appear, ripple, color, alpha) {
      if (alpha <= 0.002 || appear <= 0.002) return;

      const s = easeOutBack(appear);
      ctx.save();
      ctx.translate(proto.x, proto.y);

      if (ripple > 0.002) {
        const rRadius = 21 + 26 * ripple;
        ctx.save();
        ctx.globalAlpha = 0.45 * (1 - ripple) * alpha;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, rRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.scale(s, s);
      ctx.globalAlpha = alpha;

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-21, 0);
      ctx.lineTo(-12, 0);
      ctx.moveTo(12, 0);
      ctx.lineTo(21, 0);
      ctx.moveTo(0, -21);
      ctx.lineTo(0, -12);
      ctx.moveTo(0, 12);
      ctx.lineTo(0, 21);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -7.5);
      ctx.lineTo(7.5, 0);
      ctx.lineTo(0, 7.5);
      ctx.lineTo(-7.5, 0);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawSupportDots(points, color, t, staggerOffset, alpha) {
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const localT = clamp01((t - (staggerOffset + i * 160)) / 520);
        if (localT <= 0.002) continue;

        const s = easeOutBack(localT);
        ctx.save();
        ctx.globalAlpha = alpha * clamp01(localT * 1.6);
        ctx.translate(p.x, p.y);
        ctx.scale(s, s);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, 12.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function drawMetricVectors(qx, qy, episode, extendT, decideT, pulseT, alpha) {
      if (alpha <= 0.002 || extendT <= 0.002) return;

      const otherAlpha = alpha * (0.68 - 0.56 * decideT);
      if (otherAlpha > 0.01) {
        const ox = lerp(qx, episode.otherProto.x, extendT);
        const oy = lerp(qy, episode.otherProto.y, extendT);

        ctx.save();
        ctx.globalAlpha = otherAlpha;
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 2.0;
        ctx.setLineDash([6, 6]);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(ox, oy);
        ctx.stroke();
        ctx.restore();
      }

      const wx = lerp(qx, episode.targetProto.x, extendT);
      const wy = lerp(qy, episode.targetProto.y, extendT);
      const neutralRgb = [68, 68, 68];
      const lineColor = mixColor(neutralRgb, episode.winRgb, decideT);
      const pulseBoost = pulseT > 0 ? Math.sin(pulseT * Math.PI * 2) * 0.5 + 0.5 : 0;

      ctx.save();
      ctx.globalAlpha = alpha * (0.78 + 0.22 * decideT);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 2.2 + 1.4 * decideT + 0.8 * pulseBoost * decideT;
      ctx.setLineDash([7, 5]);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(qx, qy);
      ctx.lineTo(wx, wy);
      ctx.stroke();
      ctx.restore();
    }

    function drawQueryPoint(qx, qy, appearT, decideT, alpha) {
      if (alpha <= 0.002 || appearT <= 0.002) return;

      const s = easeOutBack(appearT);
      ctx.save();
      ctx.globalAlpha = alpha * clamp01(appearT * 1.5);
      ctx.translate(qx, qy);
      ctx.scale(s, s);

      const ringAlpha = 1 - decideT * 0.85;
      if (ringAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha *= ringAlpha;
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }

    function drawQueryCore(qx, qy, appearT, decideT, winRgb, alpha) {
      if (alpha <= 0.002 || appearT <= 0.002) return;
      const s = easeOutBack(appearT);
      const neutralRgb = [68, 68, 68];
      const fill = mixColor(neutralRgb, winRgb, decideT);

      ctx.save();
      ctx.globalAlpha = alpha * clamp01(appearT * 1.5);
      ctx.translate(qx, qy);
      ctx.scale(s, s);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 0, lerp(9.5, 12.2, decideT), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function render(elapsedMs) {
      if (canvas.offsetParent === null) return;
      if (!resizeCanvas()) return;

      const viewScale = Math.min(canvas.width, canvas.height) / SIZE;
      const offsetX = (canvas.width - SIZE * viewScale) * 0.5;
      const offsetY = (canvas.height - SIZE * viewScale) * 0.5;

      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.translate(offsetX, offsetY);
      ctx.scale(viewScale, viewScale);

      const cycleIndex = Math.floor(elapsedMs / LOOP_DURATION);
      const episode = EPISODES[cycleIndex % EPISODES.length];
      const t = elapsedMs % LOOP_DURATION;

      const resetFadeT = easeInOutCubic(clamp01((t - 7150) / 1200));
      const overlayFade = 1 - resetFadeT;
      const supportFade = 1 - easeInOutCubic(clamp01((t - 7500) / 920));

      const convergeT = easeInOutCubic(clamp01((t - 1800) / 950));
      const protoAppearT = clamp01((t - 2550) / 620);
      const bisectorT = easeInOutCubic(clamp01((t - 2950) / 800));

      const queryAppearT = clamp01((t - 3800) / 520);
      const vectorExtendT = easeInOutCubic(clamp01((t - 4250) / 750));
      const decideT = easeInOutCubic(clamp01((t - 5050) / 950));
      const pulseT = clamp01((t - 5100) / 1200);

      const rippleT = clamp01((t - 6100) / 1150);

      const pullFactor = 0.28 * decideT;
      const qx = lerp(episode.queryStart.x, episode.targetProto.x, pullFactor);
      const qy = lerp(episode.queryStart.y, episode.targetProto.y, pullFactor);

      drawAxes(0.88);
      drawVoronoiBisector(bisectorT, overlayFade);
      drawCentroidConvergence(BLUE_SUPPORT, BLUE_PROTO, convergeT, "#3b7ddd", overlayFade);
      drawCentroidConvergence(RED_SUPPORT, RED_PROTO, convergeT, "#ef4444", overlayFade);
      drawMetricVectors(qx, qy, episode, vectorExtendT, decideT, pulseT, overlayFade);
      drawSupportDots(BLUE_SUPPORT, "#3b7ddd", t, 140, supportFade);
      drawSupportDots(RED_SUPPORT, "#ef4444", t, 460, supportFade);

      const blueRipple = episode.targetProto === BLUE_PROTO ? rippleT : 0;
      const redRipple = episode.targetProto === RED_PROTO ? rippleT : 0;
      drawPrototype(BLUE_PROTO, protoAppearT, blueRipple, "#3b7ddd", overlayFade);
      drawPrototype(RED_PROTO, protoAppearT, redRipple, "#ef4444", overlayFade);

      drawQueryPoint(qx, qy, queryAppearT, decideT, overlayFade);
      drawQueryCore(qx, qy, queryAppearT, decideT, episode.winRgb, overlayFade);

      ctx.restore();
    }

    let startTime = null;
    function loop(now) {
      if (startTime === null) startTime = now;
      render(now - startTime);
      requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(loop);
  })();
  // Seq
(() => {
  const canvas = document.getElementById("sequentialCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const PALETTE = {
    bg: "#ffffff",
    track: "#e5e9f0",
    stageFill: "#fafbfd",
    stageStroke: "#dce2ec",
    label: "#334155",
    blue: "#2946b8",   // class +1 / safe
    red: "#d92d20",    // class -1 / threat
    gray: "#8c95a6"    // neutral / 0
  };

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(rect.width, 1);
    height = Math.max(rect.height, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(canvas);
  }
  resize();

  function getLayout() {
    const padX = width * 0.09;
    const usableW = width - padX * 2;
    const stationW = usableW * 0.22;
    const gapW = (usableW - stationW * 3) / 2;
    const stationH = Math.min(height * 0.50, 290);
    const topY = (height - stationH) * 0.54;
    const midY = topY + stationH * 0.5;

    const s1 = { x: padX, y: topY, w: stationW, h: stationH, cy: midY, label: "SVM" };
    const s2 = { x: padX + stationW + gapW, y: topY, w: stationW, h: stationH, cy: midY, label: "XGB" };
    const s3 = { x: padX + (stationW + gapW) * 2, y: topY, w: stationW, h: stationH, cy: midY, label: "Few-Shot" };

    const prototypes = [
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.26, color: PALETTE.blue, pulse: 0 },
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.50, color: PALETTE.gray, pulse: 0 },
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.74, color: PALETTE.red,  pulse: 0 }
    ];

    return { s1, s2, s3, prototypes };
  }

  // Cycle through sample classes cleanly so each run is clear
  const SEQUENCE = [0, 1, 0, 2, 1];
  let seqIndex = 0;

  class SinglePoint {
    constructor() {
      this.spawnNext();
    }

    spawnNext() {
      this.trueType = SEQUENCE[seqIndex % SEQUENCE.length];
      seqIndex++;
      this.currentType = 2; // starts gray (unclassified)
      this.confidence = 0.25;
      this.progress = 0;
      this.laneOffset = ((seqIndex % 5) - 2) * 0.22;
      this.speed = 0.0032;
      this.x = 0;
      this.y = 0;
      this.settledTimer = 0;
    }

    getColor() {
      if (this.currentType === 0) return PALETTE.blue;
      if (this.currentType === 1) return PALETTE.red;
      return PALETTE.gray;
    }

    update(layout) {
      const { s1, s2, s3, prototypes } = layout;

      if (this.progress < 1.0) {
        this.progress = Math.min(1.0, this.progress + this.speed);
      } else {
        this.settledTimer++;
        if (this.settledTimer > 28) {
          this.spawnNext();
        }
      }

      const p = this.progress;

      // Stage 1 (SVM): initial probability assignment
      if (p >= 0.16 && this.currentType === 2) {
        this.currentType = this.trueType;
        this.confidence = 0.55;
      }
      // Stage 2 (XGB): refined probability
      if (p >= 0.52) {
        this.confidence = 0.82;
      }
      // Stage 3 (Few-Shot): prototype lock
      if (p >= 0.88) {
        this.confidence = 1.0;
        prototypes[this.trueType].pulse = 1.0;
      }

      if (p < 0.26) {
        const t = p / 0.26;
        this.x = s1.x - 32 + t * (s1.w + 32);
        this.y = s1.cy + this.laneOffset * (s1.h * 0.34);
      } else if (p < 0.40) {
        // Handoff 1 -> 2 (SVM -> XGB)
        const t = (p - 0.26) / 0.14;
        const startX = s1.x + s1.w;
        const endX = s2.x;
        this.x = startX + t * (endX - startX);
        this.y = s1.cy + this.laneOffset * (s1.h * 0.28);
      } else if (p < 0.66) {
        // Stage 2 (XGB)
        const t = (p - 0.40) / 0.26;
        this.x = s2.x + t * s2.w;
        this.y = s2.cy + this.laneOffset * (s2.h * 0.28);
      } else if (p < 0.80) {
        // Handoff 2 -> 3 (XGB -> Few-Shot)
        const t = (p - 0.66) / 0.14;
        const startX = s2.x + s2.w;
        const endX = s3.x;
        const startY = s2.cy + this.laneOffset * (s2.h * 0.28);
        const endY = prototypes[this.trueType].y;
        this.x = startX + t * (endX - startX);
        this.y = startY + (endY - startY) * t;
      } else {
        // Stage 3 (Few-Shot): settle onto prototype anchor
        const t = Math.min((p - 0.80) / 0.20, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        const target = prototypes[this.trueType];
        this.x = s3.x + ease * (target.x - s3.x);
        this.y = target.y;
      }
    }

    draw(context) {
      const color = this.getColor();
      const radius = 5 + this.confidence * 2.5;

      // Probability ring during handoff between stages
      const inHandoff =
        (this.progress >= 0.26 && this.progress < 0.40) ||
        (this.progress >= 0.66 && this.progress < 0.80);
      if (inHandoff) {
        context.beginPath();
        context.arc(this.x, this.y, radius + 6, 0, Math.PI * 2);
        context.strokeStyle = color;
        context.globalAlpha = 0.4;
        context.lineWidth = 1.5;
        context.stroke();
      }

      // Clean circular point (no tail)
      context.beginPath();
      context.arc(this.x, this.y, radius, 0, Math.PI * 2);
      context.fillStyle = color;
      context.globalAlpha = 0.95;
      context.fill();
      context.globalAlpha = 1;
    }
  }

  const point = new SinglePoint();

  function drawPipeline(context, layout) {
    const { s1, s2, s3, prototypes } = layout;
    const stages = [s1, s2, s3];

    // Connecting handoff tracks
    context.strokeStyle = PALETTE.track;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(s1.x + s1.w, s1.cy);
    context.lineTo(s2.x, s2.cy);
    context.moveTo(s2.x + s2.w, s2.cy);
    context.lineTo(s3.x, s3.cy);
    context.stroke();

    stages.forEach((s, i) => {
      // Model label above each stage
      context.fillStyle = PALETTE.label;
      context.font = "600 14px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.fillText(s.label, s.x + s.w * 0.5, s.y - 10);

      // Stage container
      context.beginPath();
      context.roundRect(s.x, s.y, s.w, s.h, 14);
      context.fillStyle = PALETTE.stageFill;
      context.fill();
      context.strokeStyle = PALETTE.stageStroke;
      context.lineWidth = 1.5;
      context.stroke();

      // Prototype anchors inside Few-Shot stage
      if (i === 2) {
        prototypes.forEach((pt) => {
          pt.pulse = Math.max(0, pt.pulse - 0.025);
          context.beginPath();
          context.arc(pt.x, pt.y, 11 + pt.pulse * 6, 0, Math.PI * 2);
          context.strokeStyle = pt.color;
          context.globalAlpha = 0.25 + pt.pulse * 0.4;
          context.lineWidth = 1.5;
          context.stroke();

          context.beginPath();
          context.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2);
          context.fillStyle = pt.color;
          context.globalAlpha = 0.85;
          context.fill();
          context.globalAlpha = 1;
        });
      }
    });
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, width, height);

    const layout = getLayout();
    drawPipeline(ctx, layout);

    point.update(layout);
    point.draw(ctx);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();

// Parallel voting
(() => {
  const canvas = document.getElementById("parallelCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const PALETTE = {
    bg: "#ffffff",
    track: "#e5e9f0",
    stageFill: "#fafbfd",
    stageStroke: "#dce2ec",
    label: "#334155",
    blue: "#2946b8",   // class +1 / safe
    red: "#d92d20",    // class -1 / threat
    gray: "#8c95a6"    // neutral / 0
  };

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(rect.width, 1);
    height = Math.max(rect.height, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(canvas);
  }
  resize();

  function getLayout() {
    const padX = width * 0.09;
    const usableW = width - padX * 2;
    const midY = height * 0.52;

    const inputNode = { x: padX + usableW * 0.08, y: midY };
    const splitNode = { x: padX + usableW * 0.22, y: midY };

    const boxW = usableW * 0.24;
    const boxH = Math.min(height * 0.19, 104);
    const boxX = padX + usableW * 0.38;
    const rowGap = Math.min(height * 0.26, 146);

    const models = [
      { x: boxX, y: midY - rowGap - boxH * 0.5, w: boxW, h: boxH, cy: midY - rowGap, label: "SVM" },
      { x: boxX, y: midY - boxH * 0.5,          w: boxW, h: boxH, cy: midY,          label: "XGB" },
      { x: boxX, y: midY + rowGap - boxH * 0.5, w: boxW, h: boxH, cy: midY + rowGap, label: "Few-Shot" }
    ];

    const voteNode = {
      x: padX + usableW * 0.78,
      y: midY,
      radius: 22,
      pulse: 0,
      activeColor: PALETTE.gray
    };

    const outputNode = { x: padX + usableW * 0.94, y: midY };

    return { inputNode, splitNode, models, voteNode, outputNode };
  }

  // Scenarios showing unanimous & 2-vs-1 majority votes across [SVM, XGB, Few-Shot]
  // 0 = Blue (+1), 1 = Red (-1), 2 = Gray (0)
  const SCENARIOS = [
    { votes: [0, 0, 0], winner: 0 }, // Unanimous Blue
    { votes: [1, 1, 0], winner: 1 }, // 2-1 Majority Red
    { votes: [0, 1, 0], winner: 0 }, // 2-1 Majority Blue
    { votes: [2, 2, 2], winner: 2 }, // Unanimous Gray
    { votes: [1, 1, 1], winner: 1 }  // Unanimous Red
  ];
  let scenarioIdx = 0;

  function colorFor(type) {
    if (type === 0) return PALETTE.blue;
    if (type === 1) return PALETTE.red;
    return PALETTE.gray;
  }

  function drawDot(context, x, y, r, color, ring) {
    if (ring) {
      context.beginPath();
      context.arc(x, y, r + 5.5, 0, Math.PI * 2);
      context.strokeStyle = color;
      context.globalAlpha = 0.38;
      context.lineWidth = 1.5;
      context.stroke();
    }
    context.beginPath();
    context.arc(x, y, r, 0, Math.PI * 2);
    context.fillStyle = color;
    context.globalAlpha = 0.95;
    context.fill();
    context.globalAlpha = 1;
  }

  class ParallelSample {
    constructor() {
      this.reset();
    }

    reset() {
      const s = SCENARIOS[scenarioIdx % SCENARIOS.length];
      scenarioIdx++;
      this.votes = s.votes;
      this.winner = s.winner;
      this.progress = 0;
      this.speed = 0.0030;
      this.pauseTimer = 0;
    }

    update(layout) {
      if (this.progress < 1.0) {
        this.progress = Math.min(1.0, this.progress + this.speed);
      } else {
        this.pauseTimer++;
        if (this.pauseTimer > 26) {
          this.reset();
        }
      }

      // Trigger pulse on voting hub when all three branches arrive
      if (this.progress >= 0.74 && this.progress < 0.78) {
        layout.voteNode.pulse = 1.0;
        layout.voteNode.activeColor = colorFor(this.winner);
      }
    }

    draw(context, layout) {
      const { inputNode, splitNode, models, voteNode, outputNode } = layout;
      const p = this.progress;

      // Phase 1 [0.00 .. 0.16]: Single unclassified point moves to split node
      if (p < 0.16) {
        const t = p / 0.16;
        const x = inputNode.x + t * (splitNode.x - inputNode.x);
        const y = inputNode.y;
        drawDot(context, x, y, 6.5, PALETTE.gray, false);
        return;
      }

      // Phase 2 [0.16 .. 0.76]: Three parallel points travel through SVM, XGB, Few-Shot
      if (p < 0.76) {
        const t = (p - 0.16) / 0.60; // 0..1 across split -> model -> voteNode

        models.forEach((m, idx) => {
          let x = 0;
          let y = 0;
          let voted = false;

          if (t < 0.24) {
            // Fan out from splitNode to model entrance
            const st = t / 0.24;
            const ease = 1 - Math.pow(1 - st, 2);
            x = splitNode.x + ease * (m.x - splitNode.x);
            y = splitNode.y + ease * (m.cy - splitNode.y);
          } else if (t < 0.72) {
            // Evaluate inside each model box
            const st = (t - 0.24) / 0.48;
            x = m.x + st * m.w;
            y = m.cy;
            if (st >= 0.35) voted = true;
          } else {
            // Converge into voting aggregator
            const st = (t - 0.72) / 0.28;
            const ease = st * st;
            const startX = m.x + m.w;
            x = startX + ease * (voteNode.x - startX);
            y = m.cy + ease * (voteNode.y - m.cy);
            voted = true;
          }

          const col = voted ? colorFor(this.votes[idx]) : PALETTE.gray;
          const inVoteHandoff = t >= 0.72;
          drawDot(context, x, y, voted ? 6.5 : 5.5, col, inVoteHandoff);
        });
        return;
      }

      // Phase 3 [0.76 .. 1.00]: Aggregated majority decision exits voting hub
      const t = Math.min((p - 0.76) / 0.24, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const x = voteNode.x + ease * (outputNode.x - voteNode.x);
      const y = voteNode.y;
      drawDot(context, x, y, 7.5, colorFor(this.winner), t < 0.45);
    }
  }

  const sample = new ParallelSample();

  function drawPipeline(context, layout) {
    const { inputNode, splitNode, models, voteNode, outputNode } = layout;

    // Connecting tracks
    context.strokeStyle = PALETTE.track;
    context.lineWidth = 2;
    context.beginPath();

    // Input -> Split
    context.moveTo(inputNode.x, inputNode.y);
    context.lineTo(splitNode.x, splitNode.y);

    // Split -> Each Model -> Vote Hub
    models.forEach((m) => {
      context.moveTo(splitNode.x, splitNode.y);
      context.lineTo(m.x, m.cy);
      context.moveTo(m.x + m.w, m.cy);
      context.lineTo(voteNode.x, voteNode.y);
    });

    // Vote Hub -> Output
    context.moveTo(voteNode.x, voteNode.y);
    context.lineTo(outputNode.x, outputNode.y);
    context.stroke();

    // Split junction dot
    context.beginPath();
    context.arc(splitNode.x, splitNode.y, 4.5, 0, Math.PI * 2);
    context.fillStyle = PALETTE.gray;
    context.fill();

    // Three parallel model boxes + labels
    models.forEach((m) => {
      context.beginPath();
      context.roundRect(m.x, m.y, m.w, m.h, 12);
      context.fillStyle = PALETTE.stageFill;
      context.fill();
      context.strokeStyle = PALETTE.stageStroke;
      context.lineWidth = 1.5;
      context.stroke();

      context.fillStyle = PALETTE.label;
      context.font = "600 13px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.fillText(m.label, m.x + m.w * 0.5, m.y - 7);
    });

    // Voting aggregator node
    voteNode.pulse = Math.max(0, voteNode.pulse - 0.028);

    if (voteNode.pulse > 0) {
      context.beginPath();
      context.arc(voteNode.x, voteNode.y, voteNode.radius + 8 + voteNode.pulse * 8, 0, Math.PI * 2);
      context.strokeStyle = voteNode.activeColor;
      context.globalAlpha = voteNode.pulse * 0.45;
      context.lineWidth = 1.8;
      context.stroke();
      context.globalAlpha = 1;
    }

    context.beginPath();
    context.arc(voteNode.x, voteNode.y, voteNode.radius, 0, Math.PI * 2);
    context.fillStyle = PALETTE.stageFill;
    context.fill();
    context.strokeStyle = voteNode.pulse > 0.1 ? voteNode.activeColor : PALETTE.stageStroke;
    context.lineWidth = 2;
    context.stroke();

    // Subtle 3-dot triad inside the voting hub (representing 3-model vote tally)
    const triR = 6.5;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 3;
      const dx = voteNode.x + Math.cos(ang) * triR;
      const dy = voteNode.y + Math.sin(ang) * triR;
      context.beginPath();
      context.arc(dx, dy, 2.3, 0, Math.PI * 2);
      context.fillStyle = voteNode.pulse > 0.1 ? voteNode.activeColor : PALETTE.gray;
      context.fill();
    }

    context.fillStyle = PALETTE.label;
    context.font = "600 13px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "bottom";
    context.fillText("Vote", voteNode.x, voteNode.y - voteNode.radius - 8);
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, width, height);

    const layout = getLayout();
    drawPipeline(ctx, layout);

    sample.update(layout);
    sample.draw(ctx, layout);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();

// Confidence
(() => {
  const canvas = document.getElementById("routedCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const PALETTE = {
    bg: "#ffffff",
    track: "#e5e9f0",
    bypass: "#cbd5e1",
    stageFill: "#fafbfd",
    stageStroke: "#dce2ec",
    label: "#334155",
    blue: "#2946b8",   // class +1 / safe
    red: "#d92d20",    // class -1 / threat
    gray: "#8c95a6"    // neutral / 0
  };

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(rect.width, 1);
    height = Math.max(rect.height, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(canvas);
  }
  resize();

  function getLayout() {
    const padX = width * 0.08;
    const usableW = width - padX * 2;
    const stationW = usableW * 0.19;
    const gapW = (usableW - stationW * 3 - usableW * 0.08) / 2;
    const stationH = Math.min(height * 0.44, 250);
    const topY = height * 0.36;
    const midY = topY + stationH * 0.5;

    const s1 = { x: padX, y: topY, w: stationW, h: stationH, cy: midY, label: "SVM" };
    const s2 = { x: padX + stationW + gapW, y: topY, w: stationW, h: stationH, cy: midY, label: "XGB" };
    const s3 = { x: padX + (stationW + gapW) * 2, y: topY, w: stationW, h: stationH, cy: midY, label: "Few-Shot" };

    // High-confidence bypass lanes above the main cascade
    const lane1Y = topY - Math.min(height * 0.14, 78);
    const lane2Y = topY - Math.min(height * 0.07, 40);

    const exitNode = { x: width - padX, y: midY };

    const prototypes = [
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.25, color: PALETTE.blue, pulse: 0 },
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.50, color: PALETTE.gray, pulse: 0 },
      { x: s3.x + s3.w * 0.72, y: s3.y + s3.h * 0.75, color: PALETTE.red,  pulse: 0 }
    ];

    return { s1, s2, s3, lane1Y, lane2Y, exitNode, prototypes };
  }

  // Route modes:
  // "svm_exit" -> confident after SVM, bypasses XGB & Few-Shot
  // "xgb_exit" -> passes SVM -> XGB, confident after XGB, bypasses Few-Shot
  // "fewshot"  -> passes SVM -> XGB -> Few-Shot
  const CASES = [
    { route: "svm_exit", type: 0 }, // Blue early exit at SVM
    { route: "xgb_exit", type: 1 }, // Red exit at XGB
    { route: "fewshot",  type: 1 }, // Red reaches Few-Shot
    { route: "svm_exit", type: 1 }, // Red early exit at SVM
    { route: "xgb_exit", type: 0 }, // Blue exit at XGB
    { route: "fewshot",  type: 0 }  // Blue reaches Few-Shot
  ];
  let caseIdx = 0;

  function colorFor(type) {
    if (type === 0) return PALETTE.blue;
    if (type === 1) return PALETTE.red;
    return PALETTE.gray;
  }

  class RoutedPoint {
    constructor() {
      this.reset();
    }

    reset() {
      const c = CASES[caseIdx % CASES.length];
      caseIdx++;
      this.route = c.route;
      this.trueType = c.type;
      this.currentType = 2; // starts gray
      this.progress = 0;
      this.speed = 0.0028;
      this.pauseTimer = 0;
      this.x = 0;
      this.y = 0;
      this.inHandoff = false;
    }

    update(layout) {
      const { s1, s2, s3, lane1Y, lane2Y, exitNode, prototypes } = layout;

      if (this.progress < 1.0) {
        this.progress = Math.min(1.0, this.progress + this.speed);
      } else {
        this.pauseTimer++;
        if (this.pauseTimer > 28) {
          this.reset();
        }
      }

      const p = this.progress;
      this.inHandoff = false;

      // Stage 1 (SVM): [0.00 .. 0.28]
      if (p < 0.28) {
        const t = p / 0.28;
        this.x = (s1.x - 30) + t * (s1.w + 30);
        this.y = s1.cy;
        if (t >= 0.55) this.currentType = this.trueType;
        return;
      }

      // CASE 1: Early exit right after SVM [0.28 .. 1.00]
      if (this.route === "svm_exit") {
        if (p < 0.44) {
          // Rise to upper confidence bypass lane
          const t = (p - 0.28) / 0.16;
          const sx = s1.x + s1.w;
          const ex = s2.x + s2.w * 0.5;
          this.x = sx + t * (ex - sx);
          this.y = s1.cy + (1 - Math.cos(t * Math.PI * 0.5)) * (lane1Y - s1.cy);
          this.inHandoff = true;
        } else if (p < 0.78) {
          // Travel along upper bypass above XGB and Few-Shot
          const t = (p - 0.44) / 0.34;
          const sx = s2.x + s2.w * 0.5;
          const ex = s3.x + s3.w * 0.6;
          this.x = sx + t * (ex - sx);
          this.y = lane1Y;
        } else {
          // Route down to final exit
          const t = Math.min((p - 0.78) / 0.22, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          const sx = s3.x + s3.w * 0.6;
          this.x = sx + ease * (exitNode.x - sx);
          this.y = lane1Y + ease * (exitNode.y - lane1Y);
          this.inHandoff = t < 0.4;
        }
        return;
      }

      // Otherwise move from SVM -> XGB [0.28 .. 0.42]
      if (p < 0.42) {
        const t = (p - 0.28) / 0.14;
        const sx = s1.x + s1.w;
        this.x = sx + t * (s2.x - sx);
        this.y = s1.cy;
        this.inHandoff = true;
        return;
      }

      // Stage 2 (XGB): [0.42 .. 0.64]
      if (p < 0.64) {
        const t = (p - 0.42) / 0.22;
        this.x = s2.x + t * s2.w;
        this.y = s2.cy;
        this.currentType = this.trueType;
        return;
      }

      // CASE 2: Exit after XGB [0.64 .. 1.00]
      if (this.route === "xgb_exit") {
        if (p < 0.76) {
          // Lift to mid confidence bypass lane
          const t = (p - 0.64) / 0.12;
          const sx = s2.x + s2.w;
          const ex = s3.x + s3.w * 0.25;
          this.x = sx + t * (ex - sx);
          this.y = s2.cy + (1 - Math.cos(t * Math.PI * 0.5)) * (lane2Y - s2.cy);
          this.inHandoff = true;
        } else if (p < 0.88) {
          // Traverse across Few-Shot top bypass
          const t = (p - 0.76) / 0.12;
          const sx = s3.x + s3.w * 0.25;
          const ex = s3.x + s3.w * 0.75;
          this.x = sx + t * (ex - sx);
          this.y = lane2Y;
        } else {
          // Descend to final exit
          const t = Math.min((p - 0.88) / 0.12, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          const sx = s3.x + s3.w * 0.75;
          this.x = sx + ease * (exitNode.x - sx);
          this.y = lane2Y + ease * (exitNode.y - lane2Y);
          this.inHandoff = t < 0.5;
        }
        return;
      }

      // CASE 3: Low confidence -> pass to Few-Shot [0.64 .. 1.00]
      if (p < 0.74) {
        const t = (p - 0.64) / 0.10;
        const sx = s2.x + s2.w;
        this.x = sx + t * (s3.x - sx);
        this.y = s2.cy;
        this.inHandoff = true;
      } else if (p < 0.90) {
        // Converge toward prototype anchor inside Few-Shot
        const t = (p - 0.74) / 0.16;
        const ease = 1 - Math.pow(1 - t, 3);
        const target = prototypes[this.trueType];
        this.x = s3.x + ease * (target.x - s3.x);
        this.y = s3.cy + ease * (target.y - s3.cy);
        if (t > 0.85) prototypes[this.trueType].pulse = 1.0;
      } else {
        // Exit from prototype to final output
        const t = Math.min((p - 0.90) / 0.10, 1);
        const ease = 1 - Math.pow(1 - t, 2);
        const target = prototypes[this.trueType];
        this.x = target.x + ease * (exitNode.x - target.x);
        this.y = target.y + ease * (exitNode.y - target.y);
      }
    }

    draw(context) {
      const col = colorFor(this.currentType);
      const r = 6.5;

      if (this.inHandoff) {
        context.beginPath();
        context.arc(this.x, this.y, r + 5.5, 0, Math.PI * 2);
        context.strokeStyle = col;
        context.globalAlpha = 0.38;
        context.lineWidth = 1.5;
        context.stroke();
      }

      context.beginPath();
      context.arc(this.x, this.y, r, 0, Math.PI * 2);
      context.fillStyle = col;
      context.globalAlpha = 0.95;
      context.fill();
      context.globalAlpha = 1;
    }
  }

  const pt = new RoutedPoint();

  function drawPipeline(context, layout) {
    const { s1, s2, s3, lane1Y, lane2Y, exitNode, prototypes } = layout;
    const stages = [s1, s2, s3];

    // Main sequential cascade tracks
    context.strokeStyle = PALETTE.track;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(s1.x - 30, s1.cy);
    context.lineTo(s1.x, s1.cy);
    context.moveTo(s1.x + s1.w, s1.cy);
    context.lineTo(s2.x, s2.cy);
    context.moveTo(s2.x + s2.w, s2.cy);
    context.lineTo(s3.x, s3.cy);
    context.moveTo(s3.x + s3.w, s3.cy);
    context.lineTo(exitNode.x, exitNode.y);
    context.stroke();

    // Confidence bypass paths (dashed so they read as conditional routing)
    context.save();
    context.strokeStyle = PALETTE.bypass;
    context.lineWidth = 1.6;
    context.setLineDash([5, 5]);

    // SVM early-exit bypass
    context.beginPath();
    context.moveTo(s1.x + s1.w, s1.cy);
    context.quadraticCurveTo(s1.x + s1.w + 18, lane1Y, s2.x + s2.w * 0.5, lane1Y);
    context.lineTo(s3.x + s3.w * 0.6, lane1Y);
    context.quadraticCurveTo(exitNode.x - 10, lane1Y, exitNode.x, exitNode.y);
    context.stroke();

    // XGB mid-exit bypass
    context.beginPath();
    context.moveTo(s2.x + s2.w, s2.cy);
    context.quadraticCurveTo(s2.x + s2.w + 16, lane2Y, s3.x + s3.w * 0.25, lane2Y);
    context.lineTo(s3.x + s3.w * 0.75, lane2Y);
    context.quadraticCurveTo(exitNode.x - 8, lane2Y, exitNode.x, exitNode.y);
    context.stroke();
    context.restore();

    // Stage boxes & labels
    stages.forEach((s, i) => {
      context.fillStyle = PALETTE.label;
      context.font = "600 13px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "bottom";
      context.fillText(s.label, s.x + s.w * 0.5, s.y - 8);

      context.beginPath();
      context.roundRect(s.x, s.y, s.w, s.h, 12);
      context.fillStyle = PALETTE.stageFill;
      context.fill();
      context.strokeStyle = PALETTE.stageStroke;
      context.lineWidth = 1.5;
      context.stroke();

      // Prototype anchors inside Few-Shot
      if (i === 2) {
        prototypes.forEach((p) => {
          p.pulse = Math.max(0, p.pulse - 0.025);
          context.beginPath();
          context.arc(p.x, p.y, 10 + p.pulse * 6, 0, Math.PI * 2);
          context.strokeStyle = p.color;
          context.globalAlpha = 0.25 + p.pulse * 0.4;
          context.lineWidth = 1.5;
          context.stroke();

          context.beginPath();
          context.arc(p.x, p.y, 5, 0, Math.PI * 2);
          context.fillStyle = p.color;
          context.globalAlpha = 0.85;
          context.fill();
          context.globalAlpha = 1;
        });
      }
    });

    // Exit terminal marker
    context.beginPath();
    context.arc(exitNode.x, exitNode.y, 5, 0, Math.PI * 2);
    context.fillStyle = PALETTE.gray;
    context.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, width, height);

    const layout = getLayout();
    drawPipeline(ctx, layout);

    pt.update(layout);
    pt.draw(ctx);

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img")) {
    e.preventDefault();
  }
});

document.querySelectorAll("img").forEach((img) => {
  img.draggable = false;
});