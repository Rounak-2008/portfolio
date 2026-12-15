// Theme toggle with localStorage persistence
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Copy email button
const copyBtn = document.getElementById("copy-email");
copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.getAttribute("data-email");
  if (!email) return;
  try {
    await navigator.clipboard.writeText(email);
    const prev = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.textContent = prev;
    }, 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Dynamic copyright year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Gracefully refresh public repo count from GitHub API
fetch("https://api.github.com/users/Rounak-2008")
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    const repoEl = document.getElementById("gh-repos");
    if (data && typeof data.public_repos === "number" && repoEl) {
      repoEl.textContent = String(data.public_repos);
    }
  })
  .catch(() => {});
