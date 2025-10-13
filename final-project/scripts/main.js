// Footer year + last modified
document.addEventListener("DOMContentLoaded", () => {
  const y = document.getElementById("year");
  const lm = document.getElementById("lastModified");
  if (y) y.textContent = new Date().getFullYear();
  if (lm) lm.textContent = "Last Modified: " + document.lastModified;
});

// Mobile nav (hamburger)
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("primary-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });
}

// Theme toggle with localStorage
const themeBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme") || "light";
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
  if (themeBtn) themeBtn.setAttribute("aria-pressed", "true");
}
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeBtn.setAttribute("aria-pressed", String(isDark));
  });
}

// Articles (Home) — Objects/Arrays + template literals
const articlesData = [
  {
    title: "Hydration Basics",
    img: "images/wellness-1.webp",
    alt: "Glass of water with lemon",
    blurb: "Why 8 cups a day is a solid starting point—and how to adjust."
  },
  {
    title: "Walking for Health",
    img: "images/wellness-2.webp",
    alt: "Person walking on a path",
    blurb: "Small steps add up. Build a sustainable step habit and track it."
  }
];

const articlesEl = document.getElementById("articles");
if (articlesEl) {
  articlesEl.innerHTML = articlesData.map(a => `
    <article class="card article-card">
      <img src="${a.img}" alt="${a.alt}" loading="lazy" />
      <h3>${a.title}</h3>
      <p>${a.blurb}</p>
    </article>
  `).join("");
}
