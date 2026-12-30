const toggleBtn = document.getElementById("mobile-menu-toggle");
const mobileNav = document.getElementById("mobile-navigation");
const iconHamburger = document.getElementById("icon-hamburger");
const iconClose = document.getElementById("icon-close");
const yearSpan = document.getElementById("current-year");

if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());

const setMenuOpen = (isOpen) => {
  if (!toggleBtn || !mobileNav) return;
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
  toggleBtn.setAttribute("aria-label", isOpen ? "Zamknij menu" : "Otwórz menu");
  mobileNav.classList.toggle("is-open", isOpen);
  if (iconHamburger) iconHamburger.style.display = isOpen ? "none" : "block";
  if (iconClose) iconClose.style.display = isOpen ? "block" : "none";
};

toggleBtn?.addEventListener("click", () => {
  setMenuOpen(toggleBtn.getAttribute("aria-expanded") !== "true");
});

mobileNav?.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("click", () => setMenuOpen(false));
});

const openMailto = (email, subject, lines) => {
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  window.location.href = `mailto:${encodeURIComponent(email)}?${query}`;
};

// Formularz pytań na stronie głównej
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    formStatus.textContent = "Otwieram program pocztowy...";
    openMailto("kontakt@example.com", `Pytanie (${subject}) – JasnyWynik`, [
      `Imię: ${name}`,
      `Kontakt: ${contact}`,
      `Poziom: ${subject}`,
      "Try
