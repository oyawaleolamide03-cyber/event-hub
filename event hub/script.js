const categoryButtons = document.querySelectorAll(".category-button");
const eventCards = document.querySelectorAll(".event-card");
const emptyMessage = document.querySelector("#empty-message");

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;
    let visibleEvents = 0;

    categoryButtons.forEach((categoryButton) => {
      const isSelected = categoryButton === button;
      categoryButton.classList.toggle("active", isSelected);
      categoryButton.setAttribute("aria-pressed", isSelected);
    });

    eventCards.forEach((card) => {
      const shouldShow =
        selectedCategory === "All" ||
        card.dataset.category === selectedCategory;

      card.hidden = !shouldShow;
      if (shouldShow) {
        visibleEvents += 1;
      }
    });

    emptyMessage.hidden = visibleEvents > 0;
  });
});

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const eventDetails = button.previousElementSibling;
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    eventDetails.hidden = isExpanded;
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.firstChild.textContent = isExpanded ? "View details " : "Hide details ";
  });
});

const registrationSection = document.querySelector("#registration-section");
const registrationForm = document.querySelector("#registration-form");
const registrationEvent = document.querySelector("#registration-event");
const registrationError = document.querySelector("#registration-error");
const confirmation = document.querySelector("#registration-confirmation");
const confirmationMessage = document.querySelector("#confirmation-message");
const fullNameInput = document.querySelector("#full-name");
let selectedEventName = "";

document.querySelectorAll(".register-button").forEach((button) => {
  button.addEventListener("click", () => {
    const eventCard = button.closest(".event-card");
    selectedEventName = eventCard.querySelector("h3").textContent;
    registrationEvent.textContent = selectedEventName;
    registrationForm.reset();
    registrationForm.hidden = false;
    confirmation.hidden = true;
    registrationError.hidden = true;
    registrationSection.hidden = false;
    registrationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    fullNameInput.focus();
  });
});

fullNameInput.addEventListener("input", () => {
  fullNameInput.setCustomValidity("");
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  registrationError.hidden = true;

  const fullName = fullNameInput.value.trim();
  if (!fullName) {
    fullNameInput.setCustomValidity("Please enter your full name.");
    fullNameInput.reportValidity();
    return;
  }

  const registration = {
    event: selectedEventName,
    fullName,
    email: document.querySelector("#email").value.trim(),
    phone: document.querySelector("#phone").value.trim(),
    registeredAt: new Date().toISOString(),
  };

  try {
    const savedRegistrations = localStorage.getItem("eventHubRegistrations");
    const registrations = savedRegistrations
      ? JSON.parse(savedRegistrations)
      : [];

    if (!Array.isArray(registrations)) {
      throw new Error("Saved registrations are not in the expected format.");
    }

    registrations.push(registration);
    localStorage.setItem("eventHubRegistrations", JSON.stringify(registrations));
  } catch (error) {
    console.error("Could not save registration:", error);
    registrationError.textContent =
      "We couldn't save your registration. Check your browser storage settings and try again.";
    registrationError.hidden = false;
    return;
  }

  registrationForm.hidden = true;
  confirmationMessage.textContent =
    `${fullName}, your registration for ${selectedEventName} is saved in this browser.`;
  confirmation.hidden = false;
});

function closeRegistration() {
  registrationSection.hidden = true;
  registrationForm.reset();
  registrationError.hidden = true;
}

document.querySelector("#close-registration").addEventListener("click", closeRegistration);
document.querySelector("#done-registration").addEventListener("click", closeRegistration);
