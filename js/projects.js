
const preview = document.querySelector(".project-preview");
const info = document.querySelector(".project-info");

const nextBtn = document.querySelector(".project-next");
const prevBtn = document.querySelector(".project-prev");

const currentCounter = document.querySelector("#currentProject");
const totalCounter = document.querySelector("#totalProjects");

const projects = [
  {
    category: "WEB DESIGN & DEV",
    name: "Exlibris Zevgoli",
    image: "assets/images/projects/exlibris.png",
    meta: "Digital archive · 2025",
    challenge:
      "A decades-long exlibris collection with no organised, presentable home online.",
    work:
      "Strategy, UX/UI, visual design and development of a restrained digital archive, built to make the collection easy to explore, search and reference.",
    result:
      "A living reference site for the collection's community to browse, explore and cite over time.",
    link: "https://exlibris-zevgoli.gr/el",
    previewLabel: "A LIVING DIGITAL ARCHIVE",
    previewTitle: "Exlibris Zevgoli",
    previewText: "Explore the world of exlibris."
    
  },
  {
    category: "BRAND & APP DEV",
    name: "Didasko",
    image: "assets/images/projects/didasko.png",
    meta: "Educational platform · 2025",
    challenge:
      "Tutors needed one place to manage students, classes and schedules — nothing off the shelf fit them.",
    work:
      "Built the brand, the interface, and the full application from the ground up.",
    result:
      "A working platform tutors use day to day instead of spreadsheets and paper.",
    link: "",
    previewLabel: "EDUCATIONAL PLATFORM",
    previewTitle: "Didasko",
    previewText: "A smarter way to manage teaching."
  },
  {
    category: "BRANDING & IDENTITY",
    name: "The Jo.An. Project",
    image: "assets/images/projects/joan.jpg",
    meta: "Brand identity concept · 2025",
    challenge:
      "A handmade product line with real products, but no visual identity to carry them.",
    work:
      "Developed the naming logic, visual language and palette straight from the story behind it.",
    result:
      "A brand identity ready to carry the products into their first market.",
    link: "",
    previewLabel: "BRAND IDENTITY",
    previewTitle: "JO.AN.",
    previewText: "A brand with its own story."
  }
];

let activeProject = 0;

function renderProject(index) {
  const project = projects[index];

  preview.innerHTML = `
    <div class="project-browser ${
  project.name !== "Exlibris Zevgoli" ? "image-only" : ""
}">
  ${
    project.name === "Exlibris Zevgoli"
      ? `
        <div class="project-browser-bar">
          <span class="project-browser-brand">${project.name}</span>
          <span class="project-browser-label">${project.previewLabel}</span>
        </div>
      `
      : ""
  }

      <div class="project-browser-content ${
  project.name !== "Exlibris Zevgoli" ? "full-preview" : ""
}">
  ${
    project.name === "Exlibris Zevgoli"
      ? `
        <div class="project-browser-copy">
          <span class="project-browser-eyebrow">
            — ${project.previewLabel}
          </span>
          <h3>${project.previewTitle}</h3>
          <p>${project.previewText}</p>
        </div>
      `
      : ""
  }

  <div class="project-browser-art">
    <img
      src="${project.image}"
      alt="${project.name}"
      class="project-image"
    />
  </div>
</div>
    </div>
  `;

  info.innerHTML = `
    <span class="project-category">${project.category}</span>

    <h3 class="project-name">${project.name}</h3>

    <span class="project-meta">${project.meta}</span>

    <div class="project-detail">
      <span class="project-detail-label">CHALLENGE</span>
      <p>${project.challenge}</p>
    </div>

    <div class="project-detail">
      <span class="project-detail-label">WHAT WE DID</span>
      <p>${project.work}</p>
    </div>

    <div class="project-detail">
      <span class="project-detail-label">RESULT</span>
      <p>${project.result}</p>
    </div>

    ${
      project.link
        ? `
          <div class="project-detail project-detail-link">
            <a
              href="${project.link}"
              class="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              VISIT SITE <span>↗</span>
            </a>
          </div>
        `
        : ""
    }
  `;

  currentCounter.textContent = String(index + 1).padStart(2, "0");
  totalCounter.textContent = String(projects.length).padStart(2, "0");
}

// Initial project
renderProject(activeProject);

// PROJECT SLIDE ANIMATION

let isAnimating = false;

function changeProject(direction) {
  if (isAnimating) return;

  isAnimating = true;

  const exitDirection = direction === "next" ? -1 : 1;
  const enterDirection = direction === "next" ? 1 : -1;

  const elements = [preview, info];

  elements.forEach((element) => {
    element.style.transition =
      "transform 0.45s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.45s ease";

    element.style.transform = `translateX(${exitDirection * 100}%)`;
    element.style.opacity = "0";
  });

  setTimeout(() => {
    activeProject =
      direction === "next"
        ? (activeProject + 1) % projects.length
        : (activeProject - 1 + projects.length) % projects.length;

    renderProject(activeProject);

    elements.forEach((element) => {
      element.style.transition = "none";
      element.style.transform = `translateX(${enterDirection * 100}%)`;
      element.style.opacity = "0";
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        elements.forEach((element) => {
          element.style.transition =
            "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease";

          element.style.transform = "translateX(0)";
          element.style.opacity = "1";
        });
      });
    });

    setTimeout(() => {
      elements.forEach((element) => {
        element.style.transition = "";
        element.style.transform = "";
        element.style.opacity = "";
      });

      isAnimating = false;
    }, 570);

  }, 450);
}

nextBtn.addEventListener("click", () => changeProject("next"));
prevBtn.addEventListener("click", () => changeProject("prev"));