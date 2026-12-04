
// =========================
// PROCESS SCROLL ANIMATION
// =========================

const processSection = document.querySelector(".process");

if (processSection) {
  const processObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          processSection.classList.add("is-visible");
          processObserver.unobserve(processSection);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  processObserver.observe(processSection);
}
