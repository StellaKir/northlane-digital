
const stage = document.querySelector("#aboutStage");

if (stage) {
  const buttons = stage.querySelectorAll(".plus");
  const overlay = stage.querySelector(".dimall");
  const closeButton = stage.querySelector(".cls");
  const hint = stage.querySelector(".hint");

  const svg = stage.querySelector(".arcs");
  const curve = stage.querySelector("#aboutCurve");

  const dotA = stage.querySelector("#aboutDotA");
  const dotB = stage.querySelector("#aboutDotB");

  const haloA = stage.querySelector("#aboutHaloA");
  const haloB = stage.querySelector("#aboutHaloB");

  const pulse = stage.querySelector("#aboutPulse");

  const coarse =
    window.matchMedia("(hover: none)").matches ||
    window.matchMedia("(max-width: 820px)").matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (coarse && hint) {
    hint.textContent = "TAP + TO MEET US";
  }

  /* =========================
     OPEN / CLOSE DETAILS
  ========================== */

  function openMember(member) {
    stage.dataset.a = member;

    buttons.forEach((button) => {
      button.setAttribute(
        "aria-expanded",
        button.dataset.z === member ? "true" : "false"
      );
    });
  }

  function closeMember() {
    stage.dataset.a = "";

    buttons.forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const member = button.dataset.z;

      if (stage.dataset.a === member) {
        closeMember();
      } else {
        openMember(member);
      }
    });
  });

  if (overlay) {
    overlay.addEventListener("click", closeMember);
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeMember);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && stage.dataset.a !== "") {
      closeMember();
    }
  });

  /* =========================
     CURVE ANIMATION
  ========================== */

  if (svg && curve && !reducedMotion) {
    const mobileQuery = window.matchMedia("(max-width: 820px)");

    let length = 0;
    let scale = 1;

    let targetA = 0.5;
    let targetB = 0.5;

    let positionA = 0;
    let positionB = 1;

    let hoverMember = "";

    let lastTime = performance.now();

    let pulseStart = null;
    let nextPulse = 0;

    function updateGeometry() {
      const mobile = mobileQuery.matches;

      scale = mobile ? 2 : 1;

      svg.setAttribute(
        "viewBox",
        mobile ? "0 0 1000 1250" : "0 0 1000 667"
      );

      curve.setAttribute(
        "d",
        mobile
          ? "M120 880 C 300 700, 700 700, 880 880"
          : "M140 470 C 330 330, 670 330, 860 470"
      );

      length = curve.getTotalLength();

      [dotA, dotB].forEach((dot) => {
        dot.setAttribute("r", 5 * scale);
      });

      [haloA, haloB].forEach((halo) => {
        halo.setAttribute("r", 13 * scale);
      });
    }

    function getPoint(position) {
      return curve.getPointAtLength(position * length);
    }

    function updateTargets() {
  const active = stage.dataset.a;

  if (active === "i") {
    // Stella – right
    targetA = 0.5;
    targetB = 0.91;
  } else if (active === "s") {
    // Ioanna – left
    targetA = 0.09;
    targetB = 0.5;
  } else if (hoverMember === "i") {
    // Stella – right
    targetA = 0.5;
    targetB = 0.62;
  } else if (hoverMember === "s") {
    // Ioanna – left
    targetA = 0.38;
    targetB = 0.5;
  } else {
    targetA = 0.5;
    targetB = 0.5;
  }
}

    function placeDots() {
      const A = getPoint(positionA);
      const B = getPoint(positionB);

      dotA.setAttribute("cx", A.x);
      dotA.setAttribute("cy", A.y);

      dotB.setAttribute("cx", B.x);
      dotB.setAttribute("cy", B.y);

      haloA.setAttribute("cx", A.x);
      haloA.setAttribute("cy", A.y);

      haloB.setAttribute("cx", B.x);
      haloB.setAttribute("cy", B.y);
    }

    /* Hover and keyboard focus */

    buttons.forEach((button) => {
      const member = button.dataset.z;

      button.addEventListener("mouseenter", () => {
        hoverMember = member;
        updateTargets();
      });

      button.addEventListener("mouseleave", () => {
        hoverMember = "";
        updateTargets();
      });

      button.addEventListener("focus", () => {
        hoverMember = member;
        updateTargets();
      });

      button.addEventListener("blur", () => {
        hoverMember = "";
        updateTargets();
      });
    });

    /* Observe opened member */

    const observer = new MutationObserver(updateTargets);

    observer.observe(stage, {
      attributes: true,
      attributeFilter: ["data-a"],
    });

    /* Geometry */

    updateGeometry();

    mobileQuery.addEventListener("change", updateGeometry);

    /* Animation loop */

    function animate(now) {
      const delta = Math.min(0.05, (now - lastTime) / 1000);

      lastTime = now;

      const easing = 1 - Math.exp(-delta * 2.2);

      positionA += (targetA - positionA) * easing;
      positionB += (targetB - positionB) * easing;

      const joined =
        Math.abs(positionA - 0.5) < 0.01 &&
        Math.abs(positionB - 0.5) < 0.01;

      svg.classList.toggle("joined", joined);

      if (joined) {
  if (pulseStart === null) {
    pulseStart = now;
    nextPulse = now;
  }

  if (now >= nextPulse) {
    pulseStart = now;
    nextPulse = now + 4000;
  }
} else {
  pulseStart = null;
  nextPulse = 0;
  pulse.style.opacity = 0;
}

if (pulseStart !== null) {
  const progress = Math.min(
    1,
    (now - pulseStart) / 1800
  );

  const center = curve.getPointAtLength(length / 2);

  pulse.setAttribute("cx", center.x);
  pulse.setAttribute("cy", center.y);

  pulse.setAttribute(
    "r",
    (8 + 46 * progress) * scale
  );

  pulse.style.opacity = 0.8 * (1 - progress);
}

      placeDots();

      requestAnimationFrame(animate);
    }

    updateTargets();

    setTimeout(() => {
      requestAnimationFrame(animate);
    }, 700);
  }
}
