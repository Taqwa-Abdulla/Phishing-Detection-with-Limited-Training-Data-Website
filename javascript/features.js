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
  window.benefitsSection = bindCollapsibleBanner(
    "benefitsToggleBtn",
    "benefitsBody",
    "benefitsChevron",
    "benefits"
  );
});
document.addEventListener("DOMContentLoaded", () => {
  window.capabilitiesSection = bindCollapsibleBanner(
    "capabilitiesToggleBtn",
    "capabilitiesBody",
    "capabilitiesChevron",
    "capabilities"
  );

  window.audienceSection = bindCollapsibleBanner(
    "audienceToggleBtn",
    "audienceBody",
    "audienceChevron",
    "audience"
  );

  window.edgeSection = bindCollapsibleBanner(
    "edgeToggleBtn",
    "edgeBody",
    "edgeChevron",
    "edge"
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