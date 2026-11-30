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