const FAQ_DATA = [
  {category:"Booking and payment", question:"How do I make a booking?", answer:"Send us a WhatsApp booking with your name, phone number, pickup and drop-off locations, travel date, and vehicle preference. We will confirm availability and a quote."},
  {category:"Booking and payment", question:"Do I need to pay before booking?", answer:"No upfront charge is promised on this website. Payment terms and any deposit are confirmed with you directly before the booking is finalised."},
  {category:"Booking and payment", question:"How will I receive my quote?", answer:"We provide a personal quote through WhatsApp after considering your route, dates, vehicle and service option."},
  {category:"Booking and payment", question:"Can I reserve a specific car?", answer:"Yes, mention your preferred vehicle. Final allocation depends on availability at the requested time."},
  {category:"Self-drive requirements", question:"What documents do I need to self-drive?", answer:"Bring a valid driving licence and acceptable identification or passport. Exact document and deposit requirements are confirmed before handover."},
  {category:"Self-drive requirements", question:"Is a deposit required for self-drive hire?", answer:"The applicable deposit policy is confirmed directly before hiring. Requirements may vary according to the rental period and vehicle."},
  {category:"Self-drive requirements", question:"Can a foreign visitor hire a car?", answer:"Visitors may enquire with a valid international or suitable foreign driving licence and passport. We will advise on the documents needed for their booking."},
  {category:"Chauffeur and transfers", question:"Can I hire a car with a driver?", answer:"Yes. Chauffeur-driven hire is available for local journeys, airport transfers, SGR pickups and longer regional trips."},
  {category:"Chauffeur and transfers", question:"Do drivers wait during meetings or sightseeing?", answer:"Tell us your schedule in advance. Waiting time and extended chauffeur arrangements will be included in the quote."},
  {category:"Airport and SGR pickups", question:"Do you meet passengers inside airport or station areas?", answer:"Meet-and-greet arrangements can be made by prior agreement. Share flight or train details so the pickup can be planned."},
  {category:"Airport and SGR pickups", question:"Are early or late pickups available?", answer:"Airport and SGR pickups can be arranged 24/7 by prior arrangement. Advance notice helps us plan the driver and pickup point."},
  {category:"Trips to Tsavo and long distance", question:"Can you arrange transfers to Tsavo and the coast?", answer:"Yes. We cover Voi, Tsavo routes and destinations across Mombasa and the coast, subject to availability."},
  {category:"Trips to Tsavo and long distance", question:"Can you organise a safari transfer?", answer:"We can arrange transport for Tsavo safari trips. Share your itinerary and park or lodge destination for a suitable quote."},
  {category:"Cancellations and changes", question:"Can I change my booking?", answer:"Route, date and time changes are possible subject to availability. Contact us as early as possible for the best result."},
  {category:"Cancellations and changes", question:"What is the cancellation policy?", answer:"Cancellation terms are confirmed with each quote or booking. Please tell us promptly if your plans change."},
  {category:"Safety and insurance", question:"Are the vehicles maintained and sanitised?", answer:"We aim to provide clean, well-maintained vehicles and a comfortable handover. Specific vehicle and safety records should be confirmed before travel."},
  {category:"Safety and insurance", question:"How do you keep passengers safe?", answer:"We promote regular vehicle checks, driver vetting and clear journey arrangements. Ask us for current insurance and safety details for your booking."},
  {category:"Fuel and mileage", question:"How does fuel work?", answer:"Fuel arrangements differ for self-drive and chauffeur hire. We will state the arrangement clearly in your quote and booking confirmation."}
];

function renderFAQ() {
  const container = document.getElementById("faq-list");
  const search = document.getElementById("faq-search");
  if (!container) return;

  const render = term => {
    const normalTerm = term.trim().toLowerCase();
    const categories = [...new Set(FAQ_DATA.map(item => item.category))];
    container.innerHTML = categories.map(category => {
      const items = FAQ_DATA.filter(item => item.category === category && (!normalTerm || `${item.question} ${item.answer}`.toLowerCase().includes(normalTerm)));
      if (!items.length) return "";
      return `<section class="faq-category"><h2>${category}</h2>${items.map(item => `
        <div class="faq-item">
          <button class="faq-question" type="button" aria-expanded="false"><span>${item.question}</span><span aria-hidden="true">+</span></button>
          <div class="faq-answer"><p>${item.answer}</p></div>
        </div>`).join("")}</section>`;
    }).join("") || '<div class="info-card"><h2>No matching questions</h2><p>Try another phrase or ask us directly on WhatsApp.</p></div>';

    container.queryEach = null;
    container.querySelectorAll(".faq-question").forEach(button => button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
      button.querySelector("span:last-child").textContent = open ? "−" : "+";
      container.querySelectorAll(".faq-item").forEach(other => {
        if (other !== item) {
          other.classList.remove("is-open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-question span:last-child").textContent = "+";
        }
      });
    }));
  };

  render("");
  const faqSchema = document.querySelector('script[type="application/ld+json"]');
  if (faqSchema) {
    faqSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQ_DATA.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": { "@type": "Answer", "text": item.answer }
      }))
    });
  }
  search?.addEventListener("input", event => render(event.target.value));
}

document.addEventListener("DOMContentLoaded", renderFAQ);
