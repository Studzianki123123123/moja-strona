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
    openMailto("igormalyszko6@gmail.com", `Pytanie (${subject}) – JasnyWynik`, [
      `Imię: ${name}`,
      `Kontakt: ${contact}`,
      `Poziom: ${subject}`,
      `Pytanie: ${message}`,
    ]);
  });
}

// Podstrona profilu korepetytora (korepetytor.html?id=...)
const TUTORS = {
  "igor-malyszko": {
    initials: "IM",
    name: "Igor Małyszko",
    role: "Matematyka podstawowa i rozszerzona",
    price: "90 zł / 60 min",
    levels: "Poziomy: podstawowy i rozszerzony",
    bio: "Spokojne tłumaczenie krok po kroku, praca na arkuszach CKE i domknięcie zaległości przed maturą.",
    email: "igormalyszko6@gmail.com",
    phone: "884 800 997",
    formEndpoint: "https://formspree.io/f/xeaknbey",
    defaultLevel: "Matematyka podstawowa",
    highlights: [
      "Wspólna tablica i podsumowanie po lekcji",
      "Diagnoza braków na pierwszych zajęciach",
      "Bezpłatna zmiana terminu do 24 h przed lekcją",
    ],
  },
  "konrad-kretowicz": {
    initials: "KK",
    name: "Konrad Kretowicz",
    role: "Matematyka rozszerzona i podstawowa",
    price: "110 zł / 60 min",
    levels: "Poziomy: rozszerzony i podstawowy",
    bio: "Skupiam się na zadaniach otwartych, dowodzeniu, parametrach i budowaniu pewności na egzaminie.",
    email: "konrad.kretowicz@example.com",
    formEndpoint: "",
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
  const tutorId = new URLSearchParams(window.location.search).get("id") || "igor-malyszko";
  const tutor = TUTORS[tutorId] || TUTORS["igor-malyszko"];

  document.title = `${tutor.name} – JasnyWynik`;
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("tutor-avatar", tutor.initials);
  tutorProfileName.textContent = tutor.name;
  setText("tutor-role", tutor.role);
  setText("tutor-bio", tutor.bio);
  setText("tutor-price", tutor.price);
  setText("tutor-levels", tutor.levels);
  setText(
    "tutor-recipient-note",
    tutor.phone
      ? `Zajęcia online • Zgłoszenie trafi na adres: ${tutor.email} • Tel.: ${tutor.phone}`
      : `Zajęcia online • Zgłoszenie trafi bezpośrednio na adres: ${tutor.email}`
  );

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
  tutorBookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(tutorBookingForm);
    const payload = {
      tutor: tutor.name,
      mode: "online",
      level: String(data.get("level") || "").trim(),
      name: String(data.get("name") || "").trim(),
      contact: String(data.get("contact") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    if (!tutor.formEndpoint) {
      if (statusEl) statusEl.textContent = "Brak skonfigurowanego formularza dla tego korepetytora.";
      return;
    }

    if (statusEl) statusEl.textContent = "Wysyłam zgłoszenie...";

    try {
      const response = await fetch(tutor.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Błąd wysyłki");

      tutorBookingForm.reset();
      if (levelSelect) levelSelect.value = tutor.defaultLevel;
      if (statusEl) {
        statusEl.textContent = `Zgłoszenie zostało wysłane do ${tutor.name}.`;
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = `Nie udało się wysłać formularza. Napisz bezpośrednio na ${tutor.email}.`;
      }
    }
  });
}
