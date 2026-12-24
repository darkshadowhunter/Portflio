function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const isOpen = menu.classList.toggle("open");
  icon.classList.toggle("open", isOpen);
  icon.setAttribute("aria-expanded", String(isOpen));
}

// Close mobile menu when clicking outside
document.addEventListener("click", (event) => {
  const nav = document.getElementById("hamburger-nav");
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (
    nav &&
    menu &&
    icon &&
    menu.classList.contains("open") &&
    !nav.contains(event.target)
  ) {
    menu.classList.remove("open");
    icon.classList.remove("open");
    icon.setAttribute("aria-expanded", "false");
  }
});

// Reading progress strip + active nav link
const progressBar = document.getElementById("reading-progress");
const navLinks = Array.from(document.querySelectorAll("#desktop-nav .nav-tab"));
const sections = Array.from(document.querySelectorAll("main section[id]"));

function updateScrollUI() {
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }

  let currentId = "";
  const scrollPos = window.scrollY + 180;
  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", matches);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("load", updateScrollUI);

// Scroll reveal for comic panels (animates skill power bars too)
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("in-view"));
}

// Fun comic SFX burst on clicks for elements with data-sfx
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function spawnSfx(text, x, y) {
  if (prefersReducedMotion || !text) return;
  const pop = document.createElement("span");
  pop.className = "sfx-pop";
  pop.textContent = text;
  const tilt = (Math.random() * 24 - 12).toFixed(1);
  pop.style.left = `${x}px`;
  pop.style.top = `${y - 36}px`;
  pop.style.setProperty("--sfx-rot", `${tilt}deg`);
  document.body.appendChild(pop);
  pop.addEventListener("animationend", () => pop.remove());
}

document.querySelectorAll("[data-sfx]").forEach((el) => {
  el.addEventListener("click", (event) => {
    const rect = el.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    spawnSfx(el.getAttribute("data-sfx"), x, y);
  });

  if (el.getAttribute("role") === "button") {
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const rect = el.getBoundingClientRect();
        spawnSfx(
          el.getAttribute("data-sfx"),
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      }
    });
  }
});
