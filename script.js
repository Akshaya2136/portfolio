/* ========================================
   Akshaya Yammadi — Portfolio Scripts
   ======================================== */

// ---------- Typing Animation ----------
const roles = ["AI/ML Enthusiast", "Software Developer", "Problem Solver"];
let roleIdx = 0;
let charIdx = 0;
let typing = true;
const typingEl = document.getElementById("typingText");

function typeLoop() {
  const current = roles[roleIdx];
  if (typing) {
    if (charIdx < current.length) {
      typingEl.textContent = current.slice(0, ++charIdx);
      setTimeout(typeLoop, 80);
    } else {
      setTimeout(() => { typing = false; typeLoop(); }, 1800);
    }
  } else {
    if (charIdx > 0) {
      typingEl.textContent = current.slice(0, --charIdx);
      setTimeout(typeLoop, 40);
    } else {
      roleIdx = (roleIdx + 1) % roles.length;
      typing = true;
      setTimeout(typeLoop, 300);
    }
  }
}
typeLoop();

// ---------- Navbar Scroll Effect ----------
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section, .hero");

function onScroll() {
  // Navbar background
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  // Active link highlighting
  let current = "";
  sections.forEach((sec) => {
    if (sec.getBoundingClientRect().top <= 120) {
      current = sec.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", onScroll);

// ---------- Mobile Menu Toggle ----------
const menuToggle = document.getElementById("menuToggle");
const navLinksContainer = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  navLinksContainer.classList.toggle("open");
});

// Close menu on link click (mobile)
navLinksContainer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinksContainer.classList.remove("open");
  });
});

// ---------- Scroll Fade-in Animation ----------
const fadeEls = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

fadeEls.forEach((el) => observer.observe(el));
