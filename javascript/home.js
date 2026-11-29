// animation
document.addEventListener('DOMContentLoaded', () => {
  const canvasContainer = document.getElementById('canvasContainer');
  const stageViewport = document.getElementById('stageViewport');
  const stage = document.getElementById('illustrationStage');

  if (!canvasContainer || !stageViewport || !stage) return;

  const REF_WIDTH = 1060;
  const REF_HEIGHT = 662;
  let currentScale = 1;

  function updateStageScale() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (vw < 768) {
      const clusterSpan = REF_WIDTH * 0.54;
      const mobileScale = Math.min((vw - 24) / clusterSpan, 0.72);
      currentScale = Math.max(0.46, mobileScale);

      stage.style.left = '50%';
      stage.style.right = 'auto';
      stage.style.top = '0px';
      stage.style.transformOrigin = 'top left';
      stage.style.transform = `translateX(${-REF_WIDTH * 0.71 * currentScale}px) scale(${currentScale})`;

      stageViewport.style.height = `${Math.round(REF_HEIGHT * 0.86 * currentScale)}px`;
    } else {
      const scaleX = vw / REF_WIDTH;
      const scaleY = vh / REF_HEIGHT;
      currentScale = Math.min(scaleX, scaleY);

      if (vw <= 992) {
        currentScale = Math.min(scaleX * 0.92, scaleY * 0.95);
      } else {
        currentScale = Math.max(0.75, Math.min(scaleX, scaleY * 1.05));
      }

      stage.style.left = 'auto';
      stage.style.right = '0px';
      stage.style.top = `${Math.max(0, (vh - REF_HEIGHT * currentScale) * 0.45)}px`;
      stage.style.transformOrigin = 'top right';
      stage.style.transform = `scale(${currentScale})`;
      stageViewport.style.height = '';
    }
  }

  const resizeObserver = new ResizeObserver(() => updateStageScale());
  resizeObserver.observe(canvasContainer);
  window.addEventListener('resize', updateStageScale);
  updateStageScale();
});

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('signUpBtn')?.addEventListener('click', () => {
    window.location.href = 'solution.html';
  });
});

// collabs
function bindCollapsibleBanner(btnId, bodyId, chevronId, eventPrefix = '') {
  const btn = document.getElementById(btnId);
  const body = document.getElementById(bodyId);
  const chevron = document.getElementById(chevronId);
  if (!btn || !body) return null;

  function setCollapsedState(collapsed) {
    body.classList.toggle('is-collapsed', collapsed);
    btn.setAttribute('aria-expanded', String(!collapsed));
    if (chevron) {
      chevron.classList.toggle('is-flipped', collapsed);
    }
    if (eventPrefix) {
      btn.dispatchEvent(
        new CustomEvent(`${eventPrefix}:toggle`, {
          detail: { collapsed, expanded: !collapsed }
        })
      );
    }
  }

  btn.addEventListener('click', () => {
    const nextCollapsed = !body.classList.contains('is-collapsed');
    setCollapsedState(nextCollapsed);
  });

  return {
    collapse: () => setCollapsedState(true),
    expand: () => setCollapsedState(false),
    toggle: () => setCollapsedState(!body.classList.contains('is-collapsed')),
    isCollapsed: () => body.classList.contains('is-collapsed')
  };
}

document.addEventListener('DOMContentLoaded', () => {
  window.problemSection = bindCollapsibleBanner(
    'problemSectionToggleBtn',
    'problemSectionBody',
    'problemSectionChevron',
    'problemSection'
  );

  window.consequencesSection = bindCollapsibleBanner(
    'consequencesSectionToggleBtn',
    'consequencesSectionBody',
    'consequencesSectionChevron',
    'consequencesSection'
  );

  window.solutionSection = bindCollapsibleBanner(
    'solutionSectionToggleBtn',
    'solutionSectionBody',
    'solutionSectionChevron',
    'solutionSection'
  );
  window.keyFeaturesSection = bindCollapsibleBanner(
    'keyFeaturesSectionToggleBtn',
    'keyFeaturesSectionBody',
    'keyFeaturesSectionChevron',
    'keyFeaturesSection'
  );
});
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img")) {
    e.preventDefault();
  }
});

document.querySelectorAll("img").forEach((img) => {
  img.draggable = false;
});