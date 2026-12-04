
const modal = document.querySelector("#legalModal");
const content = document.querySelector("#legalContent");
const closeButton = document.querySelector(".legal-close");
const overlay = document.querySelector(".legal-overlay");

const legalWindow = modal.querySelector(".legal-window");

// OPEN LEGAL PAGE
async function openLegal(file) {
  try {
    const response = await fetch(file);

    if (!response.ok) {
      throw new Error(`Could not load ${file}`);
    }

    const html = await response.text();

    const parser = new DOMParser();
    const parsedDocument = parser.parseFromString(html, "text/html");

    const legalPage = parsedDocument.querySelector(".legal-page");

    if (!legalPage) {
      throw new Error("Legal content was not found.");
    }

    content.innerHTML = legalPage.outerHTML;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    legalWindow.scrollTop = 0;

  } catch (error) {
    console.error("Legal modal error:", error);
  }
}

// CLOSE LEGAL PAGE
function closeLegal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// FOOTER LINKS
document.querySelectorAll("[data-legal]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openLegal(link.dataset.legal);
  });
});

// CLOSE BUTTON
closeButton.addEventListener("click", closeLegal);

// CLICK ON OVERLAY
overlay.addEventListener("click", closeLegal);

// CLOSE WITH ESCAPE
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeLegal();
  }
});
