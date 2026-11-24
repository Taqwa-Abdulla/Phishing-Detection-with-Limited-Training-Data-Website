/**
     * Responsive Proportional Stage Scaler
     * Keeps the entire CSS/SVG illustration cluster aligned and responsive across
     * ultra-wide, desktop, tablet, and mobile viewports.
     */
    //Home page
    document.addEventListener('DOMContentLoaded', () => {
      const canvasContainer = document.getElementById('canvasContainer');
      const stageViewport = document.getElementById('stageViewport');
      const stage = document.getElementById('illustrationStage');

      const REF_WIDTH = 1060;
      const REF_HEIGHT = 662;
      let currentScale = 1;

      // Dynamically scale the 1060x662 illustration stage to fit any screen size cleanly
      function updateStageScale() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        if (vw < 768) {
          // Mobile stacked mode: center the illustration cluster (which spans ~45% to ~95% of REF_WIDTH)
          const clusterSpan = REF_WIDTH * 0.54;
          const mobileScale = Math.min((vw - 24) / clusterSpan, 0.72);
          currentScale = Math.max(0.46, mobileScale);

          // Shift horizontal center so the right-side illustration cluster is centered in mobile viewport
          stage.style.left = '50%';
          stage.style.right = 'auto';
          stage.style.top = '0px';
          stage.style.transformOrigin = 'top left';
          stage.style.transform = `translateX(${-REF_WIDTH * 0.71 * currentScale}px) scale(${currentScale})`;

          // Adjust viewport height cleanly to fit scaled artwork
          stageViewport.style.height = `${Math.round(REF_HEIGHT * 0.86 * currentScale)}px`;
        } else {
          // Tablet, Desktop & Ultra-Wide mode: scale proportionally against container dimensions
          const scaleX = vw / REF_WIDTH;
          const scaleY = vh / REF_HEIGHT;
          currentScale = Math.min(scaleX, scaleY);

          // Prevent excessive shrink on short landscape screens while avoiding left-text overlap on tablets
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

      // Observe viewport and container resizes smoothly
      const resizeObserver = new ResizeObserver(() => updateStageScale());
      resizeObserver.observe(canvasContainer);
      window.addEventListener('resize', updateStageScale);
      updateStageScale();
    });
    document.getElementById('signUpBtn')?.addEventListener('click', () => {
    window.location.href = 'solution.html';
  });

// About Us
const slides = [
  {
    label: "Objectives",
    thin: "To ",
    bold: "Investigate",
    text: "Optimal machine learning techniques that can address phishing URL detection challenges with limited data.",
    btnText: "LEARN MORE",
    btnHref: "solution.html"
  },
  {
    label: "Objectives",
    thin: "To ",
    bold: "Analyze & Compare",
    text: "Performance of the selected machine learning techniques in practical scenarios.",
    btnText: "LEARN MORE",
    btnHref: "solution.html"
  },
  {
    label: "Objectives",
    thin: "To ",
    bold: "Discuss",
    text: "Strengths and limitations of these techniques from the viewpoint of cybersecurity resilience and organizational feasibility.",
    btnText: "LEARN MORE",
    btnHref: "solution.html"
  },
  {
    label: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-star inline-block text-[#1b569e]" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5.0 0 0-.461 0z"/>
    </svg>`,
    thin: "STAY ",
    bold: "PROTECTED",
    text: "Try out tool in its Beta version for free!",
    btnText: "GET PROTECTED",
    btnHref: "demo.html"
  }
];

const READ_DURATION_MS = 9000;
const FADE_DURATION_MS = 220;

const dots = document.querySelectorAll('.dot');
const slideContent = document.getElementById('slideContent');
const slideEyebrow = document.getElementById('slideEyebrow');
const headlineThin = document.getElementById('headlineThin');
const headlineBold = document.getElementById('headlineBold');
const slideDescription = document.getElementById('slideDescription');
const ctaButton = document.getElementById('ctaButton');

let currentIndex = 0;
let autoPlayTimer = null;
let fadeTimer = null;

function renderSlide(index) {
  const slide = slides[index];
  if (!slide) return;

  if (slideEyebrow) {
    slideEyebrow.innerHTML = slide.label || "";
    slideEyebrow.classList.toggle("hidden", !slide.label);
  }
  if (headlineThin) headlineThin.textContent = slide.thin;
  if (headlineBold) headlineBold.textContent = slide.bold;
  if (slideDescription) slideDescription.textContent = slide.text;
  if (ctaButton) {
    ctaButton.textContent = slide.btnText;
    if (slide.btnHref) {
      ctaButton.setAttribute("href", slide.btnHref);
    }
  }
}

function goToSlide(index) {
  if (Number.isNaN(index) || index < 0 || index >= slides.length) return;
  if (index === currentIndex) return;

  currentIndex = index;

  dots.forEach((dot, i) => {
    const isActive = i === currentIndex;
    dot.classList.toggle('active', isActive);
    dot.setAttribute('aria-selected', String(isActive));
  });

  clearTimeout(fadeTimer);

  if (!slideContent) {
    renderSlide(currentIndex);
    return;
  }

  slideContent.classList.add('fade-out');
  fadeTimer = setTimeout(() => {
    renderSlide(currentIndex);
    slideContent.classList.remove('fade-out');
  }, FADE_DURATION_MS);
}

function startAutoPlay() {
  clearInterval(autoPlayTimer);
  if (slides.length <= 1) return;

  autoPlayTimer = setInterval(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex);
  }, READ_DURATION_MS);
}

function pauseAutoPlay() {
  clearInterval(autoPlayTimer);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    pauseAutoPlay();
    const rawIndex = dot.dataset.index !== undefined ? Number(dot.dataset.index) : i;
    goToSlide(rawIndex);
    startAutoPlay();
  });
});

if (slideContent) {
  slideContent.addEventListener('mouseenter', pauseAutoPlay);
  slideContent.addEventListener('mouseleave', startAutoPlay);
  slideContent.addEventListener('focusin', pauseAutoPlay);
  slideContent.addEventListener('focusout', startAutoPlay);
}

renderSlide(currentIndex);
startAutoPlay();