// Dynamic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle with localStorage persistence
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// One-click copy email button
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyFeedback = document.getElementById("copy-feedback");

copyEmailBtn.addEventListener("click", () => {
  const email = copyEmailBtn.getAttribute("data-email");
  navigator.clipboard.writeText(email).then(() => {
    copyFeedback.textContent = "Copied!";
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 2500);
  });
});

// Direct message form (launches visitor's default email app pre-filled)
const messageForm = document.getElementById("direct-message-form");

messageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const recipient = copyEmailBtn.getAttribute("data-email");
  const name = document.getElementById("sender-name").value.trim();
  const subject = document.getElementById("sender-subject").value.trim();
  const message = document.getElementById("sender-message").value.trim();

  const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
    `${subject} (from ${name})`
  )}&body=${encodeURIComponent(message)}`;

  window.location.href = mailtoLink;
});
