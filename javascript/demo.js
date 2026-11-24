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
  window.prototypeBanner = bindCollapsibleBanner(
    "prototypeToggleBtn",
    "prototypeBody",
    "prototypeChevron",
    "prototype"
  );

  window.usageBanner = bindCollapsibleBanner(
    "usageToggleBtn",
    "usageBody",
    "usageChevron",
    "usage"
  );

  window.howToUseBanner = bindCollapsibleBanner(
    "howToUseToggleBtn",
    "howToUseBody",
    "howToUseChevron",
    "howToUse"
  );

  window.privacyBanner = bindCollapsibleBanner(
    "privacyToggleBtn",
    "privacyBody",
    "privacyChevron",
    "privacy"
  );

  window.termsBanner = bindCollapsibleBanner(
    "termsToggleBtn",
    "termsBody",
    "termsChevron",
    "terms"
  );
});
function initPrototypeCarousel() {
  const container = document.getElementById("prototypeCarousel");
  const stage = document.getElementById("carouselStage");
  const prevBtn = document.getElementById("carouselPrevBtn");
  const nextBtn = document.getElementById("carouselNextBtn");
  const dotsWrap = document.getElementById("carouselDots");

  if (!container || !stage || !prevBtn || !nextBtn) return;

  // Update with your prototype images and videos
  const slides = [
    { type: "video", src: "demo1.mp4", alt: "Prototype walkthrough video 1" },
    { type: "image", src: "prototype-screen1.png", alt: "Prototype quick scan view" },
    { type: "image", src: "prototype-screen2.png", alt: "Prototype 30-feature inspection view" }
  ];

  if (!slides.length) return;

  const AUTO_ADVANCE_MS = 5000;
  let activeIndex = 0;
  let timerId = null;

  stage.innerHTML = "";
  if (dotsWrap) dotsWrap.innerHTML = "";

  const slideEls = slides.map((item, idx) => {
    const slide = document.createElement("div");
    slide.className = "demo-carousel-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${idx + 1} of ${slides.length}`);

    if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.className = "demo-carousel-media";
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.controls = false;
      video.disablePictureInPicture = true;
      video.setAttribute("controlsList", "nodownload noplaybackrate");
      video.addEventListener("contextmenu", (e) => e.preventDefault());
      slide.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || `Prototype slide ${idx + 1}`;
      img.className = "demo-carousel-media";
      img.draggable = false;
      img.addEventListener("contextmenu", (e) => e.preventDefault());
      slide.appendChild(img);
    }

    stage.appendChild(slide);

    if (dotsWrap) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        showSlide(idx);
        restartTimer();
      });
      dotsWrap.appendChild(dot);
    }

    return slide;
  });

  const dotEls = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".carousel-dot")) : [];

  function syncVideos(currentIdx) {
    slideEls.forEach((slide, idx) => {
      const vid = slide.querySelector("video");
      if (!vid) return;
      if (idx === currentIdx) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }

  function showSlide(nextIdx) {
    activeIndex = (nextIdx + slideEls.length) % slideEls.length;
    slideEls.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
    });
    dotEls.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIndex);
    });
    syncVideos(activeIndex);
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, AUTO_ADVANCE_MS);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function restartTimer() {
    startTimer();
  }

  prevBtn.addEventListener("click", () => {
    showSlide(activeIndex - 1);
    restartTimer();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(activeIndex + 1);
    restartTimer();
  });

  container.addEventListener("mouseenter", stopTimer);
  container.addEventListener("mouseleave", startTimer);

  showSlide(0);
  startTimer();
}

document.addEventListener("DOMContentLoaded", () => {
  initPrototypeCarousel();
});
window.mySection = bindCollapsibleBanner(
  "mySectionToggleBtn",
  "mySectionBody",
  "mySectionChevron",
  "mySection"
);