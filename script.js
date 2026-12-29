const toggleBtn = document.getElementById("mobile-menu-toggle");
const mobileNav = document.getElementById("mobile-navigation");
const iconHamburger = document.getElementById("icon-hamburger");
const iconClose = document.getElementById("icon-close");
const yearSpan = document.getElementById("current-year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function setMenuOpen(isOpen) {
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.setAttribute("aria-label", isOpen ? "Zamknij menu" : "Otwórz menu");
  mobileNav.classList.toggle("is-open", isOpen);
  iconHamburger.style.display = isOpen ? "none" : "block";
  iconClose.style.display = isOpen ? "block" : "none";
}

toggleBtn.addEventListener("click", () => {
  const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// Zamknięcie po kliknięciu linku w menu mobilnym
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Zamknięcie klawiszem Escape
document.addEventListener("keydown", (event) => {
  // Filtrowanie korepetytorów po przedmiocie
const filterButtons = document.querySelectorAll(".filter-btn");
const tutorCards = document.querySelectorAll(".tutor-card");

if (filterButtons.length > 0 && tutorCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      tutorCards.forEach((card) => {
        const match =
          selected === "wszystkie" || card.dataset.subject === selected;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});
