const toggleBtn = document.getElementById("mobile-menu-toggle");
const mobileNav = document.getElementById("mobile-navigation");
const iconHamburger = document.getElementById("icon-hamburger");
const iconClose = document.getElementById("icon-close");
const yearSpan = document.getElementById("current-year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function setMenuOpen(isOpen) {
  if (!toggleBtn || !mobileNav) return;
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.setAttribute("aria-label", isOpen ? "Zamknij menu" : "Otwórz menu");
  mobileNav.classList.toggle("is-open", isOpen);
  if (iconHamburger) iconHamburger.style.display = isOpen ? "none" : "block";
  if (iconClose) iconClose.style.display = isOpen ? "block" : "none";
}

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });
}

if (mobileNav) {
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMenuOpen(false));
  });
}

// Okno (modal) zapisów
const bookingModal = document.getElementById("booking-modal");
const closeBookingBtn = document.getElementById("close-booking");
const tutorSelect = document.getElementById("tutor-select");
const tutorInfo = document.getElementById("booking-tutor-info");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function syncTutorInfo() {
  if (!tutorInfo || !tutorSelect) return;
  const email = tutorSelect.selectedOptions?.[0]?.dataset.email || "";
  tutorInfo.textContent = email
    ? `Zgłoszenie trafi na: ${email}`
    : "Zgłoszenie trafi bezpośrednio na Gmail wybranego korepetytora.";
}

function openBookingModal(tutorName = "", tutorEmail = "") {
  if (!bookingModal) return;
  if (tutorSelect) {
    tutorSelect.value = tutorName;
  }
  if (tutorInfo) {
    tutorInfo.textContent = tutorEmail
      ? `Zgłoszenie trafi na: ${tutorEmail}`
      : "Zgłoszenie trafi bezpośrednio na Gmail wybranego korepetytora.";
  }
  if (formStatus) formStatus.textContent = "";
  bookingModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBookingModal() {
  if (!bookingModal) return;
  bookingModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-booking").forEach((btn) => {
  btn.addEventListener("click", () => {
    openBookingModal(btn.dataset.tutor || "", btn.dataset.email || "");
  });
});

if (tutorSelect) {
  tutorSelect.addEventListener("change", syncTutorInfo);
}

if (closeBookingBtn) {
  closeBookingBtn.addEventListener("click", closeBookingModal);
}

if (bookingModal) {
  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });
}

document.addEventListener("keydown", (event
