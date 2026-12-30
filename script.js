// Podstrona profilu korepetytora (korepetytor.html?id=...)
const TUTORS = {
  "igor-malyszko": {
    initials: "IM",
    name: "Igor Małyszko",
    role: "Matematyka podstawowa i rozszerzona",
    mode: "Wyłącznie online",
    price: "90 zł / 60 min",
    levels: "Poziomy: podstawowy i rozszerzony • Wyłącznie online",
    bio: "Spokojne tłumaczenie krok po kroku, praca na arkuszach CKE i domknięcie zaległości przed maturą.",
    email: "igormalyszko6@gmail.com",
    phone: "884 800 997",
    formEndpoint: "https://formspree.io/f/TWOJE_ID_IGORA",
    defaultLevel: "Matematyka podstawowa",
    highlights: [
      "Wspólna tablica online i podsumowanie po lekcji",
      "Diagnoza braków na pierwszych zajęciach",
      "Bezpłatna zmiana terminu do 24 h przed lekcją",
    ],
  },
  "konrad-kretowicz": {
    initials: "KK",
    name: "Konrad Kretowicz",
    role: "Matematyka rozszerzona i podstawowa",
    mode: "Wyłącznie online",
    price: "110 zł / 60 min",
    levels: "Poziomy: rozszerzony i podstawowy • Wyłącznie online",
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
  setText("tutor-mode", tutor.mode);
  tutorProfileName.textContent = tutor.name;
  setText("tutor-role", tutor.role);
  setText("tutor-bio", tutor.bio);
  setText("tutor-price", tutor.price);
  setText("tutor-levels", tutor.levels);
  setText(
    "tutor-recipient-note",
    tutor.phone
      ? `Zgłoszenie trafi na adres: ${tutor.email} • Tel.: ${tutor.phone}`
      : `Zgłoszenie trafi bezpośrednio na adres: ${tutor.email}`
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
      mode: "Wyłącznie online",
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
