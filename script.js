// ==================== 3D PRELOADER ====================
(() => {
  const preloader = document.getElementById("preloader");
  const bar = document.getElementById("loader-bar");
  const percentEl = document.getElementById("loader-percent");
  let progress = 0;

  const tick = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 16) + 10);
    if (bar) bar.style.width = `${progress}%`;
    if (percentEl) percentEl.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        preloader?.classList.add("hidden");
        preloader?.setAttribute("aria-hidden", "true");
        document.body.classList.remove("is-loading");
      }, 220);
    }
  }, 75);
})();

// ==================== THEME TOGGLE ====================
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

// ==================== COPY EMAIL ====================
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

// ==================== COPYRIGHT YEAR ====================
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// ==================== GITHUB REPO COUNT ====================
fetch("https://api.github.com/users/Rounak-2008")
  .then((res) => (res.ok ? res.json() : null))
  .then((data) => {
    const repoEl = document.getElementById("gh-repos");
    if (data && typeof data.public_repos === "number" && repoEl) {
      repoEl.textContent = String(data.public_repos);
    }
  })
  .catch(() => {});

// ==================== CURSOR AMBIENT GLOW ====================
const glow = document.getElementById("cursor-glow");
window.addEventListener("pointermove", (e) => {
  if (!glow) return;
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// ==================== SCROLL PROGRESS, ACTIVE NAV & BACK-TO-TOP ====================
const progressBar = document.getElementById("scroll-progress");
const backToTopBtn = document.getElementById("back-to-top");
const navLinks = document.querySelectorAll(".nav-links a[data-section]");
const sections = document.querySelectorAll("section[id]");

backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docHeight > 0) {
    progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
  }
  backToTopBtn?.classList.toggle("visible", scrollTop > 420);

  let current = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 160) {
      current = sec.getAttribute("id") || "";
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section") === current);
  });
}, { passive: true });

// ==================== TYPEWRITER ROLES ====================
(() => {
  const target = document.getElementById("typewriter-text");
  if (!target) return;

  const roles = [
    "Quantitative Research & Finance Enthusiast",
    "AI Safety & LLM Evaluation Builder",
    "B.Tech CS & AI @ Newton School of Technology",
    "FastAPI & Local-LLM Tooling Developer",
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function step() {
    const word = roles[roleIdx];
    target.textContent = deleting ? word.slice(0, charIdx--) : word.slice(0, charIdx++);

    let delay = deleting ? 32 : 58;
    if (!deleting && charIdx > word.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      charIdx = 0;
      delay = 320;
    }
    setTimeout(step, delay);
  }

  step();
})();

// ==================== MAGNETIC BUTTONS ====================
document.querySelectorAll(".magnetic").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
    btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  });
  btn.addEventListener("pointerleave", () => {
    btn.style.transform = "";
  });
});

// ==================== 3D PERSPECTIVE TILT CARDS ====================
document.querySelectorAll(".tilt-card").forEach((card) => {
  const maxTilt = 9;

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -maxTilt * 2;
    const ry = ((x / rect.width) - 0.5) * maxTilt * 2;

    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
});

// ==================== 3D SCROLL REVEAL ====================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal-3d").forEach((el) => observer.observe(el));

// ==================== 3D NEURAL PARTICLE FIELD CANVAS ====================
(() => {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / width - 0.5) * 2;
    mouseY = (e.clientY / height - 0.5) * 2;
  });

  const COUNT = 65;
  const points = Array.from({ length: COUNT }, () => ({
    x: (Math.random() - 0.5) * 1200,
    y: (Math.random() - 0.5) * 900,
    z: Math.random() * 900 + 100,
    vz: -(Math.random() * 0.65 + 0.25),
  }));

  let angleY = 0;

  function render() {
    ctx.clearRect(0, 0, width, height);
    const isLight = root.getAttribute("data-theme") === "light";
    const nodeColor = isLight ? "rgba(2, 132, 199, 0.45)" : "rgba(56, 189, 248, 0.55)";
    const lineRgb = isLight ? "79, 70, 229" : "129, 140, 248";

    angleY += 0.0012;
    const cosY = Math.cos(angleY + mouseX * 0.15);
    const sinY = Math.sin(angleY + mouseX * 0.15);
    const fov = 520;

    const projected = [];

    for (const p of points) {
      p.z += p.vz;
      if (p.z < 60) {
        p.z = 950;
        p.x = (Math.random() - 0.5) * 1200;
        p.y = (Math.random() - 0.5) * 900;
      }

      const rx = p.x * cosY - p.z * sinY;
      const rz = p.x * sinY + p.z * cosY + 450;
      const ry = p.y + mouseY * 60;

      if (rz <= 20) continue;
      const scale = fov / rz;
      const sx = width / 2 + rx * scale;
      const sy = height / 2 + ry * scale;

      projected.push({ sx, sy, scale, rz });

      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(1.2, 2.8 * scale), 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();
    }

    // Connect nearby projected 3D nodes
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const dx = projected[i].sx - projected[j].sx;
        const dy = projected[i].sy - projected[j].sy;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.22;
          ctx.beginPath();
          ctx.moveTo(projected[i].sx, projected[i].sy);
          ctx.lineTo(projected[j].sx, projected[j].sy);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
})();
