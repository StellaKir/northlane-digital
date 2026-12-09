import "./navbar.js";
import "./projects.js";
import "./animations.js";
import "./legaltermspriv.js";
import "./about.js";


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

// PROJECT 3D TILT EFFECT

const preview = document.querySelector(".project-preview");

if (preview) {
  preview.addEventListener("mousemove", (e) => {
    const previewCard = preview.querySelector(".project-browser");

    if (!previewCard) return;

    const rect = preview.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    previewCard.style.transition = "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)";

    previewCard.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(0.98)
    `;
  });

  preview.addEventListener("mouseleave", () => {
    const previewCard = preview.querySelector(".project-browser");

    if (!previewCard) return;

    previewCard.style.transition = "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
    previewCard.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
}
