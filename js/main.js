const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const siteHeader = document.querySelector(".site-header");

function setMenuOpen(isOpen) {
  navLinks?.classList.toggle("open", isOpen);
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  menuButton?.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  document.body.classList.toggle("menu-open", isOpen);
}

menuButton?.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        selected !== "all" && card.dataset.category !== selected
      );
    });
  });
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .about-grid > p, .skills-layout > div, .project-card, .education-card, .interest-list li, .contact-grid > *"
);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((element) => element.classList.add("in-view"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0 });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    const stagger = element.matches(".project-card") ? (index % 2) * 100 : 0;
    element.style.setProperty("--reveal-delay", `${stagger}ms`);
    revealObserver.observe(element);
  });
}

function updateHeader() {
  siteHeader?.classList.toggle("scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const mobileQuery = window.matchMedia("(max-width: 820px)");
mobileQuery.addEventListener("change", (event) => {
  if (!event.matches) setMenuOpen(false);
});
