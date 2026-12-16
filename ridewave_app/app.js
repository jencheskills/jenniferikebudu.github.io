
// RIDEWAVE APPLICATION JAVASCRIPT

const rideOptions = [
  ...document.querySelectorAll(".ride-option")
];

const fareText = document.getElementById("fare");
const destinationInput = document.getElementById("destination");
const pickupInput = document.getElementById("pickup");
const bookingMessage = document.getElementById("bookingMessage");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

let selectedRide = rideOptions[0];

// FORMAT NIGERIAN NAIRA

function formatNaira(value) {
  return "₦" + Math.round(value).toLocaleString("en-NG");
}

// CALCULATE ESTIMATED FARE

function estimateFare() {
  const destination = destinationInput.value.trim();

  const distanceFactor = destination.length
    ? Math.min(2.4, 1 + destination.length / 24)
    : 1;

  const base = Number(selectedRide.dataset.base);
  const extra = Number(selectedRide.dataset.km);

  const low = base * distanceFactor;
  const high = low + extra * distanceFactor;

  fareText.textContent =
    `${formatNaira(low)} – ${formatNaira(high)}`;
}

// SELECT RIDE CATEGORY

rideOptions.forEach(option => {
  option.addEventListener("click", () => {

    rideOptions.forEach(item => {
      item.classList.remove("selected");
    });

    option.classList.add("selected");

    selectedRide = option;

    estimateFare();
  });
});

// UPDATE FARE WHEN DESTINATION CHANGES

destinationInput.addEventListener("input", () => {
  bookingMessage.textContent = "";
  estimateFare();
});

// OPEN MODAL

function openModal(title, message) {

  modalTitle.textContent = title;
  modalText.textContent = message;

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");
}

// CLOSE MODAL

function closeModal() {

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");
}

// BOOK A RIDE

document.getElementById("bookBtn").addEventListener("click", () => {

  const pickup = pickupInput.value.trim();
  const destination = destinationInput.value.trim();

  if (!pickup || !destination) {

    bookingMessage.textContent =
      "Please enter your pickup point and destination to continue.";

    if (!pickup) {
      pickupInput.focus();
    } else {
      destinationInput.focus();
    }

    return;
  }

  bookingMessage.textContent = "";

  openModal(
    "Looking for a ride",
    `Your ${selectedRide.dataset.type} ride from ${pickup} to ${destination} is ready for the next step.`
  );
});

// CLOSE BUTTON

document.getElementById("closeModal")
  .addEventListener("click", closeModal);

// CONFIRM BUTTON

document.getElementById("confirmModal")
  .addEventListener("click", closeModal);

// CLOSE MODAL WHEN BACKGROUND IS CLICKED

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeModal();
  }

});

// ESCAPE KEY

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeModal();
  }

});

// DRIVER REGISTRATION INFORMATION

document.getElementById("driverBtn")
  .addEventListener("click", () => {

    openModal(
      "Drive with RideWave",
      "Driver onboarding would collect your name, contact details, vehicle information, licence and required verification documents."
    );

  });

// PASSENGER PROFILE

document.getElementById("profileBtn")
  .addEventListener("click", () => {

    openModal(
      "Your RideWave account",
      "A production app would let you sign in, manage your profile, save places and review your trips here."
    );

  });

// SAFETY INFORMATION

document.getElementById("safetyBtn")
  .addEventListener("click", () => {

    openModal(
      "Safety features",
      "A production release can include trip sharing, emergency assistance, driver verification and in-app support."
    );

  });

// AUTOMATICALLY UPDATE COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIAL FARE

estimateFare();
