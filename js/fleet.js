const FLEET = [
  {
    id: "toyota-vitz",
    name: "Toyota Vitz",
    category: "Economy",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    bags: 2,
    image: IMAGES.vitz,
    description: "An easy, economical choice for town errands, solo travel and relaxed city-to-coast journeys.",
    features: ["Air conditioning", "Compact for easy parking", "Fuel-conscious ride", "Suitable for 1-4 travellers"]
  },
  {
    id: "toyota-noah",
    name: "Toyota Noah",
    category: "Van",
    seats: 8,
    transmission: "Automatic",
    fuel: "Petrol",
    bags: 5,
    image: IMAGES.noah,
    description: "A comfortable people-mover with space for family luggage, airport groups and longer safari trips.",
    features: ["Air conditioning", "Flexible passenger space", "Generous luggage area", "Suitable for airport and SGR groups"]
  },
  {
    id: "toyota-probox",
    name: "Toyota Probox",
    category: "Economy",
    seats: 5,
    transmission: "Confirm",
    fuel: "Confirm",
    bags: "Confirm",
    image: IMAGES.probox,
    gallery: [
      "Images/KDK (1).jpg",
      "Images/KDK (2).jpg",
      "Images/KDK (3).jpg",
      "Images/KDK (4).jpg"
    ],
    description: "A practical, compact option for airport pickups, town errands and straightforward point-to-point trips.",
    features: ["Compact and easy to manoeuvre", "Useful luggage space", "Suitable for small groups", "Final vehicle details confirmed before booking"]
  }
];

function fleetCard(car) {
  return `
    <article class="fleet-card reveal">
      <div class="fleet-card__image">
        <img src="${car.image}" alt="${car.name} available from Dimekio Rides Car Hire" loading="lazy" decoding="async" width="640" height="420"
          onerror="this.parentElement.classList.add('image-missing'); this.remove();">
        <span class="category-badge">${car.category}</span>
        ${car.gallery ? `<div class="fleet-card__thumbs" aria-label="${car.name} photos">${car.gallery.map(photo => `<img src="${photo}" alt="" loading="lazy" decoding="async" width="120" height="80" onerror="this.remove()">`).join("")}</div>` : ""}
      </div>
      <div class="fleet-card__body">
        <h3>${car.name}</h3>
        <p>${car.description}</p>
        <ul class="car-specs" aria-label="Vehicle specifications">
          <li><strong>${car.seats}</strong><span>Seats</span></li>
          <li><strong>${car.transmission}</strong><span>Gearbox</span></li>
          <li><strong>${car.fuel}</strong><span>Fuel</span></li>
          <li><strong>${car.bags}</strong><span>Bags</span></li>
        </ul>
        <div class="fleet-card__actions">
          <a class="btn btn-primary" href="booking.html?car=${car.id}">Book this car</a>
          <button class="text-button" type="button" data-details="${car.id}">View details</button>
        </div>
        <small>Message us for a personalised quote</small>
      </div>
    </article>`;
}

function renderFleet(containerId, limit = FLEET.length) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = FLEET.slice(0, limit).map(fleetCard).join("");
  bindFleetDetails(container);
}

function bindFleetDetails(scope = document) {
  scope.querySelectorAll("[data-details]").forEach(button => {
    button.addEventListener("click", () => {
      const car = FLEET.find(item => item.id === button.dataset.details);
      if (car) openFleetModal(car);
    });
  });
}

function openFleetModal(car) {
  const existing = document.querySelector(".fleet-modal");
  if (existing) existing.remove();
  const modal = document.createElement("div");
  modal.className = "fleet-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", `${car.name} details`);
  modal.innerHTML = `
    <div class="fleet-modal__backdrop" data-close-modal></div>
    <div class="fleet-modal__panel">
      <button class="modal-close" type="button" aria-label="Close vehicle details" data-close-modal>&times;</button>
      <div class="fleet-modal__gallery">
        ${car.gallery ? `<div class="fleet-modal__main-image"><img src="${car.image}" alt="${car.name}" width="640" height="420" onerror="this.style.display='none'"></div>
        <div class="fleet-modal__thumbs">${car.gallery.map((photo, index) => `<button type="button" data-fleet-photo="${photo}" aria-label="View ${car.name} photo ${index + 1}"><img src="${photo}" alt="" width="120" height="80" loading="lazy" onerror="this.remove()"></button>`).join("")}</div>` : `<img src="${car.image}" alt="${car.name}" width="640" height="420" onerror="this.style.display='none'">`}
      </div>
      <div>
        <span class="eyebrow">${car.category}</span>
        <h2>${car.name}</h2>
        <p>${car.description}</p>
        <ul class="feature-list">${car.features.map(feature => `<li>${feature}</li>`).join("")}</ul>
        <a class="btn btn-primary" href="booking.html?car=${car.id}">Request this vehicle</a>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelector(".modal-close").focus();
  modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", () => modal.remove()));
  modal.querySelectorAll("[data-fleet-photo]").forEach(button => button.addEventListener("click", () => {
    const mainImage = modal.querySelector(".fleet-modal__main-image img");
    if (mainImage) {
      mainImage.src = button.dataset.fleetPhoto;
      modal.querySelectorAll("[data-fleet-photo]").forEach(item => item.classList.remove("is-active"));
      button.classList.add("is-active");
    }
  }));
  modal.querySelector("[data-fleet-photo]")?.classList.add("is-active");
  modal.addEventListener("keydown", event => {
    if (event.key === "Escape") modal.remove();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFleet("featured-fleet");
  renderFleet("all-fleet");

  const filterButtons = document.querySelectorAll("[data-fleet-filter]");
  const container = document.getElementById("all-fleet");
  if (container && filterButtons.length) {
    filterButtons.forEach(button => button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("is-active"));
      button.classList.add("is-active");
      const category = button.dataset.fleetFilter;
      container.innerHTML = FLEET.filter(car => category === "All" || car.category === category).map(fleetCard).join("");
      bindFleetDetails(container);
    }));
  }
});
