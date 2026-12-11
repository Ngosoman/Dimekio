function validateKenyanPhone(value) {
  return /^(?:0(?:7|1)\d{8}|\+254(?:7|1)\d{8}|254(?:7|1)\d{8})$/.test(value.replace(/[\s-]/g, ""));
}

function setFieldError(field, message) {
  field.setAttribute("aria-invalid", message ? "true" : "false");
  const error = field.closest(".form-field")?.querySelector(".field-error");
  if (error) error.textContent = message;
}

function showBookingSuccess(url, link) {
  const status = document.getElementById("booking-status");
  if (!status) return;
  status.classList.add("is-visible");
  status.innerHTML = `Your WhatsApp request is ready. <a href="${url}" target="_blank" rel="noopener noreferrer">Open WhatsApp now</a> if the window did not open.`;
  link.href = url;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const vehicle = document.getElementById("vehicle");
  FLEET.forEach(car => {
    const option = document.createElement("option");
    option.value = car.name;
    option.textContent = car.name;
    vehicle.appendChild(option);
  });
  const requestedCar = new URLSearchParams(location.search).get("car");
  if (requestedCar) {
    const match = FLEET.find(car => car.id === requestedCar);
    if (match) vehicle.value = match.name;
  }

  const today = new Date().toISOString().split("T")[0];
  document.querySelectorAll('input[type="date"]').forEach(input => input.min = today);

  const service = document.getElementById("service");
  const pickupDate = document.getElementById("pickup-date");
  const returnDate = document.getElementById("return-date");
  const returnTime = document.getElementById("return-time");

  const updateServiceFields = () => {
    const oneWay = ["Airport or SGR transfer", "Point-to-point taxi"].includes(service.value);
    [returnDate, returnTime].forEach(field => {
      field.closest(".form-field").hidden = oneWay;
      field.required = !oneWay;
      if (oneWay) field.value = "";
    });
  };
  service.addEventListener("change", updateServiceFields);
  pickupDate.addEventListener("change", () => { if (returnDate) returnDate.min = pickupDate.value || today; });
  updateServiceFields();

  form.addEventListener("submit", event => {
    event.preventEvent;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    let valid = true;
    const get = id => document.getElementById(id);

    ["name", "phone", "service", "pickup", "dropoff", "pickup-date", "pickup-time", "passengers"].forEach(id => {
      const field = get(id);
      if (!field.value.trim()) { setFieldError(field, "Please complete this field."); valid = false; }
      else setFieldError(field, "");
    });

    const phone = get("phone");
    if (phone.value && !validateKenyanPhone(phone.value)) {
      setFieldError(phone, "Enter a valid Kenyan number, for example 0712 345 678."); valid = false;
    }

    const email = get("email");
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      setFieldError(email, "Enter a valid email address."); valid = false;
    }

    if (!["Airport or SGR transfer", "Point-to-point taxi"].includes(service.value)) {
      [returnDate, returnTime].forEach(field => {
        if (!field.value) { setFieldError(field, "Please complete this field."); valid = false; }
      });
      if (pickupDate.value && returnDate.value && returnDate.value < pickupDate.value) {
        setFieldError(returnDate, "Return date cannot be before pickup date."); valid = false;
      }
    }

    if (!valid) {
      form.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    const value = id => get(id)?.value.trim() || "Not provided";
    const message = `*New Booking Request - Mchomwamsa Vehicle Transfers & Hire*\n\n*Name:* ${value("name")}\n*Phone:* ${value("phone")}\n*Email:* ${value("email")}\n*Service:* ${value("service")}\n*Vehicle:* ${value("vehicle")}\n*Pickup:* ${value("pickup")}\n*Drop-off:* ${value("dropoff")}\n*Pickup date/time:* ${value("pickup-date")} ${value("pickup-time")}\n*Return date/time:* ${service.value.includes("transfer") || service.value === "Point-to-point taxi" ? "One-way / Not applicable" : `${value("return-date")} ${value("return-time")}`}\n*Passengers:* ${value("passengers")}\n*Notes:* ${value("notes")}\n\nPlease confirm availability and send me a quote. Thank you.`;

    const url = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    showBookingSuccess(url, document.getElementById("whatsapp-fallback"));
    if (!popup) document.getElementById("whatsapp-fallback").focus();
  });
});
