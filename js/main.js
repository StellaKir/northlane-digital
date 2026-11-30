import "./navbar.js";
import "./projects.js";
import "./animations.js";

const typingElement = document.getElementById("typingText");

const text = "We're Northlane Digital";

let index = 0;

typingElement.classList.add("typing");

function typeText() {
  if (index < text.length) {
    typingElement.textContent += text.charAt(index);

    index++;

    setTimeout(typeText, 75);
  } else {
    // όταν τελειώσει το typing,
    // εξαφανίζεται ο cursor
    setTimeout(() => {
      typingElement.classList.remove("typing");
    }, 300);
  }
}

setTimeout(typeText, 700);

const navbar = document.querySelector(".site-header");
const introSection = document.querySelector(".intro-screen");

window.addEventListener("scroll", () => {
  const introHeight = introSection.offsetHeight;

  if (window.scrollY >= introHeight - 100) {
    navbar.classList.add("nav-visible");
  } else {
    navbar.classList.remove("nav-visible");
  }
});

const heroSection = document.querySelector(".hero");

const sketchCard = document.querySelector(".hero-card-sketch");
const codeCard = document.querySelector(".hero-card-code");
const launchCard = document.querySelector(".hero-card-launch");

const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {

        // 1. SKETCH
        setTimeout(() => {
          sketchCard.classList.add("is-visible");
        }, 200);

        // 2. BUILD
        setTimeout(() => {
          codeCard.classList.add("is-visible");
        }, 1100);

        // 3. LAUNCH
        setTimeout(() => {
          launchCard.classList.add("is-visible");
        }, 2000);

        // το animation γίνεται μόνο μία φορά
        heroObserver.unobserve(heroSection);
      }
    });
  },
  {
    threshold: 0.35,
  }
);

heroObserver.observe(heroSection);