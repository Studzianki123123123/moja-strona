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

// Formularz ogólny na stronie głównej
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const message = String(data.get("message") || "").trim();

    formStatus.textContent = "Otwieram program pocztowy...";
    openMailto("kontakt@example.com", `Pytanie ogólne – JasnyWynik (${name})`, [
      `Imię: ${name}`,
      `Kontakt: ${contact}`,
      `Wiadomość: ${message}`,
    ]);
  });
}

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
  const tutorId = new URLSearchParams(window.location.search).get("id") || "anna-kowalska";
  const tutor = TUTORS[tutorId] || TUTORS["anna-kowalska"];

  document.title = `${tutor.name} – JasnyWynik`;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("tutor-avatar", tutor.initials);
  setText("tutor-mode", tutor.mode);
  tutorProfileName.textContent = tutor.name;
  setText("tutor-role", tutor.role);
  setText("tutor-bio", tutor.bio);
  setText("tutor-price", tutor.price);
  setText("tutor-levels", tutor.levels);
  setText("tutor-recipient-note", `Zgłoszenie trafi bezpośrednio na adres: ${tutor.email}`);

  const levelSelect = document.getElementById("tutor-level-select");
  if (levelSelect) levelSelect.value = tutor.defaultLevel;

  const highlightsEl = document.getElementById("tutor-highlights");
  if (highlightsEl) {
    highlightsEl.replaceChildren(
      ...tutor.highlights.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );
  }

  const statusEl = document.getElementById("tutor-form-status");
  tutorBookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(tutorBookingForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const level = String(data.get("level") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (statusEl) statusEl.textContent = `Otwieram pocztę do ${tutor.name} (${tutor.email})...`;
    openMailto(tutor.email, `Korepetycje online (${level}) – ${tutor.name}`, [
      `Korepetytor: ${tutor.name}`,
      "Tryb: Online",
      `Poziom: ${level}`,
      `Imię: ${name}`,
      `Kontakt: ${contact}`,
      `Wiadomość: ${message}`,
    ]);
  });
}
