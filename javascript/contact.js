const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  function sanitizeField(value, maxLength, allowNewlines = false) {
    // Remove control characters (C0 & DEL)
    let cleaned = String(value || "").replace(/[\u0000-\u001F\u007F]/g, (char) =>
      allowNewlines && (char === "\n" || char === "\r") ? char : ""
    );

    if (allowNewlines) {
      cleaned = cleaned.replace(/\r\n?/g, "\n").trim();
    } else {
      // Collapse internal line breaks/spaces for single-line fields like name/email
      cleaned = cleaned.replace(/\s+/g, " ").trim();
    }

    return cleaned.slice(0, maxLength);
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const recipient = "info@scantphish.dpdns.org";
    const name = sanitizeField(document.getElementById("name").value, 100, false);
    const senderEmail = sanitizeField(document.getElementById("email").value, 150, false);
    const message = sanitizeField(document.getElementById("message").value, 2000, true);

    if (!name || !senderEmail || !message) {
      formNote.textContent = "Please fill out all fields with valid text.";
      return;
    }

    const subject = encodeURIComponent(`Research Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    formNote.textContent = `If your email app didn't open, send your message directly to ${recipient}.`;
  });
  document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img")) {
    e.preventDefault();
  }
});

document.querySelectorAll("img").forEach((img) => {
  img.draggable = false;
});