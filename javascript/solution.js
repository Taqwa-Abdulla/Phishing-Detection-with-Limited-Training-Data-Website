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
  //Seq
  (function () {
    const canvas = document.getElementById("cascadeCanvas");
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

    // Total loop: 9600ms -> 3200ms per stage (SVM -> XGBoost -> Few-Shot)
    const STAGE_MS = 3200;
    const LOOP_DURATION = STAGE_MS * 3;

    // --- SVM geometry ---
    const M = { x: 400, y: 400 };
    const INV_SQRT2 = Math.SQRT1_2;
    const U = { x: INV_SQRT2, y: -INV_SQRT2 };
    const N = { x: -INV_SQRT2, y: -INV_SQRT2 };
    const HALF_MARGIN = 64 * Math.SQRT2;
    const LINE_HALF_LEN = 330;

    const SVM_BLUE = [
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

    const SVM_RED = [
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

    // --- XGBoost staircase geometry ---
    const X1 = 310;
    const X2 = 455;
    const X3 = 585;
    const Y1 = 490;
    const Y2 = 345;
    const Y3 = 215;

    const XGB_BLUE = [
      { x: 145, y: 165, stage: 1 }, { x: 215, y: 140, stage: 1 }, { x: 285, y: 175, stage: 1 },
      { x: 135, y: 245, stage: 1 }, { x: 195, y: 225, stage: 1 }, { x: 265, y: 255, stage: 1 },
      { x: 155, y: 335, stage: 1 }, { x: 225, y: 315, stage: 1 }, { x: 278, y: 385, stage: 1 },
      { x: 145, y: 425, stage: 1 }, { x: 220, y: 445, stage: 1 }, { x: 365, y: 145, stage: 1 },
      { x: 435, y: 175, stage: 1 }, { x: 515, y: 145, stage: 1 }, { x: 552, y: 185, stage: 1 },
      { x: 355, y: 275, stage: 1 }, { x: 418, y: 255, stage: 1 }, { x: 350, y: 395, stage: 3 },
      { x: 415, y: 425, stage: 3 }, { x: 395, y: 462, stage: 3 }, { x: 155, y: 540, stage: 2 },
      { x: 225, y: 530, stage: 2 }, { x: 272, y: 575, stage: 2 }, { x: 175, y: 625, stage: 2 },
      { x: 255, y: 655, stage: 2 }
    ];

    const XGB_RED = [
      { x: 365, y: 545, stage: 1 }, { x: 445, y: 530, stage: 1 }, { x: 525, y: 550, stage: 1 },
      { x: 615, y: 525, stage: 1 }, { x: 355, y: 625, stage: 1 }, { x: 430, y: 645, stage: 1 },
      { x: 510, y: 620, stage: 1 }, { x: 595, y: 640, stage: 1 }, { x: 665, y: 590, stage: 1 },
      { x: 495, y: 390, stage: 2 }, { x: 565, y: 380, stage: 2 }, { x: 645, y: 410, stage: 2 },
      { x: 490, y: 455, stage: 2 }, { x: 575, y: 460, stage: 2 }, { x: 655, y: 468, stage: 2 },
      { x: 615, y: 255, stage: 3 }, { x: 668, y: 245, stage: 3 }, { x: 612, y: 312, stage: 3 },
      { x: 672, y: 318, stage: 3 }
    ];

    // --- Few-Shot prototypical geometry ---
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

    function centroid(pts) {
      let sx = 0;
      let sy = 0;
      for (let i = 0; i < pts.length; i++) {
        sx += pts[i].x;
        sy += pts[i].y;
      }
      return { x: sx / pts.length, y: sy / pts.length };
    }

    const BLUE_PROTO = centroid(BLUE_SUPPORT);
    const RED_PROTO = centroid(RED_SUPPORT);
    const PROTO_MID = {
      x: (BLUE_PROTO.x + RED_PROTO.x) * 0.5,
      y: (BLUE_PROTO.y + RED_PROTO.y) * 0.5
    };
    const PDX = RED_PROTO.x - BLUE_PROTO.x;
    const PDY = RED_PROTO.y - BLUE_PROTO.y;
    const PDIST = Math.hypot(PDX, PDY);
    const PNX = PDX / PDIST;
    const PNY = PDY / PDIST;
    const PTX = PNY;
    const PTY = -PNX;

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

    function drawStageBadge(stepIndex, alpha) {
      if (alpha <= 0.002) return;
      const labels = ["1 · SVM", "2 · XGBoost", "3 · Few-Shot"];
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "600 18px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = "#1e293b";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(labels[stepIndex], PLOT.right, 52);
      ctx.restore();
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
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(cx - ux * halfLen + nx * halfWidth, cy - uy * halfLen + ny * halfWidth);
      ctx.lineTo(cx + ux * halfLen + nx * halfWidth, cy + uy * halfLen + ny * halfWidth);
      ctx.lineTo(cx + ux * halfLen - nx * halfWidth, cy + uy * halfLen - ny * halfWidth);
      ctx.lineTo(cx - ux * halfLen - nx * halfWidth, cy - uy * halfLen - ny * halfWidth);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // --- Step 1: SVM ---
    function renderSvmStep(localT, alpha) {
      if (alpha <= 0.002) return;
      const OPT_ANGLE = -Math.PI / 4;
      const sweepT = clamp01(localT / 1150);
      const decay = Math.pow(1 - sweepT, 1.85);
      const sweepAngle = OPT_ANGLE + Math.sin(sweepT * Math.PI * 3.5) * 0.45 * decay;

      const lockT = easeOutCubic(clamp01((localT - 950) / 450));
      const expandT = easeInOutCubic(clamp01((localT - 1250) / 850));
      const ringT = clamp01((localT - 1950) / 450);
      const driftOut = easeInOutCubic(clamp01((localT - 2200) / 500));
      const driftBack = easeInOutCubic(clamp01((localT - 2700) / 450));
      const driftFactor = clamp01(driftOut - driftBack);

      ctx.save();
      ctx.globalAlpha = alpha;

      if (localT < 1300) {
        const candAlpha = alpha * (1 - easeInOutCubic(clamp01((localT - 950) / 350)));
        drawLineSegment(
          M.x,
          M.y,
          Math.cos(sweepAngle),
          Math.sin(sweepAngle),
          LINE_HALF_LEN,
          "#64748b",
          2.4,
          [8, 6],
          candAlpha * 0.9
        );
      }

      if (lockT > 0) {
        const margin = HALF_MARGIN * expandT;
        drawStreetBand(M.x, M.y, U.x, U.y, N.x, N.y, LINE_HALF_LEN, margin, "#f1f5f9", 0.95 * alpha);
        drawLineSegment(M.x + N.x * margin, M.y + N.y * margin, U.x, U.y, LINE_HALF_LEN, "#64748b", 2.0, [8, 7], 0.85 * alpha);
        drawLineSegment(M.x - N.x * margin, M.y - N.y * margin, U.x, U.y, LINE_HALF_LEN, "#64748b", 2.0, [8, 7], 0.85 * alpha);
        drawLineSegment(M.x, M.y, U.x, U.y, LINE_HALF_LEN, "#1e293b", 3.0, [], lockT * alpha);
      }

      if (ringT > 0) {
        const s = easeOutBack(ringT);
        const svs = [
          { pt: SVM_BLUE[0], color: "#3b7ddd" },
          { pt: SVM_RED[0], color: "#ef4444" }
        ];
        for (let i = 0; i < svs.length; i++) {
          ctx.save();
          ctx.globalAlpha = 0.92 * ringT * alpha;
          ctx.strokeStyle = svs[i].color;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(svs[i].pt.x, svs[i].pt.y, 19.5 * s, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      for (let i = 0; i < SVM_BLUE.length; i++) {
        const p = SVM_BLUE[i];
        ctx.fillStyle = "#3b7ddd";
        ctx.beginPath();
        ctx.arc(p.x + (p.isSV ? 0 : p.dx * driftFactor), p.y + (p.isSV ? 0 : p.dy * driftFactor), 12.5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < SVM_RED.length; i++) {
        const p = SVM_RED[i];
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(p.x + (p.isSV ? 0 : p.dx * driftFactor), p.y + (p.isSV ? 0 : p.dy * driftFactor), 12.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // --- Step 2: XGBoost ---
    function renderXgbStep(localT, alpha) {
      if (alpha <= 0.002) return;
      const p1 = easeInOutCubic(clamp01(localT / 750));
      const p2 = easeInOutCubic(clamp01((localT - 850) / 800));
      const p3 = easeInOutCubic(clamp01((localT - 1700) / 800));
      const solidBlend = easeInOutCubic(clamp01((localT - 2350) / 450));

      const yLeft = Y1 + (PLOT.bottom - Y1) * p2;
      const yMid = Y1 + (Y2 - Y1) * p2;
      const yRight = yMid + (Y3 - Y2) * p3;

      ctx.save();
      ctx.globalAlpha = alpha;

      if (p1 > 0.001) {
        ctx.fillStyle = "rgba(59, 125, 221, 0.075)";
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

        ctx.fillStyle = "rgba(239, 68, 68, 0.075)";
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

        ctx.strokeStyle = solidBlend > 0.5 ? "#444444" : "#555555";
        ctx.lineWidth = 3.0;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.setLineDash(solidBlend > 0.5 ? [] : [8, 6]);
        ctx.beginPath();
        ctx.moveTo(PLOT.left, yLeft);
        ctx.lineTo(X1, yLeft);
        ctx.lineTo(X1, Y1);
        ctx.lineTo(X2, Y1);
        ctx.lineTo(X2, yMid);
        ctx.lineTo(X3, yMid);
        ctx.lineTo(X3, yRight);
        ctx.lineTo(PLOT.right, yRight);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      const pulse = 1 + 0.08 * Math.sin((localT / 380) * Math.PI * 2);
      const s2Ring = clamp01(p1 - p2 * 1.15);
      const s3Ring = clamp01(p1 - p3 * 1.15);

      function drawXgbGroup(pts, color) {
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const rStr = p.stage === 2 ? s2Ring : p.stage === 3 ? s3Ring : 0;
          if (rStr > 0.01) {
            ctx.save();
            ctx.globalAlpha = 0.85 * rStr * alpha;
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 19 * easeOutBack(clamp01(rStr * 1.2)) * pulse, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 12.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawXgbGroup(XGB_BLUE, "#3b7ddd");
      drawXgbGroup(XGB_RED, "#ef4444");

      ctx.restore();
    }

    // --- Step 3: Few-Shot Prototypical Network ---
    function renderFewShotStep(localT, alpha) {
      if (alpha <= 0.002) return;
      const convergeT = easeInOutCubic(clamp01((localT - 350) / 750));
      const protoAppearT = clamp01((localT - 950) / 420);
      const bisectorT = easeInOutCubic(clamp01((localT - 1150) / 500));
      const queryAppearT = clamp01((localT - 1500) / 380);
      const vectorT = easeInOutCubic(clamp01((localT - 1750) / 550));
      const decideT = easeInOutCubic(clamp01((localT - 2200) / 600));

      const qStart = { x: 332, y: 382 };
      const qx = lerp(qStart.x, BLUE_PROTO.x, 0.25 * decideT);
      const qy = lerp(qStart.y, BLUE_PROTO.y, 0.25 * decideT);

      ctx.save();
      ctx.globalAlpha = alpha;

      if (bisectorT > 0.002) {
        const halfLen = 295 * bisectorT;
        ctx.save();
        ctx.globalAlpha = 0.42 * alpha * bisectorT;
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.moveTo(PROTO_MID.x - PTX * halfLen, PROTO_MID.y - PTY * halfLen);
        ctx.lineTo(PROTO_MID.x + PTX * halfLen, PROTO_MID.y + PTY * halfLen);
        ctx.stroke();
        ctx.restore();
      }

      function drawConvergence(pts, proto, color) {
        if (convergeT <= 0.002) return;
        ctx.save();
        ctx.globalAlpha = 0.62 * alpha;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 5]);
        for (let i = 0; i < pts.length; i++) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(lerp(pts[i].x, proto.x, convergeT), lerp(pts[i].y, proto.y, convergeT));
          ctx.stroke();
        }
        ctx.restore();
      }

      drawConvergence(BLUE_SUPPORT, BLUE_PROTO, "#3b7ddd");
      drawConvergence(RED_SUPPORT, RED_PROTO, "#ef4444");

      if (vectorT > 0.002) {
        ctx.save();
        ctx.globalAlpha = (0.65 - 0.52 * decideT) * alpha;
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 2.0;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(lerp(qx, RED_PROTO.x, vectorT), lerp(qy, RED_PROTO.y, vectorT));
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = (0.78 + 0.22 * decideT) * alpha;
        ctx.strokeStyle = mixColor([68, 68, 68], [59, 125, 221], decideT);
        ctx.lineWidth = 2.2 + 1.4 * decideT;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(lerp(qx, BLUE_PROTO.x, vectorT), lerp(qy, BLUE_PROTO.y, vectorT));
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < BLUE_SUPPORT.length; i++) {
        ctx.fillStyle = "#3b7ddd";
        ctx.beginPath();
        ctx.arc(BLUE_SUPPORT[i].x, BLUE_SUPPORT[i].y, 12.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < RED_SUPPORT.length; i++) {
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(RED_SUPPORT[i].x, RED_SUPPORT[i].y, 12.2, 0, Math.PI * 2);
        ctx.fill();
      }

      function drawProtoMarker(proto, color) {
        if (protoAppearT <= 0.002) return;
        const s = easeOutBack(protoAppearT);
        ctx.save();
        ctx.translate(proto.x, proto.y);
        ctx.scale(s, s);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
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

      drawProtoMarker(BLUE_PROTO, "#3b7ddd");
      drawProtoMarker(RED_PROTO, "#ef4444");

      if (queryAppearT > 0.002) {
        const qs = easeOutBack(queryAppearT);
        ctx.save();
        ctx.translate(qx, qy);
        ctx.scale(qs, qs);
        ctx.fillStyle = mixColor([68, 68, 68], [59, 125, 221], decideT);
        ctx.beginPath();
        ctx.arc(0, 0, lerp(9.5, 12.2, decideT), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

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

      const t = elapsedMs % LOOP_DURATION;
      const stepIndex = Math.min(2, Math.floor(t / STAGE_MS));
      const localT = t - stepIndex * STAGE_MS;

      const fadeIn = easeOutCubic(clamp01(localT / 260));
      const fadeOut = 1 - easeInOutCubic(clamp01((localT - (STAGE_MS - 320)) / 320));
      const stepAlpha = fadeIn * fadeOut;

      drawAxes(0.88);
      drawStageBadge(stepIndex, stepAlpha);

      if (stepIndex === 0) {
        renderSvmStep(localT, stepAlpha);
      } else if (stepIndex === 1) {
        renderXgbStep(localT, stepAlpha);
      } else {
        renderFewShotStep(localT, stepAlpha);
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
  //parallel voting
  (function () {
    const canvas = document.getElementById("votingCanvas");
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

    const LOOP_DURATION = 7500;

    // Query point positioned near the decision overlap (2 Blue votes vs 1 Red vote)
    const QUERY = { x: 405, y: 425 };

    // SVM reference geometry
    const M = { x: 400, y: 400 };
    const INV_SQRT2 = Math.SQRT1_2;
    const U = { x: INV_SQRT2, y: -INV_SQRT2 };
    const N = { x: -INV_SQRT2, y: -INV_SQRT2 };
    const HALF_MARGIN = 64 * Math.SQRT2;
    const LINE_HALF_LEN = 320;

    // XGBoost staircase geometry
    const X1 = 310;
    const X2 = 455;
    const X3 = 585;
    const Y1 = 490;
    const Y2 = 345;
    const Y3 = 215;

    // Few-Shot prototype geometry
    const BLUE_PROTO = { x: 240, y: 235 };
    const RED_PROTO = { x: 552, y: 550 };
    const PROTO_MID = {
      x: (BLUE_PROTO.x + RED_PROTO.x) * 0.5,
      y: (BLUE_PROTO.y + RED_PROTO.y) * 0.5
    };
    const PDX = RED_PROTO.x - BLUE_PROTO.x;
    const PDY = RED_PROTO.y - BLUE_PROTO.y;
    const PDIST = Math.hypot(PDX, PDY);
    const PTX = PDY / PDIST;
    const PTY = -(PDX / PDIST);

    // Parallel model votes: SVM -> Blue, XGBoost -> Blue, Few-Shot -> Red
    const VOTES = [
      { label: "SVM", color: "#3b7ddd", target: { x: 336, y: 336 }, slotX: 525, delay: 1350 },
      { label: "XGB", color: "#3b7ddd", target: { x: 395, y: 440 }, slotX: 615, delay: 1650 },
      { label: "FS", color: "#ef4444", target: RED_PROTO, slotX: 705, delay: 1950 }
    ];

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

    function drawSimultaneousBoundaries(t, alpha) {
      if (alpha <= 0.002) return;
      const showT = easeOutCubic(clamp01(t / 700));

      ctx.save();
      ctx.globalAlpha = alpha * showT;

      // 1. SVM margin band & hyperplane
      ctx.save();
      ctx.globalAlpha = 0.45 * alpha * showT;
      ctx.fillStyle = "#f1f5f9";
      ctx.beginPath();
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN + N.x * HALF_MARGIN, M.y - U.y * LINE_HALF_LEN + N.y * HALF_MARGIN);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN + N.x * HALF_MARGIN, M.y + U.y * LINE_HALF_LEN + N.y * HALF_MARGIN);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN - N.x * HALF_MARGIN, M.y + U.y * LINE_HALF_LEN - N.x * HALF_MARGIN);
      ctx.lineTo(M.x - U.x * LINE_HALF_LEN - N.x * HALF_MARGIN, M.y - U.y * LINE_HALF_LEN - N.y * HALF_MARGIN);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.55 * alpha * showT;
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN, M.y - U.y * LINE_HALF_LEN);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN, M.y + U.y * LINE_HALF_LEN);
      ctx.stroke();
      ctx.restore();

      // 2. XGBoost staircase boundary
      ctx.save();
      ctx.globalAlpha = 0.52 * alpha * showT;
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2.0;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(PLOT.left, PLOT.bottom);
      ctx.lineTo(X1, PLOT.bottom);
      ctx.lineTo(X1, Y1);
      ctx.lineTo(X2, Y1);
      ctx.lineTo(X2, Y2);
      ctx.lineTo(X3, Y2);
      ctx.lineTo(X3, Y3);
      ctx.lineTo(PLOT.right, Y3);
      ctx.stroke();
      ctx.restore();

      // 3. Few-Shot Voronoi bisector & prototypes
      ctx.save();
      ctx.globalAlpha = 0.42 * alpha * showT;
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(PROTO_MID.x - PTX * 260, PROTO_MID.y - PTY * 260);
      ctx.lineTo(PROTO_MID.x + PTX * 260, PROTO_MID.y + PTY * 260);
      ctx.stroke();
      ctx.restore();

      const protos = [
        { pt: BLUE_PROTO, color: "#3b7ddd" },
        { pt: RED_PROTO, color: "#ef4444" }
      ];
      for (let i = 0; i < protos.length; i++) {
        ctx.save();
        ctx.globalAlpha = 0.85 * alpha * showT;
        ctx.strokeStyle = protos[i].color;
        ctx.fillStyle = protos[i].color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(protos[i].pt.x, protos[i].pt.y, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(protos[i].pt.x, protos[i].pt.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    function drawParallelRaysAndVotes(t, decideT, alpha) {
      if (alpha <= 0.002) return;

      for (let i = 0; i < VOTES.length; i++) {
        const v = VOTES[i];
        const rayT = easeInOutCubic(clamp01((t - 800) / 700));
        const voteLockT = easeOutBack(clamp01((t - v.delay) / 420));

        if (rayT > 0.002) {
          const tx = lerp(QUERY.x, v.target.x, rayT);
          const ty = lerp(QUERY.y, v.target.y, rayT);

          ctx.save();
          ctx.globalAlpha = (0.35 + 0.45 * voteLockT) * alpha;
          ctx.strokeStyle = voteLockT > 0.1 ? v.color : "#64748b";
          ctx.lineWidth = 2.0 + 1.2 * voteLockT;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(QUERY.x, QUERY.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();
          ctx.restore();
        }

        // Top-right parallel vote ballot slots
        const slotY = 52;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(v.slotX, slotY, 15, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = "600 12px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = "#475569";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(v.label, v.slotX, slotY + 25);

        if (voteLockT > 0.002) {
          const s = easeOutBack(voteLockT);
          ctx.save();
          ctx.translate(v.slotX, slotY);
          ctx.scale(s, s);
          ctx.fillStyle = v.color;
          ctx.beginPath();
          ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      // Majority consensus pulse ring on query point (2 Blue vs 1 Red -> Blue)
      if (decideT > 0.002) {
        const pulse = 1 + 0.08 * Math.sin((t / 420) * Math.PI * 2);
        ctx.save();
        ctx.globalAlpha = 0.45 * decideT * alpha;
        ctx.strokeStyle = "#3b7ddd";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(QUERY.x, QUERY.y, 24 * decideT * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawQuery(t, decideT, alpha) {
      if (alpha <= 0.002) return;
      const appearT = easeOutBack(clamp01(t / 450));
      if (appearT <= 0.002) return;

      const fill = mixColor([68, 68, 68], [59, 125, 221], decideT);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(QUERY.x, QUERY.y);
      ctx.scale(appearT, appearT);

      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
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

      const t = elapsedMs % LOOP_DURATION;
      const resetFade = 1 - easeInOutCubic(clamp01((t - 6200) / 1150));
      const decideT = easeInOutCubic(clamp01((t - 2550) / 850));

      drawAxes(0.88);
      drawSimultaneousBoundaries(t, resetFade);
      drawParallelRaysAndVotes(t, decideT, resetFade);
      drawQuery(t, decideT, resetFade);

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
  //confidence
  (function () {
    const canvas = document.getElementById("routingCanvas");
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

    const LOOP_DURATION = 8000;
    const HALF_CYCLE = LOOP_DURATION * 0.5;

    // Boundary line & confidence buffer band
    const M = { x: 400, y: 400 };
    const INV_SQRT2 = Math.SQRT1_2;
    const U = { x: INV_SQRT2, y: -INV_SQRT2 };
    const N = { x: -INV_SQRT2, y: -INV_SQRT2 };
    const CONF_BAND = 78;
    const LINE_HALF_LEN = 320;

    // High-confidence query (exits early -> Blue) vs. low-confidence query (escalates -> Red)
    const HIGH_CONF_QUERY = { x: 225, y: 235, rgb: [59, 125, 221] };
    const LOW_CONF_QUERY = { x: 418, y: 422, rgb: [239, 68, 68] };
    const ESCALATE_TARGET = { x: 545, y: 535 };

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

    function drawModeBadge(isEscalate, alpha) {
      if (alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "600 18px system-ui, -apple-system, sans-serif";
      ctx.fillStyle = isEscalate ? "#ef4444" : "#1e293b";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(isEscalate ? "Route -> Next Stage" : "Early Exit", PLOT.right, 52);
      ctx.restore();
    }

    function drawConfidenceZone(alpha) {
      if (alpha <= 0.002) return;
      ctx.save();
      ctx.globalAlpha = alpha;

      // Low-confidence threshold band around boundary
      ctx.fillStyle = "#f1f5f9";
      ctx.beginPath();
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN + N.x * CONF_BAND, M.y - U.y * LINE_HALF_LEN + N.y * CONF_BAND);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN + N.x * CONF_BAND, M.y + U.y * LINE_HALF_LEN + N.y * CONF_BAND);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN - N.x * CONF_BAND, M.y + U.y * LINE_HALF_LEN - N.y * CONF_BAND);
      ctx.lineTo(M.x - U.x * LINE_HALF_LEN - N.x * CONF_BAND, M.y - U.y * LINE_HALF_LEN - N.y * CONF_BAND);
      ctx.closePath();
      ctx.fill();

      // Confidence threshold dashed edges
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN + N.x * CONF_BAND, M.y - U.y * LINE_HALF_LEN + N.y * CONF_BAND);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN + N.x * CONF_BAND, M.y + U.y * LINE_HALF_LEN + N.y * CONF_BAND);
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN - N.x * CONF_BAND, M.y - U.y * LINE_HALF_LEN - N.y * CONF_BAND);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN - N.x * CONF_BAND, M.y + U.y * LINE_HALF_LEN - N.y * CONF_BAND);
      ctx.stroke();

      // Primary boundary line
      ctx.setLineDash([]);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(M.x - U.x * LINE_HALF_LEN, M.y - U.y * LINE_HALF_LEN);
      ctx.lineTo(M.x + U.x * LINE_HALF_LEN, M.y + U.y * LINE_HALF_LEN);
      ctx.stroke();

      ctx.restore();
    }

    function renderEarlyExitScenario(localT, alpha) {
      if (alpha <= 0.002) return;
      const appearT = easeOutBack(clamp01(localT / 450));
      const exitT = easeInOutCubic(clamp01((localT - 1100) / 850));

      ctx.save();
      ctx.globalAlpha = alpha;

      // Early-exit vector to upper-left exit port
      if (exitT > 0.002) {
        const endX = lerp(HIGH_CONF_QUERY.x, 130, exitT);
        const endY = lerp(HIGH_CONF_QUERY.y, 130, exitT);
        ctx.strokeStyle = "#3b7ddd";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(HIGH_CONF_QUERY.x, HIGH_CONF_QUERY.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Exit ring marker
        ctx.setLineDash([]);
        ctx.strokeStyle = "#3b7ddd";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(130, 130, 18 * exitT, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (appearT > 0.002) {
        ctx.save();
        ctx.translate(HIGH_CONF_QUERY.x, HIGH_CONF_QUERY.y);
        ctx.scale(appearT, appearT);
        ctx.fillStyle = mixColor([68, 68, 68], HIGH_CONF_QUERY.rgb, exitT);
        ctx.beginPath();
        ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    function renderEscalateScenario(localT, alpha) {
      if (alpha <= 0.002) return;
      const appearT = easeOutBack(clamp01(localT / 450));
      const routeT = easeInOutCubic(clamp01((localT - 1050) / 1000));
      const resolveT = easeInOutCubic(clamp01((localT - 2050) / 650));

      const qx = lerp(LOW_CONF_QUERY.x, ESCALATE_TARGET.x, routeT);
      const qy = lerp(LOW_CONF_QUERY.y, ESCALATE_TARGET.y, routeT);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Routing trajectory into deeper stage region
      if (routeT > 0.002) {
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(LOW_CONF_QUERY.x, LOW_CONF_QUERY.y);
        ctx.lineTo(qx, qy);
        ctx.stroke();

        // Refined stage boundary arc near escalated target
        ctx.setLineDash([]);
        ctx.strokeStyle = "#444444";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(470, 620);
        ctx.lineTo(630, 460);
        ctx.stroke();
      }

      if (appearT > 0.002) {
        ctx.save();
        ctx.translate(qx, qy);
        ctx.scale(appearT, appearT);

        // Uncertainty ring while inside low-confidence band
        const ringAlpha = 1 - routeT * 0.7;
        if (ringAlpha > 0.02) {
          ctx.globalAlpha = alpha * ringAlpha;
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(0, 0, 17, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = mixColor([68, 68, 68], LOW_CONF_QUERY.rgb, resolveT);
        ctx.beginPath();
        ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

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

      const t = elapsedMs % LOOP_DURATION;
      const isEscalate = t >= HALF_CYCLE;
      const localT = isEscalate ? t - HALF_CYCLE : t;

      const fadeIn = easeOutCubic(clamp01(localT / 260));
      const fadeOut = 1 - easeInOutCubic(clamp01((localT - (HALF_CYCLE - 420)) / 420));
      const sceneAlpha = fadeIn * fadeOut;

      drawAxes(0.88);
      drawConfidenceZone(sceneAlpha);
      drawModeBadge(isEscalate, sceneAlpha);

      if (isEscalate) {
        renderEscalateScenario(localT, sceneAlpha);
      } else {
        renderEarlyExitScenario(localT, sceneAlpha);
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