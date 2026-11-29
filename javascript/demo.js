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

function initPrototypeCarousel() {
  const container = document.getElementById("prototypeCarousel");
  const stage = document.getElementById("carouselStage");
  const captionEl = document.getElementById("carouselCaption");
  const prevBtn = document.getElementById("carouselPrevBtn");
  const nextBtn = document.getElementById("carouselNextBtn");
  const dotsWrap = document.getElementById("carouselDots");

  if (!container || !stage || !prevBtn || !nextBtn) return;

  // Prototype images and videos (duration is in milliseconds)
  const slides = [
    {
      type: "image",
      src: "media/legitmate_2.png",
      alt: "quick-scan legitmate",
      caption: "Quick Scan: Legitimate site result",
      duration: 5000
    },
    {
      type: "video",
      src: "media/demo2.mp4",
      alt: "Detailed-scan Demo",
      caption: "Detialed Scan walkthrough",
      duration: 15000
    },
    {
      type: "image",
      src: "media/legitmate.png",
      alt: "detailed-scan legitmate",
      caption: "Detailed Scan: Legitimate",
      duration: 5000
    },
    {
      type: "image",
      src: "media/uncertain.png",
      alt: "detailed-scan uncertain legitmate",
      caption: "Detailed Scan: Uncertain result leaning to legitimate",
      duration: 5000
    },
    {
      type: "image",
      src: "media/uncertain_2.png",
      alt: "detailed-scan uncertain phishing",
      caption: "Detailed Scan: Uncertain result leaning to phishing",
      duration: 5000
    },
    {
      type: "image",
      src: "media/phishing.png",
      alt: "detailed-scan phishing",
      caption: "Detailed Scan: Phishing",
      duration: 5000
    },
    {
      type: "video",
      src: "media/demo1.mp4",
      alt: "modes",
      caption: "Two Modes",
      duration: 11000
    },
    {
      type: "video",
      src: "media/demo_3.mp4",
      alt: "quick-scan mode",
      caption: "Quick Scan Demo",
      duration: 4000
    }
  ];

  if (!slides.length) return;

  const DEFAULT_IMAGE_DURATION_MS = 5000;
  const DEFAULT_VIDEO_DURATION_MS = 16000;
  let activeIndex = 0;
  let timerId = null;
  let isPausedByHover = false;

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
      video.preload = "auto";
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

  function isPrototypeSectionVisible() {
    const prototypeBody = document.getElementById("prototypeBody");
    return prototypeBody ? !prototypeBody.classList.contains("is-collapsed") : true;
  }

  function getSlideDuration(index) {
    const slide = slides[index];
    if (!slide) return DEFAULT_IMAGE_DURATION_MS;
    if (typeof slide.duration === "number") return slide.duration;
    return slide.type === "video" ? DEFAULT_VIDEO_DURATION_MS : DEFAULT_IMAGE_DURATION_MS;
  }

  function syncVideos(currentIdx) {
    const canPlayActive = isPrototypeSectionVisible() && !isPausedByHover;

    slideEls.forEach((slide, idx) => {
      const vid = slide.querySelector("video");
      if (!vid) return;
      if (idx === currentIdx && canPlayActive) {
        if (vid.readyState === 0) {
          vid.load();
        }
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }

  function updateCaption(index) {
    if (!captionEl) return;
    const currentSlide = slides[index];
    const text = currentSlide?.caption ?? currentSlide?.alt ?? "";
    captionEl.textContent = text;
    captionEl.classList.toggle("hidden", !text);
  }

  function showSlide(nextIdx) {
    activeIndex = (nextIdx + slideEls.length) % slideEls.length;
    slideEls.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
    });
    dotEls.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === activeIndex);
    });
    updateCaption(activeIndex);
    syncVideos(activeIndex);
  }

  function scheduleNextAdvance(durationMs) {
    stopTimer();
    if (!isPrototypeSectionVisible() || isPausedByHover) return;

    timerId = window.setTimeout(() => {
      showSlide(activeIndex + 1);
      startTimer();
    }, durationMs);
  }

  function startTimer() {
    stopTimer();
    if (!isPrototypeSectionVisible() || isPausedByHover) return;

    const currentSlide = slides[activeIndex];
    const targetDuration = getSlideDuration(activeIndex);
    const activeVid = slideEls[activeIndex]?.querySelector("video");

    if (currentSlide?.type === "video" && activeVid && activeVid.readyState < 3) {
      let started = false;
      const beginCountdown = () => {
        if (started) return;
        started = true;
        activeVid.removeEventListener("canplay", beginCountdown);
        activeVid.removeEventListener("playing", beginCountdown);
        scheduleNextAdvance(targetDuration);
      };

      activeVid.addEventListener("canplay", beginCountdown, { once: true });
      activeVid.addEventListener("playing", beginCountdown, { once: true });

      // Fallback in case events don't fire before buffering completes
      timerId = window.setTimeout(beginCountdown, 2000);
      return;
    }

    scheduleNextAdvance(targetDuration);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearTimeout(timerId);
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

  container.addEventListener("mouseenter", () => {
    isPausedByHover = true;
    stopTimer();
    const activeVid = slideEls[activeIndex]?.querySelector("video");
    if (activeVid) activeVid.pause();
  });

  container.addEventListener("mouseleave", () => {
    isPausedByHover = false;
    syncVideos(activeIndex);
    startTimer();
  });

  const prototypeBtn = document.getElementById("prototypeToggleBtn");
  if (prototypeBtn) {
    prototypeBtn.addEventListener("prototype:toggle", (e) => {
      if (e.detail?.expanded) {
        syncVideos(activeIndex);
        startTimer();
      } else {
        stopTimer();
        const activeVid = slideEls[activeIndex]?.querySelector("video");
        if (activeVid) activeVid.pause();
      }
    });
  }

  showSlide(0);
  startTimer();
}

