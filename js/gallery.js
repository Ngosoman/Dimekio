// Add filenames here as you upload photos to /Images.
// Example: { filename: "trip-01.jpg", category: "Trips and Customers", caption: "A comfortable coastal journey" }
const GALLERY_IMAGES = [
  { filename: "KDK (1).jpg", category: "Vehicles", caption: "Toyota Probox at Dimekio Rides" },
  { filename: "KDK (2).jpg", category: "Vehicles", caption: "Toyota Probox exterior" },
  { filename: "KDK (3).jpg", category: "Vehicles", caption: "Toyota Probox ready for travel" },
  { filename: "KDK (4).jpg", category: "Vehicles", caption: "Toyota Probox in Voi" }
];

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  if (!GALLERY_IMAGES.length) {
    grid.innerHTML = '<div class="info-card"><h2>Photos coming soon</h2><p>We are preparing a collection of vehicles, safari trips and customer journeys.</p></div>';
    return;
  }

  grid.innerHTML = GALLERY_IMAGES.map((item, index) => `
    <figure class="gallery-card reveal" data-category="${item.category || "All"}" data-index="${index}">
      <img src="Images/${item.filename}" alt="${item.caption || "Dimekio Rides gallery photo"}" loading="lazy" decoding="async" width="800" height="600"
        onerror="this.closest('.gallery-card').hidden=true">
      ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ""}
    </figure>`).join("");

  grid.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
  bindGallery();
}

function bindGallery() {
  let visible = [...document.querySelectorAll(".gallery-card:not([hidden])")];
  let current = 0;

  const openLightbox = index => {
    visible = [...document.querySelectorAll(".gallery-card:not([hidden])")];
    current = visible.findIndex(card => Number(card.dataset.index) === index);
    if (current < 0) current = 0;
    showCurrent();
  };

  const showCurrent = () => {
    const card = visible[current];
    if (!card) return;
    const item = GALLERY_IMAGES[Number(card.dataset.index)];
    let lightbox = document.querySelector(".lightbox");
    if (!lightbox) {
      lightbox = document.createElement("div");
      lightbox.className = "lightbox";
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Close image">&times;</button>
        <button class="lightbox-prev" type="button" aria-label="Previous image">&#8592;</button>
        <img alt="" width="1200" height="800">
        <button class="lightbox-next" type="button" aria-label="Next image">&#8594;</button>`;
      document.body.appendChild(lightbox);
      lightbox.querySelector(".lightbox-close").addEventListener("click", close);
      lightbox.querySelector(".lightbox-prev").addEventListener("click", () => move(-1));
      lightbox.querySelector(".lightbox-next").addEventListener("click", () => move(1));
      let startX = null;
      lightbox.addEventListener("touchstart", event => startX = event.touches[0].clientX, { passive: true });
      lightbox.addEventListener("touchend", event => {
        if (startX === null) return;
        const delta = event.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 40) move(delta > 0 ? -1 : 1);
        startX = null;
      }, { passive: true });
      document.addEventListener("keydown", event => {
        if (!document.querySelector(".lightbox")) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      });
    }
    const image = lightbox.querySelector("img");
    image.src = `Images/${item.filename}`;
    image.alt = item.caption || "Dimekio Rides gallery photo";
  };

  const move = direction => { current = (current + direction + visible.length) % visible.length; showCurrent(); };
  const close = () => document.querySelector(".lightbox")?.remove();

  document.querySelectorAll(".gallery-card img").forEach(image => {
    image.addEventListener("click", () => openLightbox(Number(image.closest(".gallery-card").dataset.index)));
  });

  document.querySelectorAll("[data-gallery-filter]").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll("[data-gallery-filter]").forEach(item => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const category = button.dataset.galleryFilter;
    document.querySelectorAll(".gallery-card").forEach(card => {
      card.hidden = category !== "All" && card.dataset.category !== category;
    });
  }));
}

document.addEventListener("DOMContentLoaded", renderGallery);
