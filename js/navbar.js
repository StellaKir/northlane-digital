const header = document.querySelector(".site-header");
const intro = document.querySelector(".intro-screen");

function updateNavbar() {
  const introBottom = intro.getBoundingClientRect().bottom;

  if (introBottom <= 80) {
    header.classList.add("nav-visible");
  } else {
    header.classList.remove("nav-visible");
  }
}

window.addEventListener("scroll", updateNavbar);

updateNavbar();

/* =========================
   MOBILE NAVIGATION
========================== */

const menuToggle = document.querySelector(".navbar-toggle");
const navbarNav = document.querySelector(".navbar-nav");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

function closeMenu() {
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

function openMenu() {
  header.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.contains("menu-open");

  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Κλείσιμο όταν επιλέγουμε μια ενότητα
navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Κλείσιμο με Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// Κλείσιμο όταν πατάμε έξω από το navbar
document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) {
    closeMenu();
  }
});

// Κλείσιμο όταν επιστρέφουμε σε desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});