document.addEventListener("DOMContentLoaded", () => {
  window.mySection = bindCollapsibleBanner(
    "mySectionToggleBtn",
    "mySectionBody",
    "mySectionChevron",
    "mySection"
  );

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

  window.twoModesSection = bindCollapsibleBanner(
    "twoModesToggleBtn",
    "twoModesBody",
    "twoModesChevron",
    "twoModes"
  );

  window.aboutToolSection = bindCollapsibleBanner(
    "aboutToolToggleBtn",
    "aboutToolBody",
    "aboutToolChevron",
    "aboutTool"
  );

  window.prototypeGallerySection = bindCollapsibleBanner(
    "prototypeGalleryToggleBtn",
    "prototypeGalleryBody",
    "prototypeGalleryChevron",
    "prototypeGallery"
  );

  window.howItWorksSection = bindCollapsibleBanner(
    "howItWorksToggleBtn",
    "howItWorksBody",
    "howItWorksChevron",
    "howItWorks"
  );

  window.toolDemoSection = bindCollapsibleBanner(
    "toolDemoToggleBtn",
    "toolDemoBody",
    "toolDemoChevron",
    "toolDemo"
  );

  window.prosConsSection = bindCollapsibleBanner(
    "prosConsToggleBtn",
    "prosConsBody",
    "prosConsChevron",
    "prosCons"
  );

  window.qaSection = bindCollapsibleBanner(
    "qaSectionToggleBtn",
    "qaSectionBody",
    "qaSectionChevron",
    "qaSection"
  );

  window.feedbackSection = bindCollapsibleBanner(
    "feedbackSectionToggleBtn",
    "feedbackSectionBody",
    "feedbackSectionChevron",
    "feedbackSection"
  );

  initPrototypeCarousel();
});
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img")) {
    e.preventDefault();
  }
});

document.querySelectorAll("img").forEach((img) => {
  img.draggable = false;
});