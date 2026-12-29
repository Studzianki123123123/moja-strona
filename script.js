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
// Podstrona profilu korepetytora (korepetytor.html?id=...)
const TUTORS = {
  "anna-kowalska": {
    initials: "AK",
    name: "Anna Kowalska",
    role: "Matematyka podstawowa i rozszerzona • ★ 4.9",
    mode: "Wyłącznie online",
    price: "90 zł / 60 min",
    levels: "Poziomy: podstawowy i rozszerzony • Online",
    bio: "Spokojne tłumaczenie krok po kroku, praca na arkuszach CKE i domknięcie zaległości przed maturą.",
    email: "anna.kowalska@example.com",
    defaultLevel: "Matematyka podstawowa",
    highlights: [
      "Wspólna tablica online i podsumowanie po lekcji",
      "Diagnoza braków na pierwszych zajęciach",
      "Bezpłatna zmiana terminu do 24 h przed lekcją",
    ],
  },
  "konrad-zielinski": {
    initials: "KZ",
    name: "Konrad Zieliński",
    role: "Matematyka rozszerzona i podstawowa • ★ 4.8",
    mode: "Wyłącznie online",
    price: "110 zł / 60 min",
    levels: "Poziomy: rozszerzony i podstawowy • Online",
    bio: "Skupiam się na zadaniach otwartych, dowodzeniu, parametrach i budowaniu pewności na egzaminie.",
    email: "konrad.zielinski@example.com",
    defaultLevel: "Matematyka rozszerzona",
    highlights: [
      "Zaawansowane arkusze i zadania maturalne",
      "Krótkie konsultacje zapisu i metod rozwiązań",
      "Bezpłatna zmiana terminu do 24 h przed lekcją",
    ],
  },
};

const tutorProfileName = document.getElementById("tutor-name");
const tutorBookingForm = document.getElementById("tutor-booking-form");

if (tutorProfileName && tutorBookingForm) {
  const params = new URLSearchParams(window.location.search);
  const tutorId = params.get("id") || "anna-kowalska";
  const tutor = TUTORS[tutorId] || TUTORS["anna-kowalska"];

  document.title = `${tutor.name} – JasnyWynik`;
  document.getElementById("tutor-avatar").textContent = tutor.initials;
  document.getElementById("tutor-mode").textContent = tutor.mode;
  tutorProfileName.textContent = tutor.name;
  document.getElementById("tutor-role").textContent = tutor.role;
  document.getElementById("tutor-bio").textContent = tutor.bio;
  document.getElementById("tutor-price").textContent = tutor.price;
  document.getElementById("tutor-levels").textContent = tutor.levels;
  document.getElementById("tutor-recipient-note").textContent =
    `Zgłoszenie trafi bezpośrednio na adres: ${tutor.email}`;

  const levelSelect = document.getElementById("tutor-level-select");
  if (levelSelect) {
    levelSelect.value = tutor.defaultLevel;
  }

  const highlightsEl = document.getElementById("tutor-highlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = tutor.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  const statusEl = document.getElementById("tutor-form-status");
  tutorBookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(tutorBookingForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const level = String(data.get("level") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(
      `Korepetycje online (${level}) – ${tutor.name}`
    );
    const body = encodeURIComponent(
      [
        `Korepetytor: ${tutor.name}`,
        `Tryb: Online`,
        `Poziom: ${level}`,
        `Imię: ${name}`,
        `Kontakt: ${contact}`,
        `Wiadomość: ${message}`,
      ].join("\n")
    );

    if (statusEl) {
      statusEl.textContent = `Otwieram pocztę do ${tutor.name} (${tutor.email})...`;
    }
    window.location.href = `mailto:${encodeURIComponent(tutor.email)}?subject=${subject}&body=${body}`;
  });
}
