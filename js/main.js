document.addEventListener("DOMContentLoaded", () => {
  const waMessage = "Hello Dimekio Rides Car Hire and Cabs Voi, I would like to request your services. Kindly share availability and a quote. Thank you.";
  const waUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  document.querySelectorAll("[data-company]").forEach(el => el.textContent = SITE.companyName);
  document.querySelectorAll("[data-shortname]").forEach(el => el.textContent = SITE.shortName);
  document.querySelectorAll("[data-phone]").forEach(el => {
    el.textContent = el.dataset.phoneLabel || SITE.phoneDisplay;
    el.href = `tel:${SITE.phone}`;
  });
  document.querySelectorAll("[data-alt-phone]").forEach(el => {
    el.textContent = el.dataset.phoneLabel || SITE.altPhoneDisplay;
    el.href = `tel:${SITE.altPhone}`;
  });
  document.querySelectorAll("[data-email]").forEach(el => {
    el.textContent = SITE.email;
    el.href = `mailto:${SITE.email}`;
  });
  document.querySelectorAll("[data-hours]").forEach(el => el.textContent = SITE.hours);
  document.querySelectorAll("[data-address]").forEach(el => el.textContent = SITE.address);
  document.querySelectorAll("[data-wa]").forEach(el => {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  document.querySelectorAll(".brand").forEach(brand => {
    brand.classList.add("is-logo");
    if (!brand.querySelector(".brand-logo")) {
      const logo = document.createElement("img");
      logo.className = "brand-logo";
      logo.src = IMAGES.logo;
      logo.alt = "Dimekio Rides Car Hire and Cabs";
      logo.width = 240;
      logo.height = 72;
      brand.prepend(logo);
    }
  });

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    const setMobileMenuState = open => {
      if (window.matchMedia("(max-width: 980px)").matches) {
        nav.style.transform = open ? "translateX(0)" : "translateX(100%)";
        nav.style.visibility = open ? "visible" : "hidden";
        nav.style.pointerEvents = open ? "auto" : "none";
      }
    };
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    setMobileMenuState(false);

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
      setMobileMenuState(!open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
      setMobileMenuState(false);
      document.body.classList.remove("menu-open");
    }));
  }

  const setHeaderShadow = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
  setHeaderShadow();
  window.addEventListener("scroll", setHeaderShadow, { passive: true });

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach(el => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("is-visible");
  });

  document.querySelectorAll("[data-count]").forEach(el => {
    const configuredTarget = SITE.stats?.[el.dataset.count];
    const target = configuredTarget ?? Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const counterObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      const start = performance.now();
      const duration = 1100;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = `${Math.round(target * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.disconnect();
    }, { threshold: 0.5 });
    counterObserver.observe(el);
  });

  document.querySelectorAll("[data-image]").forEach(el => {
    const key = el.dataset.image;
    const source = IMAGES[key];
    if (!source) return;
    if (el.tagName === "IMG") el.src = source;
    else el.style.backgroundImage = `linear-gradient(90deg, rgba(11,107,58,.82), rgba(31,41,51,.45)), url('${source}')`;
  });

  document.querySelectorAll(".phone-placeholder").forEach(el => {
    el.textContent = el.dataset.alt === "true" ? SITE.altPhoneDisplay : SITE.phoneDisplay;
  });

  document.querySelectorAll(".faq-question").forEach(button => {
    if (button.closest("#faq-list") || button.dataset.boundAccordion) return;
    button.dataset.boundAccordion = "true";
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
      const indicator = button.querySelector("span:last-child");
      if (indicator) indicator.textContent = open ? "−" : "+";
    });
  });

  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
