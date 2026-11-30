const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const directEmailLink = document.getElementById("directEmailLink");

const RECIPIENT = "info@scantphish.dpdns.org"; // Replace with your real email address

function sanitizeField(value, maxLength, allowNewlines = false) {
  let cleaned = String(value || "").replace(/[\u0000-\u001F\u007F]/g, (char) =>
    allowNewlines && (char === "\n" || char === "\r") ? char : ""
  );

  if (allowNewlines) {
    cleaned = cleaned.replace(/\r\n?/g, "\n").trim();
  } else {
    cleaned = cleaned.replace(/\s+/g, " ").trim();
  }

  return cleaned.slice(0, maxLength);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = sanitizeField(document.getElementById("name").value, 100, false);
  const senderEmail = sanitizeField(document.getElementById("email").value, 150, false);
  const message = sanitizeField(document.getElementById("message").value, 1000, true);

  if (!name || !senderEmail || !message) {
    formNote.textContent = "Please fill out all fields with valid text.";
    return;
  }

  const subject = encodeURIComponent(`Research Inquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
  );
  const mailtoUrl = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;

  // Trigger via a temporary anchor click rather than window.location.href
  const tempLink = document.createElement("a");
  tempLink.href = mailtoUrl;
  tempLink.style.display = "none";
  document.body.appendChild(tempLink);
  tempLink.click();
  tempLink.remove();

  formNote.textContent = `If your email app didn't open, send your message directly to ${RECIPIENT}.`;
});

if (directEmailLink) {
  directEmailLink.href = `mailto:${RECIPIENT}`;
}

document.addEventListener("contextmenu", (e) => {
  if (e.target.closest("img")) {
    e.preventDefault();
  }
});

document.querySelectorAll("img").forEach((img) => {
  img.draggable = false;
});