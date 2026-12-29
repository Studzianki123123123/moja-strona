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

 

document.querySelectorAll(".open-booking").forEach((btn) => {

  btn.addEventListener("click", () => {

    openBookingModal(btn.dataset.tutor || "", btn.dataset.email || "");

  });

});

 

if (contactForm && formStatus) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const selectedOption = tutorSelect?.selectedOptions?.[0];

    const chosenTutor = tutorSelect?.value || "";

    const recipientEmail = selectedOption?.dataset.email || "";

 

    if (!recipientEmail) {

      formStatus.textContent = "Wybierz korepetytora.";

      return;

    }

 

    const data = new FormData(contactForm);

    const level = data.get("level") || "";

    const name = data.get("name") || "";

    const contact = data.get("contact") || "";

    const message = data.get("message") || "";

 

    const subject = encodeURIComponent(

      `Zapisy na korepetycje (${level}) – ${name}`

    );

    const body = encodeURIComponent(

      [

        `Korepetytor: ${chosenTutor}`,

        `Poziom: ${level}`,

        `Imię: ${name}`,

        `Kontakt: ${contact}`,

        `Wiadomość: ${message}`,

      ].join("\n")

    );

 

    const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${subject}&body=${body}`;

    formStatus.textContent = `Otwieram pocztę do ${recipientEmail}...`;

    window.location.href = mailtoUrl;

  });

}

 

const formStatus = document.getElementById("form-status");

 

function openBookingModal(tutorName = "") {

  if (!bookingModal) return;

  if (tutorSelect) {

    tutorSelect.value = tutorName;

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

    openBookingModal(btn.dataset.tutor || "");

  });

});

 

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

 

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    setMenuOpen(false);

    closeBookingModal();

  }

});

 

if (contactForm && formStatus) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const chosenTutor = tutorSelect ? tutorSelect.value : "";

    formStatus.textContent =

      `Zgłoszenie do: ${chosenTutor} zapisane lokalnie. Aby wysyłać je na maila, podepnij np. Formspree.`;

    contactForm.reset();

  });

}

const filterButtons = document.querySelectorAll(".filter-btn");

const tutorCards = document.querySelectorAll(".tutor-card");

 

if (filterButtons.length > 0 && tutorCards.length > 0) {

  filterButtons.forEach((btn) => {

    btn.addEventListener("click", () => {

      const selected = btn.dataset.filter;

 

      filterButtons.forEach((b) => b.classList.remove("is-active"));

      btn.classList.add("is-active");

 

      tutorCards.forEach((card) => {

        const subjects = (card.dataset.subject || "").split(" ");

        const match = selected === "wszystkie" || subjects.includes(selected);

        card.classList.toggle("is-hidden", !match);

      });

    });

  });

}